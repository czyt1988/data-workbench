# -*- coding: utf-8 -*-
"""绘图上下文（绘图操作 / 图表编辑）动画场景。

统一构图：一个 figure 窗口（``cv.figure_window``）里放 1~2 个坐标系，
动作体现为「窗口内发生了什么」，而不是抽象图标。
"""

from __future__ import annotations

import math

import canvas as cv
from canvas import Canvas

H = 140

FIG_BOX = (10, 8, 418, 132)


# ---------------------------------------------------------------- 局部图元


def _figure(c: Canvas, box=FIG_BOX):
    return cv.figure_window(c, box)


def _axes(c: Canvas, box, curve_color=None, grid=False, label_marks=True):
    """画一个子图坐标系：轴 + 一条曲线，可选网格。"""
    frame = cv.chart_frame(c, box, grid=grid, grid_x=3, grid_y=2)
    plot = frame["plot"]
    x0, y0, x1, y1 = plot
    pts = []
    for i in range(9):
        fx = i / 8.0
        fy = 0.42 + 0.26 * math.sin(fx * 2.6 + 0.5)
        pts.append((x0 + (x1 - x0) * fx, y0 + (y1 - y0) * (1 - fy)))
    c.polyline(pts, curve_color or c.theme.accent, 2.0)
    return frame, pts


def _curve_pts(frame, scale_y=1.0, shift=0.0):
    x0, y0, x1, y1 = frame["plot"]
    cy = (y0 + y1) / 2
    out = []
    for i in range(9):
        fx = i / 8.0
        fy = 0.42 + 0.26 * math.sin(fx * 2.6 + 0.5)
        yy = cy + ((y1 - (y0 + (y1 - y0) * fy)) - cy) * scale_y + shift
        out.append((x0 + (x1 - x0) * fx, yy))
    return out


def _double_arrow_h(c: Canvas, y: float, x0: float, x1: float, color, alpha=255):
    mid = (x0 + x1) / 2
    col = cv.with_alpha(color, alpha)
    c.arrow((mid, y), (x0, y), col, width=1.6, head=5.0)
    c.arrow((mid, y), (x1, y), col, width=1.6, head=5.0)


def _double_arrow_v(c: Canvas, x: float, y0: float, y1: float, color, alpha=255):
    mid = (y0 + y1) / 2
    col = cv.with_alpha(color, alpha)
    c.arrow((x, mid), (x, y0), col, width=1.6, head=5.0)
    c.arrow((x, mid), (x, y1), col, width=1.6, head=5.0)


def _forbid(c: Canvas, pos, r=6.0, color=None):
    color = color or c.theme.danger
    c.circle(pos, r, fill=cv.with_alpha(color, 36), outline=color, width=1.8)
    s = r * 0.72
    c.line((pos[0] - s * 0.72, pos[1] - s * 0.72), (pos[0] + s * 0.72, pos[1] + s * 0.72), color, 1.8)


def _toolbar_chip(c: Canvas, box, color=None, checked=True, tick=0.0):
    """按钮被按下/勾选的示意方块（右下角的开关状态）。"""
    color = color or c.theme.accent
    c.rrect(box, r=2.6, fill=cv.with_alpha(color, int(28 + 30 * tick)), outline=cv.with_alpha(color, 210), width=1.2)
    if checked:
        s = min(box[2] - box[0], box[3] - box[1]) * 0.22
        cx = (box[0] + box[2]) / 2
        cy = (box[1] + box[3]) / 2
        c.polyline(
            [(cx - s, cy), (cx - s * 0.25, cy + s * 0.8), (cx + s, cy - s * 0.8)],
            color,
            1.8,
        )


# ---------------------------------------------------------------- 应用到所有绘图


