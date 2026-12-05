# -*- coding: utf-8 -*-
"""绘图 › 统计绘图 面板的动画场景（9 个 seaborn 风格统计图）。

每条动画都走同一条主线——**原始数据 → 统计量 → 图形**，让用户在 1 秒内看清
「这种统计图把数据变成了什么、图里每个视觉元素代表哪个统计量」：

- 直方图：基线散点（样本位置）→ 分箱 → 柱高（计数）→ 叠加平滑核密度曲线
- 一维核密度：柱顶阶梯 → 逐渐「抹平」成平滑密度曲线
- 二维核密度：散点云 → 密度热区 → 等高线环
- 箱线图：散点条 → 箱体（Q1~Q3）+ 中位线 + 须 → 离群点高亮
- 热力图：空矩阵 → 按值逐格染色 → 色带（低→高）示意
- 统计散点：点云 → 按类别分成两种颜色
- 统计柱状：每类聚合柱 → 柱顶置信区间须
- 回归图：散点 → 拟合线延伸 → 半透明置信带
- ECDF：单调阶梯从左下升到右上

素材里不写任何文字（i18n 规范），也不放数字刻度：图形本身足够表意。
所有颜色都取自 ``c.theme.*``，浅色/深色主题下都能读。

样本数据全部用确定性公式生成（固定列表 / LCG 高斯对），保证逐帧稳定、可复现。
"""

from __future__ import annotations

import math

import canvas as cv
from canvas import Canvas

# ---------------------------------------------------------------- 画布与绘图区

H = 146  # 本组动画槽逻辑高度（manifest 同值）
PLOT = (34, 16, 400, 128)  # 绘图区（x0, y0, x1, y1）：左侧留 y 轴、下方留刻度
HEAT_PLOT = (30, 16, 352, 128)  # 热力图：右侧留出竖向色带


# ---------------------------------------------------------------- 通用小工具


def _frame(c: Canvas, box=PLOT, grid_x: int = 5, grid_y: int = 3, grid: bool = True):
    """坐标轴框 + 网格，返回绘图区信息。"""
    return cv.chart_frame(c, box, grid=grid, grid_x=grid_x, grid_y=grid_y)


def _partial(pts, k: float):
    """按比例 k 取折线前缀（用于「曲线从左往右长出来」）。"""
    if k <= 0.0 or not pts:
        return []
    if k >= 1.0:
        return list(pts)
    n = len(pts) - 1
    pos = k * n
    i = int(pos)
    frac = pos - i
    out = list(pts[: i + 1])
    if i + 1 < len(pts):
        ax, ay = pts[i]
        bx, by = pts[i + 1]
        out.append((ax + (bx - ax) * frac, ay + (by - ay) * frac))
    return out


def _lcg(seed: int, n: int):
    """确定性线性同余随机序列（0..1），避免每帧重新随机导致抖动。"""
    s = seed & 0x7FFFFFFF
    out = []
    for _ in range(n):
        s = (1103515245 * s + 12345) & 0x7FFFFFFF
        out.append(s / 2147483648.0)
    return out


def _gauss_pairs(n: int, seed: int = 2024):
    """确定性 Box-Muller 高斯对，用于生成散点云。"""
    us = _lcg(seed, 2 * n)
    out = []
    for i in range(n):
        u1 = max(us[2 * i], 1e-6)
        u2 = us[2 * i + 1]
        r = math.sqrt(-2.0 * math.log(u1))
        out.append((r * math.cos(2.0 * math.pi * u2), r * math.sin(2.0 * math.pi * u2)))
    return out


def _hist(values, lo: float, hi: float, nbins: int):
    """等宽分箱计数（与 compute_histogram 的 linspace 分箱一致）。"""
    edges = [lo + (hi - lo) * i / nbins for i in range(nbins + 1)]
    counts = [0] * nbins
    span = hi - lo if hi > lo else 1.0
    for v in values:
        idx = int((v - lo) / span * nbins)
        counts[min(max(idx, 0), nbins - 1)] += 1
    return edges, counts


