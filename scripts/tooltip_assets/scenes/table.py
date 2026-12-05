# -*- coding: utf-8 -*-
"""表格操作页的动画场景（SCENES）。

设计约定（与 docs/zh/dev-guide/ui/rich-tooltip.md 一致）：

- **画面里不出现文字**，只用网格/色块/箭头/角标示意；数字符号（#、日历格、小数点）少量使用。
- **统一几何**：一张 5 列 × 4 数据行的表格示意，行高 ``row_heights``、列宽 ``col_fracs``
  都做成随时间插值，避免逐帧手画网格。列宽插值保持「总宽度不变」，行高插值允许表高变化。
- **时间轴三段**：选区高亮 → 动效（撑开/收窄/交换/填充/钉住…）→ 终态。
  终态要单独好看——关闭动画时渲染器只显示最后一帧。
- 色彩只用 ``c.theme.*``，浅色/深色两套都要能读；两侧留白给角标（``X0``/``X1``），
  表下 20px 留给滚动条/方向箭头。

需要的新图元都在本文件末尾写成本地 helper，不改 ``canvas.py``。
"""

from __future__ import annotations

import math

import canvas as cv
from canvas import Canvas

# ---------------------------------------------------------------- 统一几何

X0, X1 = 26.0, 404.0  # 表格示意图左右边界（左侧留 26px 放角标）
Y0 = 14.0  # 表格顶部
HEADER_H = 18.0
ROW_H = 19.0
ROWS = 4
BASE_FRACS = [1.3, 1.0, 1.0, 1.0, 1.0]


# ---------------------------------------------------------------- 小工具


def with_alpha(color, a):
    """颜色 + 透明度（alpha 统一取整，场景里常从曲线算出小数）。"""
    return cv.with_alpha(color, max(0, min(255, int(a))))


def _clamp01(x):
    return max(0.0, min(1.0, x))


def _rnd(r, ci, salt=0):
    """稳定的伪随机 0..1（同一格子每帧一致）。"""
    return ((r * 37 + ci * 17 + salt * 29) % 97) / 96.0


def _lerp(a, b, k):
    return a + (b - a) * k


def _badge_fill(c):
    return c.theme.surface if not c.theme.dark else (32, 42, 54, 238)


def _heights(rows=None, overrides=None, row_h=None):
    """行高列表，0 号是表头。"""
    rows = ROWS if rows is None else rows
    rh = ROW_H if row_h is None else row_h
    out = [HEADER_H] + [rh] * rows
    for idx, hv in (overrides or {}).items():
        out[idx] = hv
    return out


def _grid(c, heights=None, fracs=None, x0=X0, x1=X1, y0=Y0, header=True, **kw):
    heights = list(heights) if heights is not None else _heights()
    fracs = list(fracs) if fracs is not None else list(BASE_FRACS)
    box = (x0, y0, x1, y0 + sum(heights))
    return cv.table_grid(
        c, box, cols=len(fracs), header=header, col_fracs=fracs, row_heights=heights, **kw
    )


def _col_box(g, idx):
    return (g["col_x"][idx], g["row_y"][0], g["col_x"][idx + 1], g["row_y"][-1])


def _col_cells(g, idx, body_only=True):
    start = 1 if body_only else 0
    return [g["cells"][r][idx] for r in range(start, len(g["cells"]))]


def _row_cells(g, idx):
    return list(g["cells"][idx])


def _overlay(c, paint):
    """在一张透明图层上画，再 alpha 合成回画布。

    Pillow 在 RGBA 画布上绘制半透明填充是「替换像素」而不是「混合」，
    所以盖在已有网格/内容之上的淡色选区、半透明角标必须走图层合成，
    否则会把底下的东西擦掉（看起来像一块色斑）。
    """
    layer = Canvas(c.theme, width=c.w, height=c.h)
    paint(layer)
    c.img.alpha_composite(layer.img)


def _sel(c, boxes, color, alpha=50, outline=200, width=1.6):
    """一层选区高亮（透明度按 0..255 传进来更省事）。"""
    if not boxes:
        return
    a = int(max(0, min(255, alpha)))
    o = int(max(0, min(255, outline)))
    if a <= 0 and o <= 0:
        return

    def paint(layer):
        cv.cell_selection(layer, boxes, color=color, alpha=a, outline_alpha=o, width=width)

    _overlay(c, paint)


def _badge(c, center, r, kind="plus", color=None, fill=None):
    """语义角标（半透明底盘走图层合成，避免在表格上挖洞）。"""

    def paint(layer):
        cv.badge(layer, center, r, kind, color, fill)

    _overlay(c, paint)


def _grow_fracs(base, idx, k):
    """在 idx 处插入一段（k=0 无 → k=1 完整），列宽总和不变。"""
    s = sum(base)
    target = s / (len(base) + 1)
    neww = target * _clamp01(k)
    scale = (s - neww) / s
    return [f * scale for f in base[:idx]] + [neww] + [f * scale for f in base[idx:]]


def _reveal_fracs(base, hidden, k):
    """hidden 里的列从 0 长回原宽（k 由 0→1），其余列等比让位，总宽不变。"""
    s = sum(base)
    hidden_w = sum(base[i] for i in hidden) * _clamp01(k)
    vis_s = sum(f for i, f in enumerate(base) if i not in hidden)
    grow = (s - hidden_w) / max(1e-6, vis_s)
    return [base[i] * _clamp01(k) if i in hidden else base[i] * grow for i in range(len(base))]


# ---------------------------------------------------------------- 单元格内容示意


def _glyph_calendar(c, box, color):
    """小日历图标（日期类型示意）。"""
    x0, y0, x1, y1 = box
    c.rrect(box, r=1.2, fill=None, outline=color, width=1.2)
    c.line((x0 + 1.0, y0 + (y1 - y0) * 0.34), (x1 - 1.0, y0 + (y1 - y0) * 0.34), color, 1.1)
    for i in range(2):
        for j in range(2):
            cx = x0 + (x1 - x0) * (0.34 + 0.34 * j)
            cy = y0 + (y1 - y0) * (0.62 + 0.22 * i)
            c.circle((cx, cy), 0.75, fill=color)


def _glyph_hash(c, center, s, color):
    """# 号（数值类型示意）。"""
    cx, cy = center
    for dx in (-s * 0.42, s * 0.42):
        c.line((cx + dx - s * 0.18, cy - s), (cx + dx + s * 0.18, cy + s), color, 1.3)
    for dy in (-s * 0.42, s * 0.42):
        c.line((cx - s, cy + dy - s * 0.18), (cx + s, cy + dy + s * 0.18), color, 1.3)


def _glyph_quote(c, center, s, color):
    """引号（字符串类型示意）。"""
    cx, cy = center
    for dx in (-s * 0.5, s * 0.35):
        c.line((cx + dx, cy - s * 0.35), (cx + dx - s * 0.3, cy + s * 0.75), color, 1.8)


def _cell_mark(c, box, kind, color, r, ci, width=1.9, value=None, frac=None):
    """单元格内的「内容」占位图元（代替文字）。

    ``frac`` 给定时用它代替「每格随机长度」——填充类场景要让被填的格子与源值长得一模一样。
    """
    bx0, by0, bx1, by1 = box
    w = bx1 - bx0
    h = by1 - by0
    if w < 5.0 or h < 6.0:
        return
    cy = (by0 + by1) / 2
    if kind == "blank":
        c.line((bx0 + w * 0.2, cy), (bx0 + w * 0.42, cy), with_alpha(color, 70), 1.2)
    elif kind == "num":
        # 右对齐：两段 + 小数点，读起来像数字
        seg1 = w * (0.20 + 0.07 * _rnd(r, ci, 1))
        seg2 = w * (0.12 + 0.05 * _rnd(r, ci, 3))
        right = bx1 - w * 0.15
        c.line((right - seg2, cy), (right, cy), color, width + 0.5)
        c.circle((right - seg2 - w * 0.06, cy), 0.95, fill=color)
        c.line((right - seg2 - w * 0.12 - seg1, cy), (right - seg2 - w * 0.12, cy), color, width + 0.5)
    elif kind == "date":
        s = min(w * 0.17, h * 0.24)
        _glyph_calendar(c, (bx0 + w * 0.5 - s, cy - s * 0.9, bx0 + w * 0.5 + s, cy + s * 0.9), color)
    elif kind == "bar":
        v = 0.5 if value is None else max(0.05, min(1.0, value))
        bh = min(5.2, h * 0.44)
        c.rrect(
            (bx0 + w * 0.14, cy - bh / 2, bx0 + w * 0.14 + w * 0.72 * v, cy + bh / 2),
            r=bh / 2,
            fill=with_alpha(color, 215),
        )
    else:  # text
        ln = w * (frac if frac is not None else (0.5 + 0.22 * _rnd(r, ci)))
        c.line((bx0 + w * 0.16, cy), (bx0 + w * 0.16 + ln, cy), color, width)


def _marks(c, g, kind="text", rows=None, skip=(), alpha=190, color=None, cols=None,
           width=1.9, values=None, scale=1.0):
    """给数据行画内容占位。values 用于 kind='bar'（每行一个 0..1 值）。"""
    color = color if color is not None else with_alpha(c.theme.ink, alpha)
    rows = range(1, len(g["cells"])) if rows is None else rows
    cols = range(len(g["cells"][0])) if cols is None else cols
    for r in rows:
        if r in skip:
            continue
        for ci in cols:
            v = None
            if values and kind == "bar" and 1 <= r <= len(values):
                v = values[r - 1]
            if scale < 0.999:
                # 内容跟着列宽一起收放（列宽自适应场景用）
                bx0, by0, bx1, by1 = g["cells"][r][ci]
                shrink = (bx1 - bx0) * (1 - scale) / 2
                _cell_mark(c, (bx0 + shrink, by0, bx1 - shrink, by1), kind, color, r, ci, width, v)
            else:
                _cell_mark(c, g["cells"][r][ci], kind, color, r, ci, width, v)