def apply_all(c: Canvas, t: float):
    """应用到所有绘图：改一个子图的样式，另一个子图随后同步。"""
    _figure(c)
    left = (26, 26, 210, 122)
    right = (226, 26, 408, 122)
    f_l, p_l = _axes(c, left, curve_color=c.theme.accent)
    f_r, p_r = _axes(c, right, curve_color=c.theme.purple)
    # 1) 选中左侧子图
    t_sel = cv.sstep(t, 0.02, 0.16)
    if t_sel > 0:
        c.rect(left, fill=None, outline=cv.with_alpha(c.theme.accent, int(200 * t_sel)), width=1.6)
    # 2) 左侧加网格（代表一次样式修改）
    k1 = cv.sstep(t, 0.18, 0.42)
    if k1 > 0:
        x0, y0, x1, y1 = f_l["plot"]
        for i in range(1, 3):
            xv = x0 + (x1 - x0) * i / 3
            c.line((xv, y0), (xv, y1), cv.with_alpha(c.theme.accent, int(150 * k1)), 1.2)
        for i in range(1, 3):
            yv = y0 + (y1 - y0) * i / 3
            c.line((x0, yv), (x1, yv), cv.with_alpha(c.theme.accent, int(150 * k1)), 1.2)
    # 3) 右侧随后同步（同样的网格）
    k2 = cv.sstep(t, 0.52, 0.80)
    if k2 > 0:
        x0, y0, x1, y1 = f_r["plot"]
        for i in range(1, 3):
            xv = x0 + (x1 - x0) * i / 3
            c.line((xv, y0), (xv, y1), cv.with_alpha(c.theme.accent, int(150 * k2)), 1.2)
        for i in range(1, 3):
            yv = y0 + (y1 - y0) * i / 3
            c.line((x0, yv), (x1, yv), cv.with_alpha(c.theme.accent, int(150 * k2)), 1.2)
        c.rect(right, fill=None, outline=cv.with_alpha(c.theme.success, int(200 * cv.sstep(t, 0.56, 0.72))), width=1.6)
    # 4) 联动提示：两个子图之间的双向箭头
    ka = cv.sstep(t, 0.46, 0.66) * (1 - cv.sstep(t, 0.9, 1.0))
    if ka > 0.02:
        mid_y = 74
        c.arrow((212, mid_y), (222, mid_y), cv.with_alpha(c.theme.success, int(200 * ka)), width=1.5, head=4.5)
        c.arrow((222, mid_y + 6), (212, mid_y + 6), cv.with_alpha(c.theme.success, int(200 * ka)), width=1.5, head=4.5)
    # 5) 开关态
    _toolbar_chip(c, (388, 116, 406, 128), c.theme.success, checked=True, tick=cv.sstep(t, 0.82, 1.0))


# ---------------------------------------------------------------- 禁止水平 / 垂直缩放


def _axes_empty(c: Canvas, box, grid=False, color=None):
    """只画坐标系（不含数据），返回 frame。"""
    return cv.chart_frame(c, box, grid=grid, axis_color=color)


def _window_curve(c: Canvas, frame, yw=(0.0, 1.0), xw=(0.0, 1.0), color=None, width=2.2):
    """按「可见窗口」绘制曲线：窗口越窄表示放得越大，窗口外的部分被裁掉。"""
    x0, y0, x1, y1 = frame["plot"]
    color = color or c.theme.accent
    seg = []
    segments = []
    for i in range(81):
        f = i / 80.0
        fx = xw[0] + (xw[1] - xw[0]) * f
        fy = 0.46 + 0.26 * math.sin(fx * 2.6 + 0.5) + 0.03 * math.sin(fx * 9.0)
        if yw[0] <= fy <= yw[1]:
            px = x0 + (x1 - x0) * f
            py = y1 - (y1 - y0) * (fy - yw[0]) / max(1e-6, (yw[1] - yw[0]))
            seg.append((px, py))
        elif seg:
            segments.append(seg)
            seg = []
    if seg:
        segments.append(seg)
    for s in segments:
        if len(s) >= 2:
            c.polyline(s, color, width)