def _kde(values, xs, bw: float):
    """高斯核密度（与 compute_kde_1d 的 gaussian_kde 同一公式，只是自己算）。"""
    norm = 1.0 / (len(values) * bw * math.sqrt(2.0 * math.pi))
    out = []
    for x in xs:
        s = 0.0
        for v in values:
            d = (x - v) / bw
            s += math.exp(-0.5 * d * d)
        out.append(s * norm)
    return out


def _scale_to(vals, top: float):
    """按最大值归一化到 [0, top]。"""
    mx = max(vals) if vals else 0.0
    if mx <= 0:
        return [0.0 for _ in vals]
    return [v / mx * top for v in vals]


def _quantile(sorted_vals, q: float) -> float:
    n = len(sorted_vals)
    if n == 1:
        return sorted_vals[0]
    pos = q * (n - 1)
    i = int(math.floor(pos))
    f = pos - i
    if i + 1 < n:
        return sorted_vals[i] * (1.0 - f) + sorted_vals[i + 1] * f
    return sorted_vals[-1]


def _five(values, whis: float = 1.5):
    """五数概括 + 离群点（与 compute_boxplot_stats 的 whis 规则一致）。"""
    v = sorted(values)
    q1 = _quantile(v, 0.25)
    med = _quantile(v, 0.5)
    q3 = _quantile(v, 0.75)
    iqr = q3 - q1
    lo_f = q1 - whis * iqr
    hi_f = q3 + whis * iqr
    inside = [x for x in v if lo_f <= x <= hi_f]
    return {
        "q1": q1,
        "med": med,
        "q3": q3,
        "wl": inside[0] if inside else q1,
        "wu": inside[-1] if inside else q3,
        "out": [x for x in v if x < lo_f or x > hi_f],
    }


# ---------------------------------------------------------------- 样本数据

# 一维样本（右偏分布）——直方图 / 一维核密度 / ECDF 共用，0..1 归一化取值
SAMPLE = [
    0.05, 0.08, 0.10, 0.12, 0.14, 0.15, 0.17, 0.18, 0.20, 0.21,
    0.23, 0.24, 0.26, 0.27, 0.29, 0.30, 0.32, 0.33, 0.35, 0.36,
    0.38, 0.40, 0.42, 0.44, 0.47, 0.50, 0.53, 0.57, 0.62, 0.67,
    0.73, 0.79, 0.86, 0.92, 0.97,
]
SAMPLE_LO, SAMPLE_HI = 0.05, 0.97

# 箱线图样本：中段 16 个点 + 2 个高值离群点
BOX_SAMPLE = [
    0.30, 0.34, 0.37, 0.39, 0.41, 0.43, 0.45, 0.47, 0.48, 0.50,
    0.52, 0.54, 0.56, 0.58, 0.60, 0.62, 0.88, 1.00,
]
BOX_FIVE = _five(BOX_SAMPLE)
BOX_VMIN, BOX_VMAX = 0.26, 1.04

# 二维核密度：倾斜的散点云 + 对应的密度网格
_GW, _GH = 34, 16  # 密度网格列 / 行
_CX, _CY = 0.46, 0.50  # 散点云中心（归一化坐标）
_SX, _SY, _RHO = 0.088, 0.190, 0.55  # 两个方向的标准差 + 相关系数
_C2 = math.sqrt(1.0 - _RHO * _RHO)
_GD = _gauss_pairs(64, seed=2024)
CLOUD = [
    (
        min(max(_CX + _SX * gx, 0.02), 0.98),
        min(max(_CY + _SY * (_RHO * gx + _C2 * gy), 0.03), 0.97),
    )
    for gx, gy in _GD
]


def _cloud_density():
    grid = [[0.0] * _GW for _ in range(_GH)]
    for px, py in CLOUD:
        for r in range(_GH):
            cy = (r + 0.5) / _GH
            for k in range(_GW):
                cx = (k + 0.5) / _GW
                d2 = ((cx - px) / _SX) ** 2 + ((cy - py) / _SY) ** 2
                grid[r][k] += math.exp(-0.5 * d2)
    mx = max(max(row) for row in grid)
    return [[v / mx for v in row] for row in grid]


