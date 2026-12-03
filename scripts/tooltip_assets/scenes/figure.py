# -*- coding: utf-8 -*-
"""绘图页「添加绘图」面板 13 个动作用的动画场景。

每个场景都按同一套节奏组织：

1. 先立坐标（轴框 + 网格 + 刻度，不用文字标签）；
2. 数据以「点 / 列 / 场」的形态出现；
3. 数据被转换成对应图元的形状（连线、柱体、箱体、等值线、曲面……）。

约束：素材内不出现文字；颜色只取 ``c.theme``（图系列色用 ``series[i]``）；
长度为 140 的逻辑高度，横轴容器固定 428。
"""

from __future__ import annotations

import math

import canvas as cv
from canvas import Canvas

# ---------------------------------------------------------------- 通用几何

PLOT = (32, 10, 404, 122)  # 2D 坐标框：左边与下边是坐标轴


def _rnd(i, seed=0):
    """确定性伪随机（0..1），避免每次渲染数值漂移。"""
    v = math.sin(i * 12.9898 + seed * 78.233) * 43758.5453
    return v - math.floor(v)


def _clamp01(v):
    return max(0.0, min(1.0, v))


def _map(plot, fx, fy):
    """把 0..1 的数据坐标映射到绘图区像素坐标（fy 向上为正）。"""
    x0, y0, x1, y1 = plot
    return (x0 + (x1 - x0) * fx, y1 - (y1 - y0) * fy)


def _py(plot, fy):
    """只取纵向映射（横向由场景自己决定）。"""
    return plot[3] - (plot[3] - plot[1]) * fy


def _frame(c: Canvas, box=PLOT):
    return cv.chart_frame(c, box, grid=True, grid_x=4, grid_y=3)


def _slots(plot, n, gap=0.28):
    """把绘图区横向均分成 n 个槽位，返回每个槽的 (x0, x1)。"""
    x0, _y0, x1, _y1 = plot
    slot = (x1 - x0) / n
    bw = slot * (1 - gap)
    out = []
    for i in range(n):
        bx0 = x0 + slot * i + (slot - bw) / 2
        out.append((bx0, bx0 + bw))
    return out


def _bar(c: Canvas, plot, bx0, bx1, hv, color, radius=2.0, alpha=255):
    """柱体：从基线向上长到归一化高度 hv。"""
    if hv <= 0.004 or bx1 - bx0 <= 0.4:
        return
    y1 = plot[3]
    bh = (y1 - plot[1]) * hv
    c.rrect(
        (bx0, y1 - bh, bx1, y1),
        r=min(radius, (bx1 - bx0) / 2, bh),
        fill=cv.with_alpha(color, alpha),
    )


# ---------------------------------------------------------------- 折线图

_CURVE_Y = [0.20, 0.36, 0.28, 0.55, 0.70, 0.60, 0.82, 0.74, 0.94]


def curve(c: Canvas, t: float):
    """数据点沿 X 依次出现，随后被一条线逐段连起来。"""
    plot = _frame(c)["plot"]
    col = c.theme.series[0]
    n = len(_CURVE_Y)
    pts = [_map(plot, i / (n - 1), v) for i, v in enumerate(_CURVE_Y)]

    # ① 数据点
    for i, p in enumerate(pts):
        a = cv.sstep(t, 0.02 + 0.05 * i, 0.09 + 0.05 * i)
        if a <= 0:
            continue
        c.circle(p, 2.6, fill=cv.with_alpha(col, int(80 + 140 * a)))

    # ② 折线逐段生长
    g = cv.sstep(t, 0.10, 0.90) * (n - 1)
    if g <= 0:
        return
    full = int(g)
    line = pts[: full + 1]
    if full < n - 1:
        f = g - full
        a0, a1 = pts[full], pts[full + 1]
        line.append((a0[0] + (a1[0] - a0[0]) * f, a0[1] + (a1[1] - a0[1]) * f))
    c.polyline(line, col, width=2.4)
    if g < n - 1:
        tip = line[-1]
        c.circle(tip, 3.6, fill=cv.with_alpha(col, 60))
        c.circle(tip, 1.8, fill=cv.with_alpha(col, 220))
    # ③ 已被线连到的点补画一次，保证终态仍是「带标记的曲线」
    for i in range(full + 1):
        c.circle(pts[i], 2.4, fill=cv.with_alpha(col, 235), outline=c.theme.surface, width=1.0)


