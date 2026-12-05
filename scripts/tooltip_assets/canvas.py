# -*- coding: utf-8 -*-
"""Tooltip 动画素材绘制库（Pillow）。

富 Tooltip 的动画槽是 428×132 逻辑像素（宽固定，高由 manifest 决定）。
本库把「逻辑坐标」的绘制原语收敛到一处，供 scenes/*.py 组合出各功能的示意图，
再由 build_assets.py 渲染成 WebP（2x 位图）。

设计约定（务必遵守）
--------------------
1. **坐标一律用逻辑像素**（0..428，0..128），Canvas 内部按 RENDER 倍超采样后
   缩到 OUTPUT 倍输出，页面代码不需要关心倍率。
2. **颜色只从官方色板取**（见 DESIGN.md §2）：语义色由主题字典给出，
   场景里用 ``c.accent``/``c.success``/``c.danger`` 等键，不要硬编码 hex。
3. **不要在素材里烘焙文字**（i18n 规范）。数字/符号可以少量使用（中性、跨语言），
   中英文句子一律交给 HTML + .ts。标注「哪一列/哪一行」请用色块、箭头、括号，
   不要写「销量」「日期」之类的词。
4. 动画时长 ≤ 2s。场景函数签名 ``draw(c: Canvas, t: float)``，``t`` 为 0..1 的
   归一化时间；用 ``sstep``/``ease``/``pulse`` 把时间轴切成段落。
"""

from __future__ import annotations

import math

from PIL import Image, ImageDraw, ImageFont

# ---------------------------------------------------------------- 画布规格

LOGICAL_W = 428  # 动画槽逻辑宽度（渲染器固定内容区宽度）
LOGICAL_H = 132  # 默认动画槽逻辑高度
RENDER = 3  # 超采样倍率（绘制分辨率 = 逻辑 × RENDER）
OUTPUT = 2  # 输出倍率（素材 = 逻辑 × OUTPUT，2x 素材）

_FONT_SIZE_CACHE: dict[int, ImageFont.FreeTypeFont] = {}


# ---------------------------------------------------------------- 颜色与主题


def rgb(color, alpha: int = 255):
    """把 '#RRGGBB' 或 (r,g,b) 转成带 alpha 的 RGBA 元组。"""
    if isinstance(color, tuple):
        if len(color) == 4:
            return color if alpha == 255 else (color[0], color[1], color[2], alpha)
        return (color[0], color[1], color[2], alpha)
    s = color.lstrip("#")
    return (int(s[0:2], 16), int(s[2:4], 16), int(s[4:6], 16), alpha)


def with_alpha(color, alpha: int):
    return rgb(color, alpha) if isinstance(color, str) else (color[0], color[1], color[2], alpha)


def mix(color_a, color_b, k: float):
    """两色线性插值，k=0 取 a，k=1 取 b。"""
    a, b = rgb(color_a), rgb(color_b)
    k = max(0.0, min(1.0, k))
    return (
        int(a[0] + (b[0] - a[0]) * k),
        int(a[1] + (b[1] - a[1]) * k),
        int(a[2] + (b[2] - a[2]) * k),
        int(a[3] + (b[3] - a[3]) * k),
    )


# 官方色板（DESIGN.md §2.1）；语义键在两套主题里保持一致，值按主题推导
OFFICIAL = {
    "primary_blue": "#5280C1",
    "secondary_blue": "#497CAD",
    "light_blue": "#BDCDE8",
    "gray": "#727272",
    "light_gray": "#B2B2B2",
    "slate": "#5D6D7E",
    "green": "#669E8B",
    "red": "#CE6043",
    "yellow": "#E6C27C",
    "purple": "#80559F",
    "cyan": "#3CAED5",
    "white": "#FFFFFF",
}


class Theme:
    """一套主题色。浅色/深色各一份，动画槽背景由渲染器绘制，素材保持透明底。"""

    def __init__(self, dark: bool):
        self.dark = dark
        if not dark:
            self.ink = "#5D6D7E"  # 主线/正文
            self.neutral = "#727272"  # 中性轮廓
            self.faint = "#B2B2B2"  # 次要/禁用
            self.accent = "#5280C1"  # 主操作
            self.accent_dk = "#497CAD"  # 次级强调/连线
            self.soft = "#BDCDE8"  # 浅色填充
            self.success = "#669E8B"
            self.danger = "#CE6043"
            self.warn = "#E6C27C"
            self.purple = "#80559F"
            self.cyan = "#3CAED5"
            self.white = "#FFFFFF"
            self.surface = "#FFFFFF"  # 卡片/面板底
            self.grid = "#B2B2B2"  # 网格线
            self.series = ["#5280C1", "#3CAED5", "#80559F", "#669E8B", "#E6C27C", "#CE6043"]
        else:
            self.ink = "#DCE3EC"
            self.neutral = "#AAB3BE"
            self.faint = "#78838F"
            self.accent = "#6E9BD8"
            self.accent_dk = "#8FB6E6"
            self.soft = "#3E5674"
            self.success = "#7FB6A4"
            self.danger = "#E1866B"
            self.warn = "#E6C27C"
            self.purple = "#A98BC4"
            self.cyan = "#5BC2E3"
            self.white = "#FFFFFF"
            self.surface = (255, 255, 255, 20)
            self.grid = "#5C6672"
            self.series = ["#6E9BD8", "#5BC2E3", "#A98BC4", "#7FB6A4", "#E6C27C", "#E1866B"]