DENSITY = _cloud_density()

# 统计散点：两簇点云（分组着色）
_SC1 = _gauss_pairs(22, seed=1103)
_SC2 = _gauss_pairs(20, seed=3571)


def _cloud_from(pairs, cx, cy, sx, sy, rho=0.6):
    out = []
    c2 = math.sqrt(max(0.0, 1.0 - rho * rho))
    for gx, gy in pairs:
        ux = cx + sx * gx
        uy = cy + sy * (rho * gx + c2 * gy)
        out.append((min(max(ux, 0.03), 0.97), min(max(uy, 0.04), 0.96)))
    return out


SCAT_A = _cloud_from(_SC1, 0.31, 0.31, 0.145, 0.130, rho=0.55)
SCAT_B = _cloud_from(_SC2, 0.68, 0.66, 0.150, 0.135, rho=0.55)

# 热力图矩阵（0..1，行=Y 方向，列=X 方向）
HEAT = [
    [0.12, 0.24, 0.38, 0.52, 0.66, 0.79, 0.91, 0.97],
    [0.20, 0.33, 0.47, 0.61, 0.74, 0.86, 0.92, 0.78],
    [0.08, 0.16, 0.27, 0.41, 0.55, 0.64, 0.58, 0.44],
    [0.31, 0.40, 0.52, 0.63, 0.75, 0.88, 0.94, 0.71],
    [0.14, 0.22, 0.35, 0.46, 0.52, 0.67, 0.80, 0.89],
]

# ECDF：样本少一些，阶梯才看得清（n 个样本 = n 级台阶）；左侧密集 → 台阶陡
ECDF_SAMPLE = [
    0.05, 0.08, 0.10, 0.12, 0.15, 0.18, 0.22, 0.28, 0.36, 0.48, 0.62, 0.78, 0.95,
]

# 统计柱状：类别聚合值 + 置信区间半宽
BAR_VALUES = [0.44, 0.70, 0.34, 0.86, 0.58]
BAR_CI = [0.10, 0.14, 0.08, 0.12, 0.16]

# 回归图：沿 y = a + b·x 的带噪散点
REG_A, REG_B = 0.20, 0.56
REG_POINTS = []
for _i, (_gx, _gy) in enumerate(_gauss_pairs(22, seed=7711)):
    _x = 0.10 + 0.80 * ((_i + 0.5) / 22.0)
    _y = REG_A + REG_B * _x + 0.048 * _gy
    REG_POINTS.append((_x, min(max(_y, 0.05), 0.95)))


# ---------------------------------------------------------------- 1) 直方图