# ---------------------------------------------------------------- 散点图

_SCATTER = []
for _i in range(26):
    _fx = 0.06 + 0.88 * _rnd(_i, 3)
    _fy = _clamp01(0.12 + 0.76 * (_fx**0.85) + 0.30 * (_rnd(_i, 11) - 0.5))
    _SCATTER.append((_fx, _fy))


def scatter(c: Canvas, t: float):
    """点从分散的位置淡入，聚成一片有相关性的点云。"""
    plot = _frame(c)["plot"]
    col = c.theme.series[0]
    n = len(_SCATTER)
    for i, (fx, fy) in enumerate(_SCATTER):
        t0 = 0.03 + 0.46 * (i / n)
        a = cv.sstep(t, t0, t0 + 0.28)
        if a <= 0:
            continue
        move = 1.0 - cv.ease(cv.sstep(t, t0, t0 + 0.42))
        ox = (_rnd(i, 5) - 0.5) * 140.0 * move
        oy = (_rnd(i, 9) - 0.5) * 110.0 * move
        p = _map(plot, fx, fy)
        c.circle((p[0] + ox, p[1] + oy), 2.6, fill=cv.with_alpha(col, int(215 * a)))


# ---------------------------------------------------------------- 误差棒图

# (x, y, 误差半长)
_EBAR = [
    (0.12, 0.34, 0.11),
    (0.27, 0.50, 0.15),
    (0.42, 0.42, 0.08),
    (0.58, 0.68, 0.19),
    (0.73, 0.58, 0.12),
    (0.88, 0.84, 0.09),
]


def errorbar(c: Canvas, t: float):
    """先出数据点，再从点上下来出误差棒与帽。"""
    plot = _frame(c)["plot"]
    col = c.theme.series[0]
    soft = cv.with_alpha(col, 165)
    for i, (fx, fy, fe) in enumerate(_EBAR):
        a = cv.sstep(t, 0.02 + 0.045 * i, 0.10 + 0.045 * i)
        if a <= 0:
            continue
        p = _map(plot, fx, fy)
        k = cv.sstep(t, 0.30 + 0.05 * i, 0.70 + 0.05 * i)
        if k > 0:
            yt_px = _py(plot, min(0.99, fy + fe))
            yb_px = _py(plot, max(0.01, fy - fe))
            yt = p[1] + (yt_px - p[1]) * k
            yb = p[1] + (yb_px - p[1]) * k
            c.line((p[0], yt), (p[0], yb), soft, 1.6)
            cap = 4.6 * k
            c.line((p[0] - cap, yt), (p[0] + cap, yt), soft, 1.6)
            c.line((p[0] - cap, yb), (p[0] + cap, yb), soft, 1.6)
        c.circle(p, 3.0, fill=cv.with_alpha(col, int(235 * a)))


# ---------------------------------------------------------------- 箱线图

# 每组：最小值 / 下四分位 / 中位 / 上四分位 / 最大值
_BOX = [
    (0.14, 0.30, 0.40, 0.58, 0.80),
    (0.26, 0.42, 0.54, 0.70, 0.90),
    (0.08, 0.22, 0.34, 0.46, 0.68),
]
_BOX_DOTS = (0.0, 0.14, 0.30, 0.42, 0.55, 0.68, 0.82, 1.0)


def _box_stat(c: Canvas, cx, half, lo, q1, med, q3, hi, col, k):
    """从散点归纳出的箱体：箱身从中位线上下撑开，须再延伸到最值。"""
    if k <= 0:
        return
    bw = half * 0.80
    body_top = med + (q3 - med) * k
    body_bot = med + (q1 - med) * k
    c.rrect(
        (cx - bw, body_top, cx + bw, body_bot),
        r=1.8,
        fill=cv.with_alpha(col, 58),
        outline=col,
        width=1.6,
    )
    c.line((cx - bw, med), (cx + bw, med), col, 2.0)
    k2 = _clamp01((k - 0.45) / 0.55)
    if k2 <= 0:
        return
    yt = body_top + (hi - body_top) * k2
    yb = body_bot + (lo - body_bot) * k2
    c.line((cx, body_top), (cx, yt), col, 1.4)
    c.line((cx, body_bot), (cx, yb), col, 1.4)
    cap = bw * 0.52
    c.line((cx - cap, yt), (cx + cap, yt), col, 1.4)
    c.line((cx - cap, yb), (cx + cap, yb), col, 1.4)


