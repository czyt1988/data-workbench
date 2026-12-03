# -*- coding: utf-8 -*-
"""工作流编辑上下文（条目 / 背景面板）动画场景。

构图约定：画布用网格示意；「背景」用一层很淡的山形图片示意（不能压住元件），
元件用白底 + 主题色描边的框；动作用「拖动箭头 + 光标 + 语义角标」表达。
"""

from __future__ import annotations

import canvas as cv
from canvas import Canvas

AREA = (12, 12, 416, 128)
PHOTO = (34, 30, 394, 122)


def _canvas_bg(c: Canvas):
    """工作流画布示意：外框 + 很淡的网格。"""
    c.rrect(
        AREA,
        r=3.0,
        fill=cv.with_alpha(c.theme.surface if not c.theme.dark else (255, 255, 255, 10), 120),
        outline=cv.with_alpha(c.theme.neutral, 150),
        width=1.2,
    )
    cv.grid_pattern(
        c,
        (AREA[0] + 1, AREA[1] + 1, AREA[2] - 1, AREA[3] - 1),
        step=12.0,
        color=cv.with_alpha(c.theme.faint, 55),
    )


def _photo(c: Canvas, box, alpha=255):
    """背景图片示意：淡色山形 + 太阳，透明度整体压低，保证元件是视觉主体。"""
    x0, y0, x1, y1 = box
    w, h = x1 - x0, y1 - y0
    c.rrect(box, r=2.0, fill=cv.with_alpha(c.theme.soft, int(70 * alpha / 255)), outline=cv.with_alpha(c.theme.faint, int(160 * alpha / 255)), width=1.0)
    c.polygon(
        [(x0 + w * 0.10, y1), (x0 + w * 0.40, y0 + h * 0.38), (x0 + w * 0.66, y1)],
        fill=cv.with_alpha(c.theme.neutral, int(46 * alpha / 255)),
    )
    c.polygon(
        [(x0 + w * 0.46, y1), (x0 + w * 0.70, y0 + h * 0.52), (x0 + w * 0.94, y1)],
        fill=cv.with_alpha(c.theme.neutral, int(32 * alpha / 255)),
    )
    c.circle((x0 + w * 0.80, y0 + h * 0.26), min(w, h) * 0.09, fill=cv.with_alpha(c.theme.warn, int(150 * alpha / 255)))


def _node(c: Canvas, box, color=None, alpha=255, selected=False):
    color = color or c.theme.accent
    cv.wf_node(
        c,
        box,
        color=cv.with_alpha(color, alpha),
        selected=selected,
        fill=cv.with_alpha(c.theme.surface if not c.theme.dark else (255, 255, 255, 24), int(235 * alpha / 255)),
    )


def _ghost(c: Canvas, box, color=None, radius=3.0):
    """元件/背景「原来的位置」虚影。"""
    color = color or c.theme.faint
    x0, y0, x1, y1 = box
    # 虚线框（用 4 条边模拟，避免逐帧生成点列）
    c.dashed_line((x0, y0), (x1, y0), cv.with_alpha(color, 150), 1.0, dash=(3.0, 2.6))
    c.dashed_line((x1, y0), (x1, y1), cv.with_alpha(color, 150), 1.0, dash=(3.0, 2.6))
    c.dashed_line((x1, y1), (x0, y1), cv.with_alpha(color, 150), 1.0, dash=(3.0, 2.6))
    c.dashed_line((x0, y1), (x0, y0), cv.with_alpha(color, 150), 1.0, dash=(3.0, 2.6))


def _drag_arrow(c: Canvas, p0, p1, color=None, alpha=230):
    color = color or c.theme.ink
    c.arrow(p0, p1, cv.with_alpha(color, alpha), width=1.9, head=6.0)
    cv.cursor(c, (p1[0] + 1, p1[1] + 3), c.theme.ink, 1.0)


# ---------------------------------------------------------------- 连线（联动）


