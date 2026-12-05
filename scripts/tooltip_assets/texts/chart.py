# -*- coding: utf-8 -*-
"""绘图上下文（绘图操作 / 图表编辑）的 Tooltip 文案。"""

TEXTS = {
    # ------------------------------------------------------------ 绘图操作 › 绘图样式
    "actionFigureSettingApplyAllChart": {
        "family": "绘图操作 › 绘图样式",
        "layout": "note",
        "scene": "chart_apply_all",
        "height": 140,
        "comment": "绘图操作 › 绘图样式：应用到所有绘图",
        "tokens": {
            "title": ("Apply All Charts", "应用到所有绘图"),
            "summary": (
                "Turn one switch instead of editing every subplot: while it is on, style and "
                "plot changes made on the current subplot are applied to every subplot of the figure.",
                "改一次就能套用到整张图：勾选后，在当前子图上做的样式与绘图设置会同步应用到"
                "这个绘图窗口里的所有子图，不用逐个子图重复设置。",
            ),
            "step1": ("Tick this button in the figure toolbar", "在绘图窗口工具栏勾选本按钮"),
            "step2": (
                "Change grid, axis, line style or legend on one subplot",
                "在任意一个子图上修改网格、坐标轴、线型或图例",
            ),
            "step3": (
                "Every other subplot updates at the same time",
                "其余子图同时跟着变化",
            ),
            "note": (
                "Use it when several subplots must stay visually consistent; untick it to style one subplot alone again.",
                "入口：图表设置 · 这是全局开关，对所有绘图窗口生效，切换绘图窗口后勾选状态保持不变。",
            ),
            "footer": (
                "Chart Setting · A global switch: it applies to every figure and stays on when you "
                "switch figure windows.",
                "入口：绘图样式 › 图表设置 · 只作用于当前绘图窗口内的子图，开关状态随窗口保留。",
            ),
        },
    },
    "actionChartDisableZoomX": {
        "family": "绘图操作 › 绘图样式",
        "layout": "note",
        "scene": "chart_lock_zoom_x",
        "height": 140,
        "comment": "绘图操作 › 绘图样式：禁止水平缩放",
        "tokens": {
            "title": ("Disable X Zoom", "禁止水平缩放"),
            "summary": (
                "Lock the horizontal scale: wheel zoom and zoom gestures only stretch or shrink "
                "the Y axis, while the range of X stays where it is.",
                "锁住横向刻度：勾选后滚轮缩放与放大/缩小只改变纵向范围，X 轴显示区段保持不变，"
                "看趋势时不会把横轴拉跑。",
            ),
            "step1": (
                "Tick this button (it is the X half of the zoom lock)",
                "勾选本按钮（缩放锁定里的 X 方向）",
            ),
            "step2": (
                "Scroll or zoom on the plot — only the vertical range changes",
                "在图上滚轮缩放，只有纵向范围变化",
            ),
            "note": (
                "Handy for comparing amplitudes and reading a single X window steadily; untick to zoom both directions again.",
                "适合比较不同曲线幅度、或需要固定 X 区段细看时；取消勾选恢复双向缩放。",
            ),
            "footer": (
                "Chart Setting · The wheel and zoom in/out then only change the other direction; "
                "the check state is per subplot.",
                "入口：图表设置 · 勾选后滚轮与放大/缩小只改变另一个方向；勾选状态按子图记录。",
            ),
        },
    },
    "actionChartDisableZoomY": {
        "family": "绘图操作 › 绘图样式",
        "layout": "note",
        "scene": "chart_lock_zoom_y",
        "height": 140,
        "comment": "绘图操作 › 绘图样式：禁止垂直缩放",
        "tokens": {
            "title": ("Disable Y Zoom", "禁止垂直缩放"),
            "summary": (
                "Lock the vertical scale: zooming then only stretches or shrinks the X axis, so "
                "the Y range (and the amplitude comparison) stays fixed.",
                "锁住纵向刻度：勾选后缩放只改变横向范围，Y 轴显示区段保持不变，"
                "曲线幅度之间可以直接比较。",
            ),
            "step1": (
                "Tick this button (it is the Y half of the zoom lock)",
                "勾选本按钮（缩放锁定里的 Y 方向）",
            ),
            "step2": (
                "Scroll or zoom on the plot — only the horizontal range changes",
                "在图上滚轮缩放，只有横向范围变化",
            ),
            "note": (
                "Use it when amplitude must not be exaggerated by zooming; untick to zoom both directions again.",
                "适合不希望缩放把幅度放大的场景；取消勾选恢复双向缩放。",
            ),
            "footer": (
                "Chart Style > Chart Settings · Needs Pan/Zoom enabled on the chart; "
                "the check state is per subplot.",
                "入口：绘图样式 › 图表设置 · 需先启用图表缩放；勾选状态按子图记录。",
            ),
        },
    },
    "actionChartEnablePickerCross": {
        "family": "绘图操作 › 绘图样式",
        "layout": "steps",
        "scene": "chart_crosshair",
        "height": 140,
        "comment": "绘图操作 › 绘图样式：十字标记（十字拾取）",
        "tokens": {
            "title": ("Cross", "十字标记"),
            "summary": (
                "Show a horizontal and a vertical line that follow the pointer across the plot; the "
                "crossing shows the pointer's X/Y position on the current axes.",
                "打开十字拾取：绘图区出现一条水平、一条垂直的虚线，跟着鼠标移动，"
                "交汇处显示当前指针在坐标轴上的 X/Y 位置，方便对齐读数。",
            ),
            "step1": ("Tick this button to turn the crosshair on", "勾选本按钮开启十字标记"),
            "step2": ("Move the mouse across the plot", "在绘图区移动鼠标"),
            "step3": (
                "The crosshair and the X/Y read-out follow the pointer",
                "十字线与 X/Y 读数跟随光标",
            ),
            "footer": (
                "Chart Setting · The read-out is the pointer position, not the value of a curve; it is a "
                "the data, and can be turned off the same way.",
                "入口：图表设置 · 读数是指针在坐标轴上的位置（不是某条曲线的值），只用于读值、不改数据；再次点击关闭。",
            ),
        },
    },
    "actionLinkAllPicker": {
        "family": "绘图操作 › 绘图样式",
        "layout": "note",
        "scene": "chart_link_picker",
        "height": 140,
        "comment": "绘图操作 › 绘图样式：联动拾取",
        "tokens": {
            "title": ("Link All Picker", "联动拾取"),
            "summary": (
                "Make all subplots of the figure share one picker: the vertical picking line and "
                "its read-out move together, so the same X position is compared across subplots.",
                "让同一绘图窗口里的所有子图共用一个拾取线：在一个子图上移动拾取位置，"
                "其余子图的竖直线与读数同步移动，方便逐点比较同一横坐标下的多条曲线。",
            ),
            "step1": ("Turn picking on for the subplots you want to compare", "先为要对比的子图开启拾取"),
            "step2": ("Tick this button to link them together", "勾选本按钮把各子图联动起来"),
            "step3": (
                "Move the pointer in any subplot — all of them follow",
                "在任意子图里移动光标，各子图同步跟随",
            ),
            "note": (
                "Typical use: stacked curves or multi-panel figures where one X position must be read across panels.",
                "典型场景：上下叠放或多面板图，需要在同一横坐标处横向比较各面板的读数。",
            ),
            "footer": (
                "Chart Setting · Works within the current figure window; "
                "subplots must have picking enabled to show the linked line.",
                "入口：绘图样式 › 图表设置 · 联动范围限于当前绘图窗口；子图需先开启拾取才会显示联动线。",
            ),
        },
    },
    # ------------------------------------------------------------ 图表编辑
    "actionFigureNewXYAxis": {
        "family": "图表编辑 › 绘图窗口设置",
        "layout": "steps",
        "scene": "chart_new_axis",
        "height": 140,
        "comment": "图表编辑 › 绘图窗口设置：新建坐标系",
        "tokens": {
            "title": ("New XY Axis", "新建坐标系"),
            "summary": (
                "Add another pair of X/Y axes to the current figure window and split the layout, "
                "so two independent plots can sit side by side in one figure.",
                "在当前绘图窗口里再加一套 X/Y 坐标系，绘图区自动分成多个面板："
                "同一张 figure 里可以并排放两张独立的图，导出时仍是一张图。",
            ),
            "step1": ("Make sure the figure window has room for one more plot", "确认绘图窗口还有排布空间"),
            "step2": ("Click this button to add the new axes", "点击本按钮新增一套坐标系"),
            "step3": (
                "Pick data for the new axes and drag the split line to resize",
                "为新坐标系选择数据，拖动分隔线可调整两个面板的大小",
            ),
            "footer": (
                "Chart Edit > Figure Setting · The new axes start empty; the layout switches to a "
                "multi-panel arrangement automatically.",
                "入口：图表编辑 › 绘图窗口设置 · 新坐标系初始为空，需要再选择数据；窗口布局会自动切换为多面板。",
            ),
        },
    },
    "actionChartEditorDataProbe": {
        "family": "图表编辑 › 辅助工具",
        "layout": "note",
        "scene": "chart_data_probe",
        "height": 140,
        "comment": "图表编辑 › 辅助工具：数据探针",
        "tokens": {
            "title": ("Data Probe", "数据探针"),
            "summary": (
                "Pin a read-out on the plot: click anywhere to place a probe, and every subplot "
                "shows the same X position while the data link table lists the values there.",
                "在图上钉一个读数点：点击即建立探针，各子图同时标出同一横坐标位置，"
                "并通过数据联动表列出该处各曲线的数值，便于逐点核对。",
            ),
            "step1": ("Click this button to enter probe mode", "点击本按钮进入探针模式"),
            "step2": ("Click on the curve to place the probe", "在曲线上点击放置探针"),
            "step3": (
                "Move the probe to re-read; the data link table follows",
                "拖动探针可重新取数，数据联动表随之更新",
            ),
            "note": (
                "Probes are annotations only — the data is not modified, and the link table can be opened from the View tab.",
                "探针只是标注，不改动数据；数据联动表也可在「视图」标签页单独打开。",
            ),
            "footer": (
                "Chart Edit > Chart Assist Tool · Best with picking enabled on all subplots so one X "
                "position is read across the whole figure.",
                "入口：图表编辑 › 辅助工具 · 建议各子图都开启拾取，这样同一横坐标可在整张图上对照读取。",
            ),
        },
    },
}