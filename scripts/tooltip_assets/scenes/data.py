# -*- coding: utf-8 -*-
"""「数据操作」页的动画场景（排序与筛选 / 计算列 / 数据变换 / 数据校验）。

场景只画**数据形状怎么变**：先选中目标 → 再变形 → 最后终态高亮。
几何用「列边界 xs / 行边界 ys」描述，逐行绘制，这样行可以独立移动（排序）。
颜色一律取自 ``Canvas.theme``；素材保持透明底、不烘焙任何中英文文字（只用数字与符号）。

⚠️ Pillow 的 ``ImageDraw`` 在 RGBA 画布上是**覆盖**语义（不做 alpha 混合），
所以半透明的强调色/光晕一律走 ``_compose``：先画到临时图层再 ``alpha_composite``
合成回去，否则会把下面的内容「盖成半透明」。
"""

from __future__ import annotations

import math

import canvas as cv
from canvas import Canvas

# ---------------------------------------------------------------- 版面与数据

X0, X1 = 22.0, 406.0  # 表格左右边界（428 宽，左右各留 22）
Y0, Y1 = 20.0, 118.0  # 表格上下边界（上面 20 留角标，下面 14 留边距）
HEADER_H = 16.0  # 表头行高
RADIUS = 4.0
LOGICAL_CX = 214.0  # 画布水平中心

# 5 行 × 4 列示例数据：数字是「内容占位横线」占单元格宽度的比例。
# 第 0 列是短标识（行名），其余 3 列是数值列（长度即「大小」，排序动画靠它读）。
ROWS = [
    (0.50, 0.52, 0.30, 0.66),
    (0.66, 0.78, 0.52, 0.40),
    (0.38, 0.34, 0.44, 0.55),
    (0.58, 0.62, 0.62, 0.30),
    (0.44, 0.44, 0.36, 0.72),
]
N_ROWS = len(ROWS)


# ---------------------------------------------------------------- 局部图元


def _rgba(color, alpha=255):
    """主题色 + alpha。"""
    r, g, b, a = cv.rgb(color)
    return (r, g, b, int(a * alpha / 255.0))


def _cols(x0, widths):
    xs = [x0]
    for w in widths:
        xs.append(xs[-1] + w)
    return xs


def _scale(widths, total):
    """按比例把一组列宽缩放到总宽 total。"""
    s = float(sum(widths)) or 1.0
    return [w * total / s for w in widths]


def _lerp(a, b, k):
    return a + (b - a) * k


def _lerp_list(a, b, k):
    return [_lerp(x, y, k) for x, y in zip(a, b)]