def link_enable(c: Canvas, t: float):
    """连线：开启后可在两个元件之间拉出连线（元件因此联动）。"""
    _canvas_bg(c)
    a = (40, 34, 126, 68)
    b = (196, 34, 282, 68)
    d = (300, 78, 386, 112)
    _node(c, a, c.theme.accent)
    _node(c, b, c.theme.accent)
    _node(c, d, c.theme.purple)
    # 1) 端点高亮
    kp = cv.sstep(t, 0.04, 0.22)
    if kp > 0:
        for p in ((a[2], (a[1] + a[3]) / 2), (b[0], (b[1] + b[3]) / 2)):
            c.circle(p, 3.2, fill=cv.with_alpha(c.theme.success, int(235 * kp)), outline=c.theme.surface, width=1.1)
    # 2) 第一条连线生长
    k1 = cv.sstep(t, 0.20, 0.54)
    if k1 > 0:
        p0 = (a[2] + 2, (a[1] + a[3]) / 2)
        p1 = (b[0] - 2, (b[1] + b[3]) / 2)
        mid = (p0[0] + p1[0]) / 2
        cut = p0[0] + (p1[0] - p0[0]) * cv.ease(k1)
        if cut <= mid:
            c.polyline([p0, (cut, p0[1])], c.theme.accent_dk, 2.0)
        else:
            c.polyline([p0, (mid, p0[1]), (mid, p1[1]), (cut, p1[1])], c.theme.accent_dk, 2.0)
        if k1 > 0.9:
            c.arrow((p1[0] - 7, p1[1]), p1, c.theme.accent_dk, width=2.0, head=5.0)
            cv.badge(c, (mid, p0[1] - 9), 4.4, "check", c.theme.success)
    # 3) 第二条连线（说明「都能连」）
    k2 = cv.sstep(t, 0.58, 0.88)
    if k2 > 0:
        q0 = ((b[0] + b[2]) / 2, b[3] + 1)
        q1 = ((d[0] + d[2]) / 2, d[1] - 1)
        midy = (q0[1] + q1[1]) / 2
        end_y = q1[1] - (1 - cv.ease(k2)) * 10
        c.polyline([q0, (q0[0], midy), (q1[0], midy), (q1[0], end_y)], c.theme.accent_dk, 2.0)
        if k2 > 0.9:
            c.arrow((q1[0], q1[1] - 7), q1, c.theme.accent_dk, width=2.0, head=5.0)
    # 4) 拉线动作示意
    if 0.08 < t < 0.62:
        k = cv.sstep(t, 0.12, 0.5)
        _drag_arrow(c, (a[2] + 4, a[3] + 8), (a[2] + 4 + 34 * k, a[3] + 8 - 6 * k), c.theme.ink, 200)


# ---------------------------------------------------------------- 添加背景


def add_background(c: Canvas, t: float):
    """添加背景：选一张图片放到画布上（按图片原尺寸放置，之后可拖动/缩放对齐）。"""
    _canvas_bg(c)
    nodes = [(40, 74, 126, 108), (170, 38, 256, 72), (300, 82, 386, 116)]
    k = cv.sstep(t, 0.10, 0.74)
    # 1) 图片从右上角飞入，落在画布上（尺寸是图片自己的尺寸，不铺满画布）
    if k > 0:
        start = (398, 18, 422, 34)
        end = (96, 26, 330, 100)
        box = (
            start[0] + (end[0] - start[0]) * cv.ease(k),
            start[1] + (end[1] - start[1]) * cv.ease(k),
            start[2] + (end[2] - start[2]) * cv.ease(k),
            start[3] + (end[3] - start[3]) * cv.ease(k),
        )
        _photo(c, box, alpha=int(120 + 135 * cv.ease(k)))
    # 2) 元件始终在最上层（背景不能压住元件）
    for n in nodes:
        _node(c, n, c.theme.accent)
    if k > 0.86:
        cv.badge(c, (AREA[2] - 13, AREA[1] + 13), 5.2, "check", c.theme.success)


# ---------------------------------------------------------------- 锁定背景