# ---------------------------------------------------------------- 时间曲线


def clamp(x: float, lo: float = 0.0, hi: float = 1.0) -> float:
    return max(lo, min(hi, x))


def ease(x: float) -> float:
    """smoothstep：两端平滑，适合位置/尺寸过渡。"""
    x = clamp(x)
    return x * x * (3 - 2 * x)


def ease_out(x: float) -> float:
    x = clamp(x)
    return 1 - (1 - x) ** 3


def sstep(t: float, a: float, b: float) -> float:
    """t 在 [a,b] 内平滑地从 0 变到 1。"""
    if b <= a:
        return 1.0 if t >= b else 0.0
    return ease((t - a) / (b - a))


def pulse(t: float, a: float, b: float) -> float:
    """[a,b] 内的三角波 0→1→0，用来做一次高亮呼吸。"""
    if t <= a or t >= b:
        return 0.0
    x = (t - a) / (b - a)
    return 1.0 - abs(2 * x - 1)


def blink(t: float, a: float, b: float, n: int = 2) -> float:
    """[a,b] 内闪烁 n 次的 0..1 方波（用于「注意这里」的强调）。"""
    if t <= a or t >= b:
        return 0.0
    x = (t - a) / (b - a) * n
    return 1.0 if int(x) % 2 == 0 else 0.0


# ---------------------------------------------------------------- 画布


class Canvas:
    """逻辑坐标系画布；所有原语接受逻辑像素坐标。"""

    def __init__(self, theme: Theme, width: int = LOGICAL_W, height: int = LOGICAL_H):
        self.theme = theme
        self.w = width
        self.h = height
        self.k = RENDER
        self.img = Image.new("RGBA", (width * RENDER, height * RENDER), (0, 0, 0, 0))
        self.d = ImageDraw.Draw(self.img, "RGBA")

    # -- 内部：逻辑坐标 → 像素坐标 --------------------------------------
    def _p(self, pt):
        return (pt[0] * self.k, pt[1] * self.k)

    def _box(self, box):
        x0, y0, x1, y1 = box
        return [x0 * self.k, y0 * self.k, x1 * self.k, y1 * self.k]

    # -- 圆角矩形/矩形 ------------------------------------------------
    def rrect(self, box, r=4.0, fill=None, outline=None, width=1.4, top_only=False):
        # 方便场景：box 可以是 (x, y, w, h) 之外的 4 元组 (x0,y0,x1,y1)
        if top_only:
            x0, y0, x1, y1 = box
            rr = min(r, (x1 - x0) / 2, (y1 - y0))
            self.d.rounded_rectangle(
                [x0 * self.k, (y0) * self.k, x1 * self.k, (y0 + rr * 2) * self.k],
                radius=rr * self.k,
                fill=fill,
                outline=None,
            )
            self.d.rectangle(
                [x0 * self.k, (y0 + rr) * self.k, x1 * self.k, y1 * self.k], fill=fill
            )
            if outline is not None:
                self.d.rounded_rectangle(
                    self._box(box), radius=rr * self.k, outline=outline, width=int(width * self.k)
                )
            return
        self.d.rounded_rectangle(
            self._box(box),
            radius=r * self.k,
            fill=fill,
            outline=outline,
            width=max(1, int(round(width * self.k))),
        )

    def rect(self, box, fill=None, outline=None, width=1.4):
        self.d.rectangle(
            self._box(box), fill=fill, outline=outline, width=max(1, int(round(width * self.k)))
        )

    # -- 线 ---------------------------------------------------------
    def line(self, p0, p1, color, width=1.6, dash=None):
        if dash:
            self.dashed_line(p0, p1, color, width, dash)
            return
        self.d.line([self._p(p0), self._p(p1)], fill=color, width=max(1, int(round(width * self.k))))

    def dashed_line(self, p0, p1, color, width=1.4, dash=(3.0, 2.5)):
        x0, y0 = p0
        x1, y1 = p1
        dist = math.hypot(x1 - x0, y1 - y0)
        if dist <= 0:
            return
        ux, uy = (x1 - x0) / dist, (y1 - y0) / dist
        on, off = dash
        pos = 0.0
        while pos < dist:
            end = min(pos + on, dist)
            self.d.line(
                [self._p((x0 + ux * pos, y0 + uy * pos)), self._p((x0 + ux * end, y0 + uy * end))],
                fill=color,
                width=max(1, int(round(width * self.k))),
            )
            pos = end + off

    def polyline(self, pts, color, width=2.0, dash=None, joint="curve"):
        if len(pts) < 2:
            return
        if dash:
            for a, b in zip(pts[:-1], pts[1:]):
                self.dashed_line(a, b, color, width, dash)
            return
        self.d.line(
            [self._p(p) for p in pts],
            fill=color,
            width=max(1, int(round(width * self.k))),
            joint=joint,
        )

    def arrow(self, p0, p1, color, width=1.8, head=6.0):
        """带三角箭头的直线（head 为箭头长度）。"""
        x0, y0 = p0
        x1, y1 = p1
        dx, dy = x1 - x0, y1 - y0
        dist = math.hypot(dx, dy)
        if dist < 0.5:
            return
        ux, uy = dx / dist, dy / dist
        head = min(head, dist * 0.9)
        bx, by = x1 - ux * head, y1 - uy * head
        self.d.line([self._p(p0), self._p((bx, by))], fill=color, width=max(1, int(round(width * self.k))))
        hw = head * 0.55
        px, py = -uy, ux
        tri = [(x1, y1), (bx + px * hw, by + py * hw), (bx - px * hw, by - py * hw)]
        self.d.polygon([self._p(p) for p in tri], fill=color)

    def arc(self, box, start, end, color, width=1.6):
        self.d.arc(self._box(box), start, end, fill=color, width=max(1, int(round(width * self.k))))

    # -- 面 ---------------------------------------------------------
    def polygon(self, pts, fill=None, outline=None, width=1.4):
        self.d.polygon(
            [self._p(p) for p in pts],
            fill=fill,
            outline=outline,
        )
        if outline is not None and width:
            self.d.line(
                [self._p(p) for p in pts] + [self._p(pts[0])],
                fill=outline,
                width=max(1, int(round(width * self.k))),
            )

    def circle(self, center, r, fill=None, outline=None, width=1.4):
        box = (center[0] - r, center[1] - r, center[0] + r, center[1] + r)
        self.d.ellipse(self._box(box), fill=fill, outline=outline, width=max(1, int(round(width * self.k))))

    def ellipse(self, box, fill=None, outline=None, width=1.4):
        self.d.ellipse(self._box(box), fill=fill, outline=outline, width=max(1, int(round(width * self.k))))

    def dots(self, pts, r=2.2, fill=None, outline=None, width=1.2):
        for p in pts:
            self.circle(p, r, fill=fill, outline=outline, width=width)

    # -- 文字（只用于数字/符号等中性文本）-----------------------------
    def text(self, pos, s, color, size=9, anchor="lm"):
        font = _FONT_SIZE_CACHE.get(size)
        if font is None:
            font = ImageFont.load_default(size=int(size * self.k))
            _FONT_SIZE_CACHE[size] = font
        self.d.text(self._p(pos), s, font=font, fill=color, anchor=anchor)

    # -- 输出 -------------------------------------------------------
    def image(self) -> Image.Image:
        """缩放到输出倍率（2x），返回透明底 RGBA 图。"""
        target = (int(self.w * OUTPUT), int(self.h * OUTPUT))
        return self.img.resize(target, Image.LANCZOS)