def boxplot(c: Canvas, t: float):
    """散点先出现，随后每个分布被归纳成一个箱体 + 须。"""
    plot = _frame(c)["plot"]
    slots = _slots(plot, len(_BOX), gap=0.42)
    for gi, (lo, q1, med, q3, hi) in enumerate(_BOX):
        col = c.theme.series[gi]
        gx0, gx1 = slots[gi]
        cx = (gx0 + gx1) / 2
        half = (gx1 - gx0) / 2
        bk = cv.sstep(t, 0.40 + 0.09 * gi, 0.82 + 0.06 * gi)
        # ① 原始散点
        for di, f in enumerate(_BOX_DOTS):
            ta = 0.03 + 0.08 * gi + 0.022 * di
            a = cv.sstep(t, ta, ta + 0.16)
            if a <= 0:
                continue
            fy = lo + (hi - lo) * f
            jx = (_rnd(gi * 17 + di, 4) - 0.5) * half * 1.15
            c.circle(
                (cx + jx, _py(plot, fy)),
                2.0,
                fill=cv.with_alpha(col, int(180 * a * (1.0 - 0.72 * bk))),
            )
        # ② 箱体 + 须
        _box_stat(
            c,
            cx,
            half,
            _py(plot, lo),
            _py(plot, q1),
            _py(plot, med),
            _py(plot, q3),
            _py(plot, hi),
            col,
            bk,
        )


# ---------------------------------------------------------------- 柱状图

_BAR = [0.40, 0.66, 0.28, 0.84, 0.54, 0.74]


def bar(c: Canvas, t: float):
    """柱子从基线依次长高。"""
    plot = _frame(c)["plot"]
    col = c.theme.series[0]
    slots = _slots(plot, len(_BAR), gap=0.36)
    for i, hv in enumerate(_BAR):
        k = cv.sstep(t, 0.04 + 0.075 * i, 0.32 + 0.075 * i)
        if k <= 0:
            continue
        _bar(c, plot, slots[i][0], slots[i][1], hv * k, col, radius=2.2)
        if k > 0.9:
            # 柱顶高亮，读起来像被选中的那根
            top = _py(plot, hv * k)
            c.line((slots[i][0], top), (slots[i][1], top), cv.with_alpha(col, 255), 1.6)


# ---------------------------------------------------------------- 多重柱状图

_MBAR = [
    (0.55, 0.38, 0.72),
    (0.72, 0.62, 0.44),
    (0.40, 0.78, 0.58),
    (0.66, 0.46, 0.30),
]


def multibar(c: Canvas, t: float):
    """每个类别里并排长出多根柱子，体现「分组」。"""
    plot = _frame(c)["plot"]
    nc = len(_MBAR)
    ns = len(_MBAR[0])
    slots = _slots(plot, nc, gap=0.30)
    for gi, group in enumerate(_MBAR):
        gx0, gx1 = slots[gi]
        bw = (gx1 - gx0) / ns
        for si, hv in enumerate(group):
            k = cv.sstep(t, 0.05 + 0.10 * gi + 0.035 * si, 0.30 + 0.10 * gi + 0.035 * si)
            if k <= 0:
                continue
            _bar(
                c,
                plot,
                gx0 + bw * si + 0.5,
                gx0 + bw * (si + 1) - 0.5,
                hv * k,
                c.theme.series[si],
                radius=1.4,
            )
    # 右上角图例色块（无文字）
    lg = cv.sstep(t, 0.60, 0.90)
    if lg > 0:
        x1 = plot[2]
        for si in range(ns):
            bx = x1 - 40 + si * 12
            c.rrect(
                (bx, 13, bx + 8, 21),
                r=2.0,
                fill=cv.with_alpha(c.theme.series[si], int(240 * lg)),
            )


# ---------------------------------------------------------------- 直方图

_HIST_COUNTS = [1, 3, 5, 8, 6, 4, 2, 1]