def histplot(c: Canvas, t: float):
    """样本位置（基线散点）→ 等宽分箱 → 柱高 = 箱内计数 → 叠加核密度曲线。"""
    fr = _frame(c)
    x0, y0, x1, y1 = fr["plot"]
    lo, hi = SAMPLE_LO, SAMPLE_HI
    edges, counts = _hist(SAMPLE, lo, hi, 9)
    cmax = max(counts)

    k_dots = cv.sstep(t, 0.02, 0.26)
    k_bin = cv.sstep(t, 0.14, 0.34)
    k_bar = cv.sstep(t, 0.30, 0.70)
    k_kde = cv.sstep(t, 0.64, 0.98)

    # 1) 原始数据：沿基线排布的样本点（每个点 = 一行数据）
    dot_a = int(210 * (1.0 - 0.72 * cv.sstep(t, 0.34, 0.62)))
    if k_dots > 0 and dot_a > 0:
        pts = []
        for i, v in enumerate(SAMPLE):
            px = x0 + (x1 - x0) * (v - lo) / (hi - lo)
            py = y1 - 4.5 - (i % 5) * 2.6
            pts.append((px, py))
        cv.scatter(c, pts[: int(round(k_dots * len(pts)))], c.theme.accent, r=1.9, alpha=dot_a)

    # 2) 分箱：等宽竖虚线（箱边界）；柱子长起来后淡出，避免压住柱体
    if k_bin > 0:
        bin_col = cv.with_alpha(c.theme.faint, int(170 * k_bin * (1.0 - 0.62 * k_bar)))
        for e in edges:
            ex = x0 + (x1 - x0) * (e - lo) / (hi - lo)
            c.dashed_line((ex, y1), (ex, y0 + 4), bin_col, 1.0, dash=(3.0, 3.0))

    # 3) 柱：高度 = 该箱内的样本数
    if k_bar > 0:
        heights = [v / cmax * 0.86 * k_bar for v in counts]
        cv.bars(c, fr["plot"], heights, cv.with_alpha(c.theme.accent, 135), gap=0.10, radius=1.4)

    # 4) 叠加核密度曲线（平滑版分布）
    if k_kde > 0:
        xs = [lo + (hi - lo) * i / 90 for i in range(91)]
        dens = _scale_to(_kde(SAMPLE, xs, 0.085), (y1 - y0) * 0.80)
        pts = [(x0 + (x1 - x0) * (x - lo) / (hi - lo), y1 - d) for x, d in zip(xs, dens)]
        cv.curve(c, _partial(pts, k_kde), c.theme.danger, width=2.0)


# ---------------------------------------------------------------- 2) 一维核密度


def kdeplot1d(c: Canvas, t: float):
    """柱顶阶梯（离散）→ 在时间轴上「抹平」成平滑密度曲线（体现平滑）。"""
    fr = _frame(c)
    x0, y0, x1, y1 = fr["plot"]
    lo, hi = SAMPLE_LO, SAMPLE_HI
    nb = 6
    edges, counts = _hist(SAMPLE, lo, hi, nb)
    cmax = max(counts)

    k_bar = cv.sstep(t, 0.02, 0.30)
    k_fade = cv.sstep(t, 0.34, 0.60)
    k_morph = cv.sstep(t, 0.40, 0.86)

    # 1) 粗分箱柱（先摆出「离散」的分布）
    bar_a = int(120 * (1.0 - k_fade))
    if k_bar > 0 and bar_a > 0:
        heights = [v / cmax * 0.86 * k_bar for v in counts]
        cv.bars(c, fr["plot"], heights, cv.with_alpha(c.theme.accent, bar_a), gap=0.14, radius=1.6)

    # 2) 同一 x 网格上：阶梯值 → 核密度值，按 k_morph 线性混合
    n = 90
    xs = [lo + (hi - lo) * i / n for i in range(n + 1)]
    span = hi - lo
    step_vals = []
    for x in xs:
        idx = min(max(int((x - lo) / span * nb), 0), nb - 1)
        step_vals.append(counts[idx] / cmax * 0.86)
    smooth_vals = _scale_to(_kde(SAMPLE, xs, 0.085), 0.86)
    vals = [s + (m - s) * k_morph for s, m in zip(step_vals, smooth_vals)]
    pts = [(x0 + (x1 - x0) * (x - lo) / span, y1 - v * (y1 - y0)) for x, v in zip(xs, vals)]

    if t <= 0.40:
        # 先从左往右画出阶梯折线
        cv.curve(c, _partial(pts, cv.sstep(t, 0.10, 0.40)), c.theme.faint, width=1.9)
    else:
        curve_col = cv.mix(c.theme.faint, c.theme.danger, k_morph)
        cv.curve(c, pts, curve_col, width=2.2)


# ---------------------------------------------------------------- 3) 二维核密度


