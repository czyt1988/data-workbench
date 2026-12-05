# -*- coding: utf-8 -*-
"""「数据操作」页的富 Tooltip 文案（token = 英文源文本 + 中文翻译）。

覆盖排序与筛选 / 计算列 / 数据变换 / 数据校验四组 Ribbon 按钮，
每个 token 都是 ``(英文源文本, 中文)``，由 gen_catalog.py 生成 tr() 与 .ts。
文案规则见 docs/zh/dev-guide/ui/rich-tooltip.md §4.2。
"""

TEXTS = {
    # ================================================================ 排序与筛选
    "actionSort": {
        "family": "数据操作",
        "layout": "steps",
        "scene": "data_sort",
        "comment": "数据操作 › 排序与筛选：排序（主体=自定义排序对话框）",
        "tokens": {
            "title": ("Sort", "排序"),
            "summary": (
                "Sort rows by the current column, or open the custom sort dialog to sort by "
                "several conditions in the priority order you choose. Only the row order "
                "changes; every cell value stays exactly as it was.",
                "对当前列快速排序，也可以打开「自定义排序」对话框，按多个条件、多个优先级依次排序；"
                "排序只改变行的先后顺序，不会改动任何单元格里的值。",
            ),
            "step1": (
                "Put the cursor on the column you want to sort",
                "把光标放到要排序的那一列上",
            ),
            "step2": (
                "Click ascending / descending, or click the main button for the dialog",
                "点升序或降序快速排序，或点主体按钮打开自定义排序",
            ),
            "step3": (
                "Add conditions in priority order and confirm",
                "在对话框里按优先级添加多个条件后确定",
            ),
            "footer": (
                "Data Operations > Sort & Filter (the column header menu has it too) · Sorting "
                "reorders rows only and never rewrites data; undo with Ctrl+Z",
                "入口：数据操作 › 排序与筛选（列头右键菜单里也有） · 排序只重排行、不改写任何单元格数据，"
                "随时可以 Ctrl+Z 撤销",
            ),
        },
    },
    "actionSortAscending": {
        "family": "数据操作",
        "layout": "steps",
        "scene": "data_sort_asc",
        "comment": "数据操作 › 排序与筛选：升序排序",
        "tokens": {
            "title": ("Sort Ascending", "升序排序"),
            "summary": (
                "Sort all rows of the table from small to large by the current column "
                "(text is compared alphabetically). Row order changes, cell content does not.",
                "按当前列把整张表的行从小到大排好，文字按键名或拼音排序；行的先后顺序改变，"
                "单元格里的内容一个都不会变。",
            ),
            "step1": (
                "Pick the column to sort from small to large",
                "选中要按从小到大排序的那一列",
            ),
            "step2": (
                "Click Sort Ascending and the whole table is reordered at once",
                "点一下「升序排序」，整表立刻按该列从小到大重排",
            ),
            "footer": (
                "Data Operations > Sort & Filter > Sort menu · One click reorders every row of "
                "the table; data itself is untouched, undo with Ctrl+Z",
                "入口：数据操作 › 排序与筛选 › 排序下拉（列头右键菜单里也有） · 一次点击重排整张表的全部行，"
                "数据本身不变，Ctrl+Z 可撤销。",
            ),
        },
    },
    "actionSortDescending": {
        "family": "数据操作",
        "layout": "steps",
        "scene": "data_sort_desc",
        "comment": "数据操作 › 排序与筛选：降序排序",
        "tokens": {
            "title": ("Sort Descending", "降序排序"),
            "summary": (
                "Sort all rows of the table from large to small by the current column, so the "
                "maximum value comes first. Row order changes, cell content does not.",
                "按当前列把整张表的行从大到小排好，最大值排到第一行；行的先后顺序改变，"
                "单元格里的内容一个都不会变。",
            ),
            "step1": (
                "Pick the column to sort from large to small",
                "选中要按从大到小排序的那一列",
            ),
            "step2": (
                "Click Sort Descending and the whole table is reordered at once",
                "点一下「降序排序」，整表立刻按该列从大到小重排",
            ),
            "footer": (
                "Data Operations > Sort & Filter > Sort menu · One click puts the largest value "
                "on top; data itself is untouched, undo with Ctrl+Z",
                "入口：数据操作 › 排序与筛选 › 排序下拉（列头右键菜单里也有） · 一次点击把最大值排到首行，"
                "数据本身不变，Ctrl+Z 可撤销。",
            ),
        },
    },
    "actionSortCustom": {
        "family": "数据操作",
        "layout": "steps",
        "scene": "data_sort_custom",
        "comment": "数据操作 › 排序与筛选：自定义排序（多条件）",
        "tokens": {
            "title": ("Custom Sort...", "自定义排序..."),
            "summary": (
                "Open the custom sort dialog and sort by several columns in turn: the first "
                "condition is the main key, the following ones break ties. Move a condition up "
                "or down to change its priority.",
                "打开「自定义排序」对话框，按多个列依次排序：第一行条件是主关键字，后面的条件用来"
                "处理相同值；行序就是优先级，可以用上移、下移调整。",
            ),
            "step1": ("Add one sort condition per row", "每行添加一个排序条件"),
            "step2": (
                "Pick a column and ascending / descending for each condition",
                "为每个条件选择列和升序/降序",
            ),
            "step3": (
                "Reorder the conditions, then confirm",
                "调整条件顺序后点确定",
            ),
            "footer": (
                "Data Operations > Sort & Filter > Sort menu (or the sort button's main body) · "
                "The order of the conditions is the priority; undo with Ctrl+Z",
                "入口：数据操作 › 排序与筛选 › 排序下拉（或点排序按钮主体） · 条件的先后顺序就是优先级，"
                "Ctrl+Z 可撤销。",
            ),
        },
    },
    "actionSortClear": {
        "family": "数据操作",
        "layout": "steps",
        "scene": "data_sort_clear",
        "comment": "数据操作 › 排序与筛选：清除排序",
        "tokens": {
            "title": ("Clear Sort", "清除排序"),
            "summary": (
                "Drop the current sort and put every row back into its original index order, "
                "exactly as it was imported. Only the display order is restored; no value is "
                "changed or deleted.",
                "清除当前排序结果，按原始行号（索引）升序把行恢复成刚导入时的顺序；只恢复显示顺序，"
                "不会修改或删除任何数值。",
            ),
            "step1": (
                "Click Clear Sort in the sort menu",
                "在排序下拉里点一下「清除排序」",
            ),
            "step2": (
                "The whole table returns to its original row order",
                "整表恢复成导入时的原始行序",
            ),
            "footer": (
                "Data Operations > Sort & Filter · Rows go back to their original index order and "
                "no data is removed; undo with Ctrl+Z brings the sort back",
                "入口：数据操作 › 排序与筛选 · 只按原始行号恢复行序、不删除任何数据，"
                "Ctrl+Z 撤销会把刚才的排序恢复回来。",
            ),
        },
    },
    # ================================================================ 计算列
    "actionComputedColumn": {
        "family": "数据操作",
        "layout": "note",
        "scene": "data_computed_column",
        "comment": "数据操作 › 计算列：新建计算列（Python 表达式）",
        "tokens": {
            "title": ("New Computed Column...", "新建计算列..."),
            "summary": (
                "Create a new column whose values come from a Python expression over the "
                "existing columns. The formula is remembered with the column, so it can be "
                "recomputed later instead of being typed again.",
                "用 Python 表达式基于现有列新建一列：新列会记住公式，之后源列数据变化时可以重新计算，"
                "不用把公式再写一遍。",
            ),
            "note": (
                "The new column depends on its source columns and is marked stale once they "
                "change; use Recompute All to refresh it.",
                "新列依赖源列：源列改动后它会被标为「待重算」，用「全部重算」一键刷新。",
            ),
            "step1": (
                "Type a name that no existing column uses yet",
                "先填写一个不与现有列重名的新列名",
            ),
            "step2": (
                "Write the expression; the last line is the result",
                "写表达式（最后一行即结果，可从工具栏插入列名）",
            ),
            "step3": (
                "Check the preview on the right, then confirm",
                "看右侧预览确认无误后点确定",
            ),
            "footer": (
                "Data Operations > Computed Column · The name must not clash with an existing "
                "column and the expression refers to columns by name; undo with Ctrl+Z",
                "入口：数据操作 › 计算列 · 目标列名不能与现有列重名，表达式里按列名引用源列，"
                "结果可 Ctrl+Z 撤销。",
            ),
        },
    },
    "actionRecomputeAllComputedColumns": {
        "family": "数据操作",
        "layout": "steps",
        "scene": "data_recompute_all",
        "comment": "数据操作 › 计算列：全部重算",
        "tokens": {
            "title": ("Recompute All", "全部重算"),
            "summary": (
                "Recalculate every stale or invalid computed column of the current table from "
                "its stored formula, so a batch of source edits can be caught up in one click.",
                "把当前表里所有「待重算」和「已失效」的计算列按保存的公式重新算一遍；"
                "改过一批源数据之后，一次点击就能全部追上。",
            ),
            "step1": (
                "Click Recompute All in the Computed Column panel",
                "在「计算列」面板里点「全部重算」",
            ),
            "step2": (
                "Watch the computed columns refresh from top to bottom",
                "计算列会从上到下依次刷新",
            ),
            "step3": (
                "Check that no column is still marked stale",
                "确认没有列还停在待重算状态",
            ),
            "footer": (
                "Data Operations > Computed Column · Only columns that store a formula are "
                "recalculated; the whole batch is one undo step",
                "入口：数据操作 › 计算列 · 只重算存有公式的计算列，普通列一个都不会被动到；"
                "整批重算算一条命令，Ctrl+Z 可整体撤销。",
            ),
        },
    },
    # ================================================================ 数据变换
    "actionSplitColumn": {
        "family": "数据操作",
        "layout": "steps",
        "scene": "data_split_column",
        "comment": "数据操作 › 数据变换：分列",
        "tokens": {
            "title": ("Split Column", "分列"),
            "summary": (
                "Split one column into several by a delimiter, a regular expression or fixed "
                "widths; the source column is kept. Choose what happens to overflow parts, and "
                "preview the result before applying.",
                "把选中列按分隔符、正则或固定宽度拆成多列，原列保留；可以设置结果列数超出时的处理方式，"
                "并在对话框里先预览再应用。",
            ),
            "step1": (
                "Select the single column you want to split",
                "选中要拆分的那一列（只能单列）",
            ),
            "step2": (
                "Choose a split mode and its parameters",
                "选择拆分方式（分隔符/正则/固定宽度）并填参数",
            ),
            "step3": (
                "Preview the result and confirm the column names",
                "预览拆分结果并确认各个结果列名",
            ),
            "footer": (
                "Data Operations > Data Transform (or table context menu) · The source column is "
                "kept and result names must be unique; undo with Ctrl+Z",
                "入口：数据操作 › 数据变换（表体右键菜单里也有） · 源列会保留，结果列名不能与现有列重名，"
                "随时可以 Ctrl+Z 撤销。",
            ),
        },
    },
    "actionMergeColumns": {
        "family": "数据操作",
        "layout": "steps",
        "scene": "data_merge_columns",
        "comment": "数据操作 › 数据变换：合并列",
        "tokens": {
            "title": ("Merge Columns", "合并列"),
            "summary": (
                "Join several selected columns into a single column in the order you set, with "
                "an optional separator and an option to skip empty values. The source columns "
                "are replaced by the merged one.",
                "把选中的多列按指定顺序拼成一列，可以设置分隔符、选择是否跳过空值；"
                "合并完成后由新列取代这些源列。",
            ),
            "step1": (
                "Select the columns that should be joined",
                "选中要合并到一起的多列",
            ),
            "step2": (
                "Adjust their order and set the separator",
                "调整拼接顺序并设置分隔符",
            ),
            "step3": (
                "Preview the joined values, then confirm",
                "预览拼接结果后点确定",
            ),
            "footer": (
                "Data Operations > Data Transform · The source columns are replaced by the merged "
                "column and its name must be unique; undo with Ctrl+Z",
                "入口：数据操作 › 数据变换 · 合并后源列会被结果列替换，新列名不能与现有列重名，"
                "Ctrl+Z 可撤销并恢复源列。",
            ),
        },
    },
    "actionGroupBy": {
        "family": "数据操作",
        "layout": "steps",
        "scene": "data_group_by",
        "comment": "数据操作 › 数据变换：分组聚合",
        "tokens": {
            "title": ("Group By", "分组聚合"),
            "summary": (
                "Group rows by one or more key columns and aggregate the metric columns "
                "(sum / mean / count). The result is a new summary dataset; the current table "
                "is left untouched.",
                "按一列或多列把行分组，再对指标列做求和、平均、计数等聚合，得到一张汇总表；"
                "结果是新的数据集，当前表不会被改动。",
            ),
            "step1": (
                "Choose the group key columns",
                "选择用来分组的键列（可以多选）",
            ),
            "step2": (
                "Choose the metric columns and their aggregation",
                "选择要聚合的指标列与算法",
            ),
            "step3": (
                "Check the group count in the preview, then create",
                "在预览里确认分组数与结果后生成",
            ),
            "footer": (
                "Data Operations > Data Transform · Produces a new dataset named *_GroupBy and "
                "leaves the current table as it is; undo with Ctrl+Z",
                "入口：数据操作 › 数据变换 · 产出名为 *_GroupBy 的新数据集，当前表保持原样，"
                "Ctrl+Z 可撤销。",
            ),
        },
    },
    "actionTranspose": {
        "family": "数据操作",
        "layout": "steps",
        "scene": "data_transpose",
        "comment": "数据操作 › 数据变换：转置",
        "tokens": {
            "title": ("Transpose", "转置"),
            "summary": (
                "Swap rows and columns: every row becomes a column and every column becomes a "
                "row, with the header row turning into the first column. By default a new "
                "transposed dataset is produced and the original table is kept.",
                "把表格的行和列互换：原来的行变成列、列变成行，表头行会变成第一列；"
                "默认产出一张新的转置数据集，原表保持不动。",
            ),
            "step1": (
                "Review the table you are about to transpose",
                "确认要转置的整表范围",
            ),
            "step2": (
                "In the dialog, pick new dataset or replace in place",
                "在对话框里选择产出新表或就地替换",
            ),
            "step3": (
                "Preview the transposed table, then confirm",
                "预览转置后的表格再点确定",
            ),
            "footer": (
                "Data Operations > Data Transform · A new *_Transposed dataset is created by "
                "default, the original table is untouched; undo with Ctrl+Z",
                "入口：数据操作 › 数据变换 · 默认生成 *_Transposed 新数据集，原表保持不变，"
                "Ctrl+Z 可撤销。",
            ),
        },
    },
    "actionMelt": {
        "family": "数据操作",
        "layout": "steps",
        "scene": "data_melt",
        "comment": "数据操作 › 数据变换：宽转长（melt）",
        "tokens": {
            "title": ("Unpivot (Melt)", "宽转长（melt）"),
            "summary": (
                "Reshape a wide table into a long one: keep the id columns and turn the chosen "
                "value columns into a variable column and a value column, so the result has one "
                "row per id and variable.",
                "把宽表「展开」成长表：保留标识列，把选中的多个值列变成「变量名」和「值」两列，"
                "结果里每个对象、每个变量各占一行。",
            ),
            "step1": (
                "Choose the id columns to keep as they are",
                "选择要原样保留的标识列",
            ),
            "step2": (
                "Choose the value columns to unfold",
                "选择要展开成变量名的值列",
            ),
            "step3": (
                "Check the estimated row count, then confirm",
                "确认预估行数后点确定",
            ),
            "footer": (
                "Data Operations > Data Transform · Rows = source rows × value columns; over the "
                "limit you are asked first, undo with Ctrl+Z",
                "入口：数据操作 › 数据变换 · 结果行数 = 原行数 × 展开列数，超过上限会先弹确认框，"
                "确认后可 Ctrl+Z 撤销。",
            ),
        },
    },
    # ================================================================ 数据校验
    "actionValidationRules": {
        "family": "数据操作",
        "layout": "steps",
        "scene": "data_validation_rules",
        "comment": "数据操作 › 数据校验：校验规则管理",
        "tokens": {
            "title": ("Validation Rules", "校验规则"),
            "summary": (
                "Manage the data validation rules of the current table: range, allowed list, "
                "not empty, unique and regular expression. Each rule targets one column and can "
                "be switched on or off individually.",
                "管理当前表的数据校验规则，支持区间、枚举、非空、唯一、正则五类；"
                "每条规则绑定一列，可以单独启用或停用，改完一次性生效。",
            ),
            "step1": (
                "Add a rule and pick its column",
                "新增一条规则并选择目标列",
            ),
            "step2": (
                "Pick the rule type and fill in the parameters",
                "选择规则类型并填写参数（留空表示不限）",
            ),
            "step3": (
                "Enable the rule and confirm to save",
                "启用这条规则后点确定保存",
            ),
            "footer": (
                "Data Operations > Data Validation · Rules only define checks and never edit "
                "data; the rule set is undoable with Ctrl+Z",
                "入口：数据操作 › 数据校验 · 规则只定义检查、不改动表格数据，规则集的改动是一条命令，"
                "随时可以 Ctrl+Z 撤销。",
            ),
        },
    },
    "actionRunValidation": {
        "family": "数据操作",
        "layout": "note",
        "scene": "data_run_validation",
        "comment": "数据操作 › 数据校验：执行校验（只读）",
        "tokens": {
            "title": ("Run Validation", "执行校验"),
            "summary": (
                "Check the whole table against the enabled validation rules: violating cells "
                "are highlighted in red and a report grouped by rule is shown. It is read-only, "
                "so no cell is modified.",
                "按已启用的校验规则扫描全表：违规单元格标红，并弹出按规则分组的结果报告；"
                "这是只读操作，不会修改任何单元格。",
            ),
            "note": (
                "Nothing is written to the table and nothing enters the undo stack; clear the "
                "highlight when you are done.",
                "结果只做高亮和报告，不写入表格、也不进撤销栈；处理完可以清除高亮。",
            ),
            "step1": (
                "Click Run Validation in the Data Validation panel",
                "在「数据校验」面板里点「执行校验」",
            ),
            "step2": (
                "Click a sample row in the report to jump to the cell",
                "在报告里点样例行可定位到对应单元格",
            ),
            "step3": (
                "Clear the highlights once you handled them",
                "全部处理完之后清除违规高亮",
            ),
            "footer": (
                "Data Operations > Data Validation · Read-only: no cell is changed and nothing "
                "enters the undo stack",
                "入口：数据操作 › 数据校验 · 只读操作：不改动任何单元格、也不进撤销栈，"
                "报告开着时仍可点样例行跳到表格对应位置。",
            ),
        },
    },
}