def histogram(c: Canvas, t: float):
    """原始数值点先沿 X 堆成小码，再被分箱统计成等高柱。"""
    plot = _frame(c)["plot"]
    nb = len(_HIST_COUNTS)
    slots = _slots(plot, nb, gap=0.14)
    mx = max(_HIST_COUNTS)
    col = c.theme.series[0]
    dot_col = c.theme.series[1]

    # ① 原始数值点：每一箱里的点沿纵向叠起来（像「一堆样本」）
    idx = 0
    for b, cnt in enumerate(_HIST_COUNTS):
        bx0, bx1 = slots[b]
        cx = (bx0 + bx1) / 2
        for j in range(cnt):
            ta = 0.03 + 0.025 * idx
            a = cv.sstep(t, ta, ta + 0.14)
            idx += 1
            if a <= 0:
                continue
            px = cx + ((j % 2) - 0.5) * 1.8
            py = plot[3] - 4.6 - j * 4.2
            c.circle((px, py), 1.8, fill=cv.with_alpha(dot_col, int(235 * a)))

    # ② 分箱后的柱子：柱体盖住自己那一堆点，读数即样本个数
    for b, cnt in enumerate(_HIST_COUNTS):
        k = cv.sstep(t, 0.34 + 0.045 * b, 0.62 + 0.045 * b)
        if k <= 0:
            continue
        _bar(c, plot, slots[b][0], slots[b][1], (cnt / mx) * 0.90 * k, col, radius=1.2)


# ---------------------------------------------------------------- 二维场：等高线 / 云图


def _field(fx, fy):
    """两个高斯峰 + 一道缓坡，0..1 的二维场。"""

    def bump(cx, cy, sx, sy, amp):
        return amp * math.exp(-(((fx - cx) / sx) ** 2 + ((fy - cy) / sy) ** 2))

    return _clamp01(
        0.06
        + bump(0.30, 0.56, 0.16, 0.21, 0.92)
        + bump(0.70, 0.38, 0.14, 0.18, 0.60)
        + bump(0.54, 0.82, 0.22, 0.12, 0.30)
    )


def _ramp(c: Canvas, v):
    """数值 → 颜色（只用主题色：soft → accent → warn）。"""
    v = _clamp01(v)
    if v < 0.5:
        return cv.mix(c.theme.soft, c.theme.accent, v * 2.0)
    return cv.mix(c.theme.accent, c.theme.warn, (v - 0.5) * 2.0)


def _field_color(c: Canvas, v):
    """等值线图的底色：在色标上再掺一层浅底色，让等值线压得住（不引入新色相）。"""
    pale = (
        cv.mix(c.theme.soft, c.theme.accent, 0.30)
        if c.theme.dark
        else cv.mix(c.theme.white, c.theme.soft, 0.55)
    )
    return cv.mix(pale, _ramp(c, v), 0.62)


def _edge_cross(ia, ja, ib, jb, va, vb, level):
    if (va - level) * (vb - level) >= 0 or va == vb:
        return []
    f = (level - va) / (vb - va)
    return [(ia + (ib - ia) * f, ja + (jb - ja) * f)]


def _contour_segments(levels, nx, ny):
    """marching squares：返回 {level: [(p0, p1), ...]}，坐标是 0..1 的场坐标。"""
    vals = [[_field(i / nx, j / ny) for i in range(nx + 1)] for j in range(ny + 1)]
    segs = {lv: [] for lv in levels}

    def _norm(p):
        return (p[0] / nx, p[1] / ny)

    for j in range(ny):
        for i in range(nx):
            v00 = vals[j][i]
            v10 = vals[j][i + 1]
            v01 = vals[j + 1][i]
            v11 = vals[j + 1][i + 1]
            for lv in levels:
                cross = []
                cross += _edge_cross(i, j, i + 1, j, v00, v10, lv)
                cross += _edge_cross(i + 1, j, i + 1, j + 1, v10, v11, lv)
                cross += _edge_cross(i + 1, j + 1, i, j + 1, v11, v01, lv)
                cross += _edge_cross(i, j + 1, i, j, v01, v00, lv)
                if len(cross) == 2:
                    segs[lv].append((_norm(cross[0]), _norm(cross[1])))
                elif len(cross) == 4:
                    segs[lv].append((_norm(cross[0]), _norm(cross[1])))
                    segs[lv].append((_norm(cross[2]), _norm(cross[3])))
    return segs