def _load_default(size: int):
    return ImageFont.load_default(size=size)


# ---------------------------------------------------------------- 原语的模块级别名
#
# 场景里既可以写 ``c.rrect(...)``（Canvas 方法），也可以写 ``cv.rrect(c, ...)``（模块函数），
# 两种风格等价；组合图元一律是模块函数，为保持一致这里也提供模块级别名。


def _method_alias(name: str):
    """把 Canvas 的方法暴露成 ``cv.<name>(c, ...)`` 形式的模块函数。"""

    def wrapper(*args, **kwargs):
        if args and isinstance(args[0], Canvas):
            return getattr(args[0], name)(*args[1:], **kwargs)
        raise TypeError(
            f"cv.{name} 的第一个参数必须是 Canvas（cv.{name}(c, ...)）；"
            f"如果 c 就是 Canvas，请直接写 c.{name}(...)"
        )

    wrapper.__name__ = name
    return wrapper


rrect = _method_alias("rrect")
rect = _method_alias("rect")
line = _method_alias("line")
dashed_line = _method_alias("dashed_line")
polyline = _method_alias("polyline")
arrow = _method_alias("arrow")
arc = _method_alias("arc")
polygon = _method_alias("polygon")
circle = _method_alias("circle")
ellipse = _method_alias("ellipse")
dots = _method_alias("dots")
text = _method_alias("text")


# ---------------------------------------------------------------- 复合图元：通用


def badge(c: Canvas, center, r, kind="plus", color=None, fill=None):
    """圆形语义角标：plus / minus / check / cross / lock / dot。"""
    color = color or c.theme.accent
    fill = fill if fill is not None else with_alpha(color, 46)
    c.circle(center, r, fill=fill, outline=color, width=1.6)
    s = r * 0.62
    if kind == "plus":
        c.line((center[0] - s, center[1]), (center[0] + s, center[1]), color, width=2.0)
        c.line((center[0], center[1] - s), (center[0], center[1] + s), color, width=2.0)
    elif kind == "minus":
        c.line((center[0] - s, center[1]), (center[0] + s, center[1]), color, width=2.0)
    elif kind == "check":
        c.polyline(
            [
                (center[0] - s, center[1]),
                (center[0] - s * 0.25, center[1] + s * 0.7),
                (center[0] + s, center[1] - s * 0.7),
            ],
            color,
            width=2.0,
        )
    elif kind == "cross":
        c.line((center[0] - s, center[1] - s), (center[0] + s, center[1] + s), color, width=2.0)
        c.line((center[0] - s, center[1] + s), (center[0] + s, center[1] - s), color, width=2.0)
    elif kind == "lock":
        body = (center[0] - s * 0.8, center[1] - s * 0.1, center[0] + s * 0.8, center[1] + s)
        c.rrect(body, r=1.6, fill=color)
        c.arc((center[0] - s * 0.55, center[1] - s * 1.1, center[0] + s * 0.55, center[1] + s * 0.35), 180, 360, color, 1.8)
    elif kind == "dot":
        c.circle(center, s * 0.55, fill=color)


def arrow_badge(c: Canvas, start, end, color=None, width=1.8, head=6.0):
    """语义箭头（默认主题主蓝）。"""
    c.arrow(start, end, color or c.theme.accent, width=width, head=head)


