# -*- coding: utf-8 -*-
"""数据页「导出」两个动作的动画场景。

构图统一：左侧「数据源」，右侧「落到哪里」，中间是文件图标飞行，
用同一个骨架表达「一个表格 → 一个文件」与「多个表格 → 一个文件夹」的差异。
"""

from __future__ import annotations

import canvas as cv
from canvas import Canvas

H = 140


# ---------------------------------------------------------------- 小图元


def _data_table(c: Canvas, box, cols=3, rows=3, alpha=255, chosen=False):
    """数据源示意表（小尺寸，带表头与内容占位线）。"""
    g = cv.table_grid(
        c,
        box,
        cols=cols,
        rows=rows,
        header=True,
        col_fracs=[1.15] + [1.0] * (cols - 1),
        radius=3.0,
    )
    cv.fill_marks(c, g)
    if chosen:
        c.rect(box, fill=None, outline=cv.with_alpha(c.theme.accent, alpha), width=1.8)
    return g


def _file(c: Canvas, box, alpha=255, color=None):
    cv.file_glyph(c, box, color=color or cv.with_alpha(c.theme.accent_dk, alpha))
    # 文件里的三行内容线
    x0, y0, x1, y1 = box
    w = x1 - x0
    h = y1 - y0
    for i in range(3):
        yv = y0 + h * (0.5 + i * 0.16)
        c.line(
            (x0 + w * 0.2, yv),
            (x0 + w * (0.78 if i < 2 else 0.58), yv),
            cv.with_alpha(c.theme.accent_dk, int(alpha * 0.75)),
            1.5,
        )


def _dest_folder(c: Canvas, box, open_amount=0.0, color=None):
    """目标文件夹：open_amount>0 时把「盖」打开一点，露出里面的文件。"""
    color = color or c.theme.warn
    x0, y0, x1, y1 = box
    # 文件夹主体
    cv.folder(c, (x0, y0 + (y1 - y0) * 0.16, x1, y1), color=color, flap=False)
    # 标签页
    c.rrect(
        (x0 + 2, y0, x0 + (x1 - x0) * 0.46, y0 + (y1 - y0) * 0.22),
        r=1.8,
        fill=cv.with_alpha(color, 70),
        outline=color,
        width=1.3,
    )
    # 盖（张开时向上翘）
    lift = (y1 - y0) * 0.10 * open_amount
    lid = (x0 - 1, y0 + (y1 - y0) * 0.34 - lift, x1 + 1, y0 + (y1 - y0) * 0.62 - lift)
    c.polygon(
        [(lid[0], lid[3]), (lid[2], lid[3]), (lid[2] - 6, lid[1]), (lid[0] + 6, lid[1])],
        fill=cv.with_alpha(color, 90),
        outline=color,
        width=1.3,
    )
    return box


def _fly(c: Canvas, table_box, dest, k: float, color=None, scale_from=0.55):
    """文件从数据源飞到目标位置：k 从 0→1，返回当前文件外框。"""
    if k <= 0:
        return None
    tx = (table_box[2] + table_box[0]) / 2
    ty = (table_box[1] + table_box[3]) / 2
    dx = dest[0]
    dy = dest[1]
    # 二次曲线：中间略微上抛
    mid_y = min(ty, dy) - 22
    x = tx + (dx - tx) * k
    if k < 0.5:
        yy = ty + (mid_y - ty) * (k / 0.5)
    else:
        yy = mid_y + (dy - mid_y) * ((k - 0.5) / 0.5)
    s = scale_from + (1 - scale_from) * cv.ease(k)
    w = 26 * s
    h = 32 * s
    box = (x - w / 2, yy - h / 2, x + w / 2, yy + h / 2)
    alpha = int(150 + 105 * cv.ease(k))
    _file(c, box, alpha=alpha, color=color)
    return box


# ---------------------------------------------------------------- 场景