def kdeplot2d(c: Canvas, t: float):
    """散点云 → 密度热区（从峰值向外扩散）→ 等高线环。"""
    fr = _frame(c)
    x0, y0, x1, y1 = fr["plot"]
    k_pts = cv.sstep(t, 0.02, 0.30)
    k_heat = cv.sstep(t, 0.22, 0.72)
    k_ring = cv.sstep(t, 0.60, 0.96)

    def to_px(nx, ny):
        return (x0 + (x1 - x0) * nx, y1 - (y1 - y0) * ny)

    # 1) 原始散点云（每个点 = 一行数据的两个数值）
    pts_a = int(205 * (1.0 - 0.86 * cv.sstep(t, 0.34, 0.64)))
    if k_pts > 0 and pts_a > 0:
        pts = [to_px(px, py) for px, py in CLOUD]
        cv.scatter(c, pts[: int(round(k_pts * len(pts)))], c.theme.accent, r=1.8, alpha=pts_a)

    # 2) 密度热区：阈值随时间下降 → 高密度中心先出现，低密度边缘后铺开
    if k_heat > 0:
        thresh = 0.78 - 0.70 * k_heat
        cw = (x1 - x0) / _GW
        ch = (y1 - y0) / _GH
        low = cv.with_alpha(c.theme.soft, int(155 * k_heat))
        high = cv.with_alpha(c.theme.accent, 240)
        for r in range(_GH):
            for k in range(_GW):
                v = DENSITY[r][k]
                if v < thresh:
                    continue
                col = cv.mix(low, high, v ** 0.85)
                xi = x0 + k * cw
                yi = y1 - (r + 1) * ch
                c.rect((xi + 0.2, yi + 0.2, xi + cw - 0.2, yi + ch - 0.2), fill=col)

    # 3) 等高线环：密度相同的区域（同一协方差的等概率椭圆，与上面散点云同源）
    if k_ring > 0:
        for i, lv in enumerate((0.85, 1.45, 2.05)):
            kk = cv.sstep(t, 0.60 + i * 0.07, 0.82 + i * 0.06)
            if kk <= 0:
                continue
            ring = []
            for j in range(49):
                a = 2.0 * math.pi * j / 48.0
                ex = _SX * lv * math.cos(a)
                ey = _SY * lv * (_RHO * math.cos(a) + _C2 * math.sin(a))
                ring.append(to_px(_CX + ex, _CY + ey))
            cv.curve(c, _partial(ring, kk), cv.with_alpha(c.theme.ink, 210), width=1.4)


# ---------------------------------------------------------------- 4) 箱线图


def boxplot(c: Canvas, t: float):
    """散点条 → 归纳出箱体（Q1~Q3）+ 中位线 + 须 + 离群点。"""
    fr = _frame(c, grid_x=4, grid_y=3)
    x0, y0, x1, y1 = fr["plot"]
    cx = (x0 + x1) / 2.0
    five = BOX_FIVE

    def yv(v):
        return y1 - (v - BOX_VMIN) / (BOX_VMAX - BOX_VMIN) * (y1 - y0)

    k_dots = cv.sstep(t, 0.02, 0.34)
    k_body = cv.sstep(t, 0.30, 0.60)
    k_whis = cv.sstep(t, 0.56, 0.80)
    k_out = cv.sstep(t, 0.76, 0.98)

    # 1) 原始散点条：一列数据的全部分布（横向抖动让重叠的点可分辨）
    dot_a = int(185 * (1.0 - 0.70 * cv.sstep(t, 0.42, 0.74)))
    jit = _lcg(991, len(BOX_SAMPLE))
    if k_dots > 0 and dot_a > 0:
        pts = []
        for i, v in enumerate(BOX_SAMPLE):
            pts.append((cx + (jit[i] - 0.5) * 46.0, yv(v)))
        for px, py in pts[: int(round(k_dots * len(pts)))]:
            c.circle((px, py), 1.7, fill=cv.with_alpha(c.theme.accent, dot_a))

    # 2) 箱体：从中间位置向 Q1/Q3 撑开（中间 50% 的数据）
    mid = yv(five["med"])
    top = mid + (yv(five["q3"]) - mid) * k_body
    bot = mid + (yv(five["q1"]) - mid) * k_body
    bw = 30.0
    if k_body > 0.02:
        c.rrect((cx - bw, top, cx + bw, bot), r=1.8,
                fill=cv.with_alpha(c.theme.accent, int(52 + 30 * k_body)),
                outline=cv.with_alpha(c.theme.accent, 235), width=1.5)
        # 中位线
        c.line((cx - bw, mid), (cx + bw, mid), cv.with_alpha(c.theme.accent_dk, 245), 2.4)

    # 3) 须：从箱体延伸到 Q1-1.5IQR / Q3+1.5IQR 内最远的非离群值
    if k_whis > 0:
        wu_y = top + (yv(five["wu"]) - top) * k_whis
        wl_y = bot + (yv(five["wl"]) - bot) * k_whis
        wh_col = cv.with_alpha(c.theme.accent_dk, 230)
        c.line((cx, wu_y), (cx, top), wh_col, 1.5)
        c.line((cx, bot), (cx, wl_y), wh_col, 1.5)
        for yy in (wu_y, wl_y):
            c.line((cx - bw * 0.42, yy), (cx + bw * 0.42, yy), wh_col, 1.6)

    # 4) 离群点：落在须之外的点单独标出来
    if k_out > 0:
        for v in five["out"]:
            py = yv(v)
            r = 2.8 + 0.9 * cv.pulse(t, 0.78, 1.0)
            c.circle((cx, py), r, fill=cv.with_alpha(c.theme.danger, int(215 * k_out)),
                     outline=cv.with_alpha(c.theme.danger, 250), width=1.1)


