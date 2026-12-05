# -*- coding: utf-8 -*-
"""绘图 › 统计绘图 面板的 Tooltip 文案（token = 英文源文本 + 中文翻译）。

9 个 seaborn 风格统计图：直方图 / 一维核密度 / 二维核密度 / 箱线图 / 热力图 /
统计散点 / 统计柱状 / 回归图 / 经验累积分布。

写法要点（对应 docs/zh/dev-guide/ui/rich-tooltip.md §4 与本次任务要求）：
- ``summary`` 回答「这张图回答什么问题」，不重复标题；
- ``steps`` 只写用户动作（选数据 → 选分组 → 设参数 → 确认）；
- ``note`` 讲「怎么看图」——图里每个视觉元素对应哪个统计量，必须与
  ``DAStatsPlotCoordinator`` / ``DAStatistics/*.py`` 的真实实现一致；
- ``footer`` 写入口与前提（列类型、有效点下限、当前不生效的选项）。

英文源文本刻意写得比标题更具体，避免与其它 family 的 token 撞车
（``gen_catalog.py`` 对相同英文源文本只允许一份中文翻译）。
"""

TEXTS = {
    # ---------------------------------------------------------------- 直方图
    "actionStatsHistplot": {
        "family": "绘图 › 统计绘图",
        "layout": "note",
        "scene": "stats_histplot",
        "height": 146,
        "comment": "绘图 › 统计绘图：直方图（可叠加核密度曲线）",
        "tokens": {
            "title": ("Histplot", "直方图"),
            "summary": (
                "Answers where one numeric column's values pile up: it splits the value range "
                "into equal-width bins and draws how many rows fall into each bin, so peaks, "
                "skew and empty gaps in the distribution become visible at a glance.",
                "回答「这一列数值都挤在哪些区间」：把取值范围切成等宽的分箱，统计每箱落入的行数并画成柱，"
                "峰值、偏斜和空缺一眼可见。",
            ),
            "note": (
                "How to read it: bin width is one value interval, bar height is the count inside "
                "that bin (switch the Y-axis statistic to density/percent to change what height "
                "means), so tall bars mean data are dense there; the overlaid smooth curve is the "
                "kernel density estimate of the same column.",
                "柱宽=一个分箱的取值区间，柱高=该箱内的行数（Y 轴统计量可换成密度/百分比，柱高含义随之改变）；"
                "柱高的区间说明数据密集，叠加的平滑曲线是同一列的核密度估计。",
            ),
            "step1": ("Open Figure > Stats Plot and click Histplot", "在「绘图 › 统计绘图」面板点「直方图」"),
            "step2": ("In Data, pick the data table and one numeric column", "「数据」里选数据表与一列数值"),
            "step3": (
                "Tick Hue to split rows into groups that share one set of bins",
                "勾选「分组列」按类别拆分，各组共用一套分箱",
            ),
            "step4": (
                "Set the bin count or bin width, plus the Y-axis statistic",
                "设置分箱数量或箱宽，以及 Y 轴统计量",
            ),
            "step5": (
                "Tick Overlay KDE curve to add a smooth density line",
                "勾选「叠加 KDE 曲线」再加一条平滑密度线",
            ),
            "step6": ("Confirm to draw it on the current chart", "确定后把图加到当前图表"),
            "footer": (
                "Figure > Stats Plot; confirm in the Statistics Chart Guide and the plot lands on "
                "the current chart. Needs at least one numeric column; grouping accepts a category "
                "column only.",
                "入口：绘图 › 统计绘图，在「统计图表向导」里确认后画到当前图表 · 需要至少一列数值，"
                "分组列只认类别列",
            ),
        },
    },
    # ---------------------------------------------------------------- 一维核密度
    "actionStatsKdeplot1d": {
        "family": "绘图 › 统计绘图",
        "layout": "note",
        "scene": "stats_kde1d",
        "height": 146,
        "comment": "绘图 › 统计绘图：一维核密度（平滑概率密度曲线）",
        "tokens": {
            "title": ("KDE 1D", "一维核密度"),
            "summary": (
                "Draws the smoothed probability density of one numeric column as a single curve, "
                "so the overall shape of the distribution - how many peaks, how long the tails - "
                "stays readable even when samples are few or noisy.",
                "把一列数值的概率密度画成一条平滑曲线，即使样本不多或有噪声，也能看清分布的整体形状"
                "（有几个峰、尾巴有多长）。",
            ),
            "note": (
                "How to read it: the curve height is a density, not a count, and the area under the "
                "curve totals 1, so compare shapes rather than heights between columns; a larger "
                "bandwidth gives a flatter, smoother curve, a smaller one exposes small bumps.",
                "曲线高度是概率密度而不是计数，曲线下总面积为 1，所以不同列之间比形状而不是比高低；"
                "带宽越大曲线越平滑、峰越少，带宽越小越容易露出小凸起。",
            ),
            "step1": ("Open Figure > Stats Plot and click KDE 1D", "在「统计绘图」面板点「一维核密度」"),
            "step2": ("In Data, pick the data table and one numeric column", "「数据」里选数据表与一列数值"),
            "step3": (
                "Choose the bandwidth method (scott / silverman) or a custom value",
                "选带宽方法（scott/silverman）或自定义带宽",
            ),
            "step4": (
                "Optionally fill the area under the curve, or integrate it",
                "需要时勾「填充曲线下方面积」或「累积分布」",
            ),
            "step5": ("Confirm to draw it on the current chart", "确定后把图加到当前图表"),
            "footer": (
                "Figure > Stats Plot (Statistics Chart Guide). Needs at least 2 valid numeric "
                "values; the Hue column is not split for this plot yet.",
                "入口：绘图 › 统计绘图（「统计图表向导」）· 需要至少 2 个有效数值；"
                "分组列对本图暂不生效",
            ),
        },
    },
    # ---------------------------------------------------------------- 二维核密度
    "actionStatsKdeplot2d": {
        "family": "绘图 › 统计绘图",
        "layout": "note",
        "scene": "stats_kde2d",
        "height": 146,
        "comment": "绘图 › 统计绘图：二维核密度（密度填色 + 等高线）",
        "tokens": {
            "title": ("KDE 2D", "二维核密度"),
            "summary": (
                "Shows the joint distribution of two numeric columns: instead of a cloud of dots it "
                "estimates a 2-D density surface, so you can see where the two variables concentrate "
                "together and whether the data has one centre or several.",
                "回答「两列数值一起看时数据都聚在哪里」：用二维密度面代替散点云，能看出两个变量共同的"
                "高密度区域，也能看出数据只有一个中心还是多个中心。",
            ),
            "note": (
                "How to read it: colour depth is the joint density (same colour = same density, "
                "warmer/darker = more rows there), and each contour ring encloses one density level, "
                "so the innermost ring is the tightest concentration; cells below the threshold are "
                "left unpainted.",
                "颜色深浅=联合密度高低（同色即同密度，越暖越深表示那一带行越多）；每一圈等高线闭合出"
                "一条等密度边界，最内圈就是最集中的区域；低于密度阈值的格子不着色。",
            ),
            "step1": ("Open Figure > Stats Plot and click KDE 2D", "在「统计绘图」面板点「二维核密度」"),
            "step2": (
                "Pick the X column and the Y column, both numeric",
                "选 X 轴列与 Y 轴列（都要数值列）",
            ),
            "step3": (
                "Set bandwidth and grid size; a finer grid looks smoother",
                "设带宽与网格分辨率，网格越细图像越平滑",
            ),
            "step4": (
                "Tick Fill contours to overlay contour rings",
                "勾「填充等高线」叠加一圈圈等高线",
            ),
            "step5": (
                "Tune contour levels and the density threshold",
                "调整等高线级数与密度阈值",
            ),
            "step6": ("Confirm to draw it on the current chart", "确定后把图加到当前图表"),
            "footer": (
                "Figure > Stats Plot (Statistics Chart Guide). Needs two numeric columns with at "
                "least 2 valid rows; colours are mapped from density automatically.",
                "入口：绘图 › 统计绘图（「统计图表向导」）· 需要两列数值且有效点不少于 2 个；"
                "颜色按密度自动映射",
            ),
        },
    },
    # ---------------------------------------------------------------- 箱线图
    "actionStatsBoxplot": {
        "family": "绘图 › 统计绘图",
        "layout": "note",
        "scene": "stats_boxplot",
        "height": 146,
        "comment": "绘图 › 统计绘图：箱线图（四分位 + 中位数 + 离群点）",
        "tokens": {
            "title": ("Boxplot", "箱线图"),
            "summary": (
                "Compresses a numeric column into five numbers - median, quartiles and the whisker "
                "ends - so the level, the spread and the outliers of different columns or groups can "
                "be compared in a very small space.",
                "把一列数值压缩成几个关键统计量（中位数、四分位、须端），在很小的空间里比较不同列或"
                "不同组的水平、离散程度和离群点。",
            ),
            "note": (
                "How to read it: the box spans Q1 to Q3 (the middle 50% of rows), the line inside is "
                "the median, the whiskers reach the most extreme non-outlier value within 1.5 x IQR, "
                "and dots beyond the whiskers are outliers; a taller box means a wider spread.",
                "箱体上下边=Q3 与 Q1（中间 50% 的行），箱内横线=中位数，须端=1.5×IQR 范围内最远的"
                "非离群值，须外的点=离群点；箱体越高说明数据越分散。",
            ),
            "step1": ("Open Figure > Stats Plot and click Boxplot", "在「统计绘图」面板点「箱线图」"),
            "step2": (
                "In Data, pick one or more numeric columns: one box per column",
                "「数据」里选一列或多列数值：一列一箱",
            ),
            "step3": (
                "Tick Hue to split each column by a category column",
                "勾「分组列」按类别拆分，每组一箱",
            ),
            "step4": (
                "Adjust the whisker multiplier to change outlier detection",
                "调「须线倍数」改变离群点的判定范围",
            ),
            "step5": ("Confirm to draw it on the current chart", "确定后把图加到当前图表"),
            "footer": (
                "Figure > Stats Plot (Statistics Chart Guide). Needs at least one numeric column, "
                "and multiple columns must come from the same data table.",
                "入口：绘图 › 统计绘图（「统计图表向导」）· 需要至少一列数值；多列必须来自同一数据表",
            ),
        },
    },
    # ---------------------------------------------------------------- 热力图
    "actionStatsHeatmap": {
        "family": "绘图 › 统计绘图",
        "layout": "note",
        "scene": "stats_heatmap",
        "height": 146,
        "comment": "绘图 › 统计绘图：热力图（矩阵数值 → 颜色）",
        "tokens": {
            "title": ("Heatmap", "热力图"),
            "summary": (
                "Answers how a value changes across two categories: rows and columns are two "
                "category columns and every cell is the aggregated value of a third column, so the "
                "pattern across many combinations shows up as a colour map.",
                "回答「两个类别交叉之后数值怎么变」：行和列是两个类别列，每格是第三列的聚合值，"
                "一眼就能看出各种交叉组合之间的强弱格局。",
            ),
            "note": (
                "How to read it: one cell is the aggregation of one row x column combination (mean by "
                "default, count when no value column is chosen); colour maps that value through the "
                "chosen colour map over vmin..vmax, so equal colours mean equal values, and row or "
                "column standardisation rescales before colouring.",
                "一格=一个「行类别×列类别」组合的聚合值（默认均值，不选值列时为计数）；颜色按所选色图"
                "在 vmin~vmax 之间映射数值，同色即同值；行/列标准化会先按行或列重新缩放再上色。",
            ),
            "step1": ("Open Figure > Stats Plot and click Heatmap", "在「统计绘图」面板点「热力图」"),
            "step2": (
                "Pick the X column and the Y column; both are category columns",
                "选 X 轴列与 Y 轴列（两个类别列）",
            ),
            "step3": (
                "Tick the value column to aggregate a numeric column",
                "勾「值列」选一列数值列参与聚合",
            ),
            "step4": (
                "Choose the aggregation function and the colour map",
                "选聚合函数与色图（viridis / plasma …）",
            ),
            "step5": (
                "Set vmin and vmax to fix the colour range, or keep 0 for auto",
                "设 vmin/vmax 固定色标范围，填 0 表示自动",
            ),
            "step6": ("Confirm to draw it on the current chart", "确定后把图加到当前图表"),
            "footer": (
                "Figure > Stats Plot (Statistics Chart Guide). The two axis columns decide the matrix "
                "size; with no value column the cells are counts.",
                "入口：绘图 › 统计绘图（「统计图表向导」）· 两个轴列决定矩阵大小；不选值列时按计数着色",
            ),
        },
    },
    # ---------------------------------------------------------------- 统计散点
    "actionStatsScatterplot": {
        "family": "绘图 › 统计绘图",
        "layout": "note",
        "scene": "stats_scatter",
        "height": 146,
        "comment": "绘图 › 统计绘图：统计散点（分组着色）",
        "tokens": {
            "title": ("Scatter", "散点图"),
            "summary": (
                "Plots every row as one dot from two numeric columns, so the relationship between the "
                "two variables - trend, clusters, gaps, outliers - can be judged before any model is "
                "fitted.",
                "把每一行画成一个点（X、Y 各取一列数值），在拟合任何模型之前，先看清两个变量之间有没有"
                "趋势、有没有分群或断层。",
            ),
            "note": (
                "How to read it: each dot is one row of the source data with no aggregation, its "
                "horizontal position is the X value and the vertical position the Y value; grouping "
                "colours rows by a category column, and a cloud leaning up-right means both columns "
                "rise together.",
                "每个点=源数据的一行（不做聚合），横向位置=X 列的值，纵向位置=Y 列的值；按分组列着色后"
                "同色点属于同一类别，点云向右上倾斜说明两列同增。",
            ),
            "step1": ("Open Figure > Stats Plot and click Scatter", "在「统计绘图」面板点「散点图」"),
            "step2": ("Pick the X column and the Y column", "选 X 轴列与 Y 轴列"),
            "step3": (
                "Tick Hue to colour points by a category column",
                "勾「分组列」按类别给点分色",
            ),
            "step4": ("Confirm to draw it on the current chart", "确定后把图加到当前图表"),
            "footer": (
                "Figure > Stats Plot (Statistics Chart Guide). Needs two numeric columns; with many "
                "rows the dots overlap heavily, so sample the data first.",
                "入口：绘图 › 统计绘图（「统计图表向导」）· 需要两列数值；行数很多时点会重叠，可先抽样",
            ),
        },
    },
    # ---------------------------------------------------------------- 统计柱状
    "actionStatsBarplot": {
        "family": "绘图 › 统计绘图",
        "layout": "note",
        "scene": "stats_barplot",
        "height": 146,
        "comment": "绘图 › 统计绘图：统计柱状（类别聚合 + 置信区间须）",
        "tokens": {
            "title": ("Barplot", "柱状图"),
            "summary": (
                "Compares categories: each bar is the aggregate of a numeric column inside one "
                "category (mean by default), with an optional confidence interval on the bar top, so "
                "group differences can be read against their uncertainty.",
                "回答「各类别之间差多少」：每根柱是某个类别内数值列的聚合值（默认均值），可在柱顶加"
                "置信区间，把组间差异和不确定性放在一起看。",
            ),
            "note": (
                "How to read it: bar height is the chosen estimator of that category "
                "(mean/median/sum/std/count...), bar width carries no meaning, and the vertical "
                "whisker on the bar top is the confidence interval of that estimate - not the raw "
                "spread; overlapping whiskers mean the difference is weak.",
                "柱高=该类别选定的聚合量（均值/中位数/求和/标准差/计数…），柱宽没有含义；柱顶的竖须是"
                "该估计值的置信区间，不是原始数据的波动范围，两柱的须重叠说明差异不明显。",
            ),
            "step1": ("Open Figure > Stats Plot and click Barplot", "在「统计绘图」面板点「柱状图」"),
            "step2": ("Pick the X axis, a category column", "「X 轴」选一列类别列"),
            "step3": (
                "Pick the Y axis numeric column, or leave it empty for a count plot",
                "「Y 轴」选数值列，留空则画计数图",
            ),
            "step4": (
                "Choose the estimator, for example mean or median",
                "选聚合估计量，例如均值或中位数",
            ),
            "step5": (
                "Set a confidence level (68/95/99) to add error whiskers",
                "需要误差须时设置信区间（68/95/99）",
            ),
            "step6": ("Confirm to draw it on the current chart", "确定后把图加到当前图表"),
            "footer": (
                "Figure > Stats Plot (Statistics Chart Guide). The X column may be text; leaving the "
                "Y column empty draws a count plot.",
                "入口：绘图 › 统计绘图（「统计图表向导」）· X 列可为文本列；Y 轴留空即按计数出图",
            ),
        },
    },
    # ---------------------------------------------------------------- 回归图
    "actionStatsRegplot": {
        "family": "绘图 › 统计绘图",
        "layout": "note",
        "scene": "stats_regplot",
        "height": 146,
        "comment": "绘图 › 统计绘图：回归图（拟合线 + 置信带）",
        "tokens": {
            "title": ("Regplot", "回归图"),
            "summary": (
                "Fits a trend to two numeric columns and draws it over the scatter: the line is the "
                "fitted relationship and the shaded band shows how uncertain that fit is along the X "
                "range.",
                "回答「这两列之间是什么走势、这个走势有多可靠」：在散点之上拟合一条趋势线，并用阴影带"
                "标出拟合本身的不确定程度。",
            ),
            "note": (
                "How to read it: each dot is one row, the solid line is the polynomial fit (order 1 is "
                "a straight line, higher orders curve), and the shaded band is the bootstrap "
                "confidence interval of the fit - at a given X the real trend lies inside the band at "
                "the chosen confidence.",
                "每个点=一行数据，实线=多项式拟合（阶数 1 是直线，阶数越高越弯）；阴影带是 bootstrap "
                "置信区间，同一 X 处真实走势以选定置信水平落在带内，两端变宽说明那里的拟合最不可靠。",
            ),
            "step1": ("Open Figure > Stats Plot and click Regplot", "在「统计绘图」面板点「回归图」"),
            "step2": (
                "Pick the X column (independent) and the Y column (dependent)",
                "选 X 轴（自变量）与 Y 轴（因变量）",
            ),
            "step3": (
                "Set the polynomial order: 1 draws a straight line",
                "设「多项式阶数」，填 1 即画直线",
            ),
            "step4": (
                "Choose a confidence level (68/95/99) or None to hide the band",
                "选置信区间（68/95/99），选「无」则不画带",
            ),
            "step5": ("Confirm to draw it on the current chart", "确定后把图加到当前图表"),
            "footer": (
                "Figure > Stats Plot (Statistics Chart Guide). Needs two numeric columns with at "
                "least 2 valid points; the fitted line is drawn only over the X data range.",
                "入口：绘图 › 统计绘图（「统计图表向导」）· 需要两列数值且有效点不少于 2 个；"
                "拟合线只画在 X 数据范围内",
            ),
        },
    },
    # ---------------------------------------------------------------- ECDF
    "actionStatsECDFplot": {
        "family": "绘图 › 统计绘图",
        "layout": "note",
        "scene": "stats_ecdf",
        "height": 146,
        "comment": "绘图 › 统计绘图：经验累积分布（单调阶梯曲线）",
        "tokens": {
            "title": ("ECDF", "经验累积分布"),
            "summary": (
                "Answers what share of rows fall at or below a value: the curve rises by one step per "
                "sorted data point, so percentiles can be read directly and two distributions "
                "compared without choosing any bin width.",
                "回答「有多少比例的行不超过某个值」：曲线按排序后的样本逐个抬阶，可以直接读出任意分位点，"
                "而且不用选分箱宽度就能比较两组分布。",
            ),
            "note": (
                "How to read it: each riser is one data point, the height at any X is the fraction of "
                "rows whose value is at most X, so a steep section means values are dense there and "
                "the X where the curve crosses 0.5 is the median.",
                "每一级台阶=一个样本，纵轴在某个 X 处的取值=不超过它的行所占比例，所以曲线陡的区段说明"
                "数据密集，纵轴到 0.5 的位置就是中位数。",
            ),
            "step1": ("Open Figure > Stats Plot and click ECDF", "在「统计绘图」面板点「ECDF」"),
            "step2": ("In Data, pick the data table and one numeric column", "「数据」里选数据表与一列数值"),
            "step3": (
                "Choose the statistic: proportion of rows, or raw count",
                "选统计量：行数比例或原始计数",
            ),
            "step4": (
                "Tick Complementary CDF to draw 1 - CDF, a falling curve",
                "需要 1-CDF 时勾「互补 CDF」，曲线改为递减",
            ),
            "step5": ("Confirm to draw it on the current chart", "确定后把图加到当前图表"),
            "footer": (
                "Figure > Stats Plot (Statistics Chart Guide). Needs one numeric column; the Hue "
                "column is not split for this plot yet.",
                "入口：绘图 › 统计绘图（「统计图表向导」）· 需要一列数值；分组列对本图暂不生效",
            ),
        },
    },
}