def _zoom_lock(c: Canvas, t: float, axis: str):
    """axis == "x"：锁水平，只剩垂直可缩放；axis == "y"：锁垂直，只剩水平可缩放。"""
    plot_box = (30, 32, 366, 118)
    frame = _axes_empty(c, plot_box, grid=True)
    x0, y0, x1, y1 = frame["plot"]
    k = cv.sstep(t, 0.12, 0.42)
    zoom = cv.sstep(t, 0.44, 0.88)
    if axis == "x":
        # 纵向窗口收窄 = 纵向放大（横向范围不变）
        half = 0.5 - 0.18 * zoom
        _window_curve(c, frame, yw=(0.5 - half, 0.5 + half), xw=(0.0, 1.0))
    else:
        # 横向窗口收窄 = 横向放大（纵向范围不变）
        half = 0.5 - 0.20 * zoom
        _window_curve(c, frame, yw=(0.0, 1.0), xw=(0.5 - half, 0.5 + half))
    if k > 0.02:
        if axis == "x":
            # 水平方向被锁死：双向箭头 + 红色禁止
            _double_arrow_h(c, y0 - 11, x0 + 6, x1 - 6, c.theme.neutral, int(210 * k))
            _forbid(c, ((x0 + x1) / 2, y0 - 11), r=8.0 * k)
            # 垂直方向可缩放
            _double_arrow_v(c, x1 + 12, y0, y1, c.theme.success, int(220 * k))
            p = cv.pulse(t, 0.5, 0.95)
            if p > 0.05:
                cv.chevron(c, (x1 + 12, y0 - 3 - 4 * p), "up", size=3.6,
                           color=cv.with_alpha(c.theme.success, int(220 * p)), width=1.6)
                cv.chevron(c, (x1 + 12, y1 + 3 + 4 * p), "down", size=3.6,
                           color=cv.with_alpha(c.theme.success, int(220 * p)), width=1.6)
        else:
            _double_arrow_v(c, x0 - 12, y0 + 6, y1 - 6, c.theme.neutral, int(210 * k))
            _forbid(c, (x0 - 12, (y0 + y1) / 2), r=8.0 * k)
            # 水平方向可缩放
            _double_arrow_h(c, y1 + 12, x0, x1, c.theme.success, int(220 * k))
            p = cv.pulse(t, 0.5, 0.95)
            if p > 0.05:
                cv.chevron(c, (x0 - 3 - 4 * p, y1 + 12), "left", size=3.6,
                           color=cv.with_alpha(c.theme.success, int(220 * p)), width=1.6)
                cv.chevron(c, (x1 + 3 + 4 * p, y1 + 12), "right", size=3.6,
                           color=cv.with_alpha(c.theme.success, int(220 * p)), width=1.6)
    # 开关态（右下角，不压绘图区）
    _toolbar_chip(c, (392, 118, 410, 130), c.theme.accent, checked=True, tick=cv.sstep(t, 0.82, 1.0))


def lock_zoom_x(c: Canvas, t: float):
    """禁止水平缩放：水平滚动/缩放被挡，只剩垂直方向可缩放。"""
    _zoom_lock(c, t, "x")


def lock_zoom_y(c: Canvas, t: float):
    """禁止垂直缩放：垂直滚动/缩放被挡，只剩水平方向可缩放。"""
    _zoom_lock(c, t, "y")


# ---------------------------------------------------------------- 十字标记（十字拾取）