def export_single(c: Canvas, t: float):
    """导出单个数据：选中一张数据表 → 生成一个文件 → 落到目标位置。"""
    table_box = (14, 34, 132, 116)
    g = _data_table(c, table_box, cols=3, rows=3, chosen=False)
    # 1) 选中数据
    t_sel = cv.sstep(t, 0.02, 0.22)
    if t_sel > 0:
        c.rect(
            table_box,
            fill=None,
            outline=cv.with_alpha(c.theme.accent, int(210 * t_sel)),
            width=1.8,
        )
        # 选中角标
        cv.badge(c, (table_box[0] - 9, table_box[1] + 8), 4.0, "check", c.theme.success)
    # 2) 飞行
    dest = (352, 74)
    box = _fly(c, table_box, dest, cv.sstep(t, 0.22, 0.68))
    # 3) 落地：目标位标注 + 勾
    if t > 0.66:
        k = cv.sstep(t, 0.66, 0.84)
        halo = (dest[0] - 20, dest[1] - 24, dest[0] + 20, dest[1] + 24)
        c.rrect(
            halo,
            r=4.0,
            fill=None,
            outline=cv.with_alpha(c.theme.success, int(210 * k)),
            width=1.6,
        )
        cv.badge(c, (dest[0] + 20, dest[1] - 18), 4.6, "check", c.theme.success)
        # 落地小箭头/定位点
        c.circle((dest[0], dest[1] + 26), 1.8, fill=cv.with_alpha(c.theme.success, int(200 * k)))
    # 中间的流程箭头
    if t_sel > 0:
        c.arrow(
            (table_box[2] + 10, 75),
            (table_box[2] + 46, 75),
            cv.with_alpha(c.theme.accent_dk, int(180 * t_sel)),
            width=1.6,
            head=5.5,
        )


def export_multiple(c: Canvas, t: float):
    """导出多个数据：数据管理区里多张表 → 各生成一个文件 → 汇总进同一个文件夹。"""
    # 左：数据管理区（三张叠放的小表）
    boxes = [(14, 16, 122, 52), (14, 58, 122, 94), (14, 100, 122, 136)]
    for i, b in enumerate(boxes):
        _data_table(c, b, cols=3, rows=2)
    t_sel = cv.sstep(t, 0.02, 0.2)
    if t_sel > 0:
        for b in boxes:
            c.rect(
                b,
                fill=None,
                outline=cv.with_alpha(c.theme.accent, int(190 * t_sel)),
                width=1.4,
            )
    # 右：目标文件夹
    folder_box = (286, 44, 402, 122)
    open_amt = cv.sstep(t, 0.6, 0.9)
    _dest_folder(c, folder_box, open_amount=open_amt)
    dests = [
        (folder_box[0] + 30, folder_box[1] + 26),
        (folder_box[0] + 58, folder_box[1] + 26),
        (folder_box[0] + 86, folder_box[1] + 26),
    ]
    # 三个文件依次飞出（错峰），落点错开便于看出「每个数据一个文件」
    starts = (0.16, 0.30, 0.44)
    for i, b in enumerate(boxes):
        k = cv.sstep(t, starts[i], starts[i] + 0.26)
        _fly(c, b, dests[i], k, color=cv.with_alpha(c.theme.accent_dk, 210))
    # 文件已落到文件夹里：露出三个文件头
    # 文件已落进文件夹：只补一个完成勾选，不再重复画文件头（避免四个文件的错觉）
    if t > 0.82:
        k = cv.sstep(t, 0.82, 0.96)
        cv.badge(c, (folder_box[2] - 6, folder_box[1] + 4), 5.0 * k, "check", c.theme.success)
    # 流程箭头
    if t_sel > 0:
        c.arrow(
            (130, 76),
            (272, 76),
            cv.with_alpha(c.theme.accent_dk, int(110 * t_sel)),
            width=1.5,
            head=5.0,
        )


SCENES = {
    "export_single": export_single,
    "export_multiple": export_multiple,
}