def _compose(c: Canvas, box, draw_fn, alpha=255):
    """把 box 区域画到临时图层上，再按 alpha 合成回画布。

    Pillow 对 RGBA 画布的 ImageDraw 是覆盖语义，半透明色会「吃掉」下面的内容；
    这里用真正的 alpha 合成，保证内容不被半透明强调层洗掉。
    ``alpha`` 作用在整层上，用于交叉淡入淡出。
    """
    if alpha <= 0:
        return
    sub = Canvas(c.theme, width=c.w, height=c.h)
    draw_fn(sub)
    k = c.k
    x0 = max(0, int(math.floor(box[0] * k)) - 2)
    y0 = max(0, int(math.floor(box[1] * k)) - 2)
    x1 = min(c.img.size[0], int(math.ceil(box[2] * k)) + 2)
    y1 = min(c.img.size[1], int(math.ceil(box[3] * k)) + 2)
    if x1 <= x0 or y1 <= y0:
        return
    region = sub.img.crop((x0, y0, x1, y1))
    if alpha < 255:
        region.putalpha(region.getchannel("A").point(lambda v: v * alpha // 255))
    c.img.alpha_composite(region, (x0, y0))


def _tint(c: Canvas, box, color, alpha):
    """矩形半透明叠加（真正的 alpha 混合）。"""
    if alpha <= 0:
        return
    a = min(255, int(alpha))
    _compose(c, box, lambda s: s.rect(box, fill=_rgba(color, a)))


def _tint_r(c: Canvas, box, color, alpha, r=2.6, outline=None, outline_alpha=0):
    """圆角矩形半透明叠加（光晕/胶囊）。"""
    if alpha <= 0 and outline_alpha <= 0:
        return
    a = min(255, int(alpha))
    oa = min(255, int(outline_alpha))
    fill = _rgba(color, a) if a > 0 else None
    line = _rgba(outline or color, oa) if oa > 0 else None

    def draw(s: Canvas):
        s.rrect(box, r=r, fill=fill, outline=line, width=1.1)

    _compose(c, box, draw)


def _band(c: Canvas, xs, y0, y1, fill=None, line_alpha=150, width=1.0, top=True, bottom=True):
    """一行表格带：底色 + 竖分隔线 + 上下横线。"""
    line = _rgba(c.theme.grid, line_alpha)
    if fill is not None:
        c.rect((xs[0], y0, xs[-1], y1), fill=fill)
    for xv in xs[1:-1]:
        c.line((xv, y0), (xv, y1), line, width)
    if top:
        c.line((xs[0], y0), (xs[-1], y0), line, width)
    if bottom:
        c.line((xs[0], y1), (xs[-1], y1), line, width)


def _marks(c: Canvas, xs, y0, y1, fracs, color, width=2.0, pad=0.16, alpha=255):
    """在行的每个格子里画一条「内容」占位横线。"""
    cy = (y0 + y1) / 2
    for i, fx in enumerate(fracs):
        if fx <= 0 or i + 1 >= len(xs):
            continue
        xa, xb = xs[i], xs[i + 1]
        w = xb - xa
        if w < 8:
            continue
        left = xa + w * pad
        c.line((left, cy), (left + w * fx, cy), _rgba(color, alpha), width)


def _header(c: Canvas, xs, y0, y1, tint=None, tint_cols=(), tint_alpha=0, mark_alpha=215):
    """表头带：浅底 + 目标列高亮 + 短粗的列名占位线。"""
    c.rect((xs[0], y0, xs[-1], y1), fill=_rgba(c.theme.soft, 205))
    if tint is not None and tint_alpha > 0:
        for i in tint_cols:
            if 0 <= i < len(xs) - 1:
                _tint(c, (xs[i], y0, xs[i + 1], y1), tint, tint_alpha)
    line = _rgba(c.theme.grid, 165)
    for xv in xs[1:-1]:
        c.line((xv, y0), (xv, y1), line, 1.0)
    for i in range(len(xs) - 1):
        w = xs[i + 1] - xs[i]
        if w < 8:
            continue
        c.line((xs[i] + w * 0.18, (y0 + y1) / 2), (xs[i] + w * 0.60, (y0 + y1) / 2),
               _rgba(c.theme.ink, mark_alpha), 2.4)


def _frame(c: Canvas, xs, y0, y1, color=None, width=1.4):
    c.rrect((xs[0], y0, xs[-1], y1), r=RADIUS, fill=None,
            outline=_rgba(color or c.theme.grid, 180), width=width)


def _num_badge(c: Canvas, center, n, color, r=5.8, fill_alpha=52):
    """带数字的语义角标（排序优先级 / 校验问题数）。"""
    c.circle(center, r, fill=_rgba(color, fill_alpha), outline=color, width=1.4)
    c.text(center, str(n), color, size=max(7, int(r * 1.45)), anchor="mm")


def _check(c: Canvas, center, color=None, r=4.6):
    cv.badge(c, center, r, "check", color or c.theme.success)


def _chevron(c: Canvas, center, direction, color, size=4.0, width=2.0):
    cv.chevron(c, center, direction, size=size, color=color, width=width)


def _solid(base, color, k, alpha=255):
    """把半透明观感烘焙成不透明色：底色已知时用它代替 alpha 叠色。

    素材是透明底位图，alpha 通道越简单（大片 255）WebP 越小；
    图层内部先用底色混出目标色，再以 alpha=255 绘制。
    """
    r = cv.mix(base, color, k)
    return (r[0], r[1], r[2], alpha)


def _line_a(c: Canvas, p0, p1, color, alpha, width=2.0, dash=None):
    """按 alpha 画线；alpha 太小时跳过（RGBA 画布上 alpha=0 会挖洞）。"""
    if alpha <= 2:
        return
    c.line(p0, p1, _rgba(color, int(alpha)), width, dash=dash)


def _pill(c: Canvas, box, color, alpha, r=1.8):
    """按 alpha 画胶囊；alpha 太小时跳过。"""
    if alpha <= 2:
        return
    c.rrect(box, r=r, fill=_rgba(color, int(alpha)), outline=None)


# ---------------------------------------------------------------- 排序与筛选


def _sorted_order(keys, dirs):
    return sorted(range(N_ROWS), key=lambda i: tuple(dirs[j] * ROWS[i][keys[j]] for j in range(len(keys))))


def _sort_scene(c: Canvas, t: float, keys, dirs, *, clear=False):
    """排序：高亮排序列 → 行按该列重排 → 终态高亮。

    ``clear=True`` 反向播：从已排序状态滑回原始行序，箭头淡出、打叉收尾。
    """
    xs = _cols(X0, _scale([1.0, 1.12, 1.06, 1.0], X1 - X0))
    body_y0 = Y0 + HEADER_H
    row_h = (Y1 - body_y0) / N_ROWS
    accent, success = c.theme.accent, c.theme.success

    order = _sorted_order(keys, dirs)
    if clear:
        start = {row: order.index(row) for row in range(N_ROWS)}
        end = {row: row for row in range(N_ROWS)}
    else:
        start = {row: row for row in range(N_ROWS)}
        end = {row: order.index(row) for row in range(N_ROWS)}

    k_sel = cv.sstep(t, 0.02, 0.18)  # 选中目标列
    k_move = cv.sstep(t, 0.24, 0.64)  # 行重排
    k_end = cv.sstep(t, 0.70, 0.96)  # 终态高亮

    # ---- 表头 + 排序列标记
    _header(c, xs, Y0, body_y0, tint=accent, tint_cols=keys,
            tint_alpha=int(58 * k_sel * (1 - 0.35 * k_end)))
    if clear:
        fade = 1.0 - cv.sstep(t, 0.16, 0.46)
        for j, key in enumerate(keys):
            _chevron(c, (xs[key + 1] - 9, (Y0 + body_y0) / 2), "up" if dirs[j] > 0 else "down",
                     _rgba(accent, int(230 * fade)))
        if k_end > 0.05:
            cv.badge(c, (xs[key + 1] - 9, Y0 - 9), 4.8, "cross",
                     _rgba(c.theme.danger, int(225 * k_end)), _rgba(c.theme.danger, int(40 * k_end)))
    else:
        for j, key in enumerate(keys):
            if k_sel <= 0.02:
                break
            _chevron(c, (xs[key + 1] - 9, (Y0 + body_y0) / 2), "up" if dirs[j] > 0 else "down",
                     _rgba(accent, int(240 * k_sel)))
        if len(keys) > 1:
            for j, key in enumerate(keys):
                _num_badge(c, ((xs[key] + xs[key + 1]) / 2, Y0 - 9), j + 1,
                           _rgba(accent, int(250 * k_sel)))

    # ---- 静态表格：格子先铺好（行内容再滑动，表格始终完整）
    for r in range(N_ROWS):
        ry0 = body_y0 + r * row_h
        ry1 = ry0 + row_h
        fill = _rgba(c.theme.surface, 240)
        if r % 2 == 1:  # 隔行淡底：深色主题下也能看清一行一行
            fill = cv.mix(fill, _rgba(c.theme.ink, 170), 0.07)
        _band(c, xs, ry0, ry1, fill=fill)

    # ---- 行内容：从原位置滑到排好序的位置（移动中带光晕，指明「这一行在动」）
    items = sorted(((start[row] + (end[row] - start[row]) * k_move, row) for row in range(N_ROWS)),
                   key=lambda it: it[0])
    moving_k = math.sin(math.pi * k_move) if k_move < 1.0 else 0.0
    for slot, row in items:
        ry0 = body_y0 + slot * row_h
        ry1 = ry0 + row_h
        if start[row] != end[row] and moving_k > 0.01:
            halo = (xs[0] + 2, ry0 + 1.5, xs[-1] - 2, ry1 - 1.5)
            _tint_r(c, halo, accent, int(26 * moving_k), r=2.6,
                    outline=accent, outline_alpha=int(150 * moving_k))
        _marks(c, xs, ry0, ry1, ROWS[row], c.theme.ink, alpha=200)

    # ---- 终态：排序列绿框 / 清除排序后回到索引序
    if k_end > 0.02:
        for slot, row in items:
            ry0 = body_y0 + slot * row_h
            ry1 = ry0 + row_h
            a = int(26 * cv.clamp(k_end * 1.5 - slot * 0.11))
            for col in ([0] if clear else list(keys)):
                _tint(c, (xs[col], ry0, xs[col + 1], ry1), success, a)
            if clear and k_end > 0.2:
                c.circle((xs[0] + (xs[1] - xs[0]) * 0.5, (ry0 + ry1) / 2), 2.1,
                         fill=_rgba(success, int(240 * k_end)))

    if k_end > 0.05:
        for col in ([0] if clear else list(keys)):
            c.rect((xs[col], body_y0, xs[col + 1], Y1), fill=None,
                   outline=_rgba(success, int(210 * k_end)), width=1.3)
    if k_end > 0.4:
        _check(c, ((xs[0] + xs[1]) / 2, Y0 - 9), _rgba(success, int(240 * k_end)))
    _frame(c, xs, Y0, Y1)


# ---------------------------------------------------------------- 计算列


def _computed_column(c: Canvas, t: float):
    """计算列：框住两列输入 → 公式条出现（虚线依赖）→ 新列从右侧长出并高亮。"""
    accent, success = c.theme.accent, c.theme.success
    y0, y1 = 36.0, 115.0
    w_start = [58.0, 128.0, 122.0, 0.0]
    w_end = [56.0, 116.0, 106.0, 106.0]
    k_sel = cv.sstep(t, 0.0, 0.16)
    k_new = cv.sstep(t, 0.26, 0.62)
    k_end = cv.sstep(t, 0.68, 0.95)

    xs = _cols(X0, _lerp_list(w_start, w_end, k_new))
    body_y0 = y0 + HEADER_H
    row_h = (y1 - body_y0) / 4
    cx_new = X1 - 106.0 / 2  # 新列最终中心（公式条位置固定）
    pill = (cx_new - 46, 4.0, cx_new + 46, 22.0)

    # ---- 依赖虚线：A、B 表头顶端 → 公式条左侧
    if k_sel > 0.02:
        link = _rgba(accent, int(190 * k_sel))
        for col, ry in ((1, 10.0), (2, 16.0)):
            cx = (xs[col] + xs[col + 1]) / 2
            c.polyline([(cx, y0), (cx, ry), (pill[0] + 2, ry)], link, 1.2, dash=(3.0, 2.4))
        c.arrow((cx_new, pill[3] + 1), (cx_new, y0 - 2), _rgba(accent, int(220 * k_sel)), 1.5, 4.5)

    # ---- 公式条：两个输入项 + 加号 + 等号 + 结果槽
    if k_sel > 0.02:
        c.rrect(pill, r=4.0, fill=_rgba(c.theme.surface, 245),
                outline=_rgba(accent, int(210 * k_sel)), width=1.3)
        cy = (pill[1] + pill[3]) / 2
        for xa in (pill[0] + 9, pill[0] + 41):
            c.line((xa, cy), (xa + 18, cy), _rgba(c.theme.ink, int(225 * k_sel)), 2.2)
        c.line((pill[0] + 34, cy - 4), (pill[0] + 34, cy + 4), _rgba(accent, int(240 * k_sel)), 1.7)
        c.line((pill[0] + 30, cy), (pill[0] + 38, cy), _rgba(accent, int(240 * k_sel)), 1.7)
        for dy in (-2.2, 2.2):
            c.line((pill[0] + 64, cy + dy), (pill[0] + 70, cy + dy),
                   _rgba(c.theme.ink, int(185 * k_sel)), 1.4)
        slot = (pill[2] - 15, cy)
        if k_end < 0.45:
            c.circle(slot, 3.4, fill=_rgba(accent, int(210 * k_sel * (1 - k_end * 2.2))))
        else:
            _check(c, slot, _rgba(success, int(240 * (k_end - 0.45) * 1.9)))

    # ---- 表头与行
    _header(c, xs, y0, body_y0, tint=accent, tint_cols=(1, 2), tint_alpha=int(44 * k_sel))
    for r in range(4):
        ry0 = body_y0 + r * row_h
        ry1 = ry0 + row_h
        fill = _rgba(c.theme.surface, 240)
        if r % 2 == 1:
            fill = cv.mix(fill, _rgba(c.theme.ink, 170), 0.07)
        _band(c, xs, ry0, ry1, fill=fill)
        fracs = [ROWS[r][0], ROWS[r][1], ROWS[r][2], ROWS[r][3] * k_new]
        _marks(c, xs, ry0, ry1, fracs, c.theme.ink, alpha=225)
        # 输入列淡高亮（参与运算的两列）
        a = int(18 * k_sel * (1 - k_end))
        for col in (1, 2):
            _tint(c, (xs[col], ry0, xs[col + 1], ry1), accent, a)
        # 新列：成功色淡底
        _tint(c, (xs[3], ry0, xs[4], ry1), success, int(30 * k_end))
    # 新列表头
    _tint(c, (xs[3], y0, xs[4], body_y0), success, int(120 * k_new))

    if k_end > 0.35:
        c.rect((xs[3], body_y0, xs[4], y1), fill=None,
               outline=_rgba(success, int(210 * k_end)), width=1.3)

    _frame(c, xs, y0, y1)


def _recompute_all(c: Canvas, t: float):
    """全部重算：已存计算列处于「待重算」→ 自上而下刷新 → 变回正常并打勾。"""
    accent, success, warn = c.theme.accent, c.theme.success, c.theme.warn
    xs = _cols(X0, _scale([0.82, 1.0, 1.0, 1.18], X1 - X0))
    body_y0 = Y0 + HEADER_H
    row_h = (Y1 - body_y0) / 5
    k_sel = cv.sstep(t, 0.0, 0.14)
    k_run = cv.sstep(t, 0.16, 0.74)
    k_end = cv.sstep(t, 0.76, 0.96)

    done = cv.sstep(t, 0.5, 0.82)
    _header(c, xs, Y0, body_y0, tint=cv.mix(warn, success, done), tint_cols=(3,),
            tint_alpha=int(70 * k_sel * (1 - 0.25 * k_end)))
    for r in range(5):
        ry0 = body_y0 + r * row_h
        ry1 = ry0 + row_h
        fill = _rgba(c.theme.surface, 240)
        if r % 2 == 1:
            fill = cv.mix(fill, _rgba(c.theme.ink, 170), 0.07)
        _band(c, xs, ry0, ry1, fill=fill)
        _marks(c, xs, ry0, ry1, ROWS[r], c.theme.ink, alpha=200)
        # 计算列：待重算（金黄）→ 刷新完成（绿），刷新前沿行扫过
        prog = cv.clamp((k_run - r * 0.11) * 2.6)
        if k_sel > 0.02:
            _tint(c, (xs[3], ry0, xs[4], ry1), cv.mix(_rgba(warn, 255), _rgba(success, 255), prog),
                  int((60 - 18 * prog) * k_sel))
        dot = (xs[4] - 7, (ry0 + ry1) / 2)
        c.circle(dot, 2.0, fill=cv.mix(_rgba(warn, 235), _rgba(success, 235), prog))
        if 0.06 < prog < 0.94:  # 正在刷新的那一行：顶边亮线
            c.line((xs[3], ry0), (xs[4], ry0), _rgba(accent, int(200 * math.sin(math.pi * prog))), 1.6)

    # 表头右侧的刷新弧线（旋转）
    hx = xs[4] - 8
    hy = (Y0 + body_y0) / 2
    ang = -90 + 360 * t
    c.arc((hx - 4.2, hy - 4.2, hx + 4.2, hy + 4.2), ang, ang + 130,
          _rgba(accent, int(210 * k_sel * (1 - k_end))), 1.8)
    c.arc((hx - 4.2, hy - 4.2, hx + 4.2, hy + 4.2), ang + 180, ang + 310,
          _rgba(accent, int(120 * k_sel * (1 - k_end))), 1.4)

    _tint(c, (xs[3], body_y0, xs[4], Y1), success, int(30 * k_end))
    if k_end > 0.05:
        c.rect((xs[3], body_y0, xs[4], Y1), fill=None,
               outline=_rgba(success, int(215 * k_end)), width=1.3)
    if k_end > 0.35:
        _check(c, (xs[4] - 8, Y0 - 9), _rgba(success, int(240 * k_end)))
    _frame(c, xs, Y0, Y1)


# ---------------------------------------------------------------- 数据变换


def _split_column(c: Canvas, t: float):
    """分列：选中源列 → 出现切分虚线 → 原列右侧长出两列（原列保留）。"""
    accent, success = c.theme.accent, c.theme.success
    w_start = [52.0, 118.0, 0.0, 0.0, 108.0, 106.0]
    w_end = [52.0, 96.0, 58.0, 58.0, 62.0, 58.0]
    k_sel = cv.sstep(t, 0.02, 0.16)
    k_cut = cv.sstep(t, 0.15, 0.33)
    k_split = cv.sstep(t, 0.28, 0.70)
    k_end = cv.sstep(t, 0.74, 0.96)

    xs = _cols(X0, _lerp_list(w_start, w_end, k_split))
    body_y0 = Y0 + HEADER_H
    row_h = (Y1 - body_y0) / N_ROWS

    _header(c, xs, Y0, body_y0, tint=accent, tint_cols=(1, 2, 3), tint_alpha=int(52 * k_sel))
    for col in (2, 3):  # 新列在生长过程中带一点强调底色
        _tint(c, (xs[col], Y0, xs[col + 1], body_y0), accent, int(60 * k_split))

    # 切分虚线：源列内部三等分
    cut_a = k_cut * (1.0 - cv.sstep(t, 0.42, 0.62))
    if cut_a > 0.02:
        sx0, sx1 = xs[1], xs[2]
        for frac in (1 / 3, 2 / 3):
            xv = sx0 + (sx1 - sx0) * frac
            c.line((xv, body_y0), (xv, Y1), _rgba(accent, int(215 * cut_a)), 1.3, dash=(3.0, 2.4))

    for r in range(N_ROWS):
        ry0 = body_y0 + r * row_h
        ry1 = ry0 + row_h
        fill = _rgba(c.theme.surface, 240)
        if r % 2 == 1:
            fill = cv.mix(fill, _rgba(c.theme.ink, 170), 0.07)
        _band(c, xs, ry0, ry1, fill=fill)
        fracs = [ROWS[r][0], ROWS[r][1], 0.52 * k_split, 0.34 * k_split, ROWS[r][2], ROWS[r][3]]
        _marks(c, xs, ry0, ry1, fracs, c.theme.ink, alpha=200)
        _tint(c, (xs[1], ry0, xs[2], ry1), accent, int(26 * k_sel * (1 - k_end)))

    if k_end > 0.02:
        a = int(26 * k_end)
        for col in (1, 2, 3):
            _tint(c, (xs[col], body_y0, xs[col + 1], Y1), success, a)
        c.rect((xs[1], body_y0, xs[4], Y1), fill=None,
               outline=_rgba(success, int(215 * k_end)), width=1.4)
    if k_end > 0.4:
        _check(c, ((xs[2] + xs[3]) / 2, Y0 - 9), _rgba(success, int(240 * k_end)))
    _frame(c, xs, Y0, Y1)


def _merge_columns(c: Canvas, t: float):
    """合并列：框住多列 → 表头之间出现连接号 → 各列夹成一列（分隔点串起内容）。"""
    accent, success = c.theme.accent, c.theme.success
    w_start = [46.0, 76.0, 76.0, 76.0, 110.0]
    w_end = [46.0, 198.0, 0.0, 0.0, 140.0]
    k_sel = cv.sstep(t, 0.02, 0.16)
    k_join = cv.sstep(t, 0.22, 0.70)
    k_end = cv.sstep(t, 0.74, 0.96)

    xs = _cols(X0, _lerp_list(w_start, w_end, k_join))
    body_y0 = Y0 + HEADER_H
    row_h = (Y1 - body_y0) / N_ROWS

    _header(c, xs, Y0, body_y0, tint=accent, tint_cols=(1, 2, 3), tint_alpha=int(55 * k_sel))
    join_a = cv.sstep(t, 0.14, 0.30) * (1.0 - cv.sstep(t, 0.55, 0.75))
    if join_a > 0.02:  # 表头之间的「连接号」
        for col in (1, 2):
            xv = xs[col + 1]
            cy = (Y0 + body_y0) / 2
            c.line((xv - 2.6, cy), (xv + 2.6, cy), _rgba(accent, int(235 * join_a)), 1.5)
            c.line((xv, cy - 2.6), (xv, cy + 2.6), _rgba(accent, int(235 * join_a)), 1.5)

    for r in range(N_ROWS):
        ry0 = body_y0 + r * row_h
        ry1 = ry0 + row_h
        fill = _rgba(c.theme.surface, 240)
        if r % 2 == 1:
            fill = cv.mix(fill, _rgba(c.theme.ink, 170), 0.07)
        _band(c, xs, ry0, ry1, fill=fill)
        cy = (ry0 + ry1) / 2
        _tint(c, (xs[1], ry0, xs[2], ry1), accent, int(26 * k_sel * (1 - k_end)))
        # 被并进去的列：内容随宽度收缩淡出
        fade = 1.0 - cv.sstep(k_join, 0.2, 0.8)
        for col, fx in ((2, ROWS[r][1]), (3, ROWS[r][2])):
            w = xs[col + 1] - xs[col]
            if w > 8 and fade > 0.04:
                c.line((xs[col] + w * 0.16, cy), (xs[col] + w * (0.16 + fx), cy),
                       _rgba(c.theme.ink, int(200 * fade)), 2.0)
        # 合并后的列：分段内容（三列的值用分隔点串起来），随收拢过程淡入
        seg_a = cv.sstep(k_join, 0.15, 0.8)
        w1 = xs[2] - xs[1]
        if w1 > 40 and seg_a > 0.03:
            x = xs[1] + w1 * 0.06
            span = w1 * 0.86 / 3.0
            for i, fx in enumerate((ROWS[r][1], ROWS[r][2], ROWS[r][3])):
                xa = x + i * span
                c.line((xa, cy), (xa + span * fx * 0.86, cy),
                       _rgba(c.theme.ink, int(205 * seg_a)), 2.0)
                if i < 2:
                    c.circle((xa + span * 0.94, cy), 1.4,
                             fill=_rgba(accent, int(230 * seg_a)))
        # 合并列原来的单独内容：被分段内容取代
        w1 = xs[2] - xs[1]
        _line_a(c, (xs[1] + w1 * 0.16, cy), (xs[1] + w1 * (0.16 + ROWS[r][1]), cy),
                c.theme.ink, 205 * (1 - seg_a), 2.0)
        # 保留的最后一列（不参与合并）
        w4 = xs[5] - xs[4]
        if w4 > 8:
            c.line((xs[4] + w4 * 0.16, cy), (xs[4] + w4 * 0.62, cy),
                   _rgba(c.theme.ink, 200), 2.0)

    if k_end > 0.02:
        _tint(c, (xs[1], body_y0, xs[2], Y1), success, int(26 * k_end))
        c.rect((xs[1], body_y0, xs[2], Y1), fill=None,
               outline=_rgba(success, int(215 * k_end)), width=1.4)
    if k_end > 0.4:
        _check(c, ((xs[1] + xs[2]) / 2, Y0 - 9), _rgba(success, int(240 * k_end)))
    _frame(c, xs, Y0, Y1)


def _group_by(c: Canvas, t: float):
    """分组聚合：按分组列归类（每组同色）→ 组内多行折叠成一行 → 汇总行高亮。"""
    accent, success = c.theme.accent, c.theme.success
    xs = _cols(X0, _scale([0.9, 1.25, 1.25], X1 - X0))
    body_y0 = Y0 + HEADER_H
    body_h = Y1 - body_y0
    k_sel = cv.sstep(t, 0.02, 0.18)
    k_fold = cv.sstep(t, 0.26, 0.74)
    k_end = cv.sstep(t, 0.76, 0.96)

    n_in = 6
    row_h = body_h / n_in
    groups = [0, 0, 1, 1, 2, 2]
    colors = [c.theme.series[0], c.theme.series[1], c.theme.series[2]]

    # 折叠目标的边界：6 行 → 3 行（每两行合成一行，第二行留下来当汇总行）
    end_edges = [body_y0 + i * body_h / 3 for i in range(4)]
    targets = [end_edges[0], end_edges[0], end_edges[1], end_edges[1],
               end_edges[2], end_edges[2], end_edges[3]]
    edges = [_lerp(body_y0 + i * row_h, targets[i], k_fold) for i in range(n_in + 1)]

    for r in range(n_in):
        top, bottom = edges[r], edges[r + 1]
        if bottom - top < 0.5:
            continue
        fade = 1.0 if r % 2 == 1 else 1.0 - cv.sstep(k_fold, 0.12, 0.78)
        if fade <= 0.03:
            continue
        group = groups[r]
        fill = _rgba(c.theme.surface, 240)
        if (r // 2) % 2 == 1:
            fill = cv.mix(fill, _rgba(c.theme.ink, 170), 0.07)
        _band(c, xs, top, bottom, fill=fill)
        # 分组键列：同组同色（只染键列，不把整行刷成彩条）
        _tint(c, (xs[0], top, xs[1], bottom), colors[group], int(52 * k_sel * fade))
        cy = (top + bottom) / 2
        # 分组键：同组同色的色条
        bar_h = min(7.0, max(2.0, bottom - top - 4))
        c.rrect((xs[0] + 4, cy - bar_h / 2, xs[0] + 11, cy + bar_h / 2), r=1.6,
                fill=_rgba(colors[group], int(240 * fade)))
        row = ROWS[r % N_ROWS]
        c.line((xs[0] + 16, cy), (xs[0] + 16 + (xs[1] - xs[0] - 24) * row[0], cy),
               _rgba(c.theme.ink, int(205 * fade)), 2.0)
        # 指标列：汇总行聚合后内容变长
        agg = 1.0 + 0.32 * (k_fold if r % 2 == 1 else 0.0)
        for col, fx in ((1, row[1]), (2, row[2])):
            w = xs[col + 1] - xs[col]
            c.line((xs[col] + w * 0.16, cy),
                   (xs[col] + w * (0.16 + min(0.76, fx * agg)), cy),
                   _rgba(c.theme.ink, int(205 * fade)), 2.0)

    # 左侧分组括号：一眼看出「这几行是一组」
    if k_sel > 0.02:
        for g in range(3):
            top = edges[g * 2]
            bottom = edges[g * 2 + 2]
            if bottom - top < 2:
                continue
            bx = X0 - 7
            col = _rgba(colors[g], int(215 * k_sel))
            c.line((bx, top + 2), (bx, bottom - 2), col, 1.6)
            c.line((bx, top + 2), (bx + 4, top + 2), col, 1.6)
            c.line((bx, bottom - 2), (bx + 4, bottom - 2), col, 1.6)

    _header(c, xs, Y0, body_y0, tint=accent, tint_cols=(0,), tint_alpha=int(55 * k_sel))

    if k_end > 0.02:
        _tint(c, (xs[0], body_y0, xs[-1], Y1), success, int(22 * k_end))
        c.rect((xs[0], body_y0, xs[-1], Y1), fill=None,
               outline=_rgba(success, int(210 * k_end)), width=1.3)
    if k_end > 0.4:
        _check(c, ((xs[0] + xs[1]) / 2, Y0 - 9), _rgba(success, int(240 * k_end)))
    _frame(c, xs, Y0, Y1)


def _rot(pt, center, ang, scale=1.0):
    x, y = pt[0] - center[0], pt[1] - center[1]
    ca, sa = math.cos(ang) * scale, math.sin(ang) * scale
    return (center[0] + x * ca - y * sa, center[1] + x * sa + y * ca)


def _transpose(c: Canvas, t: float):
    """转置：整表选中 → 绕中心旋转 90°（宽表转成高表）→ 落地成转置表并高亮。"""
    accent, success = c.theme.accent, c.theme.success
    n_cols, n_rows = 4, 3  # 宽表：4 列 × 3 行，转置后是 3 列 × 4 行
    cell = 28.0
    center = (LOGICAL_CX, 66.0)
    gx0 = center[0] - n_cols * cell / 2
    gy0 = center[1] - n_rows * cell / 2
    k_sel = cv.sstep(t, 0.0, 0.14)
    k_rot = cv.sstep(t, 0.14, 0.72)
    k_fix = cv.sstep(t, 0.72, 0.95)

    ang = -math.pi / 2 * k_rot
    # 旋转中缩小一圈：45° 时对角线最长，不缩会顶出动画槽
    scale = 1.0 - 0.22 * math.sin(min(1.0, abs(ang) / (math.pi / 2)) * math.pi)
    box = (0.0, 0.0, float(c.w), float(c.h))

    # 转置后的网格：行数 = 原列数，列数 = 原行数，仍以中心对齐
    fx0 = center[0] - n_rows * cell / 2
    fy0 = center[1] - n_cols * cell / 2

    def content(i, j):
        """示例内容：第 0 行是表头（短粗），其余按不规则图案给出长度。"""
        if i == 0:
            return 0.56
        return (0.72, 0.44, 0.58, 0.36, 0.66)[(i * 3 + j * 2) % 5]

    def draw_rot(s: Canvas):
        base = _rgba(s.theme.surface, 255)
        head = _rgba(s.theme.soft, 255)
        # 先铺一层整表底：旋转时相邻多边形的抗锯齿接缝会被底色盖住
        outer = [_rot((gx0, gy0), center, ang, scale),
                 _rot((gx0 + n_cols * cell, gy0), center, ang, scale),
                 _rot((gx0 + n_cols * cell, gy0 + n_rows * cell), center, ang, scale),
                 _rot((gx0, gy0 + n_rows * cell), center, ang, scale)]
        s.polygon(outer, fill=base)
        for j in range(n_cols):  # 表头行
            x0 = gx0 + j * cell
            s.polygon([_rot((x0, gy0), center, ang, scale),
                       _rot((x0 + cell, gy0), center, ang, scale),
                       _rot((x0 + cell, gy0 + cell), center, ang, scale),
                       _rot((x0, gy0 + cell), center, ang, scale)],
                      fill=head)
        marks_a = max(0.0, 1.0 - k_fix * 3.0)
        if marks_a > 0.03:
            for i in range(n_rows):
                for j in range(n_cols):
                    cy = gy0 + i * cell + cell / 2
                    fx = content(i, j)
                    bg = base if i > 0 else head
                    col = _solid(bg, s.theme.ink, 0.85 * marks_a)
                    s.line(_rot((gx0 + j * cell + cell * 0.16, cy), center, ang, scale),
                           _rot((gx0 + j * cell + cell * 0.16 + cell * fx, cy), center, ang, scale),
                           col, 2.0)
        grid_col = _solid(base, s.theme.grid, 0.6)
        for kk in range(n_cols + 1):
            xv = gx0 + kk * cell
            s.line(_rot((xv, gy0), center, ang, scale),
                   _rot((xv, gy0 + n_rows * cell), center, ang, scale), grid_col, 1.0)
        for kk in range(n_rows + 1):
            yv = gy0 + kk * cell
            s.line(_rot((gx0, yv), center, ang, scale),
                   _rot((gx0 + n_cols * cell, yv), center, ang, scale), grid_col, 1.0)
        # 转置轴（对角线）
        s.line(_rot((gx0, gy0), center, ang, scale),
               _rot((gx0 + n_cols * cell, gy0 + n_rows * cell), center, ang, scale),
               _rgba(s.theme.accent, int(150 * k_sel)), 1.0)

    def draw_final(s: Canvas):
        # 转置后的表：行数 = 原列数，第 0 列是原来的表头行
        base = _rgba(s.theme.surface, 255)
        head = _rgba(s.theme.soft, 255)
        for i in range(n_cols):
            for j in range(n_rows):
                x0, y0 = fx0 + j * cell, fy0 + i * cell
                s.rect((x0 + 0.6, y0 + 0.6, x0 + cell - 0.6, y0 + cell - 0.6),
                       fill=head if j == 0 else base)
        marks_a = min(1.0, k_fix * 1.7)
        for i in range(n_cols):
            for j in range(n_rows):
                x0, y0 = fx0 + j * cell, fy0 + i * cell
                cy = y0 + cell / 2
                fx = content(j, i)  # 转置：行列互换
                bg = base if j > 0 else head
                s.line((x0 + cell * 0.16, cy), (x0 + cell * 0.16 + cell * fx, cy),
                       _solid(bg, s.theme.ink, 0.85 * marks_a), 2.0)
        grid_col = _solid(base, s.theme.grid, 0.6)
        for kk in range(n_rows + 1):
            xv = fx0 + kk * cell
            s.line((xv, fy0), (xv, fy0 + n_cols * cell), grid_col, 1.0)
        for kk in range(n_cols + 1):
            yv = fy0 + kk * cell
            s.line((fx0, yv), (fx0 + n_rows * cell, yv), grid_col, 1.0)

    # 旋转阶段与落地阶段交叉淡入淡出（90° 时两者位置重合）
    _compose(c, box, draw_rot, alpha=int(255 * (1 - k_fix)))
    _compose(c, box, draw_final, alpha=int(255 * k_fix))

    # 整表选中框：随表一起转，避免框与表错位
    if k_sel > 0.02 and k_fix < 0.9:
        m = 5.0
        corners = [(gx0 - m, gy0 - m), (gx0 + n_cols * cell + m, gy0 - m),
                   (gx0 + n_cols * cell + m, gy0 + n_rows * cell + m), (gx0 - m, gy0 + n_rows * cell + m)]
        pts = [_rot(pt, center, ang, scale) for pt in corners]
        c.polyline(pts + [pts[0]], _rgba(accent, int(185 * k_sel * (1 - k_fix))), 1.3)
    if k_fix > 0.1:
        c.rrect((fx0, fy0, fx0 + n_rows * cell, fy0 + n_cols * cell), r=4.0, fill=None,
                outline=_rgba(success, int(205 * k_fix)), width=1.3)
    if k_fix > 0.4:
        _check(c, (center[0], Y0 - 9), _rgba(success, int(240 * k_fix)))


def _melt(c: Canvas, t: float):
    """宽转长：宽表的两列被拆开 → 每行拆成多行，并生成「变量名 / 值」两列。"""
    accent, success = c.theme.accent, c.theme.success
    xs = _cols(X0, _scale([0.95, 1.15, 1.1], X1 - X0))
    body_y0 = Y0 + HEADER_H
    row_h = (Y1 - body_y0) / 6
    k_sel = cv.sstep(t, 0.02, 0.16)
    k_move = cv.sstep(t, 0.20, 0.64)
    k_end = cv.sstep(t, 0.76, 0.96)
    tag_colors = [c.theme.series[0], c.theme.series[1]]

    # ---- 六行骨架：变形前每两行看起来还是一行（隐藏中间分隔线）
    pair_gap = 1.0 - cv.sstep(k_move, 0.25, 0.9)  # 1 = 每两行还合在一起
    fills = []
    for r in range(6):
        ry0 = body_y0 + r * row_h
        ry1 = ry0 + row_h
        fill = _rgba(c.theme.surface, 240)
        if (r // 2) % 2 == 1:
            fill = cv.mix(fill, _rgba(c.theme.ink, 170), 0.07)
        fills.append(fill)
        _band(c, xs, ry0, ry1, fill=fill)
    # 变形前：抹掉每对行之间的分隔线，让两行看起来还是一行
    if pair_gap > 0.05:
        for r in (0, 2, 4):
            yv = body_y0 + (r + 1) * row_h
            c.line((xs[0], yv), (xs[-1], yv), cv.mix(fills[r], fills[r + 1], 0.5),
                   1.8)

    _header(c, xs, Y0, body_y0, tint=accent, tint_cols=(1, 2),
            tint_alpha=int(52 * k_sel * (1 - 0.5 * k_move)))
    # 表头：两个值列的列名在变形中交给新表头（淡高亮收尾）
    for col in (1, 2):
        _tint(c, (xs[col], Y0, xs[col + 1], body_y0), accent, int(18 * k_sel * (1 - k_move)))

    # ---- id 列：一个 id 拆成两行（长表里同一个对象占两行）
    for src in range(3):
        pair_cy = body_y0 + (src * 2 + 1) * row_h
        w0 = xs[1] - xs[0]
        fade = 1.0 - cv.sstep(k_move, 0.2, 0.8)
        _line_a(c, (xs[0] + w0 * 0.16, pair_cy), (xs[0] + w0 * (0.16 + ROWS[src][0]), pair_cy),
                c.theme.ink, 210 * fade, 2.0)
        for half in range(2):
            ry = body_y0 + (src * 2 + half) * row_h + row_h / 2
            _line_a(c, (xs[0] + w0 * 0.16, ry), (xs[0] + w0 * (0.16 + ROWS[src][0] * 0.92), ry),
                    c.theme.ink, 210 * k_move, 2.0)

    # ---- 变量名列：宽表的两个值列在这里变成一行一个的「变量」标签
    for r in range(6):
        ry = body_y0 + r * row_h + row_h / 2
        w = xs[2] - xs[1]
        col = tag_colors[r % 2]
        tag_len = 0.32
        _pill(c, (xs[1] + w * (0.16 + 0.02), ry - 2.8,
                  xs[1] + w * (0.16 + 0.02 + tag_len), ry + 2.8), col, 230 * k_move)
        _tint(c, (xs[1], body_y0 + r * row_h, xs[2], body_y0 + (r + 1) * row_h), col,
              int(16 * k_move))

    # ---- 值列：v1 的值搬到值列（第一半行），v2 的值下移半行（第二半行）
    for src in range(3):
        pair_cy = body_y0 + (src * 2 + 1) * row_h
        w1 = xs[2] - xs[1]
        w2 = xs[3] - xs[2]
        # v1 → 值列第 2i 行
        ry_a = _lerp(pair_cy, body_y0 + (src * 2) * row_h + row_h / 2, k_move)
        xa = _lerp(xs[1] + w1 * 0.16, xs[2] + w2 * 0.16, k_move)
        c.line((xa, ry_a), (xa + _lerp(w1, w2, k_move) * ROWS[src][1], ry_a),
               _rgba(c.theme.ink, int(200 + 10 * k_move)), 2.0)
        # v2 → 值列第 2i+1 行
        ry_b = _lerp(pair_cy, body_y0 + (src * 2 + 1) * row_h + row_h / 2, k_move)
        c.line((xs[2] + w2 * 0.16, ry_b),
               (xs[2] + w2 * (0.16 + ROWS[src][2]), ry_b),
               _rgba(c.theme.ink, 210), 2.0)

    if k_end > 0.02:
        _tint(c, (xs[0], body_y0, xs[-1], Y1), success, int(18 * k_end))
        c.rect((xs[0], body_y0, xs[-1], Y1), fill=None,
               outline=_rgba(success, int(205 * k_end)), width=1.3)
    if k_end > 0.4:
        _check(c, ((xs[0] + xs[1]) / 2, Y0 - 9), _rgba(success, int(240 * k_end)))
    _frame(c, xs, Y0, Y1)


# ---------------------------------------------------------------- 数据校验


def _validation_rules(c: Canvas, t: float):
    """校验规则：规则卡片出现 → 打开一条规则 → 规则挂到表格列上（虚线 + 徽标）。"""
    accent, success = c.theme.accent, c.theme.success
    card = (16.0, 22.0, 168.0, 110.0)
    tx0 = 196.0
    xs = _cols(tx0, _scale([1.0, 1.0], X1 - tx0))
    ty0, ty1 = 26.0, 106.0
    body_y0 = ty0 + HEADER_H
    row_h = (ty1 - body_y0) / 4
    k_card = cv.sstep(t, 0.02, 0.22)
    k_on = cv.sstep(t, 0.24, 0.50)
    k_end = cv.sstep(t, 0.72, 0.95)

    # ---- 规则卡片（三条规则，第一条被打开）
    dy = (1.0 - k_card) * 6.0
    box = (card[0], card[1] + dy, card[2], card[3] + dy)
    if k_card > 0.02:
        c.rrect(box, r=4.5, fill=_rgba(c.theme.surface, int(245 * k_card)),
                outline=_rgba(c.theme.grid, int(185 * k_card)), width=1.3)
    for i in range(3):
        ry = box[1] + 12 + i * 24
        on = k_on if i == 0 else 0.0
        _pill(c, (box[0] + 9, ry - 3.5, box[0] + 16, ry + 3.5),
              c.theme.series[i + 1], 225 * k_card, r=1.6)
        _line_a(c, (box[0] + 22, ry), (box[0] + 22 + 58 * (0.72 + 0.12 * i), ry),
                c.theme.ink, 205 * k_card, 1.9)
        sw = (box[2] - 42, ry - 6.5, box[2] - 12, ry + 6.5)
        if k_card > 0.02:
            c.rrect(sw, r=6.5, fill=None,
                    outline=_rgba(c.theme.faint, int(170 * k_card)), width=1.1)
            c.rrect(sw, r=6.5, fill=cv.mix(_rgba(c.theme.faint, int(255 * k_card)),
                                          _rgba(accent, 255), on), outline=None)
            c.circle((_lerp(sw[0] + 6.5, sw[2] - 6.5, on), ry), 4.6,
                     fill=_rgba(c.theme.white, int(245 * k_card)))

    # ---- 表格
    _header(c, xs, ty0, body_y0)
    for r in range(4):
        ry0 = body_y0 + r * row_h
        ry1 = ry0 + row_h
        fill = _rgba(c.theme.surface, 240)
        if r % 2 == 1:
            fill = cv.mix(fill, _rgba(c.theme.ink, 170), 0.07)
        _band(c, xs, ry0, ry1, fill=fill)
        _marks(c, xs, ry0, ry1, [ROWS[r][0], ROWS[r][1]], c.theme.ink, alpha=200)
    _frame(c, xs, ty0, ty1)

    # ---- 规则 → 列：虚线连接 + 列头徽标
    if k_on > 0.35:
        a = cv.clamp((k_on - 0.35) / 0.65)
        start = (box[2] - 27, box[1] + 12)
        end = ((xs[0] + xs[1]) / 2, body_y0 + 2)
        midx = (start[0] + end[0]) / 2
        c.polyline([start, (midx, start[1]), (midx, end[1]), end],
                   _rgba(accent, int(170 * a)), 1.2, dash=(3.2, 2.6))
        c.circle(end, 2.2, fill=_rgba(accent, int(220 * a)))
        _tint(c, (xs[0], body_y0, xs[1], ty1), accent, int(28 * a))
        if k_end > 0.2:
            _tint(c, (xs[0], body_y0, xs[1], ty1), success, int(24 * k_end))
            c.rect((xs[0], body_y0, xs[1], ty1), fill=None,
                   outline=_rgba(success, int(200 * k_end)), width=1.2)
            _check(c, ((xs[0] + xs[1]) / 2, ty0 - 9), _rgba(success, int(240 * k_end)))


def _run_validation(c: Canvas, t: float):
    """执行校验：整表扫描 → 问题单元格标红 → 汇总徽标给出问题数（只读）。"""
    accent, danger = c.theme.accent, c.theme.danger
    xs = _cols(X0, _scale([0.9, 1.1, 1.1, 1.0], X1 - X0))
    body_y0 = Y0 + HEADER_H
    row_h = (Y1 - body_y0) / 5
    k_scan = cv.sstep(t, 0.02, 0.16)
    k_sweep = cv.sstep(t, 0.12, 0.66)
    k_badge = cv.sstep(t, 0.66, 0.92)

    bad = {(1, 1): 0.0, (2, 3): 0.34, (3, 1): 0.68}  # (行, 列) → 扫描到它的时间点

    _header(c, xs, Y0, body_y0, tint=accent, tint_cols=(0, 1, 2, 3), tint_alpha=int(26 * k_scan))
    sweep_y = body_y0 + (Y1 - body_y0) * k_sweep
    for r in range(5):
        ry0 = body_y0 + r * row_h
        ry1 = ry0 + row_h
        fill = _rgba(c.theme.surface, 240)
        if r % 2 == 1:
            fill = cv.mix(fill, _rgba(c.theme.ink, 170), 0.07)
        _band(c, xs, ry0, ry1, fill=fill)
        _marks(c, xs, ry0, ry1, ROWS[r], c.theme.ink, alpha=200)
        for (br, bc), at in bad.items():
            if br != r:
                continue
            p = cv.clamp((k_sweep - at) * 4.0)
            if p <= 0.02:
                continue
            pulse = 1.0 + 0.22 * math.sin(t * 14.0) * (1 - k_badge)
            _tint(c, (xs[bc], ry0, xs[bc + 1], ry1), danger, int(48 * p * pulse))
            # 右上角小三角 + 底边红线：问题单元格的「标记」
            tri = [(xs[bc + 1] - 7, ry0 + 1), (xs[bc + 1] - 1, ry0 + 1), (xs[bc + 1] - 1, ry0 + 7)]
            c.polygon(tri, fill=_rgba(danger, int(235 * p)))
            c.line((xs[bc] + 2, ry1 - 1), (xs[bc + 1] - 2, ry1 - 1),
                   _rgba(danger, int(225 * p)), 1.8)

    # 扫描带
    if 0.02 < k_sweep < 0.995:
        c.line((xs[0], sweep_y), (xs[-1], sweep_y), _rgba(accent, 190), 2.0)
        for xv in xs[1:-1]:
            c.circle((xv, sweep_y), 1.6, fill=_rgba(accent, 200))

    # 汇总徽标：问题数
    if k_badge > 0.02:
        ctr = (X1 - 9, Y0 - 9)
        c.circle(ctr, 8.2 * k_badge, fill=_rgba(danger, int(240 * k_badge)),
                 outline=_rgba(c.theme.surface, int(225 * k_badge)), width=1.2)
        c.text(ctr, "3", _rgba(c.theme.white, int(255 * k_badge)),
               size=max(7, int(8.4 * k_badge)), anchor="mm")
    _frame(c, xs, Y0, Y1)


SCENES = {
    "data_sort": lambda c, t: _sort_scene(c, t, keys=(1, 2), dirs=(1, -1)),
    "data_sort_custom": lambda c, t: _sort_scene(c, t, keys=(1, 2, 3), dirs=(1, 1, -1)),
    "data_sort_asc": lambda c, t: _sort_scene(c, t, keys=(1,), dirs=(1,)),
    "data_sort_desc": lambda c, t: _sort_scene(c, t, keys=(1,), dirs=(-1,)),
    "data_sort_clear": lambda c, t: _sort_scene(c, t, keys=(1,), dirs=(1,), clear=True),
    "data_computed_column": _computed_column,
    "data_recompute_all": _recompute_all,
    "data_split_column": _split_column,
    "data_merge_columns": _merge_columns,
    "data_group_by": _group_by,
    "data_transpose": _transpose,
    "data_melt": _melt,
    "data_validation_rules": _validation_rules,
    "data_run_validation": _run_validation,
}