def crosshair(c: Canvas, t: float):
    """十字标记：十字线跟随鼠标，交叉点高亮并在旁边显示指针坐标读数。"""
    _figure(c)
    frame, _pts = _axes(c, (26, 24, 372, 116), grid=True)
    x0, y0, x1, y1 = frame["plot"]
    k = cv.sstep(t, 0.08, 0.55)
    if k <= 0:
        return
    fx = 0.18 + 0.55 * cv.ease(k)
    px = x0 + (x1 - x0) * fx
    py = y0 + (y1 - y0) * 0.42
    c.line((x0, py), (x1, py), cv.with_alpha(c.theme.danger, 220), 1.2, dash=(3.0, 2.4))
    c.line((px, y0), (px, y1), cv.with_alpha(c.theme.danger, 220), 1.2, dash=(3.0, 2.4))
    # 交叉点只是「指针位置」，不吸附到曲线上（与实现一致）
    c.circle((px, py), 2.6, fill=c.theme.danger, outline=c.theme.surface, width=1.0)
    cv.tip_box(c, (px, py), lines=2, width=44, color=c.theme.ink)
    cv.cursor(c, (px + 2, py + 4), c.theme.ink, 0.9)
    _toolbar_chip(c, (388, 116, 406, 128), c.theme.accent, checked=True, tick=cv.sstep(t, 0.7, 0.95))


# ---------------------------------------------------------------- 联动拾取


def link_picker(c: Canvas, t: float):
    """联动拾取：一条拾取线在两个子图里同步移动（联动）。"""
    _figure(c)
    left = (26, 26, 210, 118)
    right = (226, 26, 408, 118)
    f_l, p_l = _axes(c, left, curve_color=c.theme.accent)
    f_r, p_r = _axes(c, right, curve_color=c.theme.purple)
    k = cv.sstep(t, 0.10, 0.85)
    if k <= 0:
        return
    fx = 0.15 + 0.7 * cv.ease(k)
    for frame, pts, color in ((f_l, p_l, c.theme.accent), (f_r, p_r, c.theme.purple)):
        x0, y0, x1, y1 = frame["plot"]
        px = x0 + (x1 - x0) * fx
        c.line((px, y0), (px, y1), cv.with_alpha(c.theme.accent_dk, 220), 1.4)
        nearest = min(pts, key=lambda p: abs(p[0] - px))
        c.circle(nearest, 3.0, fill=color, outline=c.theme.surface, width=1.1)
        # x 轴上的拾取箭头
        c.polygon([(px - 3.2, y1 - 1), (px + 3.2, y1 - 1), (px, y1 + 4)], fill=cv.with_alpha(c.theme.accent_dk, 220))
    # 两个子图之间的联动标记
    mid_y = 70
    ka = cv.pulse(t, 0.2, 0.9)
    cv.link_icon(c, (218, mid_y), size=5.4, color=cv.with_alpha(c.theme.success, int(180 + 60 * ka)))
    _toolbar_chip(c, (388, 116, 406, 128), c.theme.success, checked=True, tick=cv.sstep(t, 0.75, 0.95))


# ---------------------------------------------------------------- 新建坐标系


def new_axis(c: Canvas, t: float):
    """新建坐标系：绘图窗口从一个子图分裂成两个（新轴从中心展开）。"""
    _figure(c)
    full = (26, 26, 408, 122)
    k = cv.sstep(t, 0.16, 0.62)
    # 原图先缩小到左半
    left_box = (
        full[0],
        full[1],
        full[0] + (full[2] - full[0]) * (0.5 - 0.02 * (1 - k)),
        full[3],
    )
    # 左侧保留原图，并随分裂收窄（终帧左右两图都在）
    _axes(c, full if k <= 0 else left_box, curve_color=c.theme.accent)
    # 右半新轴
    if k > 0:
        right_box = (
            left_box[2] + 6,
            full[1],
            full[2],
            full[3],
        )
        alpha = int(255 * k)
        c.rect(right_box, fill=cv.with_alpha(c.theme.accent, int(24 * k)), outline=None)
        f = cv.chart_frame(c, right_box, grid=True, axis_color=cv.with_alpha(c.theme.accent, alpha))
        x0, y0, x1, y1 = f["plot"]
        # 新坐标系里的空轴：只有网格和「+」提示
        if k < 0.96:
            cv.badge(c, ((x0 + x1) / 2, (y0 + y1) / 2), 7.0 * k, "plus", c.theme.accent)
        else:
            cv.badge(c, ((x0 + x1) / 2, (y0 + y1) / 2), 7.0, "check", c.theme.success)
    # 位移箭头（提示布局重排）
    if 0.3 < t < 0.85:
        a = cv.with_alpha(c.theme.accent_dk, 170)
        c.arrow((full[0] + 40, 118), (full[0] + 70, 118), a, width=1.4, head=4.5)