def contour(c: Canvas, t: float):
    """二维场底色先浮现，再由左向右描出等值线（同心环）。"""
    plot = _frame(c)["plot"]
    nx, ny = 46, 25
    x0, y0, x1, y1 = plot
    w = x1 - x0
    h = y1 - y0

    # ① 场的底色（很浅，只用来托住曲线）
    for j in range(ny):
        for i in range(nx):
            fx = (i + 0.5) / nx
            fy = (j + 0.5) / ny
            a = cv.sstep(t, 0.01 + 0.24 * fx, 0.34 + 0.24 * fx)
            if a <= 0:
                continue
            v = _field(fx, fy)
            c.rect(
                (x0 + w * i / nx, y1 - h * (j + 1) / ny, x0 + w * (i + 1) / nx, y1 - h * j / ny),
                fill=cv.with_alpha(_field_color(c, v), int(255 * a)),
            )

    # ② 等值线：从散点插值出的场里按等值取线
    levels = [0.22, 0.38, 0.54, 0.70, 0.86]
    segs = _contour_segments(levels, nx, ny)
    prog = cv.sstep(t, 0.34, 0.94)
    if prog <= 0:
        return
    line_col = c.theme.accent_dk
    halo = cv.with_alpha(c.theme.white, 110)
    for lv in levels:
        for p0, p1 in segs[lv]:
            mx = (p0[0] + p1[0]) * 0.5
            if mx > prog * 1.06:
                continue
            a0 = (x0 + w * p0[0], y1 - h * p0[1])
            a1 = (x0 + w * p1[0], y1 - h * p1[1])
            c.line(a0, a1, halo, 2.6)
            c.line(a0, a1, line_col, 1.5)


def cloudmap(c: Canvas, t: float):
    """二维场按数值上色，色块像云图一样成片铺开。"""
    plot = _frame(c)["plot"]
    nx, ny = 62, 34
    x0, _y0, x1, y1 = plot
    w = x1 - x0
    h = y1 - plot[1]
    for j in range(ny):
        for i in range(nx):
            fx = (i + 0.5) / nx
            fy = (j + 0.5) / ny
            # 对角线扫入，像逐格着色
            a = cv.sstep(
                t,
                0.01 + 0.24 * (0.55 * fx + 0.45 * (1.0 - fy)),
                0.34 + 0.24 * (0.55 * fx + 0.45 * (1.0 - fy)),
            )
            if a <= 0:
                continue
            v = _field(fx, fy)
            c.rect(
                (x0 + w * i / nx, y1 - h * (j + 1) / ny, x0 + w * (i + 1) / nx, y1 - h * j / ny),
                fill=cv.with_alpha(_ramp(c, v), int(255 * a)),
            )


# ---------------------------------------------------------------- 向量场

_VF_COLS = 8
_VF_ROWS = 5


def _vf_vec(fx, fy):
    """绕中心的涡旋叠加一股向右的均匀流。"""
    dx, dy = fx - 0.48, fy - 0.52
    r = math.hypot(dx, dy) + 1e-6
    swirl = 0.9 / (r + 0.35)
    u = -dy / r * swirl + 0.55
    v = dx / r * swirl + 0.12
    return u, v


def vectorfield(c: Canvas, t: float):
    """网格上按场的方向与大小依次长出箭头。"""
    plot = _frame(c)["plot"]
    x0, y0, x1, y1 = plot
    w = x1 - x0
    h = y1 - y0
    for j in range(_VF_ROWS):
        for i in range(_VF_COLS):
            fx = (i + 0.5) / _VF_COLS
            fy = (j + 0.5) / _VF_ROWS
            a = cv.sstep(t, 0.03 + 0.52 * fx + 0.05 * (1 - fy), 0.14 + 0.52 * fx + 0.05 * (1 - fy))
            if a <= 0:
                continue
            u, v = _vf_vec(fx, fy)
            mag = math.hypot(u, v)
            scale = (7.0 + 9.0 * _clamp01(mag / 1.1)) * (0.35 + 0.65 * a)
            p0 = (x0 + w * fx, y1 - h * fy)
            dx, dy = u / mag * scale, -v / mag * scale
            p1 = (p0[0] + dx, p0[1] + dy)
            # 同一色相，靠不透明度区分强弱（像真实向量场图）
            alpha = int((130 + 110 * _clamp01(mag / 1.1)) * a)
            col = cv.with_alpha(c.theme.series[0], alpha)
            c.arrow(p0, p1, col, width=1.5, head=4.6)


# ---------------------------------------------------------------- 三维（等轴测）

ISO_O = (190.0, 124.0)  # 底面最靠近观察者的角
ISO_X = (151.0, -34.0)  # x 轴：向右上
ISO_Y = (-102.0, -23.0)  # y 轴：向左上
ISO_Z = 48.0  # z 轴高度