# ---------------------------------------------------------------- 5) 热力图


def heatmap(c: Canvas, t: float):
    """矩阵方格按值染色（低→高渐变），右侧色带示意数值与颜色的对应。"""
    frame = cv.chart_frame(c, HEAT_PLOT, grid=False)
    x0, y0, x1, y1 = frame["plot"]
    rows = len(HEAT)
    cols = len(HEAT[0])
    cw = (x1 - x0) / cols
    ch = (y1 - y0) / rows

    k_grid = cv.sstep(t, 0.02, 0.26)
    k_fill = cv.sstep(t, 0.18, 0.86)
    k_legend = cv.sstep(t, 0.68, 0.96)

    # 数值 → 颜色：低值取浅色底、高值取主色（与色图 linear 映射同理）
    low = cv.with_alpha(c.theme.soft, 120)
    high = cv.with_alpha(c.theme.accent, 245)

    # 1) 空矩阵：方格骨架
    if k_grid > 0:
        line_col = cv.with_alpha(c.theme.faint, int(120 * k_grid))
        c.rect((x0, y0, x1, y1), outline=line_col, width=1.2)
        for k in range(1, cols):
            c.line((x0 + k * cw, y0), (x0 + k * cw, y1), line_col, 1.0)
        for r in range(1, rows):
            c.line((x0, y0 + r * ch), (x1, y0 + r * ch), line_col, 1.0)

    # 2) 逐格染色：斜向左→右扫过（每个格子的颜色 = 该行列组合的聚合值）
    if k_fill > 0:
        start = x0 + (x1 - x0) * (1.0 - k_fill)
        for r in range(rows):
            for k in range(cols):
                v = HEAT[r][k]
                col = cv.mix(low, high, v)
                xa = max(x0 + k * cw, start)
                xb = x0 + (k + 1) * cw
                if xb - xa < 1.4:
                    continue
                ya = y0 + r * ch
                c.rect((xa + 0.6, ya + 0.6, xb - 0.6, ya + ch - 0.6), fill=col)

    # 3) 色带：上=高值、下=低值，与矩阵共用同一套 low→high 颜色（不透明版）+ 三档刻度
    if k_legend > 0:
        lx0 = x1 + 14
        lx1 = lx0 + 15
        ly0 = y0 + (y1 - y0) * 0.06
        ly1 = y1 - (y1 - y0) * 0.06
        legend_low = cv.with_alpha(c.theme.soft, 255)
        legend_high = cv.with_alpha(c.theme.accent, 255)
        steps = 18
        for i in range(steps):
            f0 = i / steps
            f1 = (i + 1) / steps
            col = cv.mix(legend_low, legend_high, 1.0 - (f0 + f1) / 2.0)
            ya = ly0 + (ly1 - ly0) * f0
            yb = ly0 + (ly1 - ly0) * f1
            c.rect((lx0, ya, lx1, yb), fill=cv.with_alpha(col, int(245 * k_legend)))
        c.rect((lx0, ly0, lx1, ly1), outline=cv.with_alpha(c.theme.neutral, int(200 * k_legend)), width=1.1)
        tick_col = cv.with_alpha(c.theme.neutral, int(220 * k_legend))
        for f in (0.0, 0.5, 1.0):
            ty = ly0 + (ly1 - ly0) * f
            c.line((lx0 - 3.5, ty), (lx0 - 0.5, ty), tick_col, 1.2)