def bracket(c: Canvas, p0, p1, color, width=1.4, tick=4.0):
    """括号/花括号状的「作用于这一段」标记：竖线 + 两端小横线。"""
    c.line(p0, p1, color, width=width)
    sign = 1 if p1[0] >= p0[0] else -1
    c.line((p0[0] - tick * sign * 0.2, p0[1]), (p0[0] + tick, p0[1]), color, width)
    c.line((p1[0] - tick * sign * 0.2, p1[1]), (p1[0] + tick, p1[1]), color, width)


def chevron(c: Canvas, center, direction="down", size=5.0, color=None, width=1.8):
    color = color or c.theme.neutral
    dx, dy = {
        "down": (size, size * 0.7),
        "up": (size, -size * 0.7),
        "left": (-size * 0.7, size),
        "right": (size * 0.7, size),
    }[direction]
    if direction in ("down", "up"):
        pts = [
            (center[0] - dx, center[1] - dy * 0.5),
            (center[0], center[1] + dy * 0.5),
            (center[0] + dx, center[1] - dy * 0.5),
        ]
    else:
        pts = [
            (center[0] - dx * 0.5, center[1] - dy),
            (center[0] + dx * 0.5, center[1]),
            (center[0] - dx * 0.5, center[1] + dy),
        ]
    c.polyline(pts, color, width=width)


# ---------------------------------------------------------------- 复合图元：表格


def table_grid(
    c: Canvas,
    box,
    cols=4,
    rows=4,
    header=True,
    col_fracs=None,
    row_heights=None,
    cell_fill=None,
    border=None,
    header_fill=None,
    radius=4.0,
):
    """画一个表格示意图，返回几何信息字典。

    row_heights 给定时按显式行高绘制（用于插入/删除行的过渡帧），
    否则按 rows 均分（header=True 时第一行是表头）。

    返回:
        {
          'box': (x0,y0,x1,y1),
          'col_x': [x0..x1] 列边界,
          'row_y': [y0..y1] 行边界（header=True 时 row_y[0]..row_y[1] 是表头）,
          'cells': 二维列表 cell 的 (x0,y0,x1,y1),
          'header_y': (y0, y1) 表头区域或 None,
          'row_h': 行高, 'col_w': 列宽列表,
        }
    """
    t = c.theme
    x0, y0, x1, y1 = box
    col_fracs = col_fracs or [1.0] * cols
    total = float(sum(col_fracs))
    col_w = [(x1 - x0) * f / total for f in col_fracs]
    col_x = [x0]
    for w in col_w:
        col_x.append(col_x[-1] + w)

    if row_heights:
        row_y = [y0]
        for hv in row_heights:
            row_y.append(row_y[-1] + hv)
        body_h = sum(row_heights[1:]) if header else sum(row_heights)
        hh = (sum(row_heights[1:]) / max(1, len(row_heights) - 1)) if header else (
            sum(row_heights) / max(1, len(row_heights))
        )
        y1 = row_y[-1]
    else:
        hh = (y1 - y0) / rows
        row_y = [y0 + i * hh for i in range(rows + 1)]
        body_h = y1 - y0

    border = border if border is not None else with_alpha(t.grid, 150)
    cell_fill = cell_fill if cell_fill is not None else (t.surface if not t.dark else (255, 255, 255, 16))
    header_fill = header_fill if header_fill is not None else with_alpha(t.soft, 210)

    c.rrect((x0, y0, x1, y1), r=radius, fill=cell_fill, outline=border, width=1.4)
    if header:
        c.rrect((x0, y0, x1, row_y[1]), r=radius, fill=header_fill, top_only=True)
        c.line((x0, row_y[1]), (x1, row_y[1]), border, 1.2)

    # 网格线
    for xv in col_x[1:-1]:
        c.line((xv, row_y[1] if header else y0), (xv, y1), border, 1.0)
    start = 2 if header else 1
    for yv in row_y[start:-1]:
        c.line((x0, yv), (x1, yv), border, 1.0)

    cells = []
    for r in range(len(row_y) - 1):
        row = []
        for cidx in range(len(col_x) - 1):
            row.append((col_x[cidx], row_y[r], col_x[cidx + 1], row_y[r + 1]))
        cells.append(row)
    return {
        "box": (x0, y0, x1, y1),
        "col_x": col_x,
        "col_w": col_w,
        "row_y": row_y,
        "row_h": hh,
        "cells": cells,
        "header": header,
        "header_y": (row_y[0], row_y[1]) if header else None,
        "col_fracs": col_fracs,
    }


def fill_marks(c: Canvas, g, color=None, skip_rows=(), alpha=185, header=True):
    """给表格的每个数据单元格画内容占位线（表头用更短更粗的线）。"""
    color = color or with_alpha(c.theme.ink, alpha)
    for ridx, row in enumerate(g["cells"]):
        if (header and ridx == 0) or ridx in skip_rows:
            continue
        for cidx, box in enumerate(row):
            bx0, by0, bx1, by1 = box
            w = bx1 - bx0
            h = by1 - by0
            if h < 5:
                continue
            cy = (by0 + by1) / 2
            frac = (0.58, 0.44, 0.66, 0.5)[(ridx * 7 + cidx * 3) % 4]
            length = w * frac
            c.line((bx0 + w * 0.17, cy), (bx0 + w * 0.17 + length, cy), color, 1.9)
    if header:
        for box in g["cells"][0]:
            bx0, by0, bx1, by1 = box
            w = bx1 - bx0
            cy = (by0 + by1) / 2
            c.line(
                (bx0 + w * 0.2, cy),
                (bx0 + w * 0.72, cy),
                with_alpha(c.theme.ink, 220),
                2.3,
            )