def _headers(c, g, skip=(), alpha=225, color=None, frac=0.56):
    """表头单元格里的短粗横线（列名示意）。"""
    color = color if color is not None else with_alpha(c.theme.ink, alpha)
    for ci, box in enumerate(g["cells"][0]):
        if ci in skip:
            continue
        bx0, by0, bx1, by1 = box
        w = bx1 - bx0
        cy = (by0 + by1) / 2
        c.line((bx0 + w * 0.16, cy), (bx0 + w * 0.16 + w * frac, cy), color, 2.3)


def _header_mark(c, box, alpha=225, color=None, frac=0.56):
    bx0, by0, bx1, by1 = box
    w = bx1 - bx0
    cy = (by0 + by1) / 2
    color = color if color is not None else with_alpha(c.theme.ink, alpha)
    c.line((bx0 + w * 0.16, cy), (bx0 + w * 0.16 + w * frac, cy), color, 2.3)


# ---------------------------------------------------------------- 角标 / 小图标


def _arrow_badge(c, center, r, direction, color):
    c.circle(center, r, fill=_badge_fill(c), outline=color, width=1.6)
    cv.chevron(c, center, direction, size=r * 0.58, color=color, width=1.9)


def _type_glyph_in_box(c, box, glyph, color, alpha=240):
    """在给定格子（一般是列表头）里画类型符号：# / 引号 / 日历。"""
    bx0, by0, bx1, by1 = box
    cx, cy = (bx0 + bx1) / 2, (by0 + by1) / 2
    s = min((bx1 - bx0) * 0.15, (by1 - by0) * 0.34)
    col = with_alpha(color, alpha)
    if glyph == "hash":
        _glyph_hash(c, (cx, cy), s, col)
    elif glyph == "quote":
        _glyph_quote(c, (cx, cy), s, col)
    elif glyph == "cal":
        _glyph_calendar(c, (cx - s, cy - s * 0.85, cx + s, cy + s * 0.85), col)


def _pencil(c, tip, s, color, alpha=235):
    """小铅笔（重命名示意）：笔身 + 笔尖。tip 为笔尖坐标。"""
    ux, uy = 0.7071, -0.7071  # 朝右上
    px, py = -uy, ux
    body_len = s * 2.6
    tip_len = s * 0.9
    base = (tip[0] - ux * (tip_len + body_len), tip[1] - uy * (tip_len + body_len))
    mid = (tip[0] - ux * tip_len, tip[1] - uy * tip_len)
    col = with_alpha(color, alpha)
    c.polygon(
        [
            (tip[0], tip[1]),
            (mid[0] + px * s * 0.42, mid[1] + py * s * 0.42),
            (base[0] + px * s * 0.42, base[1] + py * s * 0.42),
            (base[0] - px * s * 0.42, base[1] - py * s * 0.42),
            (mid[0] - px * s * 0.42, mid[1] - py * s * 0.42),
        ],
        fill=with_alpha(color, 70),
        outline=col,
        width=1.2,
    )
    c.polygon([(tip[0], tip[1]), (mid[0] + px * s * 0.4, mid[1] + py * s * 0.4), (mid[0] - px * s * 0.4, mid[1] - py * s * 0.4)], fill=with_alpha(color, 230))


def _clipboard(c, box, color, alpha=230, check=0.0):
    """剪贴板（复制列名示意）。"""
    x0, y0, x1, y1 = box
    col = with_alpha(color, alpha)
    c.rrect((x0, y0 + (y1 - y0) * 0.12, x1, y1), r=2.0, fill=with_alpha(color, 34), outline=col, width=1.5)
    c.rrect(
        (x0 + (x1 - x0) * 0.3, y0, x0 + (x1 - x0) * 0.7, y0 + (y1 - y0) * 0.24),
        r=1.0,
        fill=_badge_fill(c),
        outline=col,
        width=1.2,
    )
    for i in range(2):
        yy = y0 + (y1 - y0) * (0.45 + 0.22 * i)
        c.line((x0 + (x1 - x0) * 0.22, yy), (x1 - (x1 - x0) * (0.3 if i else 0.2), yy), col, 1.4)
    if check > 0.02:
        _badge(c, (x1 - 2, y1 - 1), 4.6, "check", c.theme.success)


def _note_flag(c, box, k=1.0, color=None, alpha=250):
    """单元格右上角的批注折角。"""
    if k <= 0.02:
        return
    color = color or c.theme.warn
    x0, y0, x1, y1 = box
    s = 7.4 * _clamp01(k)
    col = with_alpha(color, alpha)

    def paint(layer):
        layer.polygon(
            [(x1 - s, y0), (x1 - s, y0 + s), (x1, y0 + s)],
            fill=with_alpha(color, int(160 * k)),
            outline=col,
            width=1.1,
        )

    _overlay(c, paint)


def _caret(c, pos, h, color, on=True):
    if on:
        c.line((pos[0], pos[1] - h / 2), (pos[0], pos[1] + h / 2), color, 1.7)


def _dbl_arrow_h(c, xa, xb, y, color, width=1.5, head=4.4):
    mid = (xa + xb) / 2
    c.arrow((mid, y), (xb, y), color, width=width, head=head)
    c.arrow((mid, y), (xa, y), color, width=width, head=head)


def _dbl_arrow_v(c, x, ya, yb, color, width=1.5, head=4.4):
    mid = (ya + yb) / 2
    c.arrow((x, mid), (x, yb), color, width=width, head=head)
    c.arrow((x, mid), (x, ya), color, width=width, head=head)


def _chevrons_h(c, x0, x1, y, direction, color, phase=0.0, count=3, step=7.0, size=3.6):
    for i in range(count):
        x = x0 + (x1 - x0) * ((i + phase) / max(1, count))
        cv.chevron(c, (x, y), direction, size=size, color=color, width=1.7)


def _chevrons_v(c, x, y0, y1, direction, color, phase=0.0, count=3, step=7.0, size=3.6):
    for i in range(count):
        y = y0 + (y1 - y0) * ((i + phase) / max(1, count))
        cv.chevron(c, (x, y), direction, size=size, color=color, width=1.7)


def _scrollbar_h(c, x0, x1, y, pos, thumb=0.3, alpha=1.0, color=None):
    if alpha <= 0.02:
        return
    t = c.theme
    col = color or t.accent
    c.rrect((x0, y - 2, x1, y + 2), r=2.0, fill=with_alpha(t.faint, int(60 * alpha)))
    tw = (x1 - x0) * thumb
    tx0 = x0 + (x1 - x0 - tw) * _clamp01(pos)
    c.rrect((tx0, y - 2.4, tx0 + tw, y + 2.4), r=2.2, fill=with_alpha(col, int(190 * alpha)))


def _card(c, box, alpha=1.0, radius=4.0, fill=None, border=None):
    """浮层卡片（对话框/统计卡/管理面板）。alpha 为整体不透明度 0..1。"""
    t = c.theme
    a = _clamp01(alpha)
    base = fill if fill is not None else (t.surface if not t.dark else (28, 36, 46))
    if isinstance(base, str):
        fill_rgba = with_alpha(base, int(248 * a))
    else:
        fill_rgba = (base[0], base[1], base[2], int((base[3] if len(base) == 4 else 255) * a))
    c.rrect(box, r=radius, fill=fill_rgba,
            outline=with_alpha(border or t.neutral, int(175 * a)), width=1.3)


def _checkbox(c, pos, k=1.0, color=None, size=4.0):
    color = color or c.theme.accent
    box = (pos[0] - size, pos[1] - size, pos[0] + size, pos[1] + size)
    fill = with_alpha(c.theme.white, 26) if c.theme.dark else with_alpha(c.theme.white, 220)

    def paint(layer):
        layer.rrect(box, r=1.4, fill=fill, outline=with_alpha(color, 210), width=1.3)
        if k > 0.05:
            layer.polyline(
                [
                    (pos[0] - size * 0.55, pos[1] + size * 0.05),
                    (pos[0] - size * 0.1, pos[1] + size * 0.62),
                    (pos[0] + size * 0.62, pos[1] - size * 0.58),
                ],
                with_alpha(color, int(240 * k)),
                width=1.7,
            )

    _overlay(c, paint)


# ---------------------------------------------------------------- 行与列：插入 / 删除


def insert_row(c: Canvas, t: float):
    """插入行：选中一行 → 它下方裂开一道缝 → 新行撑开，下面的行被推开。"""
    t_sel = cv.sstep(t, 0.0, 0.16)
    k = cv.sstep(t, 0.20, 0.66)
    heights = _heights(5, {3: ROW_H * k})
    g = _grid(c, heights)
    _headers(c, g)
    _marks(c, g, skip=(3,) if k < 0.97 else ())
    # 选中的「当前行」
    _sel(c, _row_cells(g, 2), c.theme.accent,
         alpha=34 * t_sel * (1 - k * 0.85), outline=190 * t_sel * (1 - k * 0.5))
    if k > 0.03:
        box = g["cells"][3]
        _sel(c, box, c.theme.success, alpha=26 + 44 * k, outline=225 * k)
        ymid = (box[0][1] + box[0][3]) / 2
        cv.plus_minus_marker(c, (X0 - 11, ymid), "plus", c.theme.success, r=4.4)
        _chevrons_v(c, X1 + 9, box[0][1] + 2, g["row_y"][-1] - 2, "down",
                    with_alpha(c.theme.accent_dk, int(210 * k)), phase=0.2, count=2)
    if k > 0.9:
        _badge(c, (X0 - 11, (g["cells"][3][0][1] + g["cells"][3][0][3]) / 2), 5.0, "check", c.theme.success)