# ---------------------------------------------------------------- 数据探针


def data_probe(c: Canvas, t: float):
    """数据探针：点击建立探针，两个子图同步标出位置，并出现数据联动表。"""
    _figure(c)
    left = (26, 26, 210, 112)
    right = (226, 26, 408, 112)
    f_l, p_l = _axes(c, left, curve_color=c.theme.accent)
    f_r, p_r = _axes(c, right, curve_color=c.theme.purple)
    # 1) 拾取线扫过
    k = cv.sstep(t, 0.06, 0.34)
    for frame, pts in ((f_l, p_l), (f_r, p_r)):
        x0, y0, x1, y1 = frame["plot"]
        px = x0 + (x1 - x0) * (0.15 + 0.45 * cv.ease(k))
        if k > 0:
            c.line((px, y0), (px, y1), cv.with_alpha(c.theme.accent_dk, int(210 * k)), 1.2, dash=(3.0, 2.4))
    # 2) 点击：探针标记 + 提示卡
    ck = cv.sstep(t, 0.36, 0.62)
    if ck > 0:
        x0, y0, x1, y1 = f_l["plot"]
        px = x0 + (x1 - x0) * 0.6
        nearest = min(p_l, key=lambda p: abs(p[0] - px))
        # 探针竖线 + 旗标
        c.line((px, y0), (px, y1), cv.with_alpha(c.theme.danger, int(230 * ck)), 1.6)
        c.circle(nearest, 3.2, fill=c.theme.danger, outline=c.theme.surface, width=1.2)
        cv.tip_box(c, (px + 6, nearest[1]), lines=3, width=52, color=c.theme.ink)
        # 另一个子图同步竖线（联动）
        x0r, y0r, x1r, y1r = f_r["plot"]
        pxr = x0r + (x1r - x0r) * 0.6
        c.line((pxr, y0r), (pxr, y1r), cv.with_alpha(c.theme.accent_dk, int(210 * ck)), 1.2, dash=(3.0, 2.4))
        nearest_r = min(p_r, key=lambda p: abs(p[0] - pxr))
        c.circle(nearest_r, 2.8, fill=c.theme.purple, outline=c.theme.surface, width=1.1)
    # 3) 底部数据联动表
    tk = cv.sstep(t, 0.64, 0.9)
    if tk > 0:
        box = (26, 114, 300, 128)
        c.rrect(box, r=2.4, fill=cv.with_alpha(c.theme.soft, int(200 * tk)), outline=cv.with_alpha(c.theme.accent, int(200 * tk)), width=1.1)
        for i in range(3):
            gx0 = box[0] + 6 + i * 96
            c.line((gx0, (box[1] + box[3]) / 2), (gx0 + 62, (box[1] + box[3]) / 2), cv.with_alpha(c.theme.ink, int(190 * tk)), 1.6)
    _toolbar_chip(c, (388, 10, 406, 22), c.theme.success, checked=True, tick=cv.sstep(t, 0.85, 1.0))


SCENES = {
    "chart_apply_all": apply_all,
    "chart_lock_zoom_x": lock_zoom_x,
    "chart_lock_zoom_y": lock_zoom_y,
    "chart_crosshair": crosshair,
    "chart_link_picker": link_picker,
    "chart_new_axis": new_axis,
    "chart_data_probe": data_probe,
}