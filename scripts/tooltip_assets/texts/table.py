# -*- coding: utf-8 -*-
"""表格操作页的 Tooltip 文案（token = 英文源文本 + 中文翻译）。

约定见 docs/zh/dev-guide/ui/rich-tooltip.md §4：
- title 与 Ribbon 按钮文本一致（不带标点）；
- summary 一句话说「做什么 + 结果」，不复述标题；
- steps 2~3 步、动词开头、只写用户动作；
- footer 写入口 + 快捷键/注意事项；
- 每个 token 都是 ``(英文源文本, 中文翻译)``，中文不能为空。
"""

TEXTS = {
    # ------------------------------------------------------------ 行与列
    "actionInsertRow": {
        "family": "表格操作",
        "layout": "steps",
        "scene": "table_insert_row",
        "comment": "表格操作 › 行与列：插入行",
        "tokens": {
            "title": ("Insert Row", "插入行"),
            "summary": (
                "Insert a blank row right below the current row and push the following rows down.",
                "在当前行下方插入一整行空白数据，原有行依次下移，表格行数增加一行；插入后可以直接在新行里录入数据。",
            ),
            "step1": ("Click the table to put the cursor on a row", "先在表中点击，把光标放到目标行"),
            "step2": ("Choose Insert Row to add a blank row below it", "点击插入行，在该行下方新增空白行"),
            "step3": ("Type values into the new row", "直接在新行里录入数据"),
            "footer": (
                "Table Operations > Rows & Columns · Undo with Ctrl+Z; the drop-down can insert above instead.",
                "入口：表格操作 › 行与列 · 新行整行为空值并写入撤销栈，Ctrl+Z 可撤销；要插到当前行上方时，点按钮右侧下拉箭头选「插入行(上)」。",
            ),
        },
    },
    "actionInsertRowAbove": {
        "family": "表格操作",
        "layout": "steps",
        "scene": "table_insert_row_above",
        "comment": "表格操作 › 行与列：向上插入行",
        "tokens": {
            "title": ("Insert Row(Above)", "插入行(上)"),
            "summary": (
                "Insert a blank row above the current row, so the row you are standing on moves down.",
                "在当前行上方插入一整行空白数据，当前行连同其后的行一起下移，用来在已有数据前面补一行而不打乱顺序。",
            ),
            "step1": ("Put the cursor on the row that should move down", "把光标放到将被下移的那一行"),
            "step2": ("Open the drop-down arrow and pick Insert Row (Above)", "展开下拉箭头，选择「插入行(上)」"),
            "step3": ("Enter values in the new blank row", "在新空白行里录入数据"),
            "footer": (
                "Table Operations > Rows & Columns > Insert Row drop-down · Undo with Ctrl+Z.",
                "入口：表格操作 › 行与列 › 插入行右侧下拉箭头 · 与「插入行」只差插入位置，同样写入撤销栈，Ctrl+Z 可撤销。",
            ),
        },
    },
    "actionInsertColumnRight": {
        "family": "表格操作",
        "layout": "steps",
        "scene": "table_insert_column",
        "comment": "表格操作 › 行与列：插入列",
        "tokens": {
            "title": ("Insert Column", "插入列"),
            "summary": (
                "Insert a blank column to the right of the current column, and shift the following columns right.",
                "在当前列右侧插入一整列空白数据，右侧各列依次右移，列数增加一列；插入后可以立刻给新列命名并录入数据。",
            ),
            "step1": ("Put the cursor on the column that is closest to the new one", "先把光标放到与新列相邻的那一列上"),
            "step2": ("Click Insert Column to add a blank column on its right", "点击插入列，在该列右侧新增空白列"),
            "step3": ("Rename the new column and fill in data", "给新列改名并录入数据"),
            "footer": (
                "Table Operations > Rows & Columns · New columns are all nan; undo with Ctrl+Z.",
                "入口：表格操作 › 行与列 · 新列整列都是空值（nan）并写入撤销栈，Ctrl+Z 可撤销；要插到左侧请点下拉箭头选「插入列(左)」。",
            ),
        },
    },
    "actionInsertColumnLeft": {
        "family": "表格操作",
        "layout": "steps",
        "scene": "table_insert_column_left",
        "comment": "表格操作 › 行与列：向左插入列",
        "tokens": {
            "title": ("Insert Column(Left)", "插入列(左)"),
            "summary": (
                "Insert a blank column to the left of the current column, pushing that column and the rest right.",
                "在当前列左侧插入一整列空白数据，当前列及其后的列一起右移，适合在已有列前面补一列辅助数据或编号。",
            ),
            "step1": ("Put the cursor on the column that should move right", "把光标放到将被右移的那一列"),
            "step2": ("Open the drop-down arrow and pick Insert Column (Left)", "展开下拉箭头，选择「插入列(左)」"),
            "step3": ("Rename the new column and enter data", "给新列改名并录入数据"),
            "footer": (
                "Table Operations > Rows & Columns > Insert Column drop-down · The new column is empty and undoable.",
                "入口：表格操作 › 行与列 › 插入列右侧下拉箭头 · 新列整列为空值，与「插入列」只差插入位置，同样可以用 Ctrl+Z 撤销。",
            ),
        },
    },
    "actionRemoveRow": {
        "family": "表格操作",
        "layout": "note",
        "scene": "table_remove_row",
        "comment": "表格操作 › 行与列：删除行",
        "tokens": {
            "title": ("Remove Row", "删除行"),
            "summary": (
                "Delete the current row from the table and pull the rows below up to fill the gap.",
                "把当前行整行从表中删除，下面的行依次上移补位，行数减少一行；整行数据一起消失，是结构性删除。",
            ),
            "note": ("Deletes the whole row, not just its values.", "删的是整行结构，不只是清空数值。"),
            "step1": ("Put the cursor on the row to delete", "把光标放到要删除的那一行"),
            "step2": ("Click Remove Row to drop the whole row", "点击删除行，整行被移除"),
            "step3": ("Undo with Ctrl+Z if it was a mistake", "误删时按 Ctrl+Z 撤销"),
            "footer": (
                "Table Operations > Rows & Columns · Row count changes; undo with Ctrl+Z.",
                "入口：表格操作 › 行与列 · 删除后行数减少、下方内容整体上移；操作写入撤销栈，Ctrl+Z 可恢复。只想清空数据请用「清空单元格」。",
            ),
        },
    },
    "actionRemoveColumn": {
        "family": "表格操作",
        "layout": "note",
        "scene": "table_remove_column",
        "comment": "表格操作 › 行与列：删除列",
        "tokens": {
            "title": ("Remove Column", "删除列"),
            "summary": (
                "Delete the current column from the table and pull the columns on its right left to fill the gap.",
                "把当前列整列从表中删除，右侧各列依次左移补位，列数减少一列；列名和整列数值一起移除，属于结构性删除。",
            ),
            "note": ("Removes the column name and all of its values, it is not hiding.", "列名和整列数值都会移除，不是隐藏。"),
            "step1": ("Put the cursor on the column to delete", "把光标放到要删除的那一列"),
            "step2": ("Click Remove Column, or right-click the column header", "点击删除列（列标题右键菜单里也有）"),
            "step3": ("Undo with Ctrl+Z if needed", "需要时按 Ctrl+Z 撤销"),
            "footer": (
                "Table Operations > Columns · Column count changes; undo with Ctrl+Z.",
                "入口：表格操作 › 列（列标题右键菜单里也有） · 删除后列数减少、右侧列名整体左移；写入撤销栈，Ctrl+Z 可恢复。只想暂时不显示请用「隐藏列」。",
            ),
        },
    },
    "actionChangeToIndex": {
        "family": "表格操作",
        "layout": "note",
        "scene": "table_change_to_index",
        "comment": "表格操作 › 行与列：列转索引",
        "tokens": {
            "title": ("To Index", "转换为索引"),
            "summary": (
                "Turn the selected column into the table row index so every row is labelled by that column.",
                "把选中的这一列转成表格的行索引，行首出现一列标签、原列从数据区移走，之后筛选、排序都以它为行标识。",
            ),
            "note": ("The column leaves the data area and becomes the row labels.", "该列会从数据区移到行首，变成行标签。"),
            "step1": ("Select the column whose values should identify rows", "选中要用作行标识的那一列"),
            "step2": ("Click To Index and watch it move to the row header", "点击转换为索引，该列移到行首"),
            "step3": ("Sort or filter afterwards to see the index follow the rows", "之后排序、筛选都按这个索引导航"),
            "footer": (
                "Table Operations > Rows & Columns · Undo with Ctrl+Z to get the column back.",
                "入口：表格操作 › 行与列 · 索引列固定在行首、不参与列宽调整；转换写入撤销栈，Ctrl+Z 可以把它恢复成普通列。",
            ),
        },
    },
    # ------------------------------------------------------------ 列
    "actionRenameColumn": {
        "family": "表格操作",
        "layout": "steps",
        "scene": "table_rename_column",
        "comment": "表格操作 › 列：重命名列",
        "tokens": {
            "title": ("Rename Column", "重命名此列"),
            "summary": (
                "Rename the current column in place; the new name is used everywhere the column appears.",
                "给当前列改一个新名字，表头、数据管理面板和后续列操作里看到的列名会一起更新，列里的数据完全不受影响。",
            ),
            "step1": ("Click the column you want to rename", "点击要改名的那一列"),
            "step2": ("Click Rename Column to open the name editor", "点击重命名此列，弹出改名输入框"),
            "step3": ("Type the new name and press Enter", "输入新列名后回车确认"),
            "footer": (
                "Table Operations > Column (also in the column header menu) · Undo with Ctrl+Z.",
                "入口：表格操作 › 列（列标题右键菜单里也有） · 新列名不能与已有列重复；改名会写入撤销栈，Ctrl+Z 可撤销。",
            ),
        },
    },
    "actionCopyColumnName": {
        "family": "表格操作",
        "layout": "steps",
        "scene": "table_copy_column_name",
        "comment": "表格操作 › 列：复制列名",
        "tokens": {
            "title": ("Copy Column Name", "复制列名"),
            "summary": (
                "Copy the current column name to the system clipboard as plain text.",
                "把当前列的列名以纯文本复制到系统剪贴板，可以直接粘到公式、计算列或脚本里，省去手抄长列名的麻烦。",
            ),
            "step1": ("Click the column whose name you need", "点击要复制列名的那一列"),
            "step2": ("Click Copy Column Name to put it on the clipboard", "点击复制列名，名字进入剪贴板"),
            "step3": ("Paste it with Ctrl+V where you need it", "在需要的地方用 Ctrl+V 粘贴"),
            "footer": (
                "Table Operations > Column (also in the column header menu) · Read-only analysis, changes no data.",
                "入口：表格操作 › 列（列标题右键菜单里也有） · 只读操作，不修改表格数据、不占用撤销栈；复制的是列名原文，不含引号。",
            ),
        },
    },
    "actionGotoMax": {
        "family": "表格操作",
        "layout": "steps",
        "scene": "table_goto_max",
        "comment": "表格操作 › 列：定位最大值",
        "tokens": {
            "title": ("Goto Max", "跳转到最大值"),
            "summary": (
                "Find the maximum value in the current column and scroll straight to that cell.",
                "在当前列里找出最大值，并自动滚动到那一格并高亮，右侧滚动条能看出它在整列里的位置，不必翻遍整表。",
            ),
            "step1": ("Click anywhere in the column to search", "点击要查找的那一列"),
            "step2": ("Click Goto Max; the view jumps to the biggest value", "点击跳转到最大值，视图滚到该单元格"),
            "step3": ("Edit or delete the value in place", "就地修改或删除这个值"),
            "footer": (
                "Table Operations > Column (also in the column header menu) · NaN and text are skipped.",
                "入口：表格操作 › 列（列标题右键菜单里也有） · 只对数值列有意义，空值（nan）与文本会被跳过；没有可比较的值时状态栏会提示。",
            ),
        },
    },
    "actionGotoMin": {
        "family": "表格操作",
        "layout": "steps",
        "scene": "table_goto_min",
        "comment": "表格操作 › 列：定位最小值",
        "tokens": {
            "title": ("Goto Min", "跳转到最小值"),
            "summary": (
                "Find the minimum value in the current column and scroll straight to that cell.",
                "在当前列里找出最小值，并自动滚动到那一格并高亮，便于检查异常小值、极端值或缺失数据。",
            ),
            "step1": ("Click anywhere in the column to inspect", "点击要检查的那一列"),
            "step2": ("Click Goto Min; the view jumps to the smallest value", "点击跳转到最小值，视图滚到该单元格"),
            "step3": ("Check the cell and fix it if needed", "检查该单元格并按需修正"),
            "footer": (
                "Table Operations > Column (also in the column header menu) · Works on numeric columns.",
                "入口：表格操作 › 列（列标题右键菜单里也有） · 只对数值列有意义，文本与空值不参与比较；与「跳转到最大值」配合可快速看清数据范围。",
            ),
        },
    },
    "actionShowColumnDescribe": {
        "family": "表格操作",
        "layout": "steps",
        "scene": "table_describe_column",
        "comment": "表格操作 › 列：描述统计",
        "tokens": {
            "title": ("Show Statistics", "显示统计信息"),
            "summary": (
                "Open a statistics summary of the selected columns: count, min and max, quartiles and distribution.",
                "在可停靠的统计窗口里查看选中列的计数、最大最小、四分位数和分布直方图，多选几列还能并排对比。",
            ),
            "step1": ("Select the column or columns to summarise", "选中要看统计的那一列或多列"),
            "step2": ("Click Show Statistics to open the analysis window", "点击显示统计信息，打开统计窗口"),
            "step3": ("Read counts, quartiles and the histogram", "查看计数、分位数与分布直方图"),
            "footer": (
                "Table Operations > Column (also in the column header menu) · Read-only analysis in a dockable window.",
                "入口：表格操作 › 列（列标题右键菜单里也有） · 只读分析，不会修改数据；统计窗口可以停靠在任意一侧，再次点击会重新计算。",
            ),
        },
    },
    "actionQuickPlot": {
        "family": "表格操作",
        "layout": "steps",
        "scene": "table_quick_plot",
        "comment": "表格操作 › 列：快速绘图",
        "tokens": {
            "title": ("Quick Plot", "快速绘图"),
            "summary": (
                "Draw the selected columns as a floating chart inside the table for a quick look at the trend.",
                "在表格里弹出一个浮动小图，把选中列按当前顺序画成图表，用来快速判断趋势和异常值，不用切到绘图页。",
            ),
            "step1": ("Select the columns you want to look at", "选中要观察的一个或多个列"),
            "step2": ("Click Quick Plot to pop the floating chart", "点击快速绘图，弹出表内浮动图"),
            "step3": ("Drag or resize it, and hand it to the chart page when useful", "拖动、缩放浮动图，满意后转到绘图区"),
            "footer": (
                "Table Operations > Column · The floating chart is a preview; sending it to the chart area is undoable.",
                "入口：表格操作 › 列 · 浮动图只是临时预览，关闭表格页就消失；需要长期保留时用「转到绘图区」，该操作可以撤销。",
            ),
        },
    },
    # ------------------------------------------------------------ 类型与格式
    "actionCastToNum": {
        "family": "表格操作",
        "layout": "note",
        "scene": "table_cast_to_num",
        "comment": "表格操作 › 类型与格式：转换为数值类型",
        "tokens": {
            "title": ("To Numeric", "转换为数值类型"),
            "summary": (
                "Convert the current column to a numeric type so the values can be sorted, summed and plotted as numbers.",
                "把当前列转成数值类型，可解析的数字变成真正的数字（右对齐显示），之后才能求和、排序和绘图。",
            ),
            "note": ("Values that cannot be parsed become nan.", "解析失败的值会变成空值（nan）。"),
            "step1": ("Select the column that holds numbers stored as text", "选中存着“数字文本”的那一列"),
            "step2": ("Click To Numeric to convert the whole column", "点击转换为数值类型"),
            "step3": ("Check the few cells that turned into nan", "检查转成空值的个别单元格"),
            "footer": (
                "Table Operations > Type & Format · Undo with Ctrl+Z; the Type selector does the same.",
                "入口：表格操作 › 类型与格式 · 转换写入撤销栈，Ctrl+Z 可撤销；面板左侧的「类型」下拉框也能直接选 numpy 数值类型。",
            ),
        },
    },
    "actionCastToString": {
        "family": "表格操作",
        "layout": "steps",
        "scene": "table_cast_to_string",
        "comment": "表格操作 › 类型与格式：转换为字符串类型",
        "tokens": {
            "title": ("To String", "转换为字符串类型"),
            "summary": (
                "Convert the current column to text so every value keeps its original spelling, digits and leading zeros.",
                "把当前列转成字符串类型，每个值按原样保留成文本（左对齐显示），前导零、单位和特殊写法都不会再被当成数字改写。",
            ),
            "step1": ("Select the column to keep as text", "选中要以文本保存的那一列"),
            "step2": ("Click To String to convert the whole column", "点击转换为字符串类型"),
            "step3": ("Use it as a label column in group-by or merge", "把它当标签列用于分组、合并"),
            "footer": (
                "Table Operations > Type & Format · Undo with Ctrl+Z; numbers become left-aligned text.",
                "入口：表格操作 › 类型与格式 · 转换后列内容变为左对齐文本，数字运算不再生效；操作写入撤销栈，Ctrl+Z 可撤销。",
            ),
        },
    },
    "actionCastToDatetime": {
        "family": "表格操作",
        "layout": "steps",
        "scene": "table_cast_to_datetime",
        "comment": "表格操作 › 类型与格式：转换为日期类型",
        "tokens": {
            "title": ("To Datetime", "转换为日期类型"),
            "summary": (
                "Parse the current column into datetime values so dates sort correctly and feed time-based charts.",
                "把当前列按日期时间解析，识别常见日期写法并转成日期类型，之后按时间排序、取年月日或画时间序列图都正常。",
            ),
            "step1": ("Select the column that holds dates as text", "选中写着日期的文本列"),
            "step2": ("Click To Datetime to parse the column", "点击转换为日期类型进行解析"),
            "step3": ("Fix the writing style where a date was not recognised", "个别日期没识别时检查写法或显示格式"),
            "footer": (
                "Table Operations > Type & Format · Unparseable values become NaT; undo with Ctrl+Z.",
                "入口：表格操作 › 类型与格式 · 解析不了的写法会变成 NaT（空日期），转换前先统一日期格式；操作写入撤销栈，Ctrl+Z 可撤销。",
            ),
        },
    },
    "actionTableFormatCells": {
        "family": "表格操作",
        "layout": "steps",
        "scene": "table_format_cells",
        "comment": "表格操作 › 类型与格式：设置单元格格式",
        "tokens": {
            "title": ("Format Cells", "设置单元格格式"),
            "summary": (
                "Choose how the selected column shows numbers and dates, without changing the stored values.",
                "设置选中列的数值或日期显示格式（小数位、千分位、日期样式），只改显示、不改底层数值，计算和导出仍用原值。",
            ),
            "step1": ("Select the column to format", "选中要设置格式的列"),
            "step2": ("Click Format Cells and pick a format in the dialog", "点击设置单元格格式，在对话框中选格式"),
            "step3": ("Confirm and check the result in the table", "确定后回表中查看显示效果"),
            "footer": (
                "Table Operations > Type & Format · Display only; pick the default format to restore.",
                "入口：表格操作 › 类型与格式 · 格式只影响显示，不影响计算与导出；选回默认格式即可恢复原样，随时可以再改。",
            ),
        },
    },
    # ------------------------------------------------------------ 编辑
    "actionFind": {
        "family": "表格操作",
        "layout": "steps",
        "scene": "table_find",
        "comment": "表格操作 › 编辑：查找",
        "tokens": {
            "title": ("Find", "查找"),
            "summary": (
                "Search the table for a keyword and jump between the matching cells one by one.",
                "在表里按关键字查找匹配的单元格，命中的格子会依次高亮并定位，可以逐个跳转，适合在大表里核对某个值。",
            ),
            "step1": ("Click in the table and press Ctrl+F, or click Find", "在表中点击后按 Ctrl+F 或点查找"),
            "step2": ("Type the keyword to highlight every match", "输入关键字，命中的单元格高亮"),
            "step3": ("Step through the matches and close when done", "逐个查看命中项，看完关闭查找条"),
            "footer": (
                "Table Operations > Edit · Ctrl+F opens the find bar and Esc closes it.",
                "入口：表格操作 › 编辑 · 快捷键 Ctrl+F；查找只定位不修改数据，Esc 关闭查找条，命中项在滚动时会保持高亮。",
            ),
        },
    },
    "actionReplace": {
        "family": "表格操作",
        "layout": "steps",
        "scene": "table_replace",
        "comment": "表格操作 › 编辑：替换",
        "tokens": {
            "title": ("Replace", "替换"),
            "summary": (
                "Find occurrences of a value in the table and replace them with another value in one pass.",
                "在表里查找要替换的内容并换成新值，可以逐个确认或一次全部替换，适合批量修正同一种错误写法。",
            ),
            "step1": ("Press Ctrl+H or click Replace to open the replace bar", "按 Ctrl+H 或点替换，打开替换条"),
            "step2": ("Enter the old value and the new one", "分别填写要查找和替换成的内容"),
            "step3": ("Replace one by one, or replace all matches", "逐个替换，或一次替换全部命中"),
            "footer": (
                "Table Operations > Edit · Ctrl+H opens it; replace-all is undoable with Ctrl+Z.",
                "入口：表格操作 › 编辑 · 快捷键 Ctrl+H；全部替换前建议先用「查找」确认命中数量，整次替换可以用 Ctrl+Z 撤销。",
            ),
        },
    },
    "actionFill": {
        "family": "表格操作",
        "layout": "steps",
        "scene": "table_fill_down",
        "comment": "表格操作 › 编辑：填充",
        "tokens": {
            "title": ("Fill", "填充"),
            "summary": (
                "Fill the whole selection from a value inside it, or open the other fill directions.",
                "用选区里首行（或末行）的值填满整个选区，按钮主体就是向下填充；下拉箭头里还有向上填充、补空值和序列填充。",
            ),
            "step1": ("Select the cells to fill, including the source value", "选中要填充的区域，含作为源值的单元格"),
            "step2": ("Click Fill to copy the first row down through the selection", "点击填充，用首行值向下填满选区"),
            "step3": ("Undo with Ctrl+Z if the result is wrong", "结果不对时按 Ctrl+Z 撤销"),
            "footer": (
                "Table Operations > Edit · Click fills down (Ctrl+D); the drop-down lists other directions.",
                "入口：表格操作 › 编辑 · 点击按钮主体等同「向下填充」（Ctrl+D），下拉箭头里可选向上填充、向下/向上补空值和序列填充。",
            ),
        },
    },
    "actionFillDown": {
        "family": "表格操作",
        "layout": "steps",
        "scene": "table_fill_down",
        "comment": "表格操作 › 编辑：向下填充",
        "tokens": {
            "title": ("Fill Down", "向下填充"),
            "summary": (
                "Copy the value of the first row in the selection into every row below it.",
                "用选区首行的值把下面每一行都填满，逐行向下铺开，适合把同一个常量、标签或分类值复制到底。",
            ),
            "step1": ("Select a range whose first row holds the source value", "选中一段区域，首行放着源值"),
            "step2": ("Click Fill Down, or press Ctrl+D", "点击向下填充，或按 Ctrl+D"),
            "step3": ("Check the filled rows and undo if needed", "检查填充结果，必要时撤销"),
            "footer": (
                "Table Operations > Edit > Fill drop-down · Ctrl+D; the whole range is overwritten and undoable.",
                "入口：表格操作 › 编辑 › 填充下拉 · 快捷键 Ctrl+D；选区里原有的内容会被覆盖，整次填充可以用 Ctrl+Z 撤销。",
            ),
        },
    },
    "actionFillUp": {
        "family": "表格操作",
        "layout": "steps",
        "scene": "table_fill_up",
        "comment": "表格操作 › 编辑：向上填充",
        "tokens": {
            "title": ("Fill Up", "向上填充"),
            "summary": (
                "Copy the value of the last row in the selection upward into all the rows above it.",
                "用选区末行的值向上填充，上面的每一行都会变成这个值，适合把结尾处的汇总标签或常量往上铺。",
            ),
            "step1": ("Select a range whose last row holds the source value", "选中一段区域，末行放着源值"),
            "step2": ("Click Fill Up to copy the value upward", "点击向上填充，把源值往上铺"),
            "step3": ("Check the result, undo with Ctrl+Z if needed", "检查结果，需要时用 Ctrl+Z 撤销"),
            "footer": (
                "Table Operations > Edit > Fill drop-down · Overwrites the whole selection and is undoable.",
                "入口：表格操作 › 编辑 › 填充下拉 · 与「向下填充」方向相反，同样会覆盖选区原有内容，可以用 Ctrl+Z 撤销。",
            ),
        },
    },
    "actionFillForward": {
        "family": "表格操作",
        "layout": "steps",
        "scene": "table_fill_forward",
        "comment": "表格操作 › 编辑：向下填充空值（ffill）",
        "tokens": {
            "title": ("Fill Forward (ffill)", "向下填充空值(ffill)"),
            "summary": (
                "Carry the last valid value downward into the empty cells of the selection, leaving existing values alone.",
                "在选区里把最后一个非空值往下传，只补空单元格，已经有的值保持不动，适合补齐缺失的标签或分类。",
            ),
            "step1": ("Select a range that contains empty cells", "选中含空单元格的区域"),
            "step2": ("Click Fill Forward to carry values downward", "点击向下填充空值，非空值往下传"),
            "step3": ("Verify the gaps are filled and the original values kept", "确认空值补上、原值没被改"),
            "footer": (
                "Table Operations > Edit > Fill drop-down · Only blanks are filled, so it is safe on mixed data.",
                "入口：表格操作 › 编辑 › 填充下拉 · 只补空值、不动已有数据，适合做缺失值填补；操作写入撤销栈，Ctrl+Z 可撤销。",
            ),
        },
    },
    "actionFillBackward": {
        "family": "表格操作",
        "layout": "steps",
        "scene": "table_fill_backward",
        "comment": "表格操作 › 编辑：向上填充空值（bfill）",
        "tokens": {
            "title": ("Fill Backward (bfill)", "向上填充空值(bfill)"),
            "summary": (
                "Carry the next valid value upward into the empty cells of the selection, leaving existing values alone.",
                "在选区里把下一个非空值往上带，只补空单元格，已经有的值保持不动，常用于补齐每一段之前的分类标签。",
            ),
            "step1": ("Select a range that contains empty cells", "选中含空单元格的区域"),
            "step2": ("Click Fill Backward to carry values upward", "点击向上填充空值，非空值往上带"),
            "step3": ("Check that only the empty cells changed", "确认只有空单元格被补上"),
            "footer": (
                "Table Operations > Edit > Fill drop-down · Only blanks are filled; undo with Ctrl+Z.",
                "入口：表格操作 › 编辑 › 填充下拉 · 与「向下填充空值」方向相反，同样只补空值；操作写入撤销栈，Ctrl+Z 可撤销。",
            ),
        },
    },
    "actionFillSeries": {
        "family": "表格操作",
        "layout": "steps",
        "scene": "table_fill_series",
        "comment": "表格操作 › 编辑：序列填充",
        "tokens": {
            "title": ("Fill Series", "序列填充"),
            "summary": (
                "Generate an arithmetic or date series into the selected column instead of copying one value.",
                "按起点和步长在选中列里生成等差序列或日期序列，数值逐行递增、递减，适合补编号、时间轴或等距刻度。",
            ),
            "step1": ("Select the column or cells that should hold the series", "选中要生成序列的列或单元格区域"),
            "step2": ("Click Fill Series and set the start value and step", "点击序列填充，设置起始值与步长"),
            "step3": ("Confirm to fill the whole selection", "确定后填满整个选区"),
            "footer": (
                "Table Operations > Edit > Fill drop-down · Writes values, not formulas; undo with Ctrl+Z.",
                "入口：表格操作 › 编辑 › 填充下拉 · 生成的是具体数值（不是公式），填完仍是普通单元格；操作写入撤销栈，Ctrl+Z 可撤销。",
            ),
        },
    },
    "actionNote": {
        "family": "表格操作",
        "layout": "steps",
        "scene": "table_note_insert",
        "comment": "表格操作 › 编辑：批注",
        "tokens": {
            "title": ("Note", "批注"),
            "summary": (
                "Attach a short note to the current cell, or edit the note that is already on it.",
                "给当前单元格加一条批注；格子已有批注时直接进入编辑，右上角的折角标记提醒这一格带着备注。",
            ),
            "step1": ("Click the cell that needs a remark", "点击需要写备注的单元格"),
            "step2": ("Click Note to insert or edit its note", "点击批注，插入或编辑这一格的备注"),
            "step3": ("Type the text and confirm; a corner mark appears", "输入内容并确定，格子右上角出现折角"),
            "footer": (
                "Table Operations > Edit · The drop-down has insert/edit/delete/clear; notes travel with the table.",
                "入口：表格操作 › 编辑 · 下拉箭头里有插入、编辑、删除和清除本表批注；批注跟着表格一起保存，不影响单元格取值。",
            ),
        },
    },
    "actionInsertNote": {
        "family": "表格操作",
        "layout": "steps",
        "scene": "table_note_insert",
        "comment": "表格操作 › 编辑：插入批注",
        "tokens": {
            "title": ("Insert Note", "插入批注"),
            "summary": (
                "Add a new note to the current cell, marked by a folded corner at its top right.",
                "在当前单元格新增一条批注，格子右上角出现折角标记，鼠标悬停就能看到备注内容，单元格里的数据不受影响。",
            ),
            "step1": ("Select the cell that should carry a note", "选中要加批注的单元格"),
            "step2": ("Open the drop-down and choose Insert Note", "展开下拉菜单，选择插入批注"),
            "step3": ("Write the note and confirm", "写好备注内容后点确定"),
            "footer": (
                "Table Operations > Edit > Note drop-down · One note per cell; it does not change the value.",
                "入口：表格操作 › 编辑 › 批注下拉 · 一个单元格只保留一条批注，已有批注会被覆盖；批注不影响取值，也不进导出数据。",
            ),
        },
    },
    "actionEditNote": {
        "family": "表格操作",
        "layout": "steps",
        "scene": "table_note_edit",
        "comment": "表格操作 › 编辑：编辑批注",
        "tokens": {
            "title": ("Edit Note", "编辑批注"),
            "summary": (
                "Rewrite the note attached to the current cell while the cell value stays untouched.",
                "修改当前单元格已有的批注内容，可以在原文后面继续补充说明，单元格里的数据完全不受影响。",
            ),
            "step1": ("Select the cell that already has a note", "选中已有批注的单元格"),
            "step2": ("Open the drop-down and choose Edit Note", "展开下拉菜单，选择编辑批注"),
            "step3": ("Update the text and confirm", "改完备注内容再点确定"),
            "footer": (
                "Table Operations > Edit > Note drop-down · Only available on cells that already have a note.",
                "入口：表格操作 › 编辑 › 批注下拉 · 只有已有批注的单元格才能编辑，空单元格请先用「插入批注」。",
            ),
        },
    },
    "actionDeleteNote": {
        "family": "表格操作",
        "layout": "steps",
        "scene": "table_note_delete",
        "comment": "表格操作 › 编辑：删除批注",
        "tokens": {
            "title": ("Delete Note", "删除批注"),
            "summary": (
                "Remove the note from the current cell and clear its folded corner marker.",
                "删除当前单元格上的批注，右上角的折角标记一起消失，单元格里的数据保持原样，只去掉备注。",
            ),
            "step1": ("Select the cell whose note should go", "选中要清除批注的单元格"),
            "step2": ("Open the drop-down and choose Delete Note", "展开下拉菜单，选择删除批注"),
            "step3": ("Confirm; the corner marker disappears", "确认后折角标记消失"),
            "footer": (
                "Table Operations > Edit > Note drop-down · Undo with Ctrl+Z; it only removes the note.",
                "入口：表格操作 › 编辑 › 批注下拉 · 只删批注、不动单元格数据；操作写入撤销栈，Ctrl+Z 可以恢复这条批注。",
            ),
        },
    },
    "actionClearNotes": {
        "family": "表格操作",
        "layout": "note",
        "scene": "table_clear_notes",
        "comment": "表格操作 › 编辑：清除本表批注",
        "tokens": {
            "title": ("Clear All Notes", "清除本表批注"),
            "summary": (
                "Delete every note in the current table in one go and clear all folded corner markers.",
                "一次性清除当前表格里的全部批注，所有折角标记同时消失，适合交付前把草稿备注统一清掉。",
            ),
            "note": ("Only the current table is affected.", "只影响当前这一张表。"),
            "step1": ("Make sure you are on the table to clean up", "确认当前操作的是要清理的那张表"),
            "step2": ("Open the drop-down and choose Clear All Notes", "展开下拉菜单，选择清除所有批注"),
            "step3": ("Confirm; every corner marker disappears", "确认后全部折角标记消失"),
            "footer": (
                "Table Operations > Edit > Note drop-down · Removes all notes of this table; undo with Ctrl+Z.",
                "入口：表格操作 › 编辑 › 批注下拉 · 只清理当前表，其他表的批注不受影响；整次清除写入撤销栈，Ctrl+Z 可撤销。",
            ),
        },
    },
    "actionRemoveCell": {
        "family": "表格操作",
        "layout": "note",
        "scene": "table_clear_cells",
        "comment": "表格操作 › 编辑：清空单元格",
        "tokens": {
            "title": ("Clear Cells", "清空单元格"),
            "summary": (
                "Empty the selected cells and leave them as missing values (nan), keeping rows and columns.",
                "把选中单元格的内容清空、置为空值（nan），行列结构完全保留；适合抹掉个别错误值又不想动整行整列。",
            ),
            "note": ("Rows and columns stay; only the values become nan.", "只把值置空，行列结构保留。"),
            "step1": ("Select the cells whose content should go", "选中要清空内容的那些单元格"),
            "step2": ("Click Clear Cells to empty them", "点击清空单元格，内容变成空值"),
            "step3": ("Refill or recompute the empty cells later", "需要时再补录或重新计算"),
            "footer": (
                "Table Operations > Edit · Undo with Ctrl+Z; it is not the same as removing a row.",
                "入口：表格操作 › 编辑 · 与「删除行/列」不同，这里不改变表格结构，只清空选中的格子；操作写入撤销栈，Ctrl+Z 可撤销。",
            ),
        },
    },
    # ------------------------------------------------------------ 视图
    "actionFreezeColumns": {
        "family": "表格操作",
        "layout": "steps",
        "scene": "table_freeze_columns",
        "comment": "表格操作 › 视图：冻结列",
        "tokens": {
            "title": ("Freeze Columns", "冻结列"),
            "summary": (
                "Pin the columns to the left edge so they stay visible while you scroll the rest of the table.",
                "把当前列和它左边的列钉在表格左侧，横向滚动时保持可见，长表里一边看行标签一边核对数据很方便。",
            ),
            "step1": ("Click inside the column that should stay visible", "点击要固定住的那一列"),
            "step2": ("Click Freeze Columns to pin everything to its left", "点击冻结列，左侧各列被钉住"),
            "step3": ("Scroll right and check the pinned area stays put", "向右滚动，确认冻结区不动"),
            "footer": (
                "Table Operations > View · The drop-down can freeze the first column, ask for N, or unfreeze.",
                "入口：表格操作 › 视图 · 下拉箭头里可以冻结首列、按 N 冻结或取消冻结；冻结只影响显示，不改变数据与列顺序。",
            ),
        },
    },
    "actionFreezeFirstColumn": {
        "family": "表格操作",
        "layout": "steps",
        "scene": "table_freeze_first_column",
        "comment": "表格操作 › 视图：冻结首列",
        "tokens": {
            "title": ("Freeze First Column", "冻结首列"),
            "summary": (
                "Pin only the first column so it stays visible while scrolling horizontally through many columns.",
                "只把第一列钉在左侧，右边再多列也能一边滚动一边看到行标签，是宽表最常用的冻结方式。",
            ),
            "step1": ("Open the drop-down arrow on Freeze Columns", "展开冻结列按钮的下拉箭头"),
            "step2": ("Choose Freeze First Column", "在弹出的菜单里选择冻结首列"),
            "step3": ("Scroll right; the first column stays in place", "横向滚动，首列保持不动"),
            "footer": (
                "Table Operations > View > Freeze Columns drop-down · Unfreeze from the same menu.",
                "入口：表格操作 › 视图 › 冻结列下拉 · 取消冻结也在同一个菜单里；冻结只影响显示，不会改变数据或列顺序。",
            ),
        },
    },
    "actionFreezeColumnsPrompt": {
        "family": "表格操作",
        "layout": "steps",
        "scene": "table_freeze_prompt",
        "comment": "表格操作 › 视图：冻结前 N 列",
        "tokens": {
            "title": ("Freeze First N Columns", "冻结前 N 列"),
            "summary": (
                "Choose how many leading columns to pin, for tables where two or three label columns must stay visible.",
                "按需要填写要冻结的列数，前 N 列一起钉在左侧，适合同时要看编号和名称这类多列表头的宽表。",
            ),
            "step1": ("Open the drop-down arrow on Freeze Columns", "展开冻结列按钮的下拉箭头"),
            "step2": ("Choose Freeze First N Columns and set the number", "选择冻结前 N 列并填写列数"),
            "step3": ("Confirm and scroll to verify the result", "确定后滚动表格验证效果"),
            "footer": (
                "Table Operations > View > Freeze Columns drop-down · N counts from the left edge.",
                "入口：表格操作 › 视图 › 冻结列下拉 · N 从最左侧开始计数，超过总列数时按实际列数处理；可随时在同一个菜单里取消。",
            ),
        },
    },
    "actionUnfreezeColumns": {
        "family": "表格操作",
        "layout": "steps",
        "scene": "table_unfreeze_columns",
        "comment": "表格操作 › 视图：取消全部冻结",
        "tokens": {
            "title": ("Unfreeze All Columns", "取消全部冻结"),
            "summary": (
                "Release every pinned column and let the table scroll as one piece again.",
                "解除表格里所有的列冻结，之前钉住的列重新跟随横向滚动，改列顺序、调列宽会顺手很多。",
            ),
            "step1": ("Open the drop-down arrow on Freeze Columns", "展开冻结列按钮的下拉箭头"),
            "step2": ("Choose Unfreeze All Columns", "选择取消全部冻结"),
            "step3": ("Scroll and confirm the columns move together", "滚动表格，确认所有列一起移动"),
            "footer": (
                "Table Operations > View > Freeze Columns drop-down · Display only, the data is unchanged.",
                "入口：表格操作 › 视图 › 冻结列下拉 · 只影响显示状态，不改变数据与列顺序；取消之后可以随时重新冻结。",
            ),
        },
    },
    "actionHideColumn": {
        "family": "表格操作",
        "layout": "steps",
        "scene": "table_hide_column",
        "comment": "表格操作 › 视图：隐藏列",
        "tokens": {
            "title": ("Hide Column", "隐藏列"),
            "summary": (
                "Hide the selected columns from the view without deleting any data.",
                "把选中的列暂时从视图中隐藏，右侧列自动摊平补位；数据仍在表里，只是不显示，随时可以再放出来。",
            ),
            "step1": ("Select the columns to hide", "选中要从视图里隐藏的列"),
            "step2": ("Click Hide Column; the columns collapse away", "点击隐藏列，选中的列收起"),
            "step3": ("Bring them back with Show All Columns", "需要时用显示所有列还原"),
            "footer": (
                "Table Operations > View · Hiding is a display state, nothing is deleted.",
                "入口：表格操作 › 视图 · 隐藏只改显示，不删除数据、也不写入撤销栈；恢复用「显示所有列」，或在列管理里勾选回来。",
            ),
        },
    },
    "actionShowAllColumns": {
        "family": "表格操作",
        "layout": "steps",
        "scene": "table_show_all_columns",
        "comment": "表格操作 › 视图：显示所有列",
        "tokens": {
            "title": ("Show All Columns", "显示所有列"),
            "summary": (
                "Bring back every hidden column of the table at its original position.",
                "把所有被隐藏的列按原来的顺序重新显示出来，一步恢复成完整表头，不用逐列去找是哪一个被藏了。",
            ),
            "step1": ("Click Show All Columns in the View panel", "在视图面板点击显示所有列"),
            "step2": ("Hidden columns grow back at their own positions", "被隐藏的列在原位置重新展开"),
            "step3": ("Check the header row is complete again", "确认表头列已经齐全"),
            "footer": (
                "Table Operations > View · Only affects hidden columns; nothing is deleted, so no undo needed.",
                "入口：表格操作 › 视图 · 只把被隐藏的列放出来，不改变数据与列顺序，因此不写入撤销栈；显示后仍可以再隐藏。",
            ),
        },
    },
    "actionManageColumns": {
        "family": "表格操作",
        "layout": "steps",
        "scene": "table_manage_columns",
        "comment": "表格操作 › 视图：列管理",
        "tokens": {
            "title": ("Manage Columns", "列管理"),
            "summary": (
                "Open one panel to rename, reorder, hide and freeze columns, and switch their visibility on or off.",
                "集中管理一张表的列：改列名、调顺序、设置隐藏与冻结状态，在同一个清单里勾选就能控制某列显不显示。",
            ),
            "step1": ("Click Manage Columns to open the column list", "点击列管理，打开列清单面板"),
            "step2": ("Tick or untick a row to show or hide that column", "勾选或取消勾选某一行，控制列的显隐"),
            "step3": ("Drag rows to change the column order", "拖动行可以调整列顺序"),
            "footer": (
                "Table Operations > View · Changes act on the table structure and are saved with the project.",
                "入口：表格操作 › 视图 · 面板里的改动直接作用于表格结构，会随工程一起保存；改错了可以用 Ctrl+Z 撤销。",
            ),
        },
    },
    "actionCellSize": {
        "family": "表格操作",
        "layout": "steps",
        "scene": "table_cell_size",
        "comment": "表格操作 › 视图：单元格大小",
        "tokens": {
            "title": ("Cell Size", "单元格大小"),
            "summary": (
                "Auto-fit the current column to its content, or set an exact column width or row height.",
                "让列宽自动适应内容长度，把被截断的列撑开到刚好放得下；下拉箭头里还能精确填写列宽和行高。",
            ),
            "step1": ("Click the column that looks too narrow or too wide", "点击需要调整的那一列"),
            "step2": ("Click Cell Size to auto-fit the width", "点击单元格大小，列宽自动适应内容"),
            "step3": ("Open the drop-down to set an exact width or row height", "需要精确值时展开下拉菜单填写数值"),
            "footer": (
                "Table Operations > View · Auto-fit is per column; width and row height live in the drop-down.",
                "入口：表格操作 › 视图 · 按钮主体是列宽自适应，只作用于当前列；下拉箭头里有「设置列宽」「设置行高」，可以填具体像素值。",
            ),
        },
    },
    "actionGotoCell": {
        "family": "表格操作",
        "layout": "steps",
        "scene": "table_goto_cell",
        "comment": "表格操作 › 视图：定位单元格",
        "tokens": {
            "title": ("Go To", "定位"),
            "summary": (
                "Jump straight to a given row number, index label or column instead of scrolling to find it.",
                "按行号、索引标签或列名直接跳到目标位置；大表里翻了几十屏，也能一步回到想看的那个单元格。",
            ),
            "step1": ("Click Go To to open the locate box", "点击定位，打开定位框"),
            "step2": ("Type a row number, an index label or a column name", "输入行号、索引标签或列名"),
            "step3": ("Confirm and the view jumps to that cell", "确定后视图直接跳到该单元格"),
            "footer": (
                "Table Operations > View · Only moves the view; nothing in the data is changed.",
                "入口：表格操作 › 视图 · 定位只移动视图、不改数据；目标不存在时状态栏会提示，可改用行号或精确的列名重试。",
            ),
        },
    },
}