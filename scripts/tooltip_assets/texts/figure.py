# -*- coding: utf-8 -*-
"""绘图页「添加绘图」面板 13 个动作用的 Tooltip 文案。

标题与 Ribbon 按钮文本严格一致（见 ``src/APP/DAAppActions.cpp`` 的 setText），
token 顺序：title, summary, [note], step1..step6, footer。
"""

TEXTS = {
    # ------------------------------------------------------------ 折线图
    "actionChartAddCurve": {
        "family": "绘图 › 添加绘图",
        "layout": "steps",
        "scene": "figure_curve",
        "height": 140,
        "comment": "绘图 › 添加绘图：折线图",
        "tokens": {
            "title": ("Add Curve", "折线图"),
            "summary": (
                "Join numeric points with a line so the change along an ordered axis becomes "
                "visible at a glance — the default choice for trends, time series and sampled signals.",
                "把数值点按顺序连成一条线，让某个量沿有序坐标（时间、序号、距离）的变化一眼可见，"
                "是最常用的趋势图。",
            ),
            "step1": (
                "Click this button, then pick the DataFrame to plot",
                "点击本按钮，选择要绘图的数据框",
            ),
            "step2": (
                "Put one column on X and one or more columns on Y",
                "把一列放 X，把一列或多列放 Y",
            ),
            "step3": (
                "Confirm to draw, then restyle the line in the item settings",
                "确认后生成曲线，可在图元设置里改线型、颜色与标记",
            ),
            "footer": (
                "Figure > Add Plot · Needs two numeric columns (X and Y); every Y column "
                "becomes its own curve, and rows are connected in sheet order.",
                "入口：绘图 › 添加绘图 · 需要两列数值（X 与 Y）；一个 Y 列画一条曲线，"
                "默认按表格行序依次连接。",
            ),
        },
    },
    # ------------------------------------------------------------ 散点图
    "actionChartAddScatter2D": {
        "family": "绘图 › 添加绘图",
        "layout": "steps",
        "scene": "figure_scatter",
        "height": 140,
        "comment": "绘图 › 添加绘图：散点图",
        "tokens": {
            "title": ("Add Scatter", "散点图"),
            "summary": (
                "Draw each row as one dot on a plane, so the relationship between two numeric "
                "columns shows up as a cloud — correlation, clusters and outliers all read at once.",
                "把每一行画成一个点：两列数值之间的关系变成一片点云，相关性、聚集与离群点"
                "一眼就能看出来。",
            ),
            "step1": (
                "Click this button and choose the data source",
                "点击本按钮，选择数据来源",
            ),
            "step2": (
                "Map two numeric columns to X and Y",
                "把两列数值分别指定为 X 与 Y",
            ),
            "step3": (
                "Confirm to generate; more points make the correlation clearer",
                "确认后生成点云；点越多，相关关系越清楚",
            ),
            "footer": (
                "Figure > Add Plot · Needs two numeric columns; unlike a curve, points are "
                "not connected, so the order of rows does not matter.",
                "入口：绘图 › 添加绘图 · 需要两列数值；与折线不同，点与点之间不连线，"
                "因此行序不影响结果。",
            ),
        },
    },
    # ------------------------------------------------------------ 误差棒图
    "actionChartAddErrorBar": {
        "family": "绘图 › 添加绘图",
        "layout": "steps",
        "scene": "figure_errorbar",
        "height": 140,
        "comment": "绘图 › 添加绘图：误差棒图",
        "tokens": {
            "title": ("Add Error Bar", "误差棒图"),
            "summary": (
                "Attach an uncertainty interval to every point: the marker shows the value and "
                "the bar above and below shows how far it can vary — ideal for measurement "
                "results, repeat experiments and model-versus-data comparisons.",
                "每个数据点配一段上下对称的误差范围：点表示数值，棒表示它可能波动的幅度，"
                "适合实验测量值、重复实验结果以及与模型预测的对比。",
            ),
            "step1": (
                "Map the columns to X, Y and Error",
                "把列分别指定为 X、Y 与误差（Error）",
            ),
            "step2": (
                "Confirm to draw the points first, then the bars grow out of them",
                "确认后先生成数据点，再由点向上下长出误差棒",
            ),
            "step3": (
                "Adjust cap width, colour and whether both sides are drawn",
                "在设置里调整帽宽、颜色以及是否上下对称",
            ),
            "footer": (
                "Figure > Add Plot · Needs three columns (X, Y and the +/- half-length of the "
                "error); the error column is a single radius, not an absolute upper bound.",
                "入口：绘图 › 添加绘图 · 需要三列（X、Y 与误差列的 ± 半长）；"
                "误差列给的是单侧半长，不是上下界。",
            ),
        },
    },
    # ------------------------------------------------------------ 箱线图
    "actionChartAddBoxPlot": {
        "family": "绘图 › 添加绘图",
        "layout": "steps",
        "scene": "figure_boxplot",
        "height": 140,
        "comment": "绘图 › 添加绘图：箱线图",
        "tokens": {
            "title": ("Add Box Plot", "箱线图"),
            "summary": (
                "Compress a whole distribution into one glyph — median line, quartile box and "
                "whiskers to the extremes — so several groups can be compared side by side "
                "without stacking hundreds of dots.",
                "把一组数据的分布压成一个符号：中位线、四分位箱体与到最值的须线；"
                "多组并排就能比较中位水平、离散程度与偏态，不必堆上几百个散点。",
            ),
            "step1": (
                "Pick the DataFrame and tick one or more numeric columns",
                "选择数据框，并勾选一列或多列数值",
            ),
            "step2": (
                "Confirm; each ticked column is summarised into one box",
                "确认后每一列被归纳成一个箱体",
            ),
            "step3": (
                "Compare medians, box height and whiskers, then tune the style",
                "对比中位线位置、箱体高度与须线范围，再在设置里调样式",
            ),
            "footer": (
                "Figure > Add Plot · At least one numeric column is required; a group column "
                "can split one column into several boxes for comparison.",
                "入口：绘图 › 添加绘图 · 至少需要一列数值；需要分组比较时，按分组列把"
                "同一列拆成多个箱体。",
            ),
        },
    },
    # ------------------------------------------------------------ 柱状图
    "actionChartAddBar": {
        "family": "绘图 › 添加绘图",
        "layout": "steps",
        "scene": "figure_bar",
        "height": 140,
        "comment": "绘图 › 添加绘图：柱状图",
        "tokens": {
            "title": ("Add Bar", "柱状图"),
            "summary": (
                "Compare one numeric value across categories with equal-width bars whose height "
                "encodes the value — the most direct way to show which category is larger.",
                "用一排等宽矩形比较各类别的数值：柱子的高度就是数值大小，"
                "是「谁比谁多」这类问题最直接的画法。",
            ),
            "step1": (
                "Put the category column on X and the value column on Y",
                "把类别列放 X、数值列放 Y",
            ),
            "step2": (
                "Confirm; bars grow from the baseline in category order",
                "确认后按类别顺序从基线长出柱子",
            ),
            "step3": (
                "Tune bar width, colour and labels in the settings",
                "在设置里调整柱宽、颜色与数值标签",
            ),
            "footer": (
                "Figure > Add Plot · Needs one category column and one numeric column; "
                "aggregate repeated categories before plotting, or switch to a MultiBar chart.",
                "入口：绘图 › 添加绘图 · 需要一列类别与一列数值；同一类别有多行时请先聚合，"
                "或改用多重柱状图。",
            ),
        },
    },
    # ------------------------------------------------------------ 多重柱状图
    "actionChartAddMultiBar": {
        "family": "绘图 › 添加绘图",
        "layout": "steps",
        "scene": "figure_multibar",
        "height": 140,
        "comment": "绘图 › 添加绘图：多重柱状图",
        "tokens": {
            "title": ("Add MultiBar", "多重柱状图"),
            "summary": (
                "Group several numeric series inside each category, so one category can be "
                "compared across series: the bars stand side by side and their heights are not "
                "stacked into one total.",
                "在每个类别里并排放多根柱子：同一个类别可以横向比较不同序列的高低，"
                "也就是分组柱状图，柱高不做累加。",
            ),
            "step1": (
                "Put one category column on X",
                "把类别列放到 X",
            ),
            "step2": (
                "Drag several numeric columns into Y; each becomes one bar in every group",
                "把多列数值拖进 Y，每一列在每个类别里成为一根柱子",
            ),
            "step3": (
                "Confirm and read each group left to right",
                "确认后按组从左到右并排比较",
            ),
            "footer": (
                "Figure > Add Plot · Needs one category column plus two or more numeric "
                "columns; more than three or four series per group gets hard to read.",
                "入口：绘图 › 添加绘图 · 需要一列类别加两列以上数值；"
                "每组超过三四根柱子就会拥挤难读。",
            ),
        },
    },
    # ------------------------------------------------------------ 分布图（直方图）
    "actionChartAddHistogramBar": {
        "family": "绘图 › 添加绘图",
        "layout": "steps",
        "scene": "figure_histogram",
        "height": 140,
        "comment": "绘图 › 添加绘图：分布图（直方图）",
        "tokens": {
            "title": ("Add Histogram", "分布图"),
            "summary": (
                "Bin one numeric column into intervals and count how many values fall into each "
                "bin, so the shape of the distribution — symmetric, skewed, one peak or two — "
                "becomes visible before any fitting.",
                "把一列数值按区间分箱、统计每箱的个数：分布形状（对称、偏斜、单峰还是双峰）"
                "在建模拟合之前就能看清楚。",
            ),
            "step1": (
                "Pick one numeric column as the data series",
                "选一列数值作为数据序列",
            ),
            "step2": (
                "Set the bin count, or keep the automatic one",
                "设置分箱数量（也可保留自动值）",
            ),
            "step3": (
                "Confirm, then switch Y between count and density",
                "确认后用 Y 轴方案在计数与密度之间切换",
            ),
            "footer": (
                "Figure > Add Plot · Only one numeric column is needed; a larger bin count "
                "shows detail, a smaller one shows the overall shape.",
                "入口：绘图 › 添加绘图 · 只需要一列数值；分箱多则细节多，分箱少则整体轮廓清楚。",
            ),
        },
    },
    # ------------------------------------------------------------ 等高线图
    "actionChartAddContourMap": {
        "family": "绘图 › 添加绘图",
        "layout": "steps",
        "scene": "figure_contour",
        "height": 140,
        "comment": "绘图 › 添加绘图：等高线图",
        "tokens": {
            "title": ("Add Contour Map", "等高线图"),
            "summary": (
                "Turn three-column samples (x, y, value) into a continuous 2-D field and draw "
                "iso-lines on it: every point of one line has the same value, so hills, valleys "
                "and gradients read like a topographic map.",
                "把 x、y、值三列散点插值成连续的二维场并画出等值线：同一条线上的数值相等，"
                "峰谷与梯度看起来就像地形图。",
            ),
            "step1": (
                "Choose the DataFrame that holds x, y and value",
                "选择含 x、y、值三列的数据框",
            ),
            "step2": (
                "Map the three columns, then set how many iso-lines to draw",
                "指定这三列，再设置等值线的条数",
            ),
            "step3": (
                "Confirm; lines crowd together where the field changes fast",
                "确认后绘出等值线，线越密表示该处变化越陡",
            ),
            "footer": (
                "Figure > Add Plot · Needs three numeric columns (x, y, value); the field is "
                "interpolated internally, so scattered samples work as well as a grid.",
                "入口：绘图 › 添加绘图 · 需要三列数值（x、y、值）；场由内部插值得到，"
                "散点数据同样可用，不必先排成网格。",
            ),
        },
    },
    # ------------------------------------------------------------ 云图
    "actionChartAddCloudMap": {
        "family": "绘图 › 添加绘图",
        "layout": "steps",
        "scene": "figure_cloudmap",
        "height": 140,
        "comment": "绘图 › 添加绘图：云图（伪彩图）",
        "tokens": {
            "title": ("Add Cloud Map", "云图"),
            "summary": (
                "Paint a 2-D field as a continuous colour image — each cell takes a colour from "
                "its value — so peaks, valleys and gradients are read by colour instead of by "
                "contour lines.",
                "把二维数值场按大小直接映射成颜色块并铺满绘图区：峰谷与梯度靠颜色就能读出来，"
                "比等值线更适合看整体强弱分布。",
            ),
            "step1": (
                "Choose the DataFrame, then map X, Y and the matrix",
                "选择数据框，再指定 X、Y 与矩阵（Matrics）",
            ),
            "step2": (
                "Pick the colour mapping and, if needed, the value range",
                "选择颜色映射方案，必要时指定数值上下限",
            ),
            "step3": (
                "Confirm; the whole field is coloured cell by cell",
                "确认后整个场按数值逐格上色",
            ),
            "footer": (
                "Figure > Add Plot · Needs a 2-D value matrix plus the x and y values of its "
                "rows and columns; every cell is painted by the number it holds.",
                "入口：绘图 › 添加绘图 · 需要一个二维数值矩阵，以及行列对应的 x、y 取值；"
                "每个格子按其中的数值上色。",
            ),
        },
    },
    # ------------------------------------------------------------ 向量场图
    "actionChartAddVectorfield": {
        "family": "绘图 › 添加绘图",
        "layout": "steps",
        "scene": "figure_vectorfield",
        "height": 140,
        "comment": "绘图 › 添加绘图：向量场图",
        "tokens": {
            "title": ("Add Vector Field", "向量场图"),
            "summary": (
                "Draw one arrow per grid point, with direction and length encoding the local "
                "vector, so flow patterns — heading, magnitude, circulation and sources — become "
                "visible at a glance.",
                "在每个网格点上画一根箭头，方向与长度表示该处的向量：流场的走向、强弱、"
                "旋转与源汇一眼可见。",
            ),
            "step1": (
                "Map four columns to X, Y, U and V",
                "把四列分别指定为 X、Y、U、V",
            ),
            "step2": (
                "Choose arrow density and scale so neighbours do not overlap",
                "选择箭头密度与缩放倍数，避免相邻箭头互相压住",
            ),
            "step3": (
                "Confirm and read direction first, then relative length",
                "确认后先看方向，再看相对长度",
            ),
            "footer": (
                "Figure > Add Plot · Needs four numeric columns; U and V are the x and y "
                "components of the vector, not the endpoint coordinates.",
                "入口：绘图 › 添加绘图 · 需要四列数值；U、V 是向量在 x/y 方向的分量，"
                "不是箭头的终点坐标。",
            ),
        },
    },
    # ------------------------------------------------------------ 三维曲面
    "actionChartAdd3DSurface": {
        "family": "绘图 › 添加绘图",
        "layout": "steps",
        "scene": "figure_3dsurface",
        "height": 140,
        "comment": "绘图 › 添加绘图：三维曲面图",
        "tokens": {
            "title": ("Add Surface 3D", "3D曲面图"),
            "summary": (
                "Lift a 2-D grid of heights into an isometric view and drape a surface over it, "
                "so a value that depends on two inputs reads as real terrain instead of a flat "
                "colour map.",
                "把二维数值网格按高度立起来，在等轴测视角里铺成一张曲面："
                "一个受两个自变量影响的量，起伏和坡度会比平面图直观得多。",
            ),
            "step1": (
                "Choose matrix mode, or scatter mode with x, y and z columns",
                "选择「矩阵」模式，或使用 x、y、z 三列的散点模式",
            ),
            "step2": (
                "Confirm; scattered points are interpolated into a regular grid first",
                "确认后散点会先被插值成规则网格，再生成曲面",
            ),
            "step3": (
                "Drag to rotate the view and read the peaks and slopes",
                "拖动旋转视角，观察峰谷与坡度",
            ),
            "footer": (
                "Figure > Add Plot · Matrix mode needs a 2-D numeric grid; scatter mode needs "
                "three numeric columns and scipy for the interpolation.",
                "入口：绘图 › 添加绘图 · 矩阵模式需要二维数值网格；散点模式需要三列数值，"
                "依赖 scipy 做插值。",
            ),
        },
    },
    # ------------------------------------------------------------ 三维柱状
    "actionChartAdd3DBar": {
        "family": "绘图 › 添加绘图",
        "layout": "steps",
        "scene": "figure_3dbar",
        "height": 140,
        "comment": "绘图 › 添加绘图：三维柱状图",
        "tokens": {
            "title": ("Add Bar 3D", "3D柱状图"),
            "summary": (
                "Stand bars on a base plane in an isometric view: their position on the plane "
                "gives the row and column, their height gives the value, so a whole matrix can be "
                "compared at once.",
                "在等轴测底面上立起柱群：平面位置表示行与列，柱高表示数值，"
                "整个矩阵的高低强弱可以一次比完。",
            ),
            "step1": (
                "Pick a single numeric column, or a matrix to fill the whole base",
                "选择单列数值，或选一个矩阵铺满整个底面",
            ),
            "step2": (
                "Confirm; bars grow out of the base plane in order",
                "确认后柱子按顺序从底面上长出来",
            ),
            "step3": (
                "Rotate the view, then compare heights rather than colours",
                "旋转视角，然后比较柱高而不是颜色",
            ),
            "footer": (
                "Figure > Add Plot · A single column gives one row of bars, a matrix fills the "
                "grid; very dense matrices hide the bars behind each other.",
                "入口：绘图 › 添加绘图 · 单列画一排柱子，矩阵铺满底面；"
                "矩阵太密时后排柱子会被前排挡住。",
            ),
        },
    },
    # ------------------------------------------------------------ 三维线图
    "actionChartAdd3DLine": {
        "family": "绘图 › 添加绘图",
        "layout": "steps",
        "scene": "figure_3dline",
        "height": 140,
        "comment": "绘图 › 添加绘图：三维线图",
        "tokens": {
            "title": ("Add Line 3D", "3D线图"),
            "summary": (
                "Connect (x, y, z) points in row order into a line in space, so a trajectory that "
                "moves in three dimensions — a path, a parametric curve, a measured orbit — stays "
                "readable without flattening it.",
                "把 x、y、z 三列按行序在空间里连成折线：三维轨迹（空间路径、参数曲线、实测轨道）"
                "不必压平到平面上就能看清走向。",
            ),
            "step1": (
                "Map three columns to X, Y and Z",
                "把三列分别指定为 X、Y、Z",
            ),
            "step2": (
                "Confirm; rows are joined in sheet order into one trajectory",
                "确认后按表格行序串成一条空间轨迹",
            ),
            "step3": (
                "Rotate the view to read where the path turns in depth",
                "旋转视角，看清轨迹在纵深方向上的转折",
            ),
            "footer": (
                "Figure > Add Plot · Needs three numeric columns and relies on row order; sort "
                "the table first if the path should follow a parameter rather than storage order.",
                "入口：绘图 › 添加绘图 · 需要三列数值且依赖行序；"
                "若轨迹应沿某个参数走，请先按该参数排序。",
            ),
        },
    },
}