def lock_background(c: Canvas, t: float):
    """锁定背景：背景被钉住拉不动，而元件仍然可以移动。"""
    _canvas_bg(c)
    _photo(c, PHOTO)
    node = (58, 44, 146, 78)
    # 1) 加锁：右上角出现锁标记 + 背景描边变警告色
    k = cv.sstep(t, 0.06, 0.32)
    if k > 0:
        c.rrect(
            PHOTO,
            r=2.0,
            fill=None,
            outline=cv.with_alpha(c.theme.warn, int(230 * k)),
            width=1.6,
        )
        cv.badge(c, (PHOTO[2] - 12, PHOTO[1] + 12), 8.0 * k, "lock", c.theme.warn)
    # 2) 拖背景：箭头拉出去，但背景不动 —— 大红禁止标记
    drag = cv.pulse(t, 0.34, 0.72)
    if drag > 0.02:
        x0 = PHOTO[0] + 30
        y0 = PHOTO[3] - 26
        dx = 32 * drag
        c.arrow((x0, y0), (x0 + dx, y0), cv.with_alpha(c.theme.neutral, int(210 * drag)), width=1.9, head=6.0)
        cv.cursor(c, (x0 + dx + 1, y0 + 3), c.theme.ink, 1.0)
        cc = (x0 + dx + 14, y0 - 12)
        c.circle(cc, 9.0 * drag, fill=cv.with_alpha(c.theme.danger, 46), outline=cv.with_alpha(c.theme.danger, int(240 * drag)), width=2.0)
        s = 5.6 * drag
        c.line((cc[0] - s, cc[1] - s), (cc[0] + s, cc[1] + s), cv.with_alpha(c.theme.danger, int(240 * drag)), 2.2)
        c.line((cc[0] - s, cc[1] + s), (cc[0] + s, cc[1] - s), cv.with_alpha(c.theme.danger, int(240 * drag)), 2.2)
    # 3) 元件仍可拖动：原位虚影 + 上移后的元件 + 绿色箭头
    k2 = cv.sstep(t, 0.64, 0.96)
    if k2 <= 0:
        _node(c, node, c.theme.accent)
    else:
        moved = (node[0] + 8 * k2, node[1] - 26 * k2, node[2] + 8 * k2, node[3] - 26 * k2)
        _ghost(c, node, c.theme.accent)
        _node(c, moved, c.theme.success, selected=True)
        # 箭头画在元件右侧留白处，不压元件内容
        ax = node[2] + 10
        ay = (node[1] + node[3]) / 2
        c.arrow(
            (ax, ay - 2),
            (ax, ay - 2 - 18 * k2),
            cv.with_alpha(c.theme.success, int(235 * k2)),
            width=1.9,
            head=5.5,
        )


# ---------------------------------------------------------------- 元件随背景移动


def move_with_background(c: Canvas, t: float):
    """元件随背景移动：拖动背景时，画布上的元件跟着一起平移。"""
    _canvas_bg(c)
    nodes = [(52, 40, 140, 74), (176, 76, 264, 110)]
    k = cv.sstep(t, 0.14, 0.82)
    dx = 18 * cv.ease(k)
    dy = -10 * cv.ease(k)
    # 1) 原位虚影（背景 + 元件）
    _ghost(c, PHOTO, c.theme.faint)
    for n in nodes:
        _ghost(c, n, c.theme.faint)
    # 2) 整体平移后的背景
    moved_photo = (PHOTO[0] + dx, PHOTO[1] + dy, PHOTO[2] + dx, PHOTO[3] + dy)
    _photo(c, moved_photo)
    # 3) 平移后的元件（相对位置不变）
    for n in nodes:
        _node(c, (n[0] + dx, n[1] + dy, n[2] + dx, n[3] + dy), c.theme.success)
    # 4) 整体位移箭头
    if k > 0.02:
        x0 = PHOTO[0] + 26
        y0 = PHOTO[3] - 22
        c.arrow((x0, y0), (x0 + dx, y0 + dy), cv.with_alpha(c.theme.success, int(235 * k)), width=2.0, head=6.0)
        cv.cursor(c, (x0 + dx + 1, y0 + dy + 3), c.theme.ink, 1.0)


SCENES = {
    "wf_link_enable": link_enable,
    "wf_add_background": add_background,
    "wf_lock_background": lock_background,
    "wf_move_with_background": move_with_background,
}