def insert_row_above(c: Canvas, t: float):
    """向上插入行：选中行上方裂开，新行撑开，选中行被挤下去。"""
    t_sel = cv.sstep(t, 0.0, 0.16)
    k = cv.sstep(t, 0.20, 0.66)
    heights = _heights(5, {2: ROW_H * k})
    g = _grid(c, heights)
    _headers(c, g)
    _marks(c, g, skip=(2,) if k < 0.97 else ())
    _sel(c, _row_cells(g, 3), c.theme.accent,
         alpha=34 * t_sel * (1 - k * 0.85), outline=190 * t_sel * (1 - k * 0.5))
    if k > 0.03:
        box = g["cells"][2]
        _sel(c, box, c.theme.success, alpha=26 + 44 * k, outline=225 * k)
        ymid = (box[0][1] + box[0][3]) / 2
        cv.plus_minus_marker(c, (X0 - 11, ymid), "plus", c.theme.success, r=4.4)
        _chevrons_v(c, X1 + 9, box[0][1] + 1, g["row_y"][-1] - 2, "down",
                    with_alpha(c.theme.accent_dk, int(210 * k)), phase=0.2, count=2)
    if k > 0.9:
        _badge(c, (X0 - 11, (g["cells"][2][0][1] + g["cells"][2][0][3]) / 2), 5.0, "check", c.theme.success)


def insert_column(c: Canvas, t: float):
    """插入列（右侧）：当前列右边裂开一道缝 → 新列长出来，右边的列被推开。"""
    t_sel = cv.sstep(t, 0.0, 0.16)
    k = cv.sstep(t, 0.20, 0.66)
    fracs = _grow_fracs(BASE_FRACS, 3, k)
    g = _grid(c, fracs=fracs)
    _headers(c, g, skip=(3,) if k < 0.97 else ())
    _marks(c, g, cols=[ci for ci in range(6) if not (ci == 3 and k < 0.97)])
    _sel(c, _col_cells(g, 2), c.theme.accent,
         alpha=30 * t_sel * (1 - k * 0.85), outline=180 * t_sel * (1 - k * 0.5))
    if k > 0.03:
        col = _col_cells(g, 3)
        _sel(c, col, c.theme.success, alpha=24 + 40 * k, outline=220 * k)
        cx = (g["col_x"][3] + g["col_x"][4]) / 2
        cv.plus_minus_marker(c, (cx, Y0 - 8), "plus", c.theme.success, r=4.2)
        _chevrons_h(c, X1 + 6, X1 + 20, Y0 + 40, "right",
                    with_alpha(c.theme.accent_dk, int(200 * k)), phase=0.2, count=2)
    if k > 0.9:
        _badge(c, ((g["col_x"][3] + g["col_x"][4]) / 2, Y0 - 8), 5.0, "check", c.theme.success)


def insert_column_left(c: Canvas, t: float):
    """向左插入列：当前列左边裂开一道缝 → 新列长出来，当前列被挤到右边。"""
    t_sel = cv.sstep(t, 0.0, 0.16)
    k = cv.sstep(t, 0.20, 0.66)
    fracs = _grow_fracs(BASE_FRACS, 2, k)
    g = _grid(c, fracs=fracs)
    _headers(c, g, skip=(2,) if k < 0.97 else ())
    _marks(c, g, cols=[ci for ci in range(6) if not (ci == 2 and k < 0.97)])
    _sel(c, _col_cells(g, 3), c.theme.accent,
         alpha=30 * t_sel * (1 - k * 0.85), outline=180 * t_sel * (1 - k * 0.5))
    if k > 0.03:
        col = _col_cells(g, 2)
        _sel(c, col, c.theme.success, alpha=24 + 40 * k, outline=220 * k)
        cx = (g["col_x"][2] + g["col_x"][3]) / 2
        cv.plus_minus_marker(c, (cx, Y0 - 8), "plus", c.theme.success, r=4.2)
        _chevrons_h(c, X1 + 6, X1 + 20, Y0 + 40, "right",
                    with_alpha(c.theme.accent_dk, int(200 * k)), phase=0.2, count=2)
    if k > 0.9:
        _badge(c, ((g["col_x"][2] + g["col_x"][3]) / 2, Y0 - 8), 5.0, "check", c.theme.success)


def remove_row(c: Canvas, t: float):
    """删除行：目标行被红框锁定 → 行高收到 0 → 下面的行上移补位。"""
    t_sel = cv.sstep(t, 0.0, 0.2)
    k = cv.sstep(t, 0.26, 0.72)
    heights = _heights(4, {2: ROW_H * (1 - k)})
    g = _grid(c, heights)
    _headers(c, g)
    _marks(c, g, skip=(2,) if k > 0.16 else ())
    row = g["cells"][2]
    _sel(c, row, c.theme.danger, alpha=(16 + 52 * t_sel) * (1 - k * 0.92),
         outline=230 * t_sel * (1 - k * 0.9))
    if t_sel > 0.4 and k < 0.9:
        cv.plus_minus_marker(c, (X0 - 11, (row[0][1] + row[0][3]) / 2), "minus", c.theme.danger, r=4.4)
    if 0.15 < k < 0.95:
        _chevrons_v(c, X1 + 9, g["row_y"][2] + 2, g["row_y"][-1] - 2, "up",
                    with_alpha(c.theme.accent_dk, int(200 * min(1, k * 1.6))), phase=0.15, count=2)
    if k > 0.95:
        _badge(c, (X1 + 9, Y0 - 7), 5.2, "check", c.theme.success)


def remove_column(c: Canvas, t: float):
    """删除列：目标列被红框锁定 → 列宽收到 0 → 右侧的列左移补位。"""
    t_sel = cv.sstep(t, 0.0, 0.2)
    k = cv.sstep(t, 0.26, 0.72)
    fracs = _reveal_fracs(BASE_FRACS, {2}, 1 - k)
    g = _grid(c, fracs=fracs)
    _headers(c, g, skip=() if k < 0.9 else (2,))
    visible = [ci for ci in range(5) if not (ci == 2 and k > 0.9)]
    _marks(c, g, cols=visible)
    col = _col_cells(g, 2)
    _sel(c, col, c.theme.danger, alpha=(16 + 52 * t_sel) * (1 - k * 0.92),
         outline=230 * t_sel * (1 - k * 0.9))
    if t_sel > 0.4 and k < 0.9:
        cv.plus_minus_marker(c, ((g["col_x"][2] + g["col_x"][3]) / 2, Y0 - 8), "minus", c.theme.danger, r=4.2)
    if k > 0.95:
        _badge(c, (X1 + 9, Y0 - 7), 5.2, "check", c.theme.success)


def merge_columns(c: Canvas, t: float):
    """合并列：两列被框住 → 中间的分隔线消失，两列合成一列（保留左列）。"""
    t_sel = cv.sstep(t, 0.0, 0.2)
    k = cv.sstep(t, 0.24, 0.72)
    fracs = list(BASE_FRACS)
    merged = BASE_FRACS[2] + BASE_FRACS[3]
    fracs[2] = BASE_FRACS[2] + (merged - BASE_FRACS[2]) * k
    fracs[3] = BASE_FRACS[3] * (1 - k)
    g = _grid(c, fracs=fracs)
    _headers(c, g)
    _marks(c, g, cols=[0, 1, 2, 4])
    if t_sel > 0 and k < 0.95:
        pair = [_col_box(g, 2), _col_box(g, 3)]
        _sel(c, pair, c.theme.accent, alpha=30, outline=200 * t_sel)
        cy = (g["row_y"][0] + g["row_y"][-1]) / 2
        mid = (g["col_x"][3] + g["col_x"][4]) / 2
        c.arrow((mid - 11, cy), (mid - 2, cy), with_alpha(c.theme.accent, 220), width=1.6, head=5)
        c.arrow((mid + 11, cy), (mid + 2, cy), with_alpha(c.theme.accent, 220), width=1.6, head=5)
    if k > 0.5:
        _badge(c, ((g["col_x"][2] + g["col_x"][3]) / 2, Y0 - 8), 4.6, "check", c.theme.success)


# ---------------------------------------------------------------- 行与列：列转索引


def change_to_index(c: Canvas, t: float):
    """列转索引：选中一列 → 表格右移让出索引条 → 这一列收窄并搬进左侧标签条。"""
    t_sel = cv.sstep(t, 0.0, 0.18)
    slide = cv.sstep(t, 0.18, 0.62)
    fly = cv.sstep(t, 0.26, 0.78)
    heights = _heights()
    x0 = X0 + 22 * slide
    fracs = _reveal_fracs(BASE_FRACS, {1}, 1 - slide)  # 选中列逐步收窄
    g = _grid(c, heights, fracs=fracs, x0=x0)
    _headers(c, g, skip=(1,) if slide > 0.55 else ())
    _marks(c, g, cols=[0, 2, 3, 4])
    if slide < 0.6:
        _marks(c, g, cols=[1], alpha=190 * (1 - fly))
        _sel(c, _col_cells(g, 1), c.theme.accent,
             alpha=34 * t_sel * (1 - slide), outline=200 * t_sel * (1 - slide * 0.8))
    # 左侧索引条
    t2 = c.theme
    gx0, gx1 = X0, X0 + 18
    if slide > 0.02:
        gutter = (gx0, Y0, gx1, Y0 + sum(heights))
        _sel(c, [gutter], t2.soft, alpha=100 * slide, outline=180 * slide)
        for r in range(1, len(heights)):
            cy = gutter[1] + sum(heights[:r]) + heights[r] / 2
            a = int(205 * _clamp01((fly - 0.1 * r) / 0.5))
            if a > 4:
                c.line((gx0 + 4, cy), (gx0 + 4 + 9, cy), with_alpha(t2.ink, a), 1.8)
        # 索引条表头：短竖线代替列名
        c.line((gx0 + 4, Y0 + HEADER_H / 2 - 3), (gx0 + 4, Y0 + HEADER_H / 2 + 3),
               with_alpha(t2.accent_dk, int(220 * slide)), 1.8)
        c.dashed_line((gx1 + 4, Y0), (gx1 + 4, gutter[3]),
                      with_alpha(t2.accent_dk, int(190 * slide)), 1.2, (3.0, 2.4))
    # 飞行块：从选中列的原始位置搬进索引条
    if 0.03 < fly < 0.99:
        sx, sw = X0 + 93.0, 71.0  # 5 列布局里第 2 列的中心与宽度
        sy = Y0 + HEADER_H + (sum(heights) - HEADER_H) / 2
        tx, tw = (gx0 + gx1) / 2, 18.0
        px = _lerp(sx, tx, cv.ease(fly))
        py = _lerp(sy, Y0 + HEADER_H + (sum(heights) - HEADER_H) / 2, cv.ease(fly)) - math.sin(math.pi * fly) * 9
        w = _lerp(sw * 0.6, tw, cv.ease(fly))
        hh = (sum(heights) - HEADER_H) * 0.7
        a = int(190 * (1 - abs(2 * fly - 1) * 0.85))
        _sel(c, [(px - w / 2, py - hh / 2, px + w / 2, py + hh / 2)],
             c.theme.accent, alpha=a, outline=min(255, a + 55))
    if fly > 0.9:
        _badge(c, ((gx0 + gx1) / 2, Y0 + HEADER_H / 2), 5.0, "check", c.theme.success)