# ---------------------------------------------------------------- 6) 统计散点


def scatterplot(c: Canvas, t: float):
    """点云按类别分两种颜色（每点 = 一行数据；分组后颜色=类别）。"""
    fr = _frame(c, grid_x=5, grid_y=3)
    x0, y0, x1, y1 = fr["plot"]

    def to_px(cloud):
        return [(x0 + (x1 - x0) * px, y1 - (y1 - y0) * py) for px, py in cloud]

    k_a = cv.sstep(t, 0.03, 0.52)
    k_b = cv.sstep(t, 0.30, 0.88)

    pts_a = to_px(SCAT_A)
    pts_b = to_px(SCAT_B)
    if k_a > 0:
        cv.scatter(c, pts_a[: int(round(k_a * len(pts_a)))], c.theme.accent, r=2.2, alpha=225)
    if k_b > 0:
        cv.scatter(c, pts_b[: int(round(k_b * len(pts_b)))], c.theme.purple, r=2.2, alpha=225)


# ---------------------------------------------------------------- 7) 统计柱状


def barplot(c: Canvas, t: float):
    """每个类别一根聚合柱 → 柱顶加置信区间须（误差棒）。"""
    fr = _frame(c, grid_x=5, grid_y=3)
    x0, y0, x1, y1 = fr["plot"]
    n = len(BAR_VALUES)
    slot = (x1 - x0) / n
    bw = slot * 0.52

    # 1) 柱：高度 = 该类别聚合后的统计量
    for i, v in enumerate(BAR_VALUES):
        k = cv.sstep(t, 0.03 + i * 0.045, 0.42 + i * 0.045)
        if k <= 0:
            continue
        bh = (y1 - y0) * v * k
        cx = x0 + slot * (i + 0.5)
        c.rrect((cx - bw / 2, y1 - bh, cx + bw / 2, y1), r=1.6,
                fill=cv.with_alpha(c.theme.accent, 150),
                outline=cv.with_alpha(c.theme.accent, 215), width=1.2)
        # 类别刻度
        c.line((cx, y1), (cx, y1 + 3), cv.with_alpha(c.theme.neutral, 210), 1.2)

    # 2) 柱顶置信区间须：上下界 + 端帽
    for i, v in enumerate(BAR_VALUES):
        k = cv.sstep(t, 0.52 + i * 0.05, 0.86 + i * 0.04)
        if k <= 0:
            continue
        lo = max(0.02, v - BAR_CI[i])
        hi = min(0.99, v + BAR_CI[i])
        cx = x0 + slot * (i + 0.5)
        top_y = y1 - (y1 - y0) * hi
        bot_y = y1 - (y1 - y0) * lo
        mid_y = y1 - (y1 - y0) * v
        col = cv.with_alpha(c.theme.ink, 235)
        c.line((cx, mid_y), (cx, mid_y - (mid_y - top_y) * k), col, 1.5)
        c.line((cx, mid_y), (cx, mid_y + (bot_y - mid_y) * k), col, 1.5)
        for yy in (top_y, bot_y):
            half = (bw / 2) * 0.62 * k
            c.line((cx - half, yy), (cx + half, yy), col, 1.5)