def _iso(x, y, z=0.0, zs=1.0):
    return (
        ISO_O[0] + ISO_X[0] * x + ISO_Y[0] * y,
        ISO_O[1] + ISO_X[1] * x + ISO_Y[1] * y - ISO_Z * z * zs,
    )


def _iso_axes(c: Canvas, a=255, div=4):
    """底面网格 + x/y 两根坐标轴（画在曲面之前，会被曲面遮住）。"""
    t = c.theme
    ax = cv.with_alpha(t.neutral, a)
    grid = cv.with_alpha(t.grid, int(a * 0.42))
    for i in range(div + 1):
        f = i / div
        c.line(_iso(f, 0), _iso(f, 1), grid, 1.0)
        c.line(_iso(0, f), _iso(1, f), grid, 1.0)
    c.line(_iso(0, 0), _iso(1.06, 0), ax, 1.6)
    c.line(_iso(0, 0), _iso(0, 1.06), ax, 1.6)
    for i in range(1, div + 1):
        f = i / div
        for base, tip in ((_iso(f, 0), _iso(f, -0.03)), (_iso(0, f), _iso(-0.03, f))):
            c.line(base, tip, ax, 1.2)


def _iso_zaxis(c: Canvas, a=255, corner=(0.0, 1.0), top=1.16):
    """z 轴（画在曲面之后，落在左前角，不会被曲面穿成一根柱子）。"""
    ax = cv.with_alpha(c.theme.neutral, a)
    p0 = _iso(corner[0], corner[1], 0.0)
    p1 = _iso(corner[0], corner[1], top)
    c.line(p0, p1, ax, 1.6)
    for i in range(1, 5):
        z = top * i / 4.4
        p = _iso(corner[0], corner[1], z)
        c.line((p[0] - 2.4, p[1]), (p[0] + 2.4, p[1]), ax, 1.2)


def _surface_field(u, v):
    """曲面高度场：中间起伏、边界落回底面附近（避免四角飞出细长的尖刺）。"""
    taper = (math.sin(math.pi * u) * math.sin(math.pi * v)) ** 0.22
    raw = (
        0.42
        + 0.34 * math.sin(2.3 * math.pi * u + 0.5) * math.cos(1.8 * math.pi * v + 0.2)
        + 0.14 * math.sin(3.6 * math.pi * v + 1.2)
    )
    return _clamp01(0.06 + 0.94 * _clamp01(raw) * taper)


def surface3d(c: Canvas, t: float):
    """等轴测视角的曲面网格：底面立起后，曲面由近及远一格一格铺满。"""
    _iso_axes(c, int(255 * cv.sstep(t, 0.0, 0.14)))
    n = 7
    reveal = cv.sstep(t, 0.20, 1.0) * (2 * n - 2)
    if reveal <= 0:
        _iso_zaxis(c, int(255 * cv.sstep(t, 0.02, 0.20)))
        return
    edge = cv.with_alpha(cv.mix(c.theme.ink, c.theme.accent_dk, 0.4), 150)
    cells = [(i, j) for j in range(n - 1) for i in range(n - 1)]
    cells.sort(key=lambda ij: -(ij[0] + ij[1]))  # 远 → 近，保证遮挡正确
    for i, j in cells:
        if (i + j) > reveal:
            continue
        u0, u1 = i / (n - 1), (i + 1) / (n - 1)
        v0, v1 = j / (n - 1), (j + 1) / (n - 1)
        corners = [
            (u0, v0, _surface_field(u0, v0)),
            (u1, v0, _surface_field(u1, v0)),
            (u1, v1, _surface_field(u1, v1)),
            (u0, v1, _surface_field(u0, v1)),
        ]
        pts = [_iso(u, v, z) for (u, v, z) in corners]
        zavg = sum(k[2] for k in corners) / 4.0
        c.polygon(pts, fill=cv.with_alpha(_ramp(c, zavg), 255))
        c.polyline(pts + [pts[0]], edge, width=0.9)
    _iso_zaxis(c, int(255 * cv.sstep(t, 0.02, 0.20)))


def _bar_matrix(i, j):
    return 0.24 + 0.72 * abs(math.sin(i * 1.15 + 0.45) * math.cos(j * 0.95 + 0.25))


def _shade(color, k):
    """把主题色按比例压暗（只用于三维面片的明暗区分，不引入新色相）。"""
    r, g, b, a = cv.rgb(color)
    return (int(r * k), int(g * k), int(b * k), a)