# ---------------------------------------------------------------- 列：重命名 / 复制列名


def rename_column(c: Canvas, t: float):
    """重命名列：表头被框住 → 旧列名淡出、光标闪烁、新列名写进来。"""
    t_sel = cv.sstep(t, 0.0, 0.18)
    old_out = cv.sstep(t, 0.20, 0.44)
    typed = cv.sstep(t, 0.46, 0.82)
    blink = 1.0 if (int(t * 27) // 3) % 2 == 0 else 0.0
    g = _grid(c)
    _marks(c, g)
    _headers(c, g, skip=(2,))
    hdr = g["cells"][0][2]
    _sel(c, [hdr], c.theme.accent, alpha=34 * t_sel, outline=210 * t_sel)
    if old_out < 1:
        _header_mark(c, hdr, alpha=225 * (1 - old_out))
    if typed > 0:
        frac = _lerp(0.12, 0.64, typed)
        _header_mark(c, hdr, alpha=245, color=with_alpha(c.theme.accent, 245), frac=frac)
        bx0, by0, bx1, by1 = hdr
        cx = bx0 + (bx1 - bx0) * (0.16 + frac) + 2.0
        _caret(c, (min(cx, bx1 - 2), (by0 + by1) / 2), (by1 - by0) * 0.52,
               with_alpha(c.theme.accent, 240), typed < 0.99 and blink > 0.5)
        _pencil(c, (bx1 - 4, by0 + 3.5), 2.6, c.theme.accent, alpha=230)
    if typed > 0.95:
        _badge(c, (g["box"][2] + 9, Y0 - 7), 5.2, "check", c.theme.success)


def copy_column_name(c: Canvas, t: float):
    """复制列名：表头被框住 → 列名卡片飞向右上角剪贴板 → 复制完成。"""
    t_sel = cv.sstep(t, 0.0, 0.18)
    fly = cv.sstep(t, 0.22, 0.68)
    done = cv.sstep(t, 0.70, 0.86)
    g = _grid(c, x1=338)
    _marks(c, g)
    _headers(c, g)
    hdr = g["cells"][0][2]
    _sel(c, [hdr], c.theme.accent, alpha=36 * t_sel * (1 - fly * 0.6), outline=215 * t_sel)
    # 剪贴板
    cbox = (372, 26, 400, 58)
    _clipboard(c, cbox, c.theme.accent_dk, alpha=int(120 + 120 * done), check=done)
    # 飞行卡片
    if fly > 0.02:
        bx0, by0, bx1, by1 = hdr
        sx = (bx0 + bx1) / 2
        sy = (by0 + by1) / 2
        tx = (cbox[0] + cbox[2]) / 2
        ty = cbox[3] + 6
        px = _lerp(sx, tx, cv.ease(fly))
        py = _lerp(sy, ty, cv.ease(fly)) - math.sin(math.pi * fly) * 12
        w = bx1 - bx0
        h = by1 - by0
        a = int(230 * min(1.0, fly * 3) * (1 - _clamp01((fly - 0.75) / 0.25)))
        card = (px - w / 2, py - h / 2, px + w / 2, py + h / 2)
        c.rrect(card, r=2.6, fill=with_alpha(c.theme.surface if not c.theme.dark else (40, 52, 66, 240), a),
                outline=with_alpha(c.theme.accent, a), width=1.2)
        c.line((card[0] + w * 0.16, py), (card[0] + w * 0.16 + w * 0.5, py), with_alpha(c.theme.accent, a), 2.2)
        # 复制「重影」
        c.rrect((card[0] + 2.5, card[1] + 2.5, card[2] + 2.5, card[3] + 2.5), r=2.6, fill=None,
                outline=with_alpha(c.theme.accent_dk, int(a * 0.45)), width=1.0)


# ---------------------------------------------------------------- 列：定位最大 / 最小

_EXTREME_VALS = [0.30, 0.94, 0.52, 0.12]
_EXTREME_COL = 3


def _goto_extreme(c: Canvas, t: float, kind: str):
    t_sel = cv.sstep(t, 0.0, 0.16)
    jump = cv.sstep(t, 0.18, 0.66)
    target = 2 if kind == "max" else 4  # 与 _EXTREME_VALS 对应：最大在第 2 行、最小在第 4 行
    g = _grid(c)
    _headers(c, g)
    for r in range(1, 5):
        for ci in range(5):
            if ci == _EXTREME_COL:
                _cell_mark(c, g["cells"][r][ci], "bar", with_alpha(c.theme.ink, 175), r, ci,
                           value=_EXTREME_VALS[r - 1])
            else:
                _cell_mark(c, g["cells"][r][ci], "text", with_alpha(c.theme.ink, 185), r, ci)
    _sel(c, _col_cells(g, _EXTREME_COL), c.theme.accent,
         alpha=22 * t_sel * (1 - jump * 0.7), outline=150 * t_sel * (1 - jump * 0.6))
    # 滚动条 + 目标行
    _scrollbar_h(c, X0, X1, g["row_y"][-1] + 9, (target - 1) / 3.0, thumb=0.32,
                 alpha=_clamp01(jump * 1.4), color=c.theme.accent)
    if jump > 0.02:
        row = _row_cells(g, target)
        _sel(c, row, c.theme.accent, alpha=20 + 44 * jump, outline=225 * jump)
        ymid = (row[0][1] + row[0][3]) / 2
        _arrow_badge(c, (X0 - 12, ymid), 6.0, "up" if kind == "max" else "down", c.theme.accent)
        if jump > 0.85:
            _badge(c, (g["cells"][target][_EXTREME_COL][2] - 3, g["cells"][target][_EXTREME_COL][1] + 3),
                     4.6, "check", c.theme.success)


def goto_max(c: Canvas, t: float):
    """定位最大：列内看长度 → 滚动条跳到最长的那个单元格并高亮。"""
    _goto_extreme(c, t, "max")


def goto_min(c: Canvas, t: float):
    """定位最小：列内看长度 → 滚动条跳到最短的那个单元格并高亮。"""
    _goto_extreme(c, t, "min")


# ---------------------------------------------------------------- 列：描述统计


def describe_column(c: Canvas, t: float):
    """描述统计：选中一列 → 右侧滑出统计卡（箱线图 + 分位数 + 直方图）。"""
    t_sel = cv.sstep(t, 0.0, 0.18)
    slide = cv.sstep(t, 0.16, 0.48)
    draw = cv.sstep(t, 0.42, 0.88)
    g = _grid(c, x1=246, fracs=[1.0, 1.05, 1.0, 1.0])
    _headers(c, g)
    _marks(c, g)
    _sel(c, _col_cells(g, 2), c.theme.accent, alpha=32 * t_sel, outline=205 * t_sel)
    if slide <= 0.01:
        return
    # 卡片
    cx0 = _lerp(436, 258, cv.ease(slide))
    card = (cx0, 12, cx0 + 156, 120)
    _card(c, card, alpha=int(255 * min(1.0, slide * 1.6)))
    # 标题行
    c.line((card[0] + 9, card[1] + 10), (card[0] + 62, card[1] + 10), with_alpha(c.theme.ink, 210), 2.2)
    # 箱线图
    box = (card[0] + 10, card[1] + 20, card[0] + 62, card[1] + 62)
    if draw > 0.05:
        c.rrect(box, r=2.4, fill=with_alpha(c.theme.soft, 45), outline=with_alpha(c.theme.faint, 110), width=1.0)
        cv.box_glyph(c, (box[0] + 8, box[1] + 6, box[0] + 36, box[3] - 6), c.theme.accent,
                     fill_alpha=int(60 * min(1, draw * 2)))
    # 统计占位行（标签 + 值）
    for i, frac in enumerate((0.62, 0.48, 0.72)):
        a = _clamp01((draw - 0.15 * i) / 0.6)
        if a <= 0:
            continue
        yy = card[1] + 26 + i * 12
        c.line((card[0] + 74, yy), (card[0] + 74 + 34, yy), with_alpha(c.theme.faint, int(210 * a)), 1.5)
        c.line((card[0] + 116, yy), (card[0] + 116 + 30 * frac, yy), with_alpha(c.theme.ink, int(220 * a)), 2.0)
    # 直方图
    plot = (card[0] + 10, card[1] + 74, card[2] - 10, card[3] - 10)
    c.line((plot[0], plot[3]), (plot[2], plot[3]), with_alpha(c.theme.faint, 180), 1.2)
    hs = [0.32, 0.55, 0.86, 0.62, 0.38]
    for i, hv in enumerate(hs):
        a = _clamp01((draw - 0.2 - i * 0.06) / 0.35)
        if a <= 0:
            continue
        bw = (plot[2] - plot[0]) / len(hs)
        bx = plot[0] + bw * i + bw * 0.22
        bh = (plot[3] - plot[1]) * hv * a
        c.rrect((bx, plot[3] - bh, bx + bw * 0.56, plot[3]), r=1.4,
                fill=with_alpha(c.theme.series[i % len(c.theme.series)], 210))


# ---------------------------------------------------------------- 列：快速绘图


def quick_plot(c: Canvas, t: float):
    """快速绘图：选中列 → 表内浮窗画出趋势图（折线 + 数据点）。"""
    t_sel = cv.sstep(t, 0.0, 0.18)
    pop = cv.sstep(t, 0.16, 0.42)
    draw = cv.sstep(t, 0.38, 0.92)
    g = _grid(c, x1=246, fracs=[1.0, 1.05, 1.0, 1.0])
    _headers(c, g)
    _marks(c, g)
    _sel(c, _col_cells(g, 2), c.theme.accent, alpha=32 * t_sel, outline=205 * t_sel)
    if pop <= 0.01:
        return
    cx0 = _lerp(436, 256, cv.ease(pop))
    card = (cx0, 8, cx0 + 158, 124)
    inner = cv.figure_window(c, card)
    plot = (inner[0] + 10, inner[1] + 8, inner[2] - 8, inner[3] - 8)
    frame = cv.chart_frame(c, plot, grid=True, grid_x=4, grid_y=2,
                           axis_color=with_alpha(c.theme.faint, 190))
    pts_all = cv.norm_points(frame["plot"], [0.22, 0.42, 0.30, 0.62, 0.50, 0.86, 0.70, 0.95])
    n = max(2, int(round(len(pts_all) * _clamp01(draw))))
    pts = pts_all[:n]
    # 折线画到当前进度
    if len(pts) >= 2:
        cv.curve(c, pts, c.theme.accent, width=2.2)
    if n >= 1:
        cv.scatter(c, pts, c.theme.accent, r=2.0)
    # 进度前端的小光点
    if 0 < draw < 0.99 and pts:
        c.circle(pts[-1], 3.0, fill=with_alpha(c.theme.cyan, 230))


# ---------------------------------------------------------------- 其它结构动作


# ---------------------------------------------------------------- 类型与格式


def _cast_scene(old_kind, new_kind, glyph):
    """列类型转换：列内内容按行错开地「旧样式淡出 → 新样式写入」，列表头换成类型符号。"""

    def draw(c: Canvas, t: float):
        t_sel = cv.sstep(t, 0.0, 0.18)
        out = cv.sstep(t, 0.22, 0.50)
        inn = cv.sstep(t, 0.48, 0.90)
        g = _grid(c)
        _headers(c, g, skip=(2,))
        _marks(c, g, cols=[0, 1, 3, 4])
        for r in range(1, 5):
            a_old = 190 * _clamp01(1 - (out - 0.1 * (r - 1)) / 0.55)
            if a_old > 3:
                _cell_mark(c, g["cells"][r][2], old_kind, with_alpha(c.theme.ink, int(a_old)), r, 2)
            a_new = _clamp01((inn - 0.1 * (r - 1)) / 0.55)
            if a_new > 0.03:
                _cell_mark(c, g["cells"][r][2], new_kind, with_alpha(c.theme.ink, int(205 * a_new)), r, 2)
        _sel(c, _col_cells(g, 2), c.theme.accent, alpha=26 * t_sel, outline=195 * t_sel)
        _type_glyph_in_box(c, g["cells"][0][2], glyph, c.theme.accent, alpha=int(240 * t_sel))
        if inn > 0.92:
            _badge(c, (X1 + 9, Y0 - 7), 5.2, "check", c.theme.success)

    return draw


cast_to_num = _cast_scene("text", "num", "hash")
cast_to_string = _cast_scene("num", "text", "quote")
cast_to_datetime = _cast_scene("text", "date", "cal")


def format_cells(c: Canvas, t: float):
    """设置单元格格式：选中列 → 弹出格式对话框（选中一项并确定）→ 列内按新格式重排。"""
    t_sel = cv.sstep(t, 0.0, 0.16)
    card_in = cv.sstep(t, 0.12, 0.38)
    card_out = cv.sstep(t, 0.58, 0.74)
    apply_k = cv.sstep(t, 0.64, 0.94)
    g = _grid(c)
    _headers(c, g)
    _marks(c, g, cols=[0, 1, 3, 4])
    for r in range(1, 5):
        a_old = 190 * (1 - _clamp01((apply_k - 0.1 * (r - 1)) / 0.6))
        if a_old > 3:
            _cell_mark(c, g["cells"][r][2], "text", with_alpha(c.theme.ink, int(a_old)), r, 2)
        a_new = _clamp01((apply_k - 0.1 * (r - 1)) / 0.6)
        if a_new > 0.03:
            _cell_mark(c, g["cells"][r][2], "num", with_alpha(c.theme.ink, int(205 * a_new)), r, 2)
    _sel(c, _col_cells(g, 2), c.theme.accent, alpha=30 * t_sel, outline=205 * t_sel)
    _type_glyph_in_box(c, g["cells"][0][2], "hash", c.theme.accent, alpha=int(240 * apply_k))
    if card_in > 0.02 and card_out < 0.99:
        a = min(card_in, 1 - card_out)
        yoff = (1 - card_in) * 14 - card_out * 10
        card = (236, 20 + yoff, 404, 104 + yoff)
        _card(c, card, alpha=a)
        c.line((card[0] + 10, card[1] + 12), (card[0] + 54, card[1] + 12), with_alpha(c.theme.ink, int(220 * a)), 2.2)
        for i in range(3):
            ry = card[1] + 30 + i * 16
            chosen = i == 1
            if chosen:
                c.rrect((card[0] + 5, ry - 6.5, card[2] - 5, ry + 6.5), r=2.2,
                        fill=with_alpha(c.theme.accent, int(38 * a)))
            col = with_alpha(c.theme.ink if chosen else c.theme.faint, int((225 if chosen else 180) * a))
            c.line((card[0] + 12, ry), (card[0] + 56, ry), col, 1.8)
            c.line((card[2] - 46, ry), (card[2] - 22, ry), with_alpha(c.theme.faint, int(170 * a)), 1.4)
        c.rrect((card[2] - 58, card[3] - 20, card[2] - 10, card[3] - 7), r=3.0,
                fill=with_alpha(c.theme.accent, int(205 * a)))
    if apply_k > 0.9:
        _badge(c, (X1 + 9, Y0 - 7), 5.2, "check", c.theme.success)


# ---------------------------------------------------------------- 编辑：查找 / 替换


def find_cells(c: Canvas, t: float):
    """查找：放大镜沿列扫过，命中的单元格依次点亮，最后停在命中处。"""
    sweep = cv.sstep(t, 0.08, 0.68)
    fade = 1 - cv.sstep(t, 0.74, 0.94)
    hits = (2, 4)
    g = _grid(c)
    _headers(c, g)
    _marks(c, g)
    cxn = (g["col_x"][2] + g["col_x"][3]) / 2
    # 扫描列淡底
    _sel(c, _col_cells(g, 2), c.theme.accent, alpha=12 * cv.sstep(t, 0.0, 0.1), outline=0)
    for r in hits:
        k = _clamp01((sweep - (r - 1) / 3.6 - 0.06) / 0.22)
        _sel(c, [g["cells"][r][2]], c.theme.accent, alpha=26 + 46 * k, outline=225 * k)
        if k > 0.95:
            _badge(c, (g["cells"][r][2][2] - 3, g["cells"][r][2][1] + 3), 4.4, "check", c.theme.success)
    # 放大镜
    y = _lerp(g["row_y"][1] + 8, g["row_y"][-1] - 8, sweep)
    if fade > 0.02:
        c.circle((cxn, y), 9.5, fill=with_alpha(c.theme.accent, int(26 * fade)),
                 outline=with_alpha(c.theme.accent, int(120 * fade)), width=1.2)
        cv.zoom_glyph(c, (cxn, y), r=5.2, kind="in", color=with_alpha(c.theme.accent_dk, int(235 * fade)))


def replace_cells(c: Canvas, t: float):
    """替换：扫过命中单元格 → 把这些格子的内容换成新值（绿色），最后打勾。"""
    sweep = cv.sstep(t, 0.06, 0.44)
    apply_k = cv.sstep(t, 0.50, 0.88)
    fade = 1 - cv.sstep(t, 0.50, 0.66)
    hits = (2, 4)
    g = _grid(c)
    _headers(c, g)
    _marks(c, g)
    cxn = (g["col_x"][2] + g["col_x"][3]) / 2
    for r in hits:
        cell = g["cells"][r][2]
        k = _clamp01((sweep - (r - 1) / 3.6 - 0.06) / 0.22)
        _sel(c, [cell], c.theme.success if apply_k > 0.3 else c.theme.accent,
             alpha=26 + 44 * max(k, apply_k), outline=225 * max(k, apply_k))
        if apply_k > 0.02:
            a_old = 190 * (1 - apply_k)
            if a_old > 3:
                _cell_mark(c, cell, "text", with_alpha(c.theme.ink, int(a_old)), r, 2)
            _cell_mark(c, cell, "text", with_alpha(c.theme.success, int(225 * apply_k)), r, 2,
                       width=2.2, frac=0.66)
        if apply_k > 0.9:
            _badge(c, (cell[2] - 3, cell[1] + 3), 4.4, "check", c.theme.success)
    if fade > 0.02:
        y = _lerp(g["row_y"][1] + 8, g["row_y"][-1] - 8, sweep)
        cv.zoom_glyph(c, (cxn, y), r=5.2, kind="in", color=with_alpha(c.theme.accent_dk, int(235 * fade)))


# ---------------------------------------------------------------- 编辑：填充

_FILL_SRC = 0.52
_FILL_OTHER = 0.72


def _fill_scene(direction, blank_mode=False):
    """填充：用源值逐行铺开（blank_mode 只补空白，保留原有值）。"""

    def draw(c: Canvas, t: float):
        t_sel = cv.sstep(t, 0.0, 0.16)
        k = cv.sstep(t, 0.18, 0.88)
        col = 2
        g = _grid(c)
        _headers(c, g)
        _marks(c, g, cols=[0, 1, 3, 4])
        down = direction == "down"
        order = [1, 2, 3, 4] if down else [4, 3, 2, 1]
        src = order[0]
        src_frac = _FILL_SRC if down else _FILL_OTHER
        keep = {4} if (blank_mode and down) else ({1} if blank_mode else set())
        _sel(c, _col_cells(g, col), c.theme.accent, alpha=22 * t_sel, outline=185 * t_sel)
        # 源值
        _cell_mark(c, g["cells"][src][col], "text", with_alpha(c.theme.accent, 240), src, col,
                   width=2.4, frac=src_frac)
        for i, r in enumerate(order):
            if r == src:
                continue
            if r in keep:
                frac = _FILL_OTHER if down else _FILL_SRC
                _cell_mark(c, g["cells"][r][col], "text", with_alpha(c.theme.ink, 185), r, col, frac=frac)
                continue
            a = _clamp01((k - 0.16 * (i - 1)) / 0.34)
            if a <= 0.02:
                continue
            _cell_mark(c, g["cells"][r][col], "text", with_alpha(c.theme.ink, int(205 * a)), r, col,
                       frac=src_frac)
            if a < 0.99:
                _sel(c, [g["cells"][r][col]], c.theme.accent, alpha=34 * (1 - a), outline=130 * (1 - a))
        # 方向箭头
        x = X0 - 12
        ya, yb = (g["row_y"][1] + 2, g["row_y"][-1] - 2) if down else (g["row_y"][-1] - 2, g["row_y"][1] + 2)
        c.arrow((x, ya), (x, yb), with_alpha(c.theme.accent_dk, 215), width=1.8, head=5)
        if k > 0.93:
            _badge(c, (X1 + 9, Y0 - 7), 5.2, "check", c.theme.success)

    return draw


fill_down = _fill_scene("down")
fill_up = _fill_scene("up")
fill_forward = _fill_scene("down", blank_mode=True)
fill_backward = _fill_scene("up", blank_mode=True)


def fill_series(c: Canvas, t: float):
    """序列填充：选区内按等差生成递增的值（用长度递增的条示意）。"""
    t_sel = cv.sstep(t, 0.0, 0.16)
    k = cv.sstep(t, 0.16, 0.88)
    g = _grid(c)
    _headers(c, g)
    _marks(c, g, cols=[0, 1, 3, 4])
    col = 2
    vals = [0.16, 0.38, 0.60, 0.84]
    _sel(c, _col_cells(g, col), c.theme.accent, alpha=22 * t_sel, outline=185 * t_sel)
    for i, r in enumerate([1, 2, 3, 4]):
        a = _clamp01((k - 0.2 * i) / 0.32)
        if a <= 0.02:
            continue
        _cell_mark(c, g["cells"][r][col], "bar", with_alpha(c.theme.accent, int(225 * a)), r, col,
                   value=vals[i] * min(1.0, a + 0.18))
        if a < 0.99:
            _sel(c, [g["cells"][r][col]], c.theme.accent, alpha=30 * (1 - a), outline=120 * (1 - a))
    # 步进示意：右侧的等差斜箭头
    x = X1 + 10
    c.arrow((x, g["row_y"][1] + 3), (x, g["row_y"][-1] - 3), with_alpha(c.theme.accent_dk, 210), width=1.8, head=5)
    for i in range(3):
        yy = g["row_y"][1] + 6 + i * ((g["row_y"][-1] - g["row_y"][1] - 9) / 3)
        c.line((g["col_x"][3] - 4, yy), (g["col_x"][3] - 1, yy), with_alpha(c.theme.accent, 150), 1.4)
    if k > 0.93:
        _badge(c, (X1 + 10, Y0 - 7), 5.2, "check", c.theme.success)


# ---------------------------------------------------------------- 编辑：批注


def note_insert(c: Canvas, t: float):
    """插入批注：选中单元格 → 右上角翻出批注折角 → 弹层里写入内容。"""
    t_sel = cv.sstep(t, 0.0, 0.16)
    pop = cv.sstep(t, 0.14, 0.44)
    card_k = cv.sstep(t, 0.32, 0.60)
    write = cv.sstep(t, 0.52, 0.90)
    blink = (int(t * 27) // 3) % 2 == 0
    g = _grid(c, x1=252, fracs=[1.0, 1.05, 1.0, 1.0])
    _headers(c, g)
    _marks(c, g)
    cell = g["cells"][2][1]
    _sel(c, [cell], c.theme.accent, alpha=36 * t_sel, outline=215 * t_sel)
    _note_flag(c, cell, k=pop, color=c.theme.warn)
    if card_k > 0.02:
        cx0 = _lerp(436, 264, cv.ease(card_k))
        card = (cx0, 16, cx0 + 152, 104)
        _card(c, card)
        c.line((card[0] + 9, card[1] + 12), (card[0] + 40, card[1] + 12), with_alpha(c.theme.warn, 235), 2.2)
        for i in range(3):
            a = _clamp01((write - i * 0.18) / 0.55)
            if a <= 0.02:
                continue
            yy = card[1] + 32 + i * 13
            c.line((card[0] + 10, yy), (card[0] + 10 + 108 * a, yy), with_alpha(c.theme.ink, int(200 * a)), 1.7)
        tail = _clamp01((write - 0.36) / 0.55)
        if tail > 0.05 and write < 0.99 and blink:
            xc = card[0] + 10 + 108 * tail + 2
            c.line((xc, card[1] + 66 - 5), (xc, card[1] + 66 + 5), with_alpha(c.theme.accent, 225), 1.6)
        c.rrect((card[2] - 56, card[3] - 20, card[2] - 10, card[3] - 7), r=3.0,
                fill=with_alpha(c.theme.accent, 205))
    if write > 0.94:
        _badge(c, (cell[2] - 4, cell[3] - 4), 4.4, "check", c.theme.success)


def note_edit(c: Canvas, t: float):
    """编辑批注：单元格已有折角 → 打开弹层，继续往正文里补写一行。"""
    t_sel = cv.sstep(t, 0.0, 0.16)
    card_k = cv.sstep(t, 0.14, 0.44)
    write = cv.sstep(t, 0.50, 0.92)
    blink = (int(t * 27) // 3) % 2 == 0
    g = _grid(c, x1=252, fracs=[1.0, 1.05, 1.0, 1.0])
    _headers(c, g)
    _marks(c, g)
    cell = g["cells"][2][1]
    _note_flag(c, cell, k=1.0, color=c.theme.warn)
    _sel(c, [cell], c.theme.accent, alpha=36 * t_sel, outline=215 * t_sel)
    if card_k > 0.02:
        cx0 = _lerp(436, 264, cv.ease(card_k))
        card = (cx0, 16, cx0 + 152, 104)
        _card(c, card)
        c.line((card[0] + 9, card[1] + 12), (card[0] + 40, card[1] + 12), with_alpha(c.theme.warn, 235), 2.2)
        c.line((card[0] + card[2] - 40, card[1] + 12), (card[0] + card[2] - 22, card[1] + 12),
               with_alpha(c.theme.faint, 160), 1.4)
        # 已有两行
        for i in range(2):
            yy = card[1] + 32 + i * 13
            c.line((card[0] + 10, yy), (card[0] + 10 + 108 * min(1, card_k * 1.5), yy),
                   with_alpha(c.theme.ink, int(200 * card_k)), 1.7)
        # 正在补写的第三行
        a = _clamp01(write)
        if a > 0.02:
            yy = card[1] + 32 + 2 * 13
            c.line((card[0] + 10, yy), (card[0] + 10 + 96 * a, yy), with_alpha(c.theme.accent, int(225 * a)), 1.9)
        if a > 0.05 and a < 0.99 and blink:
            xc = card[0] + 10 + 96 * a + 2
            c.line((xc, card[1] + 58 - 5), (xc, card[1] + 58 + 5), with_alpha(c.theme.accent, 225), 1.6)
        c.rrect((card[2] - 56, card[3] - 20, card[2] - 10, card[3] - 7), r=3.0,
                fill=with_alpha(c.theme.accent, 205))
    if write > 0.9:
        _badge(c, (cell[2] - 4, cell[3] - 4), 4.4, "check", c.theme.success)


def note_delete(c: Canvas, t: float):
    """删除批注：折角被红叉锁定 → 折角缩小消失，单元格恢复干净。"""
    t_sel = cv.sstep(t, 0.0, 0.18)
    gone = cv.sstep(t, 0.26, 0.68)
    g = _grid(c)
    _headers(c, g)
    _marks(c, g)
    cell = g["cells"][2][1]
    _sel(c, [cell], c.theme.danger, alpha=34 * t_sel * (1 - gone * 0.8), outline=210 * t_sel * (1 - gone * 0.7))
    _note_flag(c, cell, k=1 - gone, color=c.theme.warn)
    if 0.3 < t < 0.85:
        _badge(c, (cell[2] - 4, cell[1] + 4), 5.0, "cross", c.theme.danger)
    if gone > 0.9:
        _badge(c, (X1 + 9, Y0 - 7), 5.2, "check", c.theme.success)


def note_clear(c: Canvas, t: float):
    """清除批注：整表的批注折角按列依次淡出，表内回到底色。"""
    k0 = cv.sstep(t, 0.10, 0.90)
    g = _grid(c)
    _headers(c, g)
    _marks(c, g)
    flags = [(1, 0), (2, 2), (3, 4), (2, 1), (4, 3), (1, 4)]
    for idx, (r, ci) in enumerate(flags):
        a = _clamp01(1 - (k0 - 0.14 * idx) / 0.5)
        if a <= 0.03:
            continue
        cell = g["cells"][r][ci]
        _note_flag(c, cell, k=a, color=c.theme.warn, alpha=int(250 * a))
    # 从左到右的清除扫光
    sweep_x = _lerp(X0 - 6, X1 + 6, cv.ease(k0))
    if 0.02 < k0 < 0.99:
        c.line((sweep_x, Y0), (sweep_x, g["row_y"][-1]), with_alpha(c.theme.accent, 90), 1.6)
    if k0 > 0.92:
        _badge(c, (X1 + 9, Y0 - 7), 5.2, "check", c.theme.success)


# ---------------------------------------------------------------- 编辑：清空单元格


def clear_cells(c: Canvas, t: float):
    """清空单元格内容：选中一片区域 → 内容按列依次消失，结构（行列）保留。"""
    t_sel = cv.sstep(t, 0.0, 0.18)
    clear = cv.sstep(t, 0.22, 0.82)
    g = _grid(c)
    _headers(c, g)
    block = [(r, ci) for r in (2, 3) for ci in (1, 2, 3)]
    # 先画不在选区里的内容
    _marks(c, g, rows=[1, 4])
    _marks(c, g, rows=[2, 3], cols=[0, 4])
    for idx, (r, ci) in enumerate(block):
        a = _clamp01(1 - (clear - 0.1 * idx) / 0.5)
        if a <= 0.03:
            continue
        _cell_mark(c, g["cells"][r][ci], "text", with_alpha(c.theme.ink, int(190 * a)), r, ci)
    cells = [g["cells"][r][ci] for r, ci in block]
    _sel(c, cells, c.theme.accent, alpha=30 * t_sel, outline=205 * t_sel, width=1.7)
    if clear > 0.9:
        _badge(c, (X1 + 9, Y0 - 7), 5.2, "check", c.theme.success)


# ---------------------------------------------------------------- 视图：冻结 / 取消冻结


def _freeze_scene(nlock):
    """冻结列：前 nlock 列被钉住（底色 + 虚线 + 锁），其余列仍可横向滚动。"""

    def draw(c: Canvas, t: float):
        heights = _heights(3)
        g = _grid(c, heights)
        _headers(c, g)
        _marks(c, g)
        y1 = g["row_y"][-1]
        k = cv.sstep(t, 0.18, 0.62)
        fx = g["col_x"][nlock]
        if k > 0.02:
            _sel(c, [(X0, Y0, fx, y1)], c.theme.soft, alpha=76 * k, outline=0)
            c.dashed_line((fx, Y0 - 3), (fx, y1 + 3), with_alpha(c.theme.accent_dk, int(225 * k)), 1.6, (3.4, 2.6))
            c.circle((fx, Y0 - 7), 5.4, fill=_badge_fill(c), outline=with_alpha(c.theme.accent_dk, int(240 * k)), width=1.4)
            col = with_alpha(c.theme.accent_dk, int(240 * k))
            body = (fx - 2.4, Y0 - 7.4, fx + 2.4, Y0 - 2.4)
            c.rrect(body, r=1.2, fill=col)
            c.arc((fx - 2.0, Y0 - 12.0, fx + 2.0, Y0 - 5.0), 180, 360, col, 1.6)
        # 滚动条 + 滚动方向提示
        pos = 0.12 + 0.62 * cv.sstep(t, 0.08, 0.98)
        _scrollbar_h(c, X0, X1, y1 + 13, pos, thumb=0.3, alpha=cv.sstep(t, 0.05, 0.3))
        _chevrons_h(c, fx + 10, X1 - 4, y1 + 26, "left",
                    with_alpha(c.theme.accent_dk, int(180 * cv.sstep(t, 0.1, 0.35))),
                    phase=(t * 2.4) % 1.0, count=4, size=3.4)

    return draw


freeze_columns = _freeze_scene(2)
freeze_first_column = _freeze_scene(1)


def freeze_prompt(c: Canvas, t: float):
    """冻结前 N 列：弹出「冻结前 N 列」小窗选 N → 确定后左侧 N 列被钉住。"""
    card_in = cv.sstep(t, 0.04, 0.26)
    card_out = cv.sstep(t, 0.44, 0.60)
    k = cv.sstep(t, 0.42, 0.82)
    nlock = 2 if t > 0.34 else 1
    heights = _heights(3)
    g = _grid(c, heights)
    _headers(c, g)
    _marks(c, g)
    y1 = g["row_y"][-1]
    fx = g["col_x"][nlock]
    if k > 0.02:
        _sel(c, [(X0, Y0, fx, y1)], c.theme.soft, alpha=76 * k, outline=0)
        c.dashed_line((fx, Y0 - 3), (fx, y1 + 3), with_alpha(c.theme.accent_dk, int(225 * k)), 1.6, (3.4, 2.6))
        c.circle((fx, Y0 - 7), 5.4, fill=_badge_fill(c), outline=with_alpha(c.theme.accent_dk, int(240 * k)), width=1.4)
        col = with_alpha(c.theme.accent_dk, int(240 * k))
        c.rrect((fx - 2.4, Y0 - 7.4, fx + 2.4, Y0 - 2.4), r=1.2, fill=col)
        c.arc((fx - 2.0, Y0 - 12.0, fx + 2.0, Y0 - 5.0), 180, 360, col, 1.6)
    if card_in > 0.02 and card_out < 0.99:
        a = min(card_in, 1 - card_out)
        yoff = (1 - card_in) * 12
        card = (132, 26 + yoff, 296, 100 + yoff)
        _card(c, card, alpha=a)
        c.line((card[0] + 10, card[1] + 12), (card[0] + 62, card[1] + 12), with_alpha(c.theme.ink, int(220 * a)), 2.2)
        # 列数选择：三个小方块，前 nlock 个亮起
        for i in range(3):
            bx = card[0] + 12 + i * 17
            on = i < nlock
            c.rrect((bx, card[1] + 26, bx + 12, card[1] + 38), r=2.0,
                    fill=with_alpha(c.theme.accent, int((150 if on else 22) * a)),
                    outline=with_alpha(c.theme.accent if on else c.theme.faint, int(220 * a)), width=1.2)
        # 上下微调箭头
        cv.chevron(c, (card[0] + 74, card[1] + 28), "up", size=3.6, color=with_alpha(c.theme.faint, int(210 * a)), width=1.6)
        cv.chevron(c, (card[0] + 74, card[1] + 36), "down", size=3.6, color=with_alpha(c.theme.faint, int(210 * a)), width=1.6)
        # 确定按钮
        c.rrect((card[2] - 56, card[3] - 20, card[2] - 10, card[3] - 7), r=3.0,
                fill=with_alpha(c.theme.accent, int(205 * a)))
    if k > 0.92:
        _badge(c, (X1 + 9, Y0 - 7), 5.2, "check", c.theme.success)


def unfreeze_columns(c: Canvas, t: float):
    """取消冻结：虚线分隔、锁标记与冻结底色一起消失，列重新跟随滚动。"""
    heights = _heights(3)
    g = _grid(c, heights)
    _headers(c, g)
    _marks(c, g)
    y1 = g["row_y"][-1]
    k = 1 - cv.sstep(t, 0.30, 0.78)
    fx = g["col_x"][2]
    if k > 0.02:
        _sel(c, [(X0, Y0, fx, y1)], c.theme.soft, alpha=76 * k, outline=0)
        c.dashed_line((fx, Y0 - 3), (fx, y1 + 3), with_alpha(c.theme.accent_dk, int(225 * k)), 1.6, (3.4, 2.6))
        c.circle((fx, Y0 - 7), 5.4, fill=_badge_fill(c), outline=with_alpha(c.theme.accent_dk, int(240 * k)), width=1.4)
        col = with_alpha(c.theme.accent_dk, int(240 * k))
        c.rrect((fx - 2.4, Y0 - 7.4, fx + 2.4, Y0 - 2.4), r=1.2, fill=col)
        c.arc((fx - 2.0, Y0 - 12.0, fx + 2.0, Y0 - 5.0), 180, 360, col, 1.6)
    # 释放：分隔线向两侧张开的提示
    if 0.1 < t < 0.8:
        cv.chevron(c, (fx - 7, Y0 + 30), "left", size=4.0, color=with_alpha(c.theme.accent, 200), width=1.8)
        cv.chevron(c, (fx + 7, Y0 + 30), "right", size=4.0, color=with_alpha(c.theme.accent, 200), width=1.8)
    _scrollbar_h(c, X0, X1, y1 + 13, 0.14 + 0.6 * cv.sstep(t, 0.1, 0.95), thumb=0.3,
                 alpha=cv.sstep(t, 0.05, 0.3))
    _chevrons_h(c, X0 + 10, X1 - 4, y1 + 26, "left",
                with_alpha(c.theme.accent_dk, int(170 * cv.sstep(t, 0.3, 0.6))),
                phase=(t * 2.4) % 1.0, count=4, size=3.4)
    if k < 0.05:
        _badge(c, (X1 + 9, Y0 - 7), 5.2, "check", c.theme.success)


# ---------------------------------------------------------------- 视图：隐藏 / 显示 / 列管理


def hide_column(c: Canvas, t: float):
    """隐藏列：选中列向中间夹紧收窄 → 两侧列摊平补位，原位置只留一条虚线。"""
    t_sel = cv.sstep(t, 0.0, 0.18)
    k = cv.sstep(t, 0.24, 0.80)
    fracs = _reveal_fracs(BASE_FRACS, {2}, 1 - k)
    g = _grid(c, fracs=fracs)
    _headers(c, g, skip=() if k < 0.92 else (2,))
    _marks(c, g, cols=[ci for ci in range(5) if not (ci == 2 and k > 0.92)])
    _sel(c, _col_cells(g, 2), c.theme.neutral,
         alpha=30 * t_sel * (1 - k * 0.8), outline=195 * t_sel * (1 - k * 0.7))
    cx = (g["col_x"][2] + g["col_x"][3]) / 2
    if 0.04 < k < 0.96:
        gap = max(2.0, (g["col_x"][3] - g["col_x"][2]) * 0.28)
        cv.chevron(c, (cx - gap, Y0 - 7), "right", size=4.0,
                   color=with_alpha(c.theme.accent_dk, 215), width=1.8)
        cv.chevron(c, (cx + gap, Y0 - 7), "left", size=4.0,
                   color=with_alpha(c.theme.accent_dk, 215), width=1.8)
    if k > 0.92:
        c.dashed_line((cx, Y0), (cx, g["row_y"][-1]), with_alpha(c.theme.faint, 120), 1.2, (2.6, 2.6))
        cv.chevron(c, (cx, Y0 - 7), "down", size=3.6, color=with_alpha(c.theme.faint, 170), width=1.6)
        _badge(c, (X1 + 9, Y0 - 7), 5.2, "check", c.theme.success)


def show_all_columns(c: Canvas, t: float):
    """显示所有列：两条被收起的列按原宽度重新长回来，两侧列让位。"""
    k = cv.sstep(t, 0.18, 0.82)
    hidden = (1, 3)
    fracs = _reveal_fracs(BASE_FRACS, hidden, k)
    g = _grid(c, fracs=fracs)
    _headers(c, g, skip=hidden if k < 0.9 else ())
    _marks(c, g, cols=[ci for ci in range(5) if not (ci in hidden and k < 0.9)])
    # 起始态：两个收起位置的虚线标记
    for ci in hidden:
        x = g["col_x"][ci]
        a = int(200 * (1 - k))
        if a > 8:
            c.dashed_line((x, Y0), (x, g["row_y"][-1]), with_alpha(c.theme.faint, a), 1.2, (2.6, 2.6))
    if 0.05 < k < 0.97:
        for ci in hidden:
            cx = (g["col_x"][ci] + g["col_x"][ci + 1]) / 2
            gap = max(2.5, 7 * (1 - k))
            cv.chevron(c, (cx - gap, Y0 - 7), "left", size=3.8,
                       color=with_alpha(c.theme.accent_dk, 210), width=1.7)
            cv.chevron(c, (cx + gap, Y0 - 7), "right", size=3.8,
                       color=with_alpha(c.theme.accent_dk, 210), width=1.7)
    if k > 0.92:
        _badge(c, (X1 + 9, Y0 - 7), 5.2, "check", c.theme.success)


def manage_columns(c: Canvas, t: float):
    """列管理：右侧滑出列清单 → 取消某一行的勾选，对应列随即收起。"""
    t_sel = cv.sstep(t, 0.0, 0.14)
    panel_k = cv.sstep(t, 0.10, 0.40)
    rows_k = cv.sstep(t, 0.26, 0.56)
    toggle = cv.sstep(t, 0.56, 0.70)
    collapse = cv.sstep(t, 0.66, 0.92)
    base3 = [1.2, 1.0, 1.0]
    fracs = _reveal_fracs(base3, {1}, 1 - collapse)
    g = _grid(c, fracs=fracs, x0=24, x1=252)
    _headers(c, g, skip=() if collapse < 0.9 else (1,))
    _marks(c, g, cols=[0, 2] if collapse > 0.9 else [0, 1, 2])
    _sel(c, _col_cells(g, 1), c.theme.accent, alpha=30 * t_sel * (1 - collapse),
         outline=190 * t_sel * (1 - collapse))
    if panel_k > 0.02:
        px0 = _lerp(436, 262, cv.ease(panel_k))
        card = (px0, 10, px0 + 152, 122)
        _card(c, card, alpha=min(1.0, panel_k * 1.6))
        c.line((card[0] + 9, card[1] + 11), (card[0] + 52, card[1] + 11), with_alpha(c.theme.ink, 215), 2.2)
        c.line((card[0] + 62, card[1] + 11), (card[0] + 78, card[1] + 11), with_alpha(c.theme.faint, 150), 1.4)
        for i in range(4):
            a = _clamp01((rows_k - i * 0.15) / 0.5)
            if a <= 0.03:
                continue
            ry = card[1] + 30 + i * 21
            chosen = i == 1
            if chosen:
                c.rrect((card[0] + 4, ry - 8.5, card[2] - 4, ry + 8.5), r=2.4,
                        fill=with_alpha(c.theme.accent, int(34 * a)))
            # 勾选框：其余列保持勾选，第 2 行在 toggle 后被取消勾选 → 对应列收起
            chk = (1.0 - toggle) if chosen else 1.0
            _checkbox(c, (card[0] + 13, ry), k=max(0.0, chk),
                      color=c.theme.accent if chosen else c.theme.faint, size=3.6)
            c.line((card[0] + 23, ry), (card[0] + 23 + 62 * (0.9 - 0.08 * i), ry),
                   with_alpha(c.theme.ink, int((225 if chosen else 190) * a)), 2.0 if chosen else 1.6)
            c.line((card[2] - 24, ry), (card[2] - 12, ry), with_alpha(c.theme.faint, int(150 * a)), 1.2)
        # 鼠标指针停在第二行
        if 0.42 < t:
            _cursor_in_panel(c, (card[0] + 17, card[1] + 47), min(1.0, (t - 0.42) * 5))
    if collapse > 0.92:
        _badge(c, (X1 + 9, Y0 - 7), 5.2, "check", c.theme.success)


def _cursor_in_panel(c, pos, k=1.0):
    if k <= 0.02:
        return
    cv.cursor(c, pos, color=with_alpha(c.theme.ink, int(235 * k)), scale=0.95)
    if k < 0.99:
        c.circle((pos[0] + 1, pos[1] + 1), 3 + 8 * (1 - k),
                 fill=None, outline=with_alpha(c.theme.accent, int(180 * (1 - k))), width=1.2)


# ---------------------------------------------------------------- 视图：单元格大小 / 定位单元格


def cell_size(c: Canvas, t: float):
    """列宽自适应：列内内容先被截断 → 列自动撑到装得下内容，行高同步微调。"""
    t_sel = cv.sstep(t, 0.0, 0.18)
    k = cv.sstep(t, 0.22, 0.80)
    fracs = list(BASE_FRACS)
    fracs[2] = _lerp(0.52, 1.0, k)
    heights = _heights(4, row_h=_lerp(ROW_H, ROW_H + 2.6, k))
    g = _grid(c, fracs=fracs, heights=heights)
    _headers(c, g)
    _marks(c, g, cols=[0, 1, 3, 4])
    # 被截断的内容 → 完整内容
    for r in range(1, 5):
        cell = g["cells"][r][2]
        if k < 0.985:
            bx0, by0, bx1, by1 = cell
            w = bx1 - bx0
            cy = (by0 + by1) / 2
            col = with_alpha(c.theme.faint, int(200 * (1 - k)))
            c.line((bx0 + w * 0.14, cy), (bx0 + w * 0.46, cy), col, 1.9)
            for i in range(2):
                c.circle((bx0 + w * 0.56 + i * 2.6, cy), 0.85, fill=col)
        a_new = _clamp01((k - 0.1 * (r - 1)) / 0.6)
        if a_new > 0.03:
            _cell_mark(c, cell, "text", with_alpha(c.theme.ink, int(200 * a_new)), r, 2)
    _sel(c, _col_cells(g, 2), c.theme.accent, alpha=24 * t_sel * (1 - k * 0.5), outline=180 * t_sel)
    # 宽度 / 高度双向箭头
    xa, xb = g["col_x"][2], g["col_x"][3]
    _dbl_arrow_h(c, xa + 2, xb - 2, Y0 - 7, with_alpha(c.theme.accent_dk, 220), head=4.2)
    _dbl_arrow_v(c, X1 + 9, g["row_y"][1] + 2, g["row_y"][-1] - 2, with_alpha(c.theme.accent_dk, 200), head=4.2)
    if k > 0.92:
        _badge(c, (X1 + 9, Y0 - 7), 5.2, "check", c.theme.success)


def goto_cell(c: Canvas, t: float):
    """定位单元格：目标行/列先被标出，选区框放大到目标格，最后打上定位标记。"""
    t_sel = cv.sstep(t, 0.0, 0.14)
    zoom = cv.sstep(t, 0.14, 0.62)
    g = _grid(c)
    _headers(c, g)
    _marks(c, g)
    tr, tc = 2, 2
    # 列表头 + 行首标记
    _sel(c, [g["cells"][0][tc]], c.theme.accent, alpha=42 * zoom, outline=205 * zoom)
    row = _row_cells(g, tr)
    c.rrect((X0 - 7, row[0][1] + 2, X0 - 2, row[0][3] - 2), r=1.6,
            fill=with_alpha(c.theme.accent, int(220 * zoom)))
    # 目标格放大框
    box = g["cells"][tr][tc]
    cx = (box[0] + box[2]) / 2
    cy = (box[1] + box[3]) / 2
    w2 = (box[2] - box[0]) * 0.5 * zoom + 3.0
    h2 = (box[3] - box[1]) * 0.5 * zoom + 3.0
    c.rrect((cx - w2, cy - h2, cx + w2, cy + h2), r=2.4,
            fill=with_alpha(c.theme.accent, int(44 * zoom)),
            outline=with_alpha(c.theme.accent, int(235 * zoom)), width=1.8)
    # 靶心提示
    if 0.25 < zoom < 0.9:
        a = int(220 * (1 - abs(2 * zoom - 1)))
        c.circle((cx, cy), 8, fill=None, outline=with_alpha(c.theme.accent_dk, a), width=1.2)
    if zoom > 0.9:
        _badge(c, (box[2] - 3, box[1] + 3), 4.6, "check", c.theme.success)
        _badge(c, (X0 - 12, cy), 5.6, "dot", c.theme.accent)


SCENES = {
    # 行与列
    "table_insert_row": insert_row,
    "table_insert_row_above": insert_row_above,
    "table_insert_column": insert_column,
    "table_insert_column_left": insert_column_left,
    "table_remove_row": remove_row,
    "table_remove_column": remove_column,
    "table_merge_columns": merge_columns,
    "table_change_to_index": change_to_index,
    # 列
    "table_rename_column": rename_column,
    "table_copy_column_name": copy_column_name,
    "table_goto_max": goto_max,
    "table_goto_min": goto_min,
    "table_describe_column": describe_column,
    "table_quick_plot": quick_plot,
    # 类型与格式
    "table_cast_to_num": cast_to_num,
    "table_cast_to_string": cast_to_string,
    "table_cast_to_datetime": cast_to_datetime,
    "table_format_cells": format_cells,
    # 编辑
    "table_find": find_cells,
    "table_replace": replace_cells,
    "table_fill_down": fill_down,
    "table_fill_up": fill_up,
    "table_fill_forward": fill_forward,
    "table_fill_backward": fill_backward,
    "table_fill_series": fill_series,
    "table_note_insert": note_insert,
    "table_note_edit": note_edit,
    "table_note_delete": note_delete,
    "table_clear_notes": note_clear,
    "table_clear_cells": clear_cells,
    # 视图
    "table_freeze_columns": freeze_columns,
    "table_freeze_first_column": freeze_first_column,
    "table_freeze_prompt": freeze_prompt,
    "table_unfreeze_columns": unfreeze_columns,
    "table_hide_column": hide_column,
    "table_show_all_columns": show_all_columns,
    "table_manage_columns": manage_columns,
    "table_cell_size": cell_size,
    "table_goto_cell": goto_cell,
}