# ---------------------------------------------------------------- 8) 回归图


def regplot(c: Canvas, t: float):
    """散点 + 拟合线（从左往右延伸）+ 半透明置信带。"""
    fr = _frame(c, grid_x=5, grid_y=3)
    x0, y0, x1, y1 = fr["plot"]

    def px(xv):
        return x0 + (x1 - x0) * xv

    def py(yv):
        return y1 - (y1 - y0) * yv

    k_pts = cv.sstep(t, 0.02, 0.42)
    k_line = cv.sstep(t, 0.34, 0.76)
    k_band = cv.sstep(t, 0.58, 0.98)

    # 拟合线采样
    xs = [0.10 + 0.80 * i / 60 for i in range(61)]
    ys = [REG_A + REG_B * x for x in xs]

    # 1) 置信带：最先画（半透明填充在 RGBA 画布上是覆盖语义，
    #    必须画在散点与拟合线之前，否则会把它们整片抹掉）
    if k_band > 0:
        upper, lower = [], []
        for x, y in zip(xs, ys):
            half = 0.050 + 0.100 * ((x - 0.5) / 0.40) ** 2
            upper.append((px(x), py(min(y + half, 0.99))))
            lower.append((px(x), py(max(y - half, 0.01))))
        # 带宽随时间张开（从 0 扩到实际宽度）
        mid = [(px(x), py(y)) for x, y in zip(xs, ys)]
        up = [(mx + (ux - mx), my + (uy - my) * k_band) for (mx, my), (ux, uy) in zip(mid, upper)]
        lo = [(mx + (lx - mx), my + (ly - my) * k_band) for (mx, my), (lx, ly) in zip(mid, lower)]
        poly = _partial(up, k_band) + list(reversed(_partial(lo, k_band)))
        if len(poly) >= 3:
            c.polygon(poly, fill=cv.with_alpha(c.theme.danger, int(52 * k_band)))

    # 2) 散点（压在带上面，保证「每个点=一行数据」看得见）
    if k_pts > 0:
        pts = [(px(xv), py(yv)) for xv, yv in REG_POINTS]
        cv.scatter(c, pts[: int(round(k_pts * len(pts)))], c.theme.accent, r=2.1, alpha=210)

    # 3) 拟合线
    if k_line > 0:
        line = [(px(x), py(y)) for x, y in zip(xs, ys)]
        cv.curve(c, _partial(line, k_line), c.theme.danger, width=2.3)


# ---------------------------------------------------------------- 9) ECDF


def ecdfplot(c: Canvas, t: float):
    """经验累积分布：单调不减的阶梯，从左下升到右上。"""
    fr = _frame(c, grid_x=4, grid_y=4)
    x0, y0, x1, y1 = fr["plot"]
    vals = sorted(ECDF_SAMPLE)
    n = len(vals)
    lo, hi = 0.02, 1.02
    span = hi - lo

    # 阶梯折线：每个样本在 x 处上升 1/n，最后补一段到右边界
    pts = []
    prev_y = y1
    for i, v in enumerate(vals):
        xv = x0 + (x1 - x0) * (v - lo) / span
        pts.append((xv, prev_y))
        ny = y1 - (y1 - y0) * ((i + 1) / n)
        pts.append((xv, ny))
        prev_y = ny
    pts.append((x1, prev_y))

    k = cv.sstep(t, 0.03, 0.92)
    cv.curve(c, _partial(pts, k), c.theme.accent, width=2.2)


SCENES = {
    "stats_histplot": histplot,
    "stats_kde1d": kdeplot1d,
    "stats_kde2d": kdeplot2d,
    "stats_boxplot": boxplot,
    "stats_heatmap": heatmap,
    "stats_scatter": scatterplot,
    "stats_barplot": barplot,
    "stats_regplot": regplot,
    "stats_ecdf": ecdfplot,
}