def cell_selection(c: Canvas, boxes, color=None, alpha=60, outline_alpha=210, width=1.6):
    """高亮一组单元格（选择/目标区域）。"""
    color = color or c.theme.accent
    for box in boxes:
        c.rect(box, fill=with_alpha(color, alpha), outline=None)
    if outline_alpha:
        xs = [b[0] for b in boxes] + [b[2] for b in boxes]
        ys = [b[1] for b in boxes] + [b[3] for b in boxes]
        c.rect(
            (min(xs), min(ys), max(xs), max(ys)),
            fill=None,
            outline=with_alpha(color, outline_alpha),
            width=width,
        )


def content_marks(c: Canvas, boxes, color=None, width=2.0, alpha=200, rows=None, seed=0):
    """在单元格里画「内容」占位横线（代替会破坏 i18n 的文字）。"""
    color = color or with_alpha(c.theme.ink, alpha)
    rows = rows or 1
    for idx, box in enumerate(boxes):
        bx0, by0, bx1, by1 = box
        w = bx1 - bx0
        h = by1 - by0
        cnt = rows if isinstance(rows, int) else rows[idx]
        for i in range(cnt):
            cy = by0 + h * (i + 1) / (cnt + 1.0)
            length = w * (0.62 if i % 2 == 0 else 0.45)
            left = bx0 + w * 0.18
            c.line((left, cy), (left + length, cy), color, width)


# ---------------------------------------------------------------- 复合图元：图表


def chart_frame(c: Canvas, box, grid=True, grid_x=4, grid_y=3, axis_color=None, fill=None):
    """画坐标轴框 + 可选网格，返回绘图区（去掉轴标签留白后的区域）。"""
    t = c.theme
    x0, y0, x1, y1 = box
    axis_color = axis_color or with_alpha(t.neutral, 220)
    if fill is not None:
        c.rect(box, fill=fill)
    # 轴线
    c.line((x0, y1), (x1, y1), axis_color, 1.6)
    c.line((x0, y0), (x0, y1), axis_color, 1.6)
    if grid:
        for i in range(1, grid_x):
            xv = x0 + (x1 - x0) * i / grid_x
            c.line((xv, y0), (xv, y1), with_alpha(t.grid, 90), 1.0)
        for i in range(1, grid_y + 1):
            yv = y0 + (y1 - y0) * i / (grid_y + 1)
            c.line((x0, yv), (x1, yv), with_alpha(t.grid, 90), 1.0)
    # 刻度
    for i in range(0, grid_x + 1):
        xv = x0 + (x1 - x0) * i / grid_x
        c.line((xv, y1), (xv, y1 + 3), axis_color, 1.2)
    return {"plot": (x0, y0, x1, y1), "x0": x0, "y0": y0, "x1": x1, "y1": y1}


def norm_points(plot, values, x_values=None, y_range=None, x_range=None):
    """把数据点映射到绘图区坐标。"""
    x0, y0, x1, y1 = plot
    n = len(values)
    if y_range is None:
        vmin, vmax = min(values), max(values)
        if vmax == vmin:
            vmax = vmin + 1
        y_range = (vmin, vmax)
    if x_range is None:
        x_range = (0.0, 1.0)
    out = []
    for i, v in enumerate(values):
        fx = (x_values[i] if x_values else i / max(1, n - 1))
        fx = (fx - x_range[0]) / max(1e-9, (x_range[1] - x_range[0]))
        fy = (v - y_range[0]) / max(1e-9, (y_range[1] - y_range[0]))
        out.append((x0 + (x1 - x0) * fx, y1 - (y1 - y0) * fy))
    return out


def curve(c: Canvas, pts, color, width=2.2, dash=None):
    c.polyline(pts, color, width=width, dash=dash)


def scatter(c: Canvas, pts, color, r=2.2, alpha=255):
    c.dots(pts, r=r, fill=with_alpha(color, alpha))


def bars(c: Canvas, plot, heights, color, gap=0.28, colors=None, radius=2.0):
    """在绘图区内画一组柱状；heights 为 0..1 的归一化高度。"""
    x0, y0, x1, y1 = plot
    n = len(heights)
    slot = (x1 - x0) / max(1, n)
    bw = slot * (1 - gap)
    for i, hv in enumerate(heights):
        bx0 = x0 + slot * i + (slot - bw) / 2
        bh = (y1 - y0) * hv
        col = colors[i] if colors else color
        c.rrect((bx0, y1 - bh, bx0 + bw, y1), r=min(radius, bw / 2), fill=col)


def hbars(c: Canvas, plot, widths, color, gap=0.3, radius=2.0, colors=None):
    x0, y0, x1, y1 = plot
    n = len(widths)
    slot = (y1 - y0) / max(1, n)
    bh = slot * (1 - gap)
    for i, hv in enumerate(widths):
        by0 = y0 + slot * i + (slot - bh) / 2
        bw = (x1 - x0) * hv
        col = colors[i] if colors else color
        c.rrect((x0, by0, x0 + bw, by0 + bh), r=min(radius, bh / 2), fill=col)