def _iso_bar(c: Canvas, x0, x1, y0, y1, h, base):
    """等轴测长方体：可见的两个侧面 + 顶面（侧面按主色压暗）。"""
    side_a = _shade(base, 0.80)
    side_b = _shade(base, 0.62)
    # y = y0 面（朝右下的侧面）
    c.polygon(
        [_iso(x0, y0, 0), _iso(x1, y0, 0), _iso(x1, y0, h), _iso(x0, y0, h)],
        fill=side_a,
    )
    # x = x0 面（朝左下的侧面）
    c.polygon(
        [_iso(x0, y0, 0), _iso(x0, y1, 0), _iso(x0, y1, h), _iso(x0, y0, h)],
        fill=side_b,
    )
    # 顶面
    c.polygon(
        [_iso(x0, y0, h), _iso(x1, y0, h), _iso(x1, y1, h), _iso(x0, y1, h)],
        fill=cv.with_alpha(base, 255),
    )


def bar3d(c: Canvas, t: float):
    """等轴测底面上，成片的柱群从底面长高（越靠前的柱子越晚长完）。"""
    _iso_axes(c, int(255 * cv.sstep(t, 0.0, 0.12)), div=4)
    n = 4
    k = cv.sstep(t, 0.06, 0.90)
    cells = [(i, j) for j in range(n) for i in range(n)]
    cells.sort(key=lambda ij: -(ij[0] + ij[1]))
    for i, j in cells:
        h = _bar_matrix(i, j) * k
        if h <= 0.004:
            continue
        # 统一用系列主色，靠面片明暗区分三个可见面（不做色标）
        _iso_bar(c, (i + 0.16) / n, (i + 0.84) / n, (j + 0.16) / n, (j + 0.84) / n, h, c.theme.series[0])
    _iso_zaxis(c, int(255 * cv.sstep(t, 0.02, 0.20)))


_LINE3D = []
for _k in range(40):
    _a = _k / 39.0
    _ang = 2.0 * math.pi * 2.05 * _a
    _LINE3D.append((0.5 + 0.31 * math.cos(_ang), 0.5 + 0.31 * math.sin(_ang), 0.06 + 0.94 * _a))


def line3d(c: Canvas, t: float):
    """等轴测空间里的折线按顺序延伸（三维轨迹）。"""
    base_a = int(255 * cv.sstep(t, 0.0, 0.16))
    _iso_axes(c, base_a, div=4)
    _iso_zaxis(c, base_a)
    col = c.theme.series[2]
    n = len(_LINE3D)
    g = cv.sstep(t, 0.10, 0.92) * (n - 1)
    if g <= 0:
        return
    full = int(g)
    path = _LINE3D[: full + 2] if full + 2 <= n else _LINE3D
    # 投影点（含最后一段的插值）
    pts = [_iso(x, y, z) for (x, y, z) in path]
    if full + 1 < n:
        f = g - full
        x0, y0, z0 = _LINE3D[full]
        x1, y1, z1 = _LINE3D[full + 1]
        tip = _iso(x0 + (x1 - x0) * f, y0 + (y1 - y0) * f, z0 + (z1 - z0) * f)
        pts = pts[:-1] + [tip]
    # 到基面的投影虚线（帮助读出空间位置）
    for i, (x, y, z) in enumerate(path[::5]):
        if i == 0:
            continue
        p = _iso(x, y, z)
        c.line(p, _iso(x, y, 0.0), cv.with_alpha(col, 70), 0.9, dash=(2.0, 2.6))
    c.polyline(pts, col, width=2.0)
    for p in pts[::3]:
        c.circle(p, 2.0, fill=cv.with_alpha(col, 220))
    c.circle(pts[-1], 3.4, fill=cv.with_alpha(col, 70))
    c.circle(pts[-1], 1.8, fill=cv.with_alpha(col, 235))


SCENES = {
    "figure_curve": curve,
    "figure_scatter": scatter,
    "figure_errorbar": errorbar,
    "figure_boxplot": boxplot,
    "figure_bar": bar,
    "figure_multibar": multibar,
    "figure_histogram": histogram,
    "figure_contour": contour,
    "figure_cloudmap": cloudmap,
    "figure_vectorfield": vectorfield,
    "figure_3dsurface": surface3d,
    "figure_3dbar": bar3d,
    "figure_3dline": line3d,
}