def box_glyph(c: Canvas, box, color=None, whisker=None, fill_alpha=60):
    """箱线图符号：箱体 + 中位线 + 须。"""
    t = c.theme
    color = color or t.accent
    x0, y0, x1, y1 = box
    cx = (x0 + x1) / 2
    w = (x1 - x0) * 0.55
    whisker = whisker or (y1 - y0) * 0.18
    # 须线
    c.line((cx, y0), (cx, y0 + whisker), with_alpha(color, 220), 1.4)
    c.line((cx, y1 - whisker), (cx, y1), with_alpha(color, 220), 1.4)
    # 须端帽
    for yy in (y0 + whisker, y1 - whisker):
        c.line((cx - w * 0.35, yy), (cx + w * 0.35, yy), with_alpha(color, 220), 1.4)
    body = (cx - w / 2, y0 + whisker, cx + w / 2, y1 - whisker)
    c.rrect(body, r=1.6, fill=with_alpha(color, fill_alpha), outline=color, width=1.4)
    # 中位线
    mid = (body[1] + body[3]) / 2
    c.line((body[0], mid), (body[2], mid), color, 1.8)


def heat_matrix(c: Canvas, box, matrix, low_color=None, high_color=None, gap=1.0, radius=1.2):
    """热度矩阵（热力图/KDE2D 场景用）。matrix 为 0..1 的二维数组。"""
    t = c.theme
    low_color = low_color or with_alpha(t.soft, 60)
    high_color = high_color or t.accent
    x0, y0, x1, y1 = box
    rows = len(matrix)
    cols = len(matrix[0])
    cw = (x1 - x0) / cols
    ch = (y1 - y0) / rows
    for r in range(rows):
        for k in range(cols):
            v = matrix[r][k]
            col = mix(low_color, high_color, v)
            c.rect(
                (x0 + k * cw + gap / 2, y0 + r * ch + gap / 2, x0 + (k + 1) * cw - gap / 2, y0 + (r + 1) * ch - gap / 2),
                fill=col,
            )


def crosshair(c: Canvas, plot, pos, color=None, dash=(3.0, 2.5), width=1.2):
    """十字标记：贯穿绘图区的水平/垂直虚线。"""
    color = color or with_alpha(c.theme.danger, 230)
    x0, y0, x1, y1 = plot
    c.line((x0, pos[1]), (x1, pos[1]), color, width, dash=dash)
    c.line((pos[0], y0), (pos[0], y1), color, width, dash=dash)
    c.circle(pos, 2.6, fill=color, outline=c.theme.surface, width=1.0)


def tip_box(c: Canvas, pos, lines=2, width=44, color=None, fill=None, anchor="right"):
    """拾取提示小卡片（浮在光标旁）。lines 用占位横线表示。"""
    t = c.theme
    color = color or t.ink
    fill = fill if fill is not None else (t.surface if not t.dark else (30, 40, 52, 235))
    h = 12 + lines * 6
    if anchor == "right":
        box = (pos[0] + 4, pos[1] - h - 2, pos[0] + 4 + width, pos[1] - 2)
    else:
        box = (pos[0] - width - 4, pos[1] - h - 2, pos[0] - 4, pos[1] - 2)
    c.rrect(box, r=3.0, fill=fill, outline=with_alpha(t.neutral, 140), width=1.2)
    for i in range(lines):
        yv = box[1] + 4 + i * 6
        c.line((box[0] + 4, yv), (box[0] + 4 + width * (0.55 if i == 0 else 0.4), yv), with_alpha(color, 210), 1.6)
    return box


# ---------------------------------------------------------------- 复合图元：文件与文件夹


def folder(c: Canvas, box, color=None, fill=None, flap=True):
    t = c.theme
    color = color or t.warn
    fill = fill if fill is not None else with_alpha(color, 60)
    x0, y0, x1, y1 = box
    if flap:
        tab = (x0, y0, x0 + (x1 - x0) * 0.45, y0 + (y1 - y0) * 0.16)
        c.rrect((x0, y0, x0 + (x1 - x0) * 0.5, y0 + (y1 - y0) * 0.2), r=1.6, fill=fill, outline=color, width=1.3)
        c.d.line([], fill=None)
    body = (x0, y0 + (y1 - y0) * 0.12, x1, y1)
    c.rrect(body, r=2.2, fill=fill, outline=color, width=1.4)


def file_glyph(c: Canvas, box, color=None, fill=None, fold=True):
    t = c.theme
    color = color or t.accent_dk
    fill = fill if fill is not None else (t.surface if not t.dark else (255, 255, 255, 22))
    x0, y0, x1, y1 = box
    cut = (y1 - y0) * 0.28
    pts = [(x0, y0), (x1 - cut, y0), (x1, y0 + cut), (x1, y1), (x0, y1)]
    c.polygon(pts, fill=fill, outline=color, width=1.4)
    if fold:
        c.polyline([(x1 - cut, y0), (x1 - cut, y0 + cut), (x1, y0 + cut)], color, 1.2)


# ---------------------------------------------------------------- 复合图元：工作流


def wf_node(c: Canvas, box, color=None, selected=False, fill=None, ports=True, port_r=1.8):
    t = c.theme
    color = color or t.accent
    fill = fill if fill is not None else (t.surface if not t.dark else (255, 255, 255, 18))
    c.rrect(box, r=3.0, fill=fill, outline=color, width=2.0 if selected else 1.4)
    if selected:
        c.rrect(
            (box[0] - 2, box[1] - 2, box[2] + 2, box[3] + 2),
            r=4.0,
            fill=None,
            outline=with_alpha(color, 120),
            width=1.0,
        )
    # 内部两行占位内容
    inner_x = box[0] + (box[2] - box[0]) * 0.16
    w = (box[2] - box[0]) * 0.62
    h = box[3] - box[1]
    c.line((inner_x, box[1] + h * 0.36), (inner_x + w, box[1] + h * 0.36), with_alpha(t.ink, 190), 1.6)
    c.line((inner_x, box[1] + h * 0.62), (inner_x + w * 0.66, box[1] + h * 0.62), with_alpha(t.faint, 170), 1.2)
    if ports:
        cy = (box[1] + box[3]) / 2
        c.circle((box[0], cy), port_r, fill=t.surface, outline=color, width=1.2)
        c.circle((box[2], cy), port_r, fill=t.surface, outline=color, width=1.2)
        c.circle(((box[0] + box[2]) / 2, box[1]), port_r, fill=t.surface, outline=color, width=1.2)
        c.circle(((box[0] + box[2]) / 2, box[3]), port_r, fill=t.surface, outline=color, width=1.2)
    return box


def wf_link(c: Canvas, p0, p1, color=None, width=1.8, dashed=False, arrow=True):
    t = c.theme
    color = color or t.accent_dk
    mid_x = (p0[0] + p1[0]) / 2
    pts = [p0, (mid_x, p0[1]), (mid_x, p1[1]), p1]
    if arrow:
        c.polyline(pts[:-1] + [(p1[0] - 0.5, p1[1])], color, width=width, dash=(3.0, 2.6) if dashed else None)
        c.arrow((p1[0] - 6, p1[1]), p1, color, width=width, head=4.5)
    else:
        c.polyline(pts, color, width=width, dash=(3.0, 2.6) if dashed else None)


def photo_frame(c: Canvas, box, tint=None, radius=3.0):
    """背景图片示意框（占位「照片」：渐变 + 山形，避免任何文字）。"""
    t = c.theme
    tint = tint or t.soft
    x0, y0, x1, y1 = box
    c.rrect(box, r=radius, fill=with_alpha(tint, 90), outline=with_alpha(t.faint, 200), width=1.3)
    # 山
    h = y1 - y0
    w = x1 - x0
    c.polygon(
        [(x0 + w * 0.08, y1), (x0 + w * 0.42, y0 + h * 0.42), (x0 + w * 0.68, y1)],
        fill=with_alpha(t.neutral, 90),
    )
    c.polygon(
        [(x0 + w * 0.46, y1), (x0 + w * 0.72, y0 + h * 0.55), (x0 + w * 0.95, y1)],
        fill=with_alpha(t.neutral, 60),
    )
    c.circle((x0 + w * 0.78, y0 + h * 0.3), min(w, h) * 0.12, fill=with_alpha(t.warn, 190))


def figure_window(c: Canvas, box, radius=3.0, title_bar=True, gutter=0):
    """绘图窗口（figure）示意：外框 + 标题栏，返回内容区。"""
    t = c.theme
    c.rrect(box, r=radius, fill=with_alpha(t.surface if not t.dark else (255, 255, 255, 14), 235), outline=with_alpha(t.neutral, 190), width=1.3)
    if not title_bar:
        return box
    x0, y0, x1, y1 = box
    th = 9.0
    c.rrect((x0, y0, x1, y0 + th), r=radius, fill=with_alpha(t.soft, 150), top_only=True)
    for i, col in enumerate((t.danger, t.warn, t.success)):
        c.circle((x0 + 5 + i * 5.5, y0 + th / 2), 1.6, fill=with_alpha(col, 220))
    return (x0 + gutter, y0 + th, x1 - gutter, y1 - gutter)


def subplot(c: Canvas, box, series_color=None, kind="line", dashed_axes=True, samples=None):
    """子图示意：坐标轴 + 一条数据表示（line/scatter/bar/box）。"""
    t = c.theme
    series_color = series_color or t.accent
    frame = chart_frame(c, box, grid=False)
    plot = frame["plot"]
    x0, y0, x1, y1 = plot
    if kind == "line":
        pts = []
        for i in range(9):
            fx = i / 8
            fy = 0.5 + 0.32 * math.sin(fx * 3.0 + 0.4) + 0.06 * math.cos(fx * 7.0)
            pts.append((x0 + (x1 - x0) * fx, y0 + (y1 - y0) * (1 - fy)))
        c.polyline(pts, series_color, 2.0)
    elif kind == "bar":
        bars(c, plot, [0.35, 0.62, 0.5, 0.8, 0.45], with_alpha(series_color, 230))
    elif kind == "scatter":
        pts = []
        for i in range(12):
            fx = ((i * 37) % 100) / 100.0
            fy = 0.15 + 0.7 * (((i * 53) % 100) / 100.0)
            pts.append((x0 + (x1 - x0) * fx, y0 + (y1 - y0) * (1 - fy)))
        scatter(c, pts, series_color, r=1.9)
    elif kind == "box":
        box_glyph(c, (x0 + (x1 - x0) * 0.2, y0 + 4, x0 + (x1 - x0) * 0.5, y1 - 4), series_color)
        box_glyph(c, (x0 + (x1 - x0) * 0.55, y0 + 10, x0 + (x1 - x0) * 0.85, y1 - 8), c.theme.cyan)
    return frame


# ---------------------------------------------------------------- 通用小示意


def cursor(c: Canvas, pos, color=None, scale=1.0):
    """鼠标指针（箭头形）。"""
    color = color or c.theme.ink
    x, y = pos
    s = scale
    pts = [(x, y), (x, y + 10 * s), (x + 2.6 * s, y + 7.4 * s), (x + 4.6 * s, y + 11 * s), (x + 6.4 * s, y + 10 * s), (x + 4.4 * s, y + 6.6 * s), (x + 7.6 * s, y + 6.4 * s)]
    c.polygon(pts, fill=color, outline=c.theme.surface, width=1.0)


def plus_minus_marker(c: Canvas, pos, kind="plus", color=None, r=4.4):
    color = color or (c.theme.success if kind == "plus" else c.theme.danger)
    c.circle(pos, r, fill=c.theme.surface, outline=color, width=1.7)
    s = r * 0.52
    c.line((pos[0] - s, pos[1]), (pos[0] + s, pos[1]), color, 1.9)
    if kind == "plus":
        c.line((pos[0], pos[1] - s), (pos[0], pos[1] + s), color, 1.9)


def hand(c: Canvas, pos, color=None, scale=1.0):
    """拖动「手」示意（一个圆 + 三根手指弧，避免写实）。"""
    color = color or c.theme.accent
    s = scale
    c.circle((pos[0], pos[1] + 2 * s), 4.2 * s, fill=with_alpha(color, 70), outline=color, width=1.5)
    for i, dx in enumerate((-2.6, 0.0, 2.6)):
        c.arc(
            (pos[0] + dx * s - 1.6 * s, pos[1] - 6.5 * s, pos[0] + dx * s + 1.6 * s, pos[1] + 0.4 * s),
            200,
            340,
            color,
            1.4,
        )


def zoom_glyph(c: Canvas, center, r=5.0, kind="in", color=None):
    color = color or c.theme.neutral
    c.circle(center, r, fill=None, outline=color, width=1.8)
    c.line((center[0] + r * 0.72, center[1] + r * 0.72), (center[0] + r * 1.5, center[1] + r * 1.5), color, 2.0)
    s = r * 0.5
    c.line((center[0] - s, center[1]), (center[0] + s, center[1]), color, 1.8)
    if kind == "in":
        c.line((center[0], center[1] - s), (center[0], center[1] + s), color, 1.8)


def link_icon(c: Canvas, center, size=6.0, color=None):
    """联动链环示意。"""
    color = color or c.theme.accent_dk
    s = size
    c.rrect((center[0] - s, center[1] - s * 0.5, center[0] + s * 0.1, center[1] + s * 0.5), r=s * 0.45, fill=None, outline=color, width=1.6)
    c.rrect((center[0] - s * 0.1, center[1] - s * 0.5, center[0] + s, center[1] + s * 0.5), r=s * 0.45, fill=None, outline=color, width=1.6)


def grid_pattern(c: Canvas, box, step=10.0, color=None):
    """网格底（工作流画布示意）。"""
    color = color or with_alpha(c.theme.faint, 90)
    x0, y0, x1, y1 = box
    x = x0
    while x <= x1:
        c.line((x, y0), (x, y1), color, 1.0)
        x += step
    y = y0
    while y <= y1:
        c.line((x0, y), (x1, y), color, 1.0)
        y += step


# ---------------------------------------------------------------- 渲染

# 动画槽的「卡片底」：与 DAToolTipStyle::diagramBackground 叠加后的近似色。
# 把每帧压到不透明卡片上，可让 WebP 的 alpha 平面几乎全 255，
# 体积下降到透明底的 1/3 左右（实测 174KB → 49KB），视觉效果与渲染器自己画的槽底一致。
SLOT_BG_LIGHT = (243, 246, 251)
SLOT_BG_DARK = (64, 71, 80)
SLOT_RADIUS = 5.0  # 与 DAToolTipHtmlToolTip 的槽位圆角一致（逻辑像素）


def _flatten(frame: Image.Image, theme: Theme) -> Image.Image:
    """把透明底的场景帧合成到不透明卡片上，并保留圆角。"""
    base = Image.new("RGBA", frame.size, SLOT_BG_DARK if theme.dark else SLOT_BG_LIGHT)
    base.paste(frame, (0, 0), frame)
    mask = Image.new("L", frame.size, 0)
    ImageDraw.Draw(mask).rounded_rectangle(
        [0, 0, frame.size[0] - 1, frame.size[1] - 1],
        radius=int(round(SLOT_RADIUS * OUTPUT)),
        fill=255,
    )
    base.putalpha(mask)
    return base


def render_frames(draw_fn, theme: Theme, frames: int, height: int = LOGICAL_H, width: int = LOGICAL_W):
    """按帧数采样 draw_fn，返回 PIL 帧列表（已缩放到 2x 并压平到卡片底）。"""
    out = []
    for i in range(frames):
        t = i / (frames - 1) if frames > 1 else 1.0
        c = Canvas(theme, width=width, height=height)
        draw_fn(c, t)
        out.append(_flatten(c.image(), theme))
    return out


def save_webp(frames, path: str, duration_ms: int = 40, quality: int = 72, method: int = 4):
    frames[0].save(
        path,
        format="WEBP",
        save_all=True,
        append_images=frames[1:],
        duration=duration_ms,
        loop=0,
        quality=quality,
        method=method,
    )