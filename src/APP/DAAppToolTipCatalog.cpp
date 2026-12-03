#include "DAAppToolTipCatalog.h"

#include "Common/ToolTip/DAToolTipManager.h"
#include "Common/ToolTip/DAToolTipResource.h"
#include "DAUiObjectNames.h"

namespace DA
{
// ====================================================
// 本文件由 scripts/tooltip_assets/gen_catalog.py 生成，请勿手工编辑。
//
// 富 Tooltip 的文案与素材都来自 scripts/tooltip_assets/：
//   texts/<family>.py   每个动作的 token 文案（英文源 + 中文）
//   scenes/<family>.py  动画场景（生成 WebP）
// 改完文案/素材后重新运行：
//   python scripts/tooltip_assets/build_assets.py --qrc
//   python scripts/tooltip_assets/gen_catalog.py
// 规范见 docs/zh/dev-guide/ui/rich-tooltip.md
// ====================================================

DAAppToolTipCatalog::DAAppToolTipCatalog(QObject* parent) : QObject(parent) {}

/**
 * @brief 注册资源型 Tooltip 的 .ts 文案 token
 *
 * 资源包（HTML/WebP）按 action objectName 约定放在 :/tooltips/<id>/，
 * 这里只提供翻译字符串；没有 per-action 绘图类，也不需要逐个申请注册。
 */
void DAAppToolTipCatalog::install()
{
    DAToolTipManager& manager = DAToolTipManager::instance();

    // ===== 图表编辑 › 绘图窗口设置 =====

    // 图表编辑 › 绘图窗口设置：新建坐标系
    manager.registerTexts(QString::fromUtf8(UiNames::Action::FigureNewXYAxis), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("New XY Axis"));  // cn:新建坐标系
        texts.insert(QStringLiteral("summary"), tr("Add another pair of X/Y axes to the current figure window and split the layout, so two independent "
            "plots can sit side by side in one figure."));  // cn:在当前绘图窗口里再加一套 X/Y 坐标系，绘图区自动分成多个面板：同一张 figure 里可以并排放两张独立的图，导出时仍是一张图。
        texts.insert(QStringLiteral("step1"), tr("Make sure the figure window has room for one more plot"));  // cn:确认绘图窗口还有排布空间
        texts.insert(QStringLiteral("step2"), tr("Click this button to add the new axes"));  // cn:点击本按钮新增一套坐标系
        texts.insert(QStringLiteral("step3"), tr("Pick data for the new axes and drag the split line to resize"));  // cn:为新坐标系选择数据，拖动分隔线可调整两个面板的大小
        texts.insert(QStringLiteral("footer"), tr("Chart Edit > Figure Setting · The new axes start empty; the layout switches to a multi-panel "
            "arrangement automatically."));  // cn:入口：图表编辑 › 绘图窗口设置 · 新坐标系初始为空，需要再选择数据；窗口布局会自动切换为多面板。
        return texts;
    });


    // ===== 图表编辑 › 辅助工具 =====

    // 图表编辑 › 辅助工具：数据探针
    manager.registerTexts(QString::fromUtf8(UiNames::Action::ChartEditorDataProbe), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("Data Probe"));  // cn:数据探针
        texts.insert(QStringLiteral("summary"), tr("Pin a read-out on the plot: click anywhere to place a probe, and every subplot shows the same X "
            "position while the data link table lists the values there."));  // cn:在图上钉一个读数点：点击即建立探针，各子图同时标出同一横坐标位置，并通过数据联动表列出该处各曲线的数值，便于逐点核对。
        texts.insert(QStringLiteral("note"), tr("Probes are annotations only — the data is not modified, and the link table can be opened from the "
            "View tab."));  // cn:探针只是标注，不改动数据；数据联动表也可在「视图」标签页单独打开。
        texts.insert(QStringLiteral("step1"), tr("Click this button to enter probe mode"));  // cn:点击本按钮进入探针模式
        texts.insert(QStringLiteral("step2"), tr("Click on the curve to place the probe"));  // cn:在曲线上点击放置探针
        texts.insert(QStringLiteral("step3"), tr("Move the probe to re-read; the data link table follows"));  // cn:拖动探针可重新取数，数据联动表随之更新
        texts.insert(QStringLiteral("footer"), tr("Chart Edit > Chart Assist Tool · Best with picking enabled on all subplots so one X position is read "
            "across the whole figure."));  // cn:入口：图表编辑 › 辅助工具 · 建议各子图都开启拾取，这样同一横坐标可在整张图上对照读取。
        return texts;
    });


    // ===== 工作流编辑 › 图元 =====

    // 工作流编辑 › 图元：连线（开启后图元之间可拉出连线，形成联动关系）
    manager.registerTexts(QString::fromUtf8(UiNames::Action::WorkflowLinkEnable), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("Link"));  // cn:连线
        texts.insert(QStringLiteral("summary"), tr("Turn connection mode on or off: while it is on you can drag from one element's port to another, and "
            "the elements stay linked so data flows along the connection."));  // cn:开关工作流里的连线模式：开启后可以从一个元件的连接点拖到另一个元件，拉出带方向的连线，两个元件因此建立联动关系，运行时数据沿连线流动。
        texts.insert(QStringLiteral("note"), tr("Existing links are kept when the switch is off — only new drag-links are blocked, so you can edit "
            "layout safely."));  // cn:关闭只禁止「新拉连线」，已有连线保留，方便先排布版面再继续连线。
        texts.insert(QStringLiteral("step1"), tr("Tick this button to enter link mode"));  // cn:勾选本按钮进入连线模式
        texts.insert(QStringLiteral("step2"), tr("Drag from one port to another element to draw the connection"));  // cn:从一个元件的连接点拖到另一个元件，拉出连线
        texts.insert(QStringLiteral("step3"), tr("Release to keep the link; untick to stop drawing links"));  // cn:松开即建立连线；取消勾选后不再响应连线拖拽
        texts.insert(QStringLiteral("footer"), tr("Workflow Edit > Item · Link direction decides data flow; delete a link by selecting it and pressing "
            "Delete."));  // cn:入口：工作流编辑 › 条目 · 连线方向决定数据流向；选中连线按 Delete 可删除。
        return texts;
    });


    // ===== 工作流编辑 › 背景 =====

    // 工作流编辑 › 背景：添加背景
    manager.registerTexts(QString::fromUtf8(UiNames::Action::AddBackgroundPixmap), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("Add Background"));  // cn:添加背景
        texts.insert(QStringLiteral("summary"), tr("Load an image onto the workflow canvas as a background, so the canvas can carry a sketch, a flow "
            "sketch taken from paper or a reference layout behind the elements."));  // cn:给工作流画布加一张背景图：可以把手绘流程草稿、界面截图或参考版式放到画布上，图片在元件之下，方便照着图连线。
        texts.insert(QStringLiteral("step1"), tr("Click this button and pick a PNG or JPG image"));  // cn:点击本按钮，选择一张 PNG/JPG 图片
        texts.insert(QStringLiteral("step2"), tr("The image is placed on the canvas at its own size and drawn behind all elements"));  // cn:图片按自身尺寸放到画布上并置于所有元件之下
        texts.insert(QStringLiteral("step3"), tr("Drag or resize it as needed, or lock it once aligned"));  // cn:按需拖动/缩放对齐，定稿后可用「锁定背景」固定
        texts.insert(QStringLiteral("footer"), tr("Workflow Edit > Background · Background image is stored with the project; large images slow down "
            "zoom and pan, so prefer a reasonably sized picture."));  // cn:入口：工作流编辑 › 背景 · 背景图随工程保存；图片过大时缩放/平移会变慢，建议用尺寸适中的图。
        return texts;
    });

    // 工作流编辑 › 背景：元件随背景移动
    manager.registerTexts(QString::fromUtf8(UiNames::Action::EnableItemMoveWithBackground), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("Move With Background"));  // cn:元件随背景移动
        texts.insert(QStringLiteral("summary"), tr("Move the picture and the elements as one: dragging the background carries every element along, "
            "keeping their positions relative to the image."));  // cn:让元件跟着背景一起走：勾选后拖动背景图时，画布上的元件会整体跟着平移，元件相对底图的位置保持不变，相当于把整张流程图当一张图来搬。
        texts.insert(QStringLiteral("note"), tr("Useful after drawing the flow on a reference image; untick it when elements should be arranged "
            "independently again."));  // cn:适合照着参考图排好流程后整体挪动；需要单独调整元件位置时取消勾选。
        texts.insert(QStringLiteral("step1"), tr("Tick this button"));  // cn:勾选本按钮
        texts.insert(QStringLiteral("step2"), tr("Drag the background image"));  // cn:拖动背景图
        texts.insert(QStringLiteral("step3"), tr("The elements move with it, keeping their layout"));  // cn:元件随背景一起移动，版面结构不变
        texts.insert(QStringLiteral("footer"), tr("Workflow Edit > Background · Requires a background image; the switch is a session state and is not "
            "stored in the project file."));  // cn:入口：工作流编辑 › 背景 · 需要先有背景图；开关只在当前会话生效，不写入工程文件。
        return texts;
    });

    // 工作流编辑 › 背景：锁定背景
    manager.registerTexts(QString::fromUtf8(UiNames::Action::LockBackgroundPixmap), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("Lock Background"));  // cn:锁定背景
        texts.insert(QStringLiteral("summary"), tr("Pin the background image in place: once locked it ignores drag and resize, so pointing and linking "
            "on top of it never shifts the picture by accident."));  // cn:把背景图钉住：锁定后拖动或缩放都不会再动到背景图，在图上点选元件、拉连线时不会再误把底图移走，对齐好的版式能一直保持。
        texts.insert(QStringLiteral("note"), tr("Locking affects the background only — it does not lock the elements."));  // cn:锁定只针对背景图，不会锁定画布上的元件。
        texts.insert(QStringLiteral("step1"), tr("Align the background image first"));  // cn:先调整好背景图的位置与大小
        texts.insert(QStringLiteral("step2"), tr("Tick this button to lock it"));  // cn:勾选本按钮锁定背景
        texts.insert(QStringLiteral("step3"), tr("Elements still move and link normally; untick to edit the picture again"));  // cn:元件仍可正常拖动与连线；取消勾选即可再次调整背景
        texts.insert(QStringLiteral("footer"), tr("Workflow Edit > Background · Requires a background image first; the lock is a session switch and is "
            "not stored in the project file."));  // cn:入口：工作流编辑 › 背景 · 需先添加背景图；锁定只在当前会话生效，不写入工程文件。
        return texts;
    });


    // ===== 数据 › 数据集 =====

    // 数据 › 数据集：导出单个数据（DataAnalysis 插件创建的动作）
    manager.registerTexts(QStringLiteral("actionExportIndividualData"), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("Export Individual Data"));  // cn:导出单个数据
        texts.insert(QStringLiteral("summary"), tr("Save the dataset you selected in the data manager as one file. The save dialog picks the path and "
            "the format (CSV, Excel, Parquet, Pickle, Feather, JSON or HTML)."));  // cn:把数据管理区里选中的那一份数据另存成一个文件：在保存对话框中选择路径与格式（CSV、Excel、Parquet、Pickle、Feather、JSON 或 HTML），确认后立即写盘。
        texts.insert(QStringLiteral("note"), tr("If several datasets are selected, only the first one is exported."));  // cn:同时选中多份数据时，只导出选中的第一份。
        texts.insert(QStringLiteral("step1"), tr("Select one dataset in the data manager"));  // cn:在数据管理区选中要导出的数据
        texts.insert(QStringLiteral("step2"), tr("Choose a path and a file format in the dialog"));  // cn:在对话框里选择保存路径与文件格式
        texts.insert(QStringLiteral("step3"), tr("Confirm, and the dataset becomes one file"));  // cn:确认后该数据写入一个文件
        texts.insert(QStringLiteral("footer"), tr("Data > Dataset (provided by the Data Analysis plugin) · A file export cannot be undone; the source "
            "data stays unchanged."));  // cn:入口：数据 › 数据集（由 DataAnalysis 插件提供） · 导出只写文件、不改动表格，不进入撤销栈。
        return texts;
    });

    // 数据 › 数据集：导出多个数据（DataAnalysis 插件创建的动作）
    manager.registerTexts(QStringLiteral("actionExportMultipleData"), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("Export Multiple Data"));  // cn:导出多个数据
        texts.insert(QStringLiteral("summary"), tr("Batch-export the datasets in the data manager into one folder: every dataset becomes its own file, "
            "all in the same format."));  // cn:把数据管理区里的多份数据批量导到同一个文件夹：每份数据一个文件、统一格式，适合整批交付或备份。
        texts.insert(QStringLiteral("note"), tr("Progress is shown in the status bar; a large batch keeps running in the background."));  // cn:进度显示在状态栏；数据很多时在后台逐份写入，界面仍可继续操作。
        texts.insert(QStringLiteral("step1"), tr("Open the export settings from this button"));  // cn:点击本按钮，打开导出设置
        texts.insert(QStringLiteral("step2"), tr("Pick the target folder and format, and choose all data or only the selected ones"));  // cn:选择目标文件夹与文件格式，并选择导出全部数据还是仅选中的数据
        texts.insert(QStringLiteral("step3"), tr("Confirm, then each dataset is written as its own file"));  // cn:确认后逐份写入，每份数据一个文件
        texts.insert(QStringLiteral("footer"), tr("Data > Dataset (provided by the Data Analysis plugin) · For one workbook with a sheet per dataset, "
            "use Export to Excel instead."));  // cn:入口：数据 › 数据集（由 DataAnalysis 插件提供） · 想要「每个数据一个 sheet」的单个工作簿，请改用导出 Excel。
        return texts;
    });


    // ===== 数据操作 =====

    // 数据操作 › 计算列：新建计算列（Python 表达式）
    manager.registerTexts(QString::fromUtf8(UiNames::Action::ComputedColumn), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("New Computed Column..."));  // cn:新建计算列...
        texts.insert(QStringLiteral("summary"), tr("Create a new column whose values come from a Python expression over the existing columns. The "
            "formula is remembered with the column, so it can be recomputed later instead of being typed again."));  // cn:用 Python 表达式基于现有列新建一列：新列会记住公式，之后源列数据变化时可以重新计算，不用把公式再写一遍。
        texts.insert(QStringLiteral("note"), tr("The new column depends on its source columns and is marked stale once they change; use Recompute All "
            "to refresh it."));  // cn:新列依赖源列：源列改动后它会被标为「待重算」，用「全部重算」一键刷新。
        texts.insert(QStringLiteral("step1"), tr("Type a name that no existing column uses yet"));  // cn:先填写一个不与现有列重名的新列名
        texts.insert(QStringLiteral("step2"), tr("Write the expression; the last line is the result"));  // cn:写表达式（最后一行即结果，可从工具栏插入列名）
        texts.insert(QStringLiteral("step3"), tr("Check the preview on the right, then confirm"));  // cn:看右侧预览确认无误后点确定
        texts.insert(QStringLiteral("footer"), tr("Data Operations > Computed Column · The name must not clash with an existing column and the "
            "expression refers to columns by name; undo with Ctrl+Z"));  // cn:入口：数据操作 › 计算列 · 目标列名不能与现有列重名，表达式里按列名引用源列，结果可 Ctrl+Z 撤销。
        return texts;
    });

    // 数据操作 › 数据变换：分组聚合
    manager.registerTexts(QString::fromUtf8(UiNames::Action::GroupBy), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("Group By"));  // cn:分组聚合
        texts.insert(QStringLiteral("summary"), tr("Group rows by one or more key columns and aggregate the metric columns (sum / mean / count). The "
            "result is a new summary dataset; the current table is left untouched."));  // cn:按一列或多列把行分组，再对指标列做求和、平均、计数等聚合，得到一张汇总表；结果是新的数据集，当前表不会被改动。
        texts.insert(QStringLiteral("step1"), tr("Choose the group key columns"));  // cn:选择用来分组的键列（可以多选）
        texts.insert(QStringLiteral("step2"), tr("Choose the metric columns and their aggregation"));  // cn:选择要聚合的指标列与算法
        texts.insert(QStringLiteral("step3"), tr("Check the group count in the preview, then create"));  // cn:在预览里确认分组数与结果后生成
        texts.insert(QStringLiteral("footer"), tr("Data Operations > Data Transform · Produces a new dataset named *_GroupBy and leaves the current "
            "table as it is; undo with Ctrl+Z"));  // cn:入口：数据操作 › 数据变换 · 产出名为 *_GroupBy 的新数据集，当前表保持原样，Ctrl+Z 可撤销。
        return texts;
    });

    // 数据操作 › 数据变换：宽转长（melt）
    manager.registerTexts(QString::fromUtf8(UiNames::Action::Melt), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("Unpivot (Melt)"));  // cn:宽转长（melt）
        texts.insert(QStringLiteral("summary"), tr("Reshape a wide table into a long one: keep the id columns and turn the chosen value columns into a "
            "variable column and a value column, so the result has one row per id and variable."));  // cn:把宽表「展开」成长表：保留标识列，把选中的多个值列变成「变量名」和「值」两列，结果里每个对象、每个变量各占一行。
        texts.insert(QStringLiteral("step1"), tr("Choose the id columns to keep as they are"));  // cn:选择要原样保留的标识列
        texts.insert(QStringLiteral("step2"), tr("Choose the value columns to unfold"));  // cn:选择要展开成变量名的值列
        texts.insert(QStringLiteral("step3"), tr("Check the estimated row count, then confirm"));  // cn:确认预估行数后点确定
        texts.insert(QStringLiteral("footer"), tr("Data Operations > Data Transform · Rows = source rows × value columns; over the limit you are asked "
            "first, undo with Ctrl+Z"));  // cn:入口：数据操作 › 数据变换 · 结果行数 = 原行数 × 展开列数，超过上限会先弹确认框，确认后可 Ctrl+Z 撤销。
        return texts;
    });

    // 数据操作 › 数据变换：合并列
    manager.registerTexts(QString::fromUtf8(UiNames::Action::MergeColumns), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("Merge Columns"));  // cn:合并列
        texts.insert(QStringLiteral("summary"), tr("Join several selected columns into a single column in the order you set, with an optional separator "
            "and an option to skip empty values. The source columns are replaced by the merged one."));  // cn:把选中的多列按指定顺序拼成一列，可以设置分隔符、选择是否跳过空值；合并完成后由新列取代这些源列。
        texts.insert(QStringLiteral("step1"), tr("Select the columns that should be joined"));  // cn:选中要合并到一起的多列
        texts.insert(QStringLiteral("step2"), tr("Adjust their order and set the separator"));  // cn:调整拼接顺序并设置分隔符
        texts.insert(QStringLiteral("step3"), tr("Preview the joined values, then confirm"));  // cn:预览拼接结果后点确定
        texts.insert(QStringLiteral("footer"), tr("Data Operations > Data Transform · The source columns are replaced by the merged column and its name "
            "must be unique; undo with Ctrl+Z"));  // cn:入口：数据操作 › 数据变换 · 合并后源列会被结果列替换，新列名不能与现有列重名，Ctrl+Z 可撤销并恢复源列。
        return texts;
    });

    // 数据操作 › 计算列：全部重算
    manager.registerTexts(QString::fromUtf8(UiNames::Action::RecomputeAllComputedColumns), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("Recompute All"));  // cn:全部重算
        texts.insert(QStringLiteral("summary"), tr("Recalculate every stale or invalid computed column of the current table from its stored formula, so "
            "a batch of source edits can be caught up in one click."));  // cn:把当前表里所有「待重算」和「已失效」的计算列按保存的公式重新算一遍；改过一批源数据之后，一次点击就能全部追上。
        texts.insert(QStringLiteral("step1"), tr("Click Recompute All in the Computed Column panel"));  // cn:在「计算列」面板里点「全部重算」
        texts.insert(QStringLiteral("step2"), tr("Watch the computed columns refresh from top to bottom"));  // cn:计算列会从上到下依次刷新
        texts.insert(QStringLiteral("step3"), tr("Check that no column is still marked stale"));  // cn:确认没有列还停在待重算状态
        texts.insert(QStringLiteral("footer"), tr("Data Operations > Computed Column · Only columns that store a formula are recalculated; the whole "
            "batch is one undo step"));  // cn:入口：数据操作 › 计算列 · 只重算存有公式的计算列，普通列一个都不会被动到；整批重算算一条命令，Ctrl+Z 可整体撤销。
        return texts;
    });

    // 数据操作 › 数据校验：执行校验（只读）
    manager.registerTexts(QString::fromUtf8(UiNames::Action::RunValidation), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("Run Validation"));  // cn:执行校验
        texts.insert(QStringLiteral("summary"), tr("Check the whole table against the enabled validation rules: violating cells are highlighted in red "
            "and a report grouped by rule is shown. It is read-only, so no cell is modified."));  // cn:按已启用的校验规则扫描全表：违规单元格标红，并弹出按规则分组的结果报告；这是只读操作，不会修改任何单元格。
        texts.insert(QStringLiteral("note"), tr("Nothing is written to the table and nothing enters the undo stack; clear the highlight when you are "
            "done."));  // cn:结果只做高亮和报告，不写入表格、也不进撤销栈；处理完可以清除高亮。
        texts.insert(QStringLiteral("step1"), tr("Click Run Validation in the Data Validation panel"));  // cn:在「数据校验」面板里点「执行校验」
        texts.insert(QStringLiteral("step2"), tr("Click a sample row in the report to jump to the cell"));  // cn:在报告里点样例行可定位到对应单元格
        texts.insert(QStringLiteral("step3"), tr("Clear the highlights once you handled them"));  // cn:全部处理完之后清除违规高亮
        texts.insert(QStringLiteral("footer"), tr("Data Operations > Data Validation · Read-only: no cell is changed and nothing enters the undo stack"));  // cn:入口：数据操作 › 数据校验 · 只读操作：不改动任何单元格、也不进撤销栈，报告开着时仍可点样例行跳到表格对应位置。
        return texts;
    });

    // 数据操作 › 排序与筛选：排序（主体=自定义排序对话框）
    manager.registerTexts(QString::fromUtf8(UiNames::Action::Sort), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("Sort"));  // cn:排序
        texts.insert(QStringLiteral("summary"), tr("Sort rows by the current column, or open the custom sort dialog to sort by several conditions in the "
            "priority order you choose. Only the row order changes; every cell value stays exactly as it was."));  // cn:对当前列快速排序，也可以打开「自定义排序」对话框，按多个条件、多个优先级依次排序；排序只改变行的先后顺序，不会改动任何单元格里的值。
        texts.insert(QStringLiteral("step1"), tr("Put the cursor on the column you want to sort"));  // cn:把光标放到要排序的那一列上
        texts.insert(QStringLiteral("step2"), tr("Click ascending / descending, or click the main button for the dialog"));  // cn:点升序或降序快速排序，或点主体按钮打开自定义排序
        texts.insert(QStringLiteral("step3"), tr("Add conditions in priority order and confirm"));  // cn:在对话框里按优先级添加多个条件后确定
        texts.insert(QStringLiteral("footer"), tr("Data Operations > Sort & Filter (the column header menu has it too) · Sorting reorders rows only and "
            "never rewrites data; undo with Ctrl+Z"));  // cn:入口：数据操作 › 排序与筛选（列头右键菜单里也有） · 排序只重排行、不改写任何单元格数据，随时可以 Ctrl+Z 撤销
        return texts;
    });

    // 数据操作 › 排序与筛选：升序排序
    manager.registerTexts(QString::fromUtf8(UiNames::Action::SortAscending), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("Sort Ascending"));  // cn:升序排序
        texts.insert(QStringLiteral("summary"), tr("Sort all rows of the table from small to large by the current column (text is compared "
            "alphabetically). Row order changes, cell content does not."));  // cn:按当前列把整张表的行从小到大排好，文字按键名或拼音排序；行的先后顺序改变，单元格里的内容一个都不会变。
        texts.insert(QStringLiteral("step1"), tr("Pick the column to sort from small to large"));  // cn:选中要按从小到大排序的那一列
        texts.insert(QStringLiteral("step2"), tr("Click Sort Ascending and the whole table is reordered at once"));  // cn:点一下「升序排序」，整表立刻按该列从小到大重排
        texts.insert(QStringLiteral("footer"), tr("Data Operations > Sort & Filter > Sort menu · One click reorders every row of the table; data itself "
            "is untouched, undo with Ctrl+Z"));  // cn:入口：数据操作 › 排序与筛选 › 排序下拉（列头右键菜单里也有） · 一次点击重排整张表的全部行，数据本身不变，Ctrl+Z 可撤销。
        return texts;
    });

    // 数据操作 › 排序与筛选：清除排序
    manager.registerTexts(QString::fromUtf8(UiNames::Action::SortClear), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("Clear Sort"));  // cn:清除排序
        texts.insert(QStringLiteral("summary"), tr("Drop the current sort and put every row back into its original index order, exactly as it was "
            "imported. Only the display order is restored; no value is changed or deleted."));  // cn:清除当前排序结果，按原始行号（索引）升序把行恢复成刚导入时的顺序；只恢复显示顺序，不会修改或删除任何数值。
        texts.insert(QStringLiteral("step1"), tr("Click Clear Sort in the sort menu"));  // cn:在排序下拉里点一下「清除排序」
        texts.insert(QStringLiteral("step2"), tr("The whole table returns to its original row order"));  // cn:整表恢复成导入时的原始行序
        texts.insert(QStringLiteral("footer"), tr("Data Operations > Sort & Filter · Rows go back to their original index order and no data is removed; "
            "undo with Ctrl+Z brings the sort back"));  // cn:入口：数据操作 › 排序与筛选 · 只按原始行号恢复行序、不删除任何数据，Ctrl+Z 撤销会把刚才的排序恢复回来。
        return texts;
    });

    // 数据操作 › 排序与筛选：自定义排序（多条件）
    manager.registerTexts(QString::fromUtf8(UiNames::Action::SortCustom), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("Custom Sort..."));  // cn:自定义排序...
        texts.insert(QStringLiteral("summary"), tr("Open the custom sort dialog and sort by several columns in turn: the first condition is the main "
            "key, the following ones break ties. Move a condition up or down to change its priority."));  // cn:打开「自定义排序」对话框，按多个列依次排序：第一行条件是主关键字，后面的条件用来处理相同值；行序就是优先级，可以用上移、下移调整。
        texts.insert(QStringLiteral("step1"), tr("Add one sort condition per row"));  // cn:每行添加一个排序条件
        texts.insert(QStringLiteral("step2"), tr("Pick a column and ascending / descending for each condition"));  // cn:为每个条件选择列和升序/降序
        texts.insert(QStringLiteral("step3"), tr("Reorder the conditions, then confirm"));  // cn:调整条件顺序后点确定
        texts.insert(QStringLiteral("footer"), tr("Data Operations > Sort & Filter > Sort menu (or the sort button's main body) · The order of the "
            "conditions is the priority; undo with Ctrl+Z"));  // cn:入口：数据操作 › 排序与筛选 › 排序下拉（或点排序按钮主体） · 条件的先后顺序就是优先级，Ctrl+Z 可撤销。
        return texts;
    });

    // 数据操作 › 排序与筛选：降序排序
    manager.registerTexts(QString::fromUtf8(UiNames::Action::SortDescending), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("Sort Descending"));  // cn:降序排序
        texts.insert(QStringLiteral("summary"), tr("Sort all rows of the table from large to small by the current column, so the maximum value comes "
            "first. Row order changes, cell content does not."));  // cn:按当前列把整张表的行从大到小排好，最大值排到第一行；行的先后顺序改变，单元格里的内容一个都不会变。
        texts.insert(QStringLiteral("step1"), tr("Pick the column to sort from large to small"));  // cn:选中要按从大到小排序的那一列
        texts.insert(QStringLiteral("step2"), tr("Click Sort Descending and the whole table is reordered at once"));  // cn:点一下「降序排序」，整表立刻按该列从大到小重排
        texts.insert(QStringLiteral("footer"), tr("Data Operations > Sort & Filter > Sort menu · One click puts the largest value on top; data itself "
            "is untouched, undo with Ctrl+Z"));  // cn:入口：数据操作 › 排序与筛选 › 排序下拉（列头右键菜单里也有） · 一次点击把最大值排到首行，数据本身不变，Ctrl+Z 可撤销。
        return texts;
    });

    // 数据操作 › 数据变换：分列
    manager.registerTexts(QString::fromUtf8(UiNames::Action::SplitColumn), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("Split Column"));  // cn:分列
        texts.insert(QStringLiteral("summary"), tr("Split one column into several by a delimiter, a regular expression or fixed widths; the source "
            "column is kept. Choose what happens to overflow parts, and preview the result before applying."));  // cn:把选中列按分隔符、正则或固定宽度拆成多列，原列保留；可以设置结果列数超出时的处理方式，并在对话框里先预览再应用。
        texts.insert(QStringLiteral("step1"), tr("Select the single column you want to split"));  // cn:选中要拆分的那一列（只能单列）
        texts.insert(QStringLiteral("step2"), tr("Choose a split mode and its parameters"));  // cn:选择拆分方式（分隔符/正则/固定宽度）并填参数
        texts.insert(QStringLiteral("step3"), tr("Preview the result and confirm the column names"));  // cn:预览拆分结果并确认各个结果列名
        texts.insert(QStringLiteral("footer"), tr("Data Operations > Data Transform (or table context menu) · The source column is kept and result "
            "names must be unique; undo with Ctrl+Z"));  // cn:入口：数据操作 › 数据变换（表体右键菜单里也有） · 源列会保留，结果列名不能与现有列重名，随时可以 Ctrl+Z 撤销。
        return texts;
    });

    // 数据操作 › 数据变换：转置
    manager.registerTexts(QString::fromUtf8(UiNames::Action::Transpose), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("Transpose"));  // cn:转置
        texts.insert(QStringLiteral("summary"), tr("Swap rows and columns: every row becomes a column and every column becomes a row, with the header "
            "row turning into the first column. By default a new transposed dataset is produced and the original "
            "table is kept."));  // cn:把表格的行和列互换：原来的行变成列、列变成行，表头行会变成第一列；默认产出一张新的转置数据集，原表保持不动。
        texts.insert(QStringLiteral("step1"), tr("Review the table you are about to transpose"));  // cn:确认要转置的整表范围
        texts.insert(QStringLiteral("step2"), tr("In the dialog, pick new dataset or replace in place"));  // cn:在对话框里选择产出新表或就地替换
        texts.insert(QStringLiteral("step3"), tr("Preview the transposed table, then confirm"));  // cn:预览转置后的表格再点确定
        texts.insert(QStringLiteral("footer"), tr("Data Operations > Data Transform · A new *_Transposed dataset is created by default, the original "
            "table is untouched; undo with Ctrl+Z"));  // cn:入口：数据操作 › 数据变换 · 默认生成 *_Transposed 新数据集，原表保持不变，Ctrl+Z 可撤销。
        return texts;
    });

    // 数据操作 › 数据校验：校验规则管理
    manager.registerTexts(QString::fromUtf8(UiNames::Action::ValidationRules), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("Validation Rules"));  // cn:校验规则
        texts.insert(QStringLiteral("summary"), tr("Manage the data validation rules of the current table: range, allowed list, not empty, unique and "
            "regular expression. Each rule targets one column and can be switched on or off individually."));  // cn:管理当前表的数据校验规则，支持区间、枚举、非空、唯一、正则五类；每条规则绑定一列，可以单独启用或停用，改完一次性生效。
        texts.insert(QStringLiteral("step1"), tr("Add a rule and pick its column"));  // cn:新增一条规则并选择目标列
        texts.insert(QStringLiteral("step2"), tr("Pick the rule type and fill in the parameters"));  // cn:选择规则类型并填写参数（留空表示不限）
        texts.insert(QStringLiteral("step3"), tr("Enable the rule and confirm to save"));  // cn:启用这条规则后点确定保存
        texts.insert(QStringLiteral("footer"), tr("Data Operations > Data Validation · Rules only define checks and never edit data; the rule set is "
            "undoable with Ctrl+Z"));  // cn:入口：数据操作 › 数据校验 · 规则只定义检查、不改动表格数据，规则集的改动是一条命令，随时可以 Ctrl+Z 撤销。
        return texts;
    });


    // ===== 绘图 › 添加绘图 =====

    // 绘图 › 添加绘图：三维柱状图
    manager.registerTexts(QString::fromUtf8(UiNames::Action::ChartAdd3DBar), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("Add Bar 3D"));  // cn:3D柱状图
        texts.insert(QStringLiteral("summary"), tr("Stand bars on a base plane in an isometric view: their position on the plane gives the row and "
            "column, their height gives the value, so a whole matrix can be compared at once."));  // cn:在等轴测底面上立起柱群：平面位置表示行与列，柱高表示数值，整个矩阵的高低强弱可以一次比完。
        texts.insert(QStringLiteral("step1"), tr("Pick a single numeric column, or a matrix to fill the whole base"));  // cn:选择单列数值，或选一个矩阵铺满整个底面
        texts.insert(QStringLiteral("step2"), tr("Confirm; bars grow out of the base plane in order"));  // cn:确认后柱子按顺序从底面上长出来
        texts.insert(QStringLiteral("step3"), tr("Rotate the view, then compare heights rather than colours"));  // cn:旋转视角，然后比较柱高而不是颜色
        texts.insert(QStringLiteral("footer"), tr("Figure > Add Plot · A single column gives one row of bars, a matrix fills the grid; very dense "
            "matrices hide the bars behind each other."));  // cn:入口：绘图 › 添加绘图 · 单列画一排柱子，矩阵铺满底面；矩阵太密时后排柱子会被前排挡住。
        return texts;
    });

    // 绘图 › 添加绘图：三维线图
    manager.registerTexts(QString::fromUtf8(UiNames::Action::ChartAdd3DLine), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("Add Line 3D"));  // cn:3D线图
        texts.insert(QStringLiteral("summary"), tr("Connect (x, y, z) points in row order into a line in space, so a trajectory that moves in three "
            "dimensions — a path, a parametric curve, a measured orbit — stays readable without flattening it."));  // cn:把 x、y、z 三列按行序在空间里连成折线：三维轨迹（空间路径、参数曲线、实测轨道）不必压平到平面上就能看清走向。
        texts.insert(QStringLiteral("step1"), tr("Map three columns to X, Y and Z"));  // cn:把三列分别指定为 X、Y、Z
        texts.insert(QStringLiteral("step2"), tr("Confirm; rows are joined in sheet order into one trajectory"));  // cn:确认后按表格行序串成一条空间轨迹
        texts.insert(QStringLiteral("step3"), tr("Rotate the view to read where the path turns in depth"));  // cn:旋转视角，看清轨迹在纵深方向上的转折
        texts.insert(QStringLiteral("footer"), tr("Figure > Add Plot · Needs three numeric columns and relies on row order; sort the table first if the "
            "path should follow a parameter rather than storage order."));  // cn:入口：绘图 › 添加绘图 · 需要三列数值且依赖行序；若轨迹应沿某个参数走，请先按该参数排序。
        return texts;
    });

    // 绘图 › 添加绘图：三维曲面图
    manager.registerTexts(QString::fromUtf8(UiNames::Action::ChartAdd3DSurface), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("Add Surface 3D"));  // cn:3D曲面图
        texts.insert(QStringLiteral("summary"), tr("Lift a 2-D grid of heights into an isometric view and drape a surface over it, so a value that "
            "depends on two inputs reads as real terrain instead of a flat colour map."));  // cn:把二维数值网格按高度立起来，在等轴测视角里铺成一张曲面：一个受两个自变量影响的量，起伏和坡度会比平面图直观得多。
        texts.insert(QStringLiteral("step1"), tr("Choose matrix mode, or scatter mode with x, y and z columns"));  // cn:选择「矩阵」模式，或使用 x、y、z 三列的散点模式
        texts.insert(QStringLiteral("step2"), tr("Confirm; scattered points are interpolated into a regular grid first"));  // cn:确认后散点会先被插值成规则网格，再生成曲面
        texts.insert(QStringLiteral("step3"), tr("Drag to rotate the view and read the peaks and slopes"));  // cn:拖动旋转视角，观察峰谷与坡度
        texts.insert(QStringLiteral("footer"), tr("Figure > Add Plot · Matrix mode needs a 2-D numeric grid; scatter mode needs three numeric columns "
            "and scipy for the interpolation."));  // cn:入口：绘图 › 添加绘图 · 矩阵模式需要二维数值网格；散点模式需要三列数值，依赖 scipy 做插值。
        return texts;
    });

    // 绘图 › 添加绘图：柱状图
    manager.registerTexts(QString::fromUtf8(UiNames::Action::ChartAddBar), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("Add Bar"));  // cn:柱状图
        texts.insert(QStringLiteral("summary"), tr("Compare one numeric value across categories with equal-width bars whose height encodes the value — "
            "the most direct way to show which category is larger."));  // cn:用一排等宽矩形比较各类别的数值：柱子的高度就是数值大小，是「谁比谁多」这类问题最直接的画法。
        texts.insert(QStringLiteral("step1"), tr("Put the category column on X and the value column on Y"));  // cn:把类别列放 X、数值列放 Y
        texts.insert(QStringLiteral("step2"), tr("Confirm; bars grow from the baseline in category order"));  // cn:确认后按类别顺序从基线长出柱子
        texts.insert(QStringLiteral("step3"), tr("Tune bar width, colour and labels in the settings"));  // cn:在设置里调整柱宽、颜色与数值标签
        texts.insert(QStringLiteral("footer"), tr("Figure > Add Plot · Needs one category column and one numeric column; aggregate repeated categories "
            "before plotting, or switch to a MultiBar chart."));  // cn:入口：绘图 › 添加绘图 · 需要一列类别与一列数值；同一类别有多行时请先聚合，或改用多重柱状图。
        return texts;
    });

    // 绘图 › 添加绘图：箱线图
    manager.registerTexts(QString::fromUtf8(UiNames::Action::ChartAddBoxPlot), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("Add Box Plot"));  // cn:箱线图
        texts.insert(QStringLiteral("summary"), tr("Compress a whole distribution into one glyph — median line, quartile box and whiskers to the "
            "extremes — so several groups can be compared side by side without stacking hundreds of dots."));  // cn:把一组数据的分布压成一个符号：中位线、四分位箱体与到最值的须线；多组并排就能比较中位水平、离散程度与偏态，不必堆上几百个散点。
        texts.insert(QStringLiteral("step1"), tr("Pick the DataFrame and tick one or more numeric columns"));  // cn:选择数据框，并勾选一列或多列数值
        texts.insert(QStringLiteral("step2"), tr("Confirm; each ticked column is summarised into one box"));  // cn:确认后每一列被归纳成一个箱体
        texts.insert(QStringLiteral("step3"), tr("Compare medians, box height and whiskers, then tune the style"));  // cn:对比中位线位置、箱体高度与须线范围，再在设置里调样式
        texts.insert(QStringLiteral("footer"), tr("Figure > Add Plot · At least one numeric column is required; a group column can split one column "
            "into several boxes for comparison."));  // cn:入口：绘图 › 添加绘图 · 至少需要一列数值；需要分组比较时，按分组列把同一列拆成多个箱体。
        return texts;
    });

    // 绘图 › 添加绘图：云图（伪彩图）
    manager.registerTexts(QString::fromUtf8(UiNames::Action::ChartAddCloudMap), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("Add Cloud Map"));  // cn:云图
        texts.insert(QStringLiteral("summary"), tr("Paint a 2-D field as a continuous colour image — each cell takes a colour from its value — so peaks, "
            "valleys and gradients are read by colour instead of by contour lines."));  // cn:把二维数值场按大小直接映射成颜色块并铺满绘图区：峰谷与梯度靠颜色就能读出来，比等值线更适合看整体强弱分布。
        texts.insert(QStringLiteral("step1"), tr("Choose the DataFrame, then map X, Y and the matrix"));  // cn:选择数据框，再指定 X、Y 与矩阵（Matrics）
        texts.insert(QStringLiteral("step2"), tr("Pick the colour mapping and, if needed, the value range"));  // cn:选择颜色映射方案，必要时指定数值上下限
        texts.insert(QStringLiteral("step3"), tr("Confirm; the whole field is coloured cell by cell"));  // cn:确认后整个场按数值逐格上色
        texts.insert(QStringLiteral("footer"), tr("Figure > Add Plot · Needs a 2-D value matrix plus the x and y values of its rows and columns; every "
            "cell is painted by the number it holds."));  // cn:入口：绘图 › 添加绘图 · 需要一个二维数值矩阵，以及行列对应的 x、y 取值；每个格子按其中的数值上色。
        return texts;
    });

    // 绘图 › 添加绘图：等高线图
    manager.registerTexts(QString::fromUtf8(UiNames::Action::ChartAddContourMap), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("Add Contour Map"));  // cn:等高线图
        texts.insert(QStringLiteral("summary"), tr("Turn three-column samples (x, y, value) into a continuous 2-D field and draw iso-lines on it: every "
            "point of one line has the same value, so hills, valleys and gradients read like a topographic map."));  // cn:把 x、y、值三列散点插值成连续的二维场并画出等值线：同一条线上的数值相等，峰谷与梯度看起来就像地形图。
        texts.insert(QStringLiteral("step1"), tr("Choose the DataFrame that holds x, y and value"));  // cn:选择含 x、y、值三列的数据框
        texts.insert(QStringLiteral("step2"), tr("Map the three columns, then set how many iso-lines to draw"));  // cn:指定这三列，再设置等值线的条数
        texts.insert(QStringLiteral("step3"), tr("Confirm; lines crowd together where the field changes fast"));  // cn:确认后绘出等值线，线越密表示该处变化越陡
        texts.insert(QStringLiteral("footer"), tr("Figure > Add Plot · Needs three numeric columns (x, y, value); the field is interpolated internally, "
            "so scattered samples work as well as a grid."));  // cn:入口：绘图 › 添加绘图 · 需要三列数值（x、y、值）；场由内部插值得到，散点数据同样可用，不必先排成网格。
        return texts;
    });

    // 绘图 › 添加绘图：折线图
    manager.registerTexts(QString::fromUtf8(UiNames::Action::ChartAddCurve), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("Add Curve"));  // cn:折线图
        texts.insert(QStringLiteral("summary"), tr("Join numeric points with a line so the change along an ordered axis becomes visible at a glance — "
            "the default choice for trends, time series and sampled signals."));  // cn:把数值点按顺序连成一条线，让某个量沿有序坐标（时间、序号、距离）的变化一眼可见，是最常用的趋势图。
        texts.insert(QStringLiteral("step1"), tr("Click this button, then pick the DataFrame to plot"));  // cn:点击本按钮，选择要绘图的数据框
        texts.insert(QStringLiteral("step2"), tr("Put one column on X and one or more columns on Y"));  // cn:把一列放 X，把一列或多列放 Y
        texts.insert(QStringLiteral("step3"), tr("Confirm to draw, then restyle the line in the item settings"));  // cn:确认后生成曲线，可在图元设置里改线型、颜色与标记
        texts.insert(QStringLiteral("footer"), tr("Figure > Add Plot · Needs two numeric columns (X and Y); every Y column becomes its own curve, and "
            "rows are connected in sheet order."));  // cn:入口：绘图 › 添加绘图 · 需要两列数值（X 与 Y）；一个 Y 列画一条曲线，默认按表格行序依次连接。
        return texts;
    });

    // 绘图 › 添加绘图：误差棒图
    manager.registerTexts(QString::fromUtf8(UiNames::Action::ChartAddErrorBar), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("Add Error Bar"));  // cn:误差棒图
        texts.insert(QStringLiteral("summary"), tr("Attach an uncertainty interval to every point: the marker shows the value and the bar above and "
            "below shows how far it can vary — ideal for measurement results, repeat experiments and "
            "model-versus-data comparisons."));  // cn:每个数据点配一段上下对称的误差范围：点表示数值，棒表示它可能波动的幅度，适合实验测量值、重复实验结果以及与模型预测的对比。
        texts.insert(QStringLiteral("step1"), tr("Map the columns to X, Y and Error"));  // cn:把列分别指定为 X、Y 与误差（Error）
        texts.insert(QStringLiteral("step2"), tr("Confirm to draw the points first, then the bars grow out of them"));  // cn:确认后先生成数据点，再由点向上下长出误差棒
        texts.insert(QStringLiteral("step3"), tr("Adjust cap width, colour and whether both sides are drawn"));  // cn:在设置里调整帽宽、颜色以及是否上下对称
        texts.insert(QStringLiteral("footer"), tr("Figure > Add Plot · Needs three columns (X, Y and the +/- half-length of the error); the error "
            "column is a single radius, not an absolute upper bound."));  // cn:入口：绘图 › 添加绘图 · 需要三列（X、Y 与误差列的 ± 半长）；误差列给的是单侧半长，不是上下界。
        return texts;
    });

    // 绘图 › 添加绘图：分布图（直方图）
    manager.registerTexts(QString::fromUtf8(UiNames::Action::ChartAddHistogramBar), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("Add Histogram"));  // cn:分布图
        texts.insert(QStringLiteral("summary"), tr("Bin one numeric column into intervals and count how many values fall into each bin, so the shape of "
            "the distribution — symmetric, skewed, one peak or two — becomes visible before any fitting."));  // cn:把一列数值按区间分箱、统计每箱的个数：分布形状（对称、偏斜、单峰还是双峰）在建模拟合之前就能看清楚。
        texts.insert(QStringLiteral("step1"), tr("Pick one numeric column as the data series"));  // cn:选一列数值作为数据序列
        texts.insert(QStringLiteral("step2"), tr("Set the bin count, or keep the automatic one"));  // cn:设置分箱数量（也可保留自动值）
        texts.insert(QStringLiteral("step3"), tr("Confirm, then switch Y between count and density"));  // cn:确认后用 Y 轴方案在计数与密度之间切换
        texts.insert(QStringLiteral("footer"), tr("Figure > Add Plot · Only one numeric column is needed; a larger bin count shows detail, a smaller "
            "one shows the overall shape."));  // cn:入口：绘图 › 添加绘图 · 只需要一列数值；分箱多则细节多，分箱少则整体轮廓清楚。
        return texts;
    });

    // 绘图 › 添加绘图：多重柱状图
    manager.registerTexts(QString::fromUtf8(UiNames::Action::ChartAddMultiBar), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("Add MultiBar"));  // cn:多重柱状图
        texts.insert(QStringLiteral("summary"), tr("Group several numeric series inside each category, so one category can be compared across series: "
            "the bars stand side by side and their heights are not stacked into one total."));  // cn:在每个类别里并排放多根柱子：同一个类别可以横向比较不同序列的高低，也就是分组柱状图，柱高不做累加。
        texts.insert(QStringLiteral("step1"), tr("Put one category column on X"));  // cn:把类别列放到 X
        texts.insert(QStringLiteral("step2"), tr("Drag several numeric columns into Y; each becomes one bar in every group"));  // cn:把多列数值拖进 Y，每一列在每个类别里成为一根柱子
        texts.insert(QStringLiteral("step3"), tr("Confirm and read each group left to right"));  // cn:确认后按组从左到右并排比较
        texts.insert(QStringLiteral("footer"), tr("Figure > Add Plot · Needs one category column plus two or more numeric columns; more than three or "
            "four series per group gets hard to read."));  // cn:入口：绘图 › 添加绘图 · 需要一列类别加两列以上数值；每组超过三四根柱子就会拥挤难读。
        return texts;
    });

    // 绘图 › 添加绘图：散点图
    manager.registerTexts(QString::fromUtf8(UiNames::Action::ChartAddScatter2D), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("Add Scatter"));  // cn:散点图
        texts.insert(QStringLiteral("summary"), tr("Draw each row as one dot on a plane, so the relationship between two numeric columns shows up as a "
            "cloud — correlation, clusters and outliers all read at once."));  // cn:把每一行画成一个点：两列数值之间的关系变成一片点云，相关性、聚集与离群点一眼就能看出来。
        texts.insert(QStringLiteral("step1"), tr("Click this button and choose the data source"));  // cn:点击本按钮，选择数据来源
        texts.insert(QStringLiteral("step2"), tr("Map two numeric columns to X and Y"));  // cn:把两列数值分别指定为 X 与 Y
        texts.insert(QStringLiteral("step3"), tr("Confirm to generate; more points make the correlation clearer"));  // cn:确认后生成点云；点越多，相关关系越清楚
        texts.insert(QStringLiteral("footer"), tr("Figure > Add Plot · Needs two numeric columns; unlike a curve, points are not connected, so the "
            "order of rows does not matter."));  // cn:入口：绘图 › 添加绘图 · 需要两列数值；与折线不同，点与点之间不连线，因此行序不影响结果。
        return texts;
    });

    // 绘图 › 添加绘图：向量场图
    manager.registerTexts(QString::fromUtf8(UiNames::Action::ChartAddVectorfield), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("Add Vector Field"));  // cn:向量场图
        texts.insert(QStringLiteral("summary"), tr("Draw one arrow per grid point, with direction and length encoding the local vector, so flow patterns "
            "— heading, magnitude, circulation and sources — become visible at a glance."));  // cn:在每个网格点上画一根箭头，方向与长度表示该处的向量：流场的走向、强弱、旋转与源汇一眼可见。
        texts.insert(QStringLiteral("step1"), tr("Map four columns to X, Y, U and V"));  // cn:把四列分别指定为 X、Y、U、V
        texts.insert(QStringLiteral("step2"), tr("Choose arrow density and scale so neighbours do not overlap"));  // cn:选择箭头密度与缩放倍数，避免相邻箭头互相压住
        texts.insert(QStringLiteral("step3"), tr("Confirm and read direction first, then relative length"));  // cn:确认后先看方向，再看相对长度
        texts.insert(QStringLiteral("footer"), tr("Figure > Add Plot · Needs four numeric columns; U and V are the x and y components of the vector, "
            "not the endpoint coordinates."));  // cn:入口：绘图 › 添加绘图 · 需要四列数值；U、V 是向量在 x/y 方向的分量，不是箭头的终点坐标。
        return texts;
    });


    // ===== 绘图 › 统计绘图 =====

    // 绘图 › 统计绘图：统计柱状（类别聚合 + 置信区间须）
    manager.registerTexts(QString::fromUtf8(UiNames::Action::StatsBarplot), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("Barplot"));  // cn:柱状图
        texts.insert(QStringLiteral("summary"), tr("Compares categories: each bar is the aggregate of a numeric column inside one category (mean by "
            "default), with an optional confidence interval on the bar top, so group differences can be read "
            "against their uncertainty."));  // cn:回答「各类别之间差多少」：每根柱是某个类别内数值列的聚合值（默认均值），可在柱顶加置信区间，把组间差异和不确定性放在一起看。
        texts.insert(QStringLiteral("note"), tr("How to read it: bar height is the chosen estimator of that category (mean/median/sum/std/count...), "
            "bar width carries no meaning, and the vertical whisker on the bar top is the confidence interval of "
            "that estimate - not the raw spread; overlapping whiskers mean the difference is weak."));  // cn:柱高=该类别选定的聚合量（均值/中位数/求和/标准差/计数…），柱宽没有含义；柱顶的竖须是该估计值的置信区间，不是原始数据的波动范围，两柱的须重叠说明差异不明显。
        texts.insert(QStringLiteral("step1"), tr("Open Figure > Stats Plot and click Barplot"));  // cn:在「统计绘图」面板点「柱状图」
        texts.insert(QStringLiteral("step2"), tr("Pick the X axis, a category column"));  // cn:「X 轴」选一列类别列
        texts.insert(QStringLiteral("step3"), tr("Pick the Y axis numeric column, or leave it empty for a count plot"));  // cn:「Y 轴」选数值列，留空则画计数图
        texts.insert(QStringLiteral("step4"), tr("Choose the estimator, for example mean or median"));  // cn:选聚合估计量，例如均值或中位数
        texts.insert(QStringLiteral("step5"), tr("Set a confidence level (68/95/99) to add error whiskers"));  // cn:需要误差须时设置信区间（68/95/99）
        texts.insert(QStringLiteral("step6"), tr("Confirm to draw it on the current chart"));  // cn:确定后把图加到当前图表
        texts.insert(QStringLiteral("footer"), tr("Figure > Stats Plot (Statistics Chart Guide). The X column may be text; leaving the Y column empty "
            "draws a count plot."));  // cn:入口：绘图 › 统计绘图（「统计图表向导」）· X 列可为文本列；Y 轴留空即按计数出图
        return texts;
    });

    // 绘图 › 统计绘图：箱线图（四分位 + 中位数 + 离群点）
    manager.registerTexts(QString::fromUtf8(UiNames::Action::StatsBoxplot), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("Boxplot"));  // cn:箱线图
        texts.insert(QStringLiteral("summary"), tr("Compresses a numeric column into five numbers - median, quartiles and the whisker ends - so the "
            "level, the spread and the outliers of different columns or groups can be compared in a very small "
            "space."));  // cn:把一列数值压缩成几个关键统计量（中位数、四分位、须端），在很小的空间里比较不同列或不同组的水平、离散程度和离群点。
        texts.insert(QStringLiteral("note"), tr("How to read it: the box spans Q1 to Q3 (the middle 50% of rows), the line inside is the median, the "
            "whiskers reach the most extreme non-outlier value within 1.5 x IQR, and dots beyond the whiskers are "
            "outliers; a taller box means a wider spread."));  // cn:箱体上下边=Q3 与 Q1（中间 50% 的行），箱内横线=中位数，须端=1.5×IQR 范围内最远的非离群值，须外的点=离群点；箱体越高说明数据越分散。
        texts.insert(QStringLiteral("step1"), tr("Open Figure > Stats Plot and click Boxplot"));  // cn:在「统计绘图」面板点「箱线图」
        texts.insert(QStringLiteral("step2"), tr("In Data, pick one or more numeric columns: one box per column"));  // cn:「数据」里选一列或多列数值：一列一箱
        texts.insert(QStringLiteral("step3"), tr("Tick Hue to split each column by a category column"));  // cn:勾「分组列」按类别拆分，每组一箱
        texts.insert(QStringLiteral("step4"), tr("Adjust the whisker multiplier to change outlier detection"));  // cn:调「须线倍数」改变离群点的判定范围
        texts.insert(QStringLiteral("step5"), tr("Confirm to draw it on the current chart"));  // cn:确定后把图加到当前图表
        texts.insert(QStringLiteral("footer"), tr("Figure > Stats Plot (Statistics Chart Guide). Needs at least one numeric column, and multiple "
            "columns must come from the same data table."));  // cn:入口：绘图 › 统计绘图（「统计图表向导」）· 需要至少一列数值；多列必须来自同一数据表
        return texts;
    });

    // 绘图 › 统计绘图：经验累积分布（单调阶梯曲线）
    manager.registerTexts(QString::fromUtf8(UiNames::Action::StatsECDFplot), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("ECDF"));  // cn:经验累积分布
        texts.insert(QStringLiteral("summary"), tr("Answers what share of rows fall at or below a value: the curve rises by one step per sorted data "
            "point, so percentiles can be read directly and two distributions compared without choosing any bin "
            "width."));  // cn:回答「有多少比例的行不超过某个值」：曲线按排序后的样本逐个抬阶，可以直接读出任意分位点，而且不用选分箱宽度就能比较两组分布。
        texts.insert(QStringLiteral("note"), tr("How to read it: each riser is one data point, the height at any X is the fraction of rows whose "
            "value is at most X, so a steep section means values are dense there and the X where the curve "
            "crosses 0.5 is the median."));  // cn:每一级台阶=一个样本，纵轴在某个 X 处的取值=不超过它的行所占比例，所以曲线陡的区段说明数据密集，纵轴到 0.5 的位置就是中位数。
        texts.insert(QStringLiteral("step1"), tr("Open Figure > Stats Plot and click ECDF"));  // cn:在「统计绘图」面板点「ECDF」
        texts.insert(QStringLiteral("step2"), tr("In Data, pick the data table and one numeric column"));  // cn:「数据」里选数据表与一列数值
        texts.insert(QStringLiteral("step3"), tr("Choose the statistic: proportion of rows, or raw count"));  // cn:选统计量：行数比例或原始计数
        texts.insert(QStringLiteral("step4"), tr("Tick Complementary CDF to draw 1 - CDF, a falling curve"));  // cn:需要 1-CDF 时勾「互补 CDF」，曲线改为递减
        texts.insert(QStringLiteral("step5"), tr("Confirm to draw it on the current chart"));  // cn:确定后把图加到当前图表
        texts.insert(QStringLiteral("footer"), tr("Figure > Stats Plot (Statistics Chart Guide). Needs one numeric column; the Hue column is not split "
            "for this plot yet."));  // cn:入口：绘图 › 统计绘图（「统计图表向导」）· 需要一列数值；分组列对本图暂不生效
        return texts;
    });

    // 绘图 › 统计绘图：热力图（矩阵数值 → 颜色）
    manager.registerTexts(QString::fromUtf8(UiNames::Action::StatsHeatmap), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("Heatmap"));  // cn:热力图
        texts.insert(QStringLiteral("summary"), tr("Answers how a value changes across two categories: rows and columns are two category columns and "
            "every cell is the aggregated value of a third column, so the pattern across many combinations shows "
            "up as a colour map."));  // cn:回答「两个类别交叉之后数值怎么变」：行和列是两个类别列，每格是第三列的聚合值，一眼就能看出各种交叉组合之间的强弱格局。
        texts.insert(QStringLiteral("note"), tr("How to read it: one cell is the aggregation of one row x column combination (mean by default, count "
            "when no value column is chosen); colour maps that value through the chosen colour map over "
            "vmin..vmax, so equal colours mean equal values, and row or column standardisation rescales before "
            "colouring."));  // cn:一格=一个「行类别×列类别」组合的聚合值（默认均值，不选值列时为计数）；颜色按所选色图在 vmin~vmax 之间映射数值，同色即同值；行/列标准化会先按行或列重新缩放再上色。
        texts.insert(QStringLiteral("step1"), tr("Open Figure > Stats Plot and click Heatmap"));  // cn:在「统计绘图」面板点「热力图」
        texts.insert(QStringLiteral("step2"), tr("Pick the X column and the Y column; both are category columns"));  // cn:选 X 轴列与 Y 轴列（两个类别列）
        texts.insert(QStringLiteral("step3"), tr("Tick the value column to aggregate a numeric column"));  // cn:勾「值列」选一列数值列参与聚合
        texts.insert(QStringLiteral("step4"), tr("Choose the aggregation function and the colour map"));  // cn:选聚合函数与色图（viridis / plasma …）
        texts.insert(QStringLiteral("step5"), tr("Set vmin and vmax to fix the colour range, or keep 0 for auto"));  // cn:设 vmin/vmax 固定色标范围，填 0 表示自动
        texts.insert(QStringLiteral("step6"), tr("Confirm to draw it on the current chart"));  // cn:确定后把图加到当前图表
        texts.insert(QStringLiteral("footer"), tr("Figure > Stats Plot (Statistics Chart Guide). The two axis columns decide the matrix size; with no "
            "value column the cells are counts."));  // cn:入口：绘图 › 统计绘图（「统计图表向导」）· 两个轴列决定矩阵大小；不选值列时按计数着色
        return texts;
    });

    // 绘图 › 统计绘图：直方图（可叠加核密度曲线）
    manager.registerTexts(QString::fromUtf8(UiNames::Action::StatsHistplot), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("Histplot"));  // cn:直方图
        texts.insert(QStringLiteral("summary"), tr("Answers where one numeric column's values pile up: it splits the value range into equal-width bins "
            "and draws how many rows fall into each bin, so peaks, skew and empty gaps in the distribution become "
            "visible at a glance."));  // cn:回答「这一列数值都挤在哪些区间」：把取值范围切成等宽的分箱，统计每箱落入的行数并画成柱，峰值、偏斜和空缺一眼可见。
        texts.insert(QStringLiteral("note"), tr("How to read it: bin width is one value interval, bar height is the count inside that bin (switch the "
            "Y-axis statistic to density/percent to change what height means), so tall bars mean data are dense "
            "there; the overlaid smooth curve is the kernel density estimate of the same column."));  // cn:柱宽=一个分箱的取值区间，柱高=该箱内的行数（Y 轴统计量可换成密度/百分比，柱高含义随之改变）；柱高的区间说明数据密集，叠加的平滑曲线是同一列的核密度估计。
        texts.insert(QStringLiteral("step1"), tr("Open Figure > Stats Plot and click Histplot"));  // cn:在「绘图 › 统计绘图」面板点「直方图」
        texts.insert(QStringLiteral("step2"), tr("In Data, pick the data table and one numeric column"));  // cn:「数据」里选数据表与一列数值
        texts.insert(QStringLiteral("step3"), tr("Tick Hue to split rows into groups that share one set of bins"));  // cn:勾选「分组列」按类别拆分，各组共用一套分箱
        texts.insert(QStringLiteral("step4"), tr("Set the bin count or bin width, plus the Y-axis statistic"));  // cn:设置分箱数量或箱宽，以及 Y 轴统计量
        texts.insert(QStringLiteral("step5"), tr("Tick Overlay KDE curve to add a smooth density line"));  // cn:勾选「叠加 KDE 曲线」再加一条平滑密度线
        texts.insert(QStringLiteral("step6"), tr("Confirm to draw it on the current chart"));  // cn:确定后把图加到当前图表
        texts.insert(QStringLiteral("footer"), tr("Figure > Stats Plot; confirm in the Statistics Chart Guide and the plot lands on the current chart. "
            "Needs at least one numeric column; grouping accepts a category column only."));  // cn:入口：绘图 › 统计绘图，在「统计图表向导」里确认后画到当前图表 · 需要至少一列数值，分组列只认类别列
        return texts;
    });

    // 绘图 › 统计绘图：一维核密度（平滑概率密度曲线）
    manager.registerTexts(QString::fromUtf8(UiNames::Action::StatsKdeplot1d), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("KDE 1D"));  // cn:一维核密度
        texts.insert(QStringLiteral("summary"), tr("Draws the smoothed probability density of one numeric column as a single curve, so the overall shape "
            "of the distribution - how many peaks, how long the tails - stays readable even when samples are few "
            "or noisy."));  // cn:把一列数值的概率密度画成一条平滑曲线，即使样本不多或有噪声，也能看清分布的整体形状（有几个峰、尾巴有多长）。
        texts.insert(QStringLiteral("note"), tr("How to read it: the curve height is a density, not a count, and the area under the curve totals 1, "
            "so compare shapes rather than heights between columns; a larger bandwidth gives a flatter, smoother "
            "curve, a smaller one exposes small bumps."));  // cn:曲线高度是概率密度而不是计数，曲线下总面积为 1，所以不同列之间比形状而不是比高低；带宽越大曲线越平滑、峰越少，带宽越小越容易露出小凸起。
        texts.insert(QStringLiteral("step1"), tr("Open Figure > Stats Plot and click KDE 1D"));  // cn:在「统计绘图」面板点「一维核密度」
        texts.insert(QStringLiteral("step2"), tr("In Data, pick the data table and one numeric column"));  // cn:「数据」里选数据表与一列数值
        texts.insert(QStringLiteral("step3"), tr("Choose the bandwidth method (scott / silverman) or a custom value"));  // cn:选带宽方法（scott/silverman）或自定义带宽
        texts.insert(QStringLiteral("step4"), tr("Optionally fill the area under the curve, or integrate it"));  // cn:需要时勾「填充曲线下方面积」或「累积分布」
        texts.insert(QStringLiteral("step5"), tr("Confirm to draw it on the current chart"));  // cn:确定后把图加到当前图表
        texts.insert(QStringLiteral("footer"), tr("Figure > Stats Plot (Statistics Chart Guide). Needs at least 2 valid numeric values; the Hue column "
            "is not split for this plot yet."));  // cn:入口：绘图 › 统计绘图（「统计图表向导」）· 需要至少 2 个有效数值；分组列对本图暂不生效
        return texts;
    });

    // 绘图 › 统计绘图：二维核密度（密度填色 + 等高线）
    manager.registerTexts(QString::fromUtf8(UiNames::Action::StatsKdeplot2d), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("KDE 2D"));  // cn:二维核密度
        texts.insert(QStringLiteral("summary"), tr("Shows the joint distribution of two numeric columns: instead of a cloud of dots it estimates a 2-D "
            "density surface, so you can see where the two variables concentrate together and whether the data "
            "has one centre or several."));  // cn:回答「两列数值一起看时数据都聚在哪里」：用二维密度面代替散点云，能看出两个变量共同的高密度区域，也能看出数据只有一个中心还是多个中心。
        texts.insert(QStringLiteral("note"), tr("How to read it: colour depth is the joint density (same colour = same density, warmer/darker = more "
            "rows there), and each contour ring encloses one density level, so the innermost ring is the tightest "
            "concentration; cells below the threshold are left unpainted."));  // cn:颜色深浅=联合密度高低（同色即同密度，越暖越深表示那一带行越多）；每一圈等高线闭合出一条等密度边界，最内圈就是最集中的区域；低于密度阈值的格子不着色。
        texts.insert(QStringLiteral("step1"), tr("Open Figure > Stats Plot and click KDE 2D"));  // cn:在「统计绘图」面板点「二维核密度」
        texts.insert(QStringLiteral("step2"), tr("Pick the X column and the Y column, both numeric"));  // cn:选 X 轴列与 Y 轴列（都要数值列）
        texts.insert(QStringLiteral("step3"), tr("Set bandwidth and grid size; a finer grid looks smoother"));  // cn:设带宽与网格分辨率，网格越细图像越平滑
        texts.insert(QStringLiteral("step4"), tr("Tick Fill contours to overlay contour rings"));  // cn:勾「填充等高线」叠加一圈圈等高线
        texts.insert(QStringLiteral("step5"), tr("Tune contour levels and the density threshold"));  // cn:调整等高线级数与密度阈值
        texts.insert(QStringLiteral("step6"), tr("Confirm to draw it on the current chart"));  // cn:确定后把图加到当前图表
        texts.insert(QStringLiteral("footer"), tr("Figure > Stats Plot (Statistics Chart Guide). Needs two numeric columns with at least 2 valid rows; "
            "colours are mapped from density automatically."));  // cn:入口：绘图 › 统计绘图（「统计图表向导」）· 需要两列数值且有效点不少于 2 个；颜色按密度自动映射
        return texts;
    });

    // 绘图 › 统计绘图：回归图（拟合线 + 置信带）
    manager.registerTexts(QString::fromUtf8(UiNames::Action::StatsRegplot), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("Regplot"));  // cn:回归图
        texts.insert(QStringLiteral("summary"), tr("Fits a trend to two numeric columns and draws it over the scatter: the line is the fitted "
            "relationship and the shaded band shows how uncertain that fit is along the X range."));  // cn:回答「这两列之间是什么走势、这个走势有多可靠」：在散点之上拟合一条趋势线，并用阴影带标出拟合本身的不确定程度。
        texts.insert(QStringLiteral("note"), tr("How to read it: each dot is one row, the solid line is the polynomial fit (order 1 is a straight "
            "line, higher orders curve), and the shaded band is the bootstrap confidence interval of the fit - at "
            "a given X the real trend lies inside the band at the chosen confidence."));  // cn:每个点=一行数据，实线=多项式拟合（阶数 1 是直线，阶数越高越弯）；阴影带是 bootstrap 置信区间，同一 X 处真实走势以选定置信水平落在带内，两端变宽说明那里的拟合最不可靠。
        texts.insert(QStringLiteral("step1"), tr("Open Figure > Stats Plot and click Regplot"));  // cn:在「统计绘图」面板点「回归图」
        texts.insert(QStringLiteral("step2"), tr("Pick the X column (independent) and the Y column (dependent)"));  // cn:选 X 轴（自变量）与 Y 轴（因变量）
        texts.insert(QStringLiteral("step3"), tr("Set the polynomial order: 1 draws a straight line"));  // cn:设「多项式阶数」，填 1 即画直线
        texts.insert(QStringLiteral("step4"), tr("Choose a confidence level (68/95/99) or None to hide the band"));  // cn:选置信区间（68/95/99），选「无」则不画带
        texts.insert(QStringLiteral("step5"), tr("Confirm to draw it on the current chart"));  // cn:确定后把图加到当前图表
        texts.insert(QStringLiteral("footer"), tr("Figure > Stats Plot (Statistics Chart Guide). Needs two numeric columns with at least 2 valid "
            "points; the fitted line is drawn only over the X data range."));  // cn:入口：绘图 › 统计绘图（「统计图表向导」）· 需要两列数值且有效点不少于 2 个；拟合线只画在 X 数据范围内
        return texts;
    });

    // 绘图 › 统计绘图：统计散点（分组着色）
    manager.registerTexts(QString::fromUtf8(UiNames::Action::StatsScatterplot), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("Scatter"));  // cn:散点图
        texts.insert(QStringLiteral("summary"), tr("Plots every row as one dot from two numeric columns, so the relationship between the two variables - "
            "trend, clusters, gaps, outliers - can be judged before any model is fitted."));  // cn:把每一行画成一个点（X、Y 各取一列数值），在拟合任何模型之前，先看清两个变量之间有没有趋势、有没有分群或断层。
        texts.insert(QStringLiteral("note"), tr("How to read it: each dot is one row of the source data with no aggregation, its horizontal position "
            "is the X value and the vertical position the Y value; grouping colours rows by a category column, "
            "and a cloud leaning up-right means both columns rise together."));  // cn:每个点=源数据的一行（不做聚合），横向位置=X 列的值，纵向位置=Y 列的值；按分组列着色后同色点属于同一类别，点云向右上倾斜说明两列同增。
        texts.insert(QStringLiteral("step1"), tr("Open Figure > Stats Plot and click Scatter"));  // cn:在「统计绘图」面板点「散点图」
        texts.insert(QStringLiteral("step2"), tr("Pick the X column and the Y column"));  // cn:选 X 轴列与 Y 轴列
        texts.insert(QStringLiteral("step3"), tr("Tick Hue to colour points by a category column"));  // cn:勾「分组列」按类别给点分色
        texts.insert(QStringLiteral("step4"), tr("Confirm to draw it on the current chart"));  // cn:确定后把图加到当前图表
        texts.insert(QStringLiteral("footer"), tr("Figure > Stats Plot (Statistics Chart Guide). Needs two numeric columns; with many rows the dots "
            "overlap heavily, so sample the data first."));  // cn:入口：绘图 › 统计绘图（「统计图表向导」）· 需要两列数值；行数很多时点会重叠，可先抽样
        return texts;
    });


    // ===== 绘图操作 › 绘图样式 =====

    // 绘图操作 › 绘图样式：禁止水平缩放
    manager.registerTexts(QString::fromUtf8(UiNames::Action::ChartDisableZoomX), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("Disable X Zoom"));  // cn:禁止水平缩放
        texts.insert(QStringLiteral("summary"), tr("Lock the horizontal scale: wheel zoom and zoom gestures only stretch or shrink the Y axis, while the "
            "range of X stays where it is."));  // cn:锁住横向刻度：勾选后滚轮缩放与放大/缩小只改变纵向范围，X 轴显示区段保持不变，看趋势时不会把横轴拉跑。
        texts.insert(QStringLiteral("note"), tr("Handy for comparing amplitudes and reading a single X window steadily; untick to zoom both "
            "directions again."));  // cn:适合比较不同曲线幅度、或需要固定 X 区段细看时；取消勾选恢复双向缩放。
        texts.insert(QStringLiteral("step1"), tr("Tick this button (it is the X half of the zoom lock)"));  // cn:勾选本按钮（缩放锁定里的 X 方向）
        texts.insert(QStringLiteral("step2"), tr("Scroll or zoom on the plot — only the vertical range changes"));  // cn:在图上滚轮缩放，只有纵向范围变化
        texts.insert(QStringLiteral("footer"), tr("Chart Setting · The wheel and zoom in/out then only change the other direction; the check state is "
            "per subplot."));  // cn:入口：图表设置 · 勾选后滚轮与放大/缩小只改变另一个方向；勾选状态按子图记录。
        return texts;
    });

    // 绘图操作 › 绘图样式：禁止垂直缩放
    manager.registerTexts(QString::fromUtf8(UiNames::Action::ChartDisableZoomY), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("Disable Y Zoom"));  // cn:禁止垂直缩放
        texts.insert(QStringLiteral("summary"), tr("Lock the vertical scale: zooming then only stretches or shrinks the X axis, so the Y range (and the "
            "amplitude comparison) stays fixed."));  // cn:锁住纵向刻度：勾选后缩放只改变横向范围，Y 轴显示区段保持不变，曲线幅度之间可以直接比较。
        texts.insert(QStringLiteral("note"), tr("Use it when amplitude must not be exaggerated by zooming; untick to zoom both directions again."));  // cn:适合不希望缩放把幅度放大的场景；取消勾选恢复双向缩放。
        texts.insert(QStringLiteral("step1"), tr("Tick this button (it is the Y half of the zoom lock)"));  // cn:勾选本按钮（缩放锁定里的 Y 方向）
        texts.insert(QStringLiteral("step2"), tr("Scroll or zoom on the plot — only the horizontal range changes"));  // cn:在图上滚轮缩放，只有横向范围变化
        texts.insert(QStringLiteral("footer"), tr("Chart Style > Chart Settings · Needs Pan/Zoom enabled on the chart; the check state is per subplot."));  // cn:入口：绘图样式 › 图表设置 · 需先启用图表缩放；勾选状态按子图记录。
        return texts;
    });

    // 绘图操作 › 绘图样式：十字标记（十字拾取）
    manager.registerTexts(QString::fromUtf8(UiNames::Action::ChartEnablePickerCross), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("Cross"));  // cn:十字标记
        texts.insert(QStringLiteral("summary"), tr("Show a horizontal and a vertical line that follow the pointer across the plot; the crossing shows "
            "the pointer's X/Y position on the current axes."));  // cn:打开十字拾取：绘图区出现一条水平、一条垂直的虚线，跟着鼠标移动，交汇处显示当前指针在坐标轴上的 X/Y 位置，方便对齐读数。
        texts.insert(QStringLiteral("step1"), tr("Tick this button to turn the crosshair on"));  // cn:勾选本按钮开启十字标记
        texts.insert(QStringLiteral("step2"), tr("Move the mouse across the plot"));  // cn:在绘图区移动鼠标
        texts.insert(QStringLiteral("step3"), tr("The crosshair and the X/Y read-out follow the pointer"));  // cn:十字线与 X/Y 读数跟随光标
        texts.insert(QStringLiteral("footer"), tr("Chart Setting · The read-out is the pointer position, not the value of a curve; it is a the data, "
            "and can be turned off the same way."));  // cn:入口：图表设置 · 读数是指针在坐标轴上的位置（不是某条曲线的值），只用于读值、不改数据；再次点击关闭。
        return texts;
    });

    // 绘图操作 › 绘图样式：应用到所有绘图
    manager.registerTexts(QString::fromUtf8(UiNames::Action::FigureSettingApplyAllChart), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("Apply All Charts"));  // cn:应用到所有绘图
        texts.insert(QStringLiteral("summary"), tr("Turn one switch instead of editing every subplot: while it is on, style and plot changes made on the "
            "current subplot are applied to every subplot of the figure."));  // cn:改一次就能套用到整张图：勾选后，在当前子图上做的样式与绘图设置会同步应用到这个绘图窗口里的所有子图，不用逐个子图重复设置。
        texts.insert(QStringLiteral("note"), tr("Use it when several subplots must stay visually consistent; untick it to style one subplot alone "
            "again."));  // cn:入口：图表设置 · 这是全局开关，对所有绘图窗口生效，切换绘图窗口后勾选状态保持不变。
        texts.insert(QStringLiteral("step1"), tr("Tick this button in the figure toolbar"));  // cn:在绘图窗口工具栏勾选本按钮
        texts.insert(QStringLiteral("step2"), tr("Change grid, axis, line style or legend on one subplot"));  // cn:在任意一个子图上修改网格、坐标轴、线型或图例
        texts.insert(QStringLiteral("step3"), tr("Every other subplot updates at the same time"));  // cn:其余子图同时跟着变化
        texts.insert(QStringLiteral("footer"), tr("Chart Setting · A global switch: it applies to every figure and stays on when you switch figure "
            "windows."));  // cn:入口：绘图样式 › 图表设置 · 只作用于当前绘图窗口内的子图，开关状态随窗口保留。
        return texts;
    });

    // 绘图操作 › 绘图样式：联动拾取
    manager.registerTexts(QString::fromUtf8(UiNames::Action::LinkAllPicker), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("Link All Picker"));  // cn:联动拾取
        texts.insert(QStringLiteral("summary"), tr("Make all subplots of the figure share one picker: the vertical picking line and its read-out move "
            "together, so the same X position is compared across subplots."));  // cn:让同一绘图窗口里的所有子图共用一个拾取线：在一个子图上移动拾取位置，其余子图的竖直线与读数同步移动，方便逐点比较同一横坐标下的多条曲线。
        texts.insert(QStringLiteral("note"), tr("Typical use: stacked curves or multi-panel figures where one X position must be read across panels."));  // cn:典型场景：上下叠放或多面板图，需要在同一横坐标处横向比较各面板的读数。
        texts.insert(QStringLiteral("step1"), tr("Turn picking on for the subplots you want to compare"));  // cn:先为要对比的子图开启拾取
        texts.insert(QStringLiteral("step2"), tr("Tick this button to link them together"));  // cn:勾选本按钮把各子图联动起来
        texts.insert(QStringLiteral("step3"), tr("Move the pointer in any subplot — all of them follow"));  // cn:在任意子图里移动光标，各子图同步跟随
        texts.insert(QStringLiteral("footer"), tr("Chart Setting · Works within the current figure window; subplots must have picking enabled to show "
            "the linked line."));  // cn:入口：绘图样式 › 图表设置 · 联动范围限于当前绘图窗口；子图需先开启拾取才会显示联动线。
        return texts;
    });


    // ===== 表格操作 =====

    // 表格操作 › 类型与格式：转换为日期类型
    manager.registerTexts(QString::fromUtf8(UiNames::Action::CastToDatetime), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("To Datetime"));  // cn:转换为日期类型
        texts.insert(QStringLiteral("summary"), tr("Parse the current column into datetime values so dates sort correctly and feed time-based charts."));  // cn:把当前列按日期时间解析，识别常见日期写法并转成日期类型，之后按时间排序、取年月日或画时间序列图都正常。
        texts.insert(QStringLiteral("step1"), tr("Select the column that holds dates as text"));  // cn:选中写着日期的文本列
        texts.insert(QStringLiteral("step2"), tr("Click To Datetime to parse the column"));  // cn:点击转换为日期类型进行解析
        texts.insert(QStringLiteral("step3"), tr("Fix the writing style where a date was not recognised"));  // cn:个别日期没识别时检查写法或显示格式
        texts.insert(QStringLiteral("footer"), tr("Table Operations > Type & Format · Unparseable values become NaT; undo with Ctrl+Z."));  // cn:入口：表格操作 › 类型与格式 · 解析不了的写法会变成 NaT（空日期），转换前先统一日期格式；操作写入撤销栈，Ctrl+Z 可撤销。
        return texts;
    });

    // 表格操作 › 类型与格式：转换为数值类型
    manager.registerTexts(QString::fromUtf8(UiNames::Action::CastToNum), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("To Numeric"));  // cn:转换为数值类型
        texts.insert(QStringLiteral("summary"), tr("Convert the current column to a numeric type so the values can be sorted, summed and plotted as "
            "numbers."));  // cn:把当前列转成数值类型，可解析的数字变成真正的数字（右对齐显示），之后才能求和、排序和绘图。
        texts.insert(QStringLiteral("note"), tr("Values that cannot be parsed become nan."));  // cn:解析失败的值会变成空值（nan）。
        texts.insert(QStringLiteral("step1"), tr("Select the column that holds numbers stored as text"));  // cn:选中存着“数字文本”的那一列
        texts.insert(QStringLiteral("step2"), tr("Click To Numeric to convert the whole column"));  // cn:点击转换为数值类型
        texts.insert(QStringLiteral("step3"), tr("Check the few cells that turned into nan"));  // cn:检查转成空值的个别单元格
        texts.insert(QStringLiteral("footer"), tr("Table Operations > Type & Format · Undo with Ctrl+Z; the Type selector does the same."));  // cn:入口：表格操作 › 类型与格式 · 转换写入撤销栈，Ctrl+Z 可撤销；面板左侧的「类型」下拉框也能直接选 numpy 数值类型。
        return texts;
    });

    // 表格操作 › 类型与格式：转换为字符串类型
    manager.registerTexts(QString::fromUtf8(UiNames::Action::CastToString), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("To String"));  // cn:转换为字符串类型
        texts.insert(QStringLiteral("summary"), tr("Convert the current column to text so every value keeps its original spelling, digits and leading "
            "zeros."));  // cn:把当前列转成字符串类型，每个值按原样保留成文本（左对齐显示），前导零、单位和特殊写法都不会再被当成数字改写。
        texts.insert(QStringLiteral("step1"), tr("Select the column to keep as text"));  // cn:选中要以文本保存的那一列
        texts.insert(QStringLiteral("step2"), tr("Click To String to convert the whole column"));  // cn:点击转换为字符串类型
        texts.insert(QStringLiteral("step3"), tr("Use it as a label column in group-by or merge"));  // cn:把它当标签列用于分组、合并
        texts.insert(QStringLiteral("footer"), tr("Table Operations > Type & Format · Undo with Ctrl+Z; numbers become left-aligned text."));  // cn:入口：表格操作 › 类型与格式 · 转换后列内容变为左对齐文本，数字运算不再生效；操作写入撤销栈，Ctrl+Z 可撤销。
        return texts;
    });

    // 表格操作 › 视图：单元格大小
    manager.registerTexts(QString::fromUtf8(UiNames::Action::CellSize), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("Cell Size"));  // cn:单元格大小
        texts.insert(QStringLiteral("summary"), tr("Auto-fit the current column to its content, or set an exact column width or row height."));  // cn:让列宽自动适应内容长度，把被截断的列撑开到刚好放得下；下拉箭头里还能精确填写列宽和行高。
        texts.insert(QStringLiteral("step1"), tr("Click the column that looks too narrow or too wide"));  // cn:点击需要调整的那一列
        texts.insert(QStringLiteral("step2"), tr("Click Cell Size to auto-fit the width"));  // cn:点击单元格大小，列宽自动适应内容
        texts.insert(QStringLiteral("step3"), tr("Open the drop-down to set an exact width or row height"));  // cn:需要精确值时展开下拉菜单填写数值
        texts.insert(QStringLiteral("footer"), tr("Table Operations > View · Auto-fit is per column; width and row height live in the drop-down."));  // cn:入口：表格操作 › 视图 · 按钮主体是列宽自适应，只作用于当前列；下拉箭头里有「设置列宽」「设置行高」，可以填具体像素值。
        return texts;
    });

    // 表格操作 › 行与列：列转索引
    manager.registerTexts(QString::fromUtf8(UiNames::Action::ChangeToIndex), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("To Index"));  // cn:转换为索引
        texts.insert(QStringLiteral("summary"), tr("Turn the selected column into the table row index so every row is labelled by that column."));  // cn:把选中的这一列转成表格的行索引，行首出现一列标签、原列从数据区移走，之后筛选、排序都以它为行标识。
        texts.insert(QStringLiteral("note"), tr("The column leaves the data area and becomes the row labels."));  // cn:该列会从数据区移到行首，变成行标签。
        texts.insert(QStringLiteral("step1"), tr("Select the column whose values should identify rows"));  // cn:选中要用作行标识的那一列
        texts.insert(QStringLiteral("step2"), tr("Click To Index and watch it move to the row header"));  // cn:点击转换为索引，该列移到行首
        texts.insert(QStringLiteral("step3"), tr("Sort or filter afterwards to see the index follow the rows"));  // cn:之后排序、筛选都按这个索引导航
        texts.insert(QStringLiteral("footer"), tr("Table Operations > Rows & Columns · Undo with Ctrl+Z to get the column back."));  // cn:入口：表格操作 › 行与列 · 索引列固定在行首、不参与列宽调整；转换写入撤销栈，Ctrl+Z 可以把它恢复成普通列。
        return texts;
    });

    // 表格操作 › 编辑：清除本表批注
    manager.registerTexts(QString::fromUtf8(UiNames::Action::ClearNotes), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("Clear All Notes"));  // cn:清除本表批注
        texts.insert(QStringLiteral("summary"), tr("Delete every note in the current table in one go and clear all folded corner markers."));  // cn:一次性清除当前表格里的全部批注，所有折角标记同时消失，适合交付前把草稿备注统一清掉。
        texts.insert(QStringLiteral("note"), tr("Only the current table is affected."));  // cn:只影响当前这一张表。
        texts.insert(QStringLiteral("step1"), tr("Make sure you are on the table to clean up"));  // cn:确认当前操作的是要清理的那张表
        texts.insert(QStringLiteral("step2"), tr("Open the drop-down and choose Clear All Notes"));  // cn:展开下拉菜单，选择清除所有批注
        texts.insert(QStringLiteral("step3"), tr("Confirm; every corner marker disappears"));  // cn:确认后全部折角标记消失
        texts.insert(QStringLiteral("footer"), tr("Table Operations > Edit > Note drop-down · Removes all notes of this table; undo with Ctrl+Z."));  // cn:入口：表格操作 › 编辑 › 批注下拉 · 只清理当前表，其他表的批注不受影响；整次清除写入撤销栈，Ctrl+Z 可撤销。
        return texts;
    });

    // 表格操作 › 列：复制列名
    manager.registerTexts(QString::fromUtf8(UiNames::Action::CopyColumnName), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("Copy Column Name"));  // cn:复制列名
        texts.insert(QStringLiteral("summary"), tr("Copy the current column name to the system clipboard as plain text."));  // cn:把当前列的列名以纯文本复制到系统剪贴板，可以直接粘到公式、计算列或脚本里，省去手抄长列名的麻烦。
        texts.insert(QStringLiteral("step1"), tr("Click the column whose name you need"));  // cn:点击要复制列名的那一列
        texts.insert(QStringLiteral("step2"), tr("Click Copy Column Name to put it on the clipboard"));  // cn:点击复制列名，名字进入剪贴板
        texts.insert(QStringLiteral("step3"), tr("Paste it with Ctrl+V where you need it"));  // cn:在需要的地方用 Ctrl+V 粘贴
        texts.insert(QStringLiteral("footer"), tr("Table Operations > Column (also in the column header menu) · Read-only analysis, changes no data."));  // cn:入口：表格操作 › 列（列标题右键菜单里也有） · 只读操作，不修改表格数据、不占用撤销栈；复制的是列名原文，不含引号。
        return texts;
    });

    // 表格操作 › 编辑：删除批注
    manager.registerTexts(QString::fromUtf8(UiNames::Action::DeleteNote), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("Delete Note"));  // cn:删除批注
        texts.insert(QStringLiteral("summary"), tr("Remove the note from the current cell and clear its folded corner marker."));  // cn:删除当前单元格上的批注，右上角的折角标记一起消失，单元格里的数据保持原样，只去掉备注。
        texts.insert(QStringLiteral("step1"), tr("Select the cell whose note should go"));  // cn:选中要清除批注的单元格
        texts.insert(QStringLiteral("step2"), tr("Open the drop-down and choose Delete Note"));  // cn:展开下拉菜单，选择删除批注
        texts.insert(QStringLiteral("step3"), tr("Confirm; the corner marker disappears"));  // cn:确认后折角标记消失
        texts.insert(QStringLiteral("footer"), tr("Table Operations > Edit > Note drop-down · Undo with Ctrl+Z; it only removes the note."));  // cn:入口：表格操作 › 编辑 › 批注下拉 · 只删批注、不动单元格数据；操作写入撤销栈，Ctrl+Z 可以恢复这条批注。
        return texts;
    });

    // 表格操作 › 编辑：编辑批注
    manager.registerTexts(QString::fromUtf8(UiNames::Action::EditNote), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("Edit Note"));  // cn:编辑批注
        texts.insert(QStringLiteral("summary"), tr("Rewrite the note attached to the current cell while the cell value stays untouched."));  // cn:修改当前单元格已有的批注内容，可以在原文后面继续补充说明，单元格里的数据完全不受影响。
        texts.insert(QStringLiteral("step1"), tr("Select the cell that already has a note"));  // cn:选中已有批注的单元格
        texts.insert(QStringLiteral("step2"), tr("Open the drop-down and choose Edit Note"));  // cn:展开下拉菜单，选择编辑批注
        texts.insert(QStringLiteral("step3"), tr("Update the text and confirm"));  // cn:改完备注内容再点确定
        texts.insert(QStringLiteral("footer"), tr("Table Operations > Edit > Note drop-down · Only available on cells that already have a note."));  // cn:入口：表格操作 › 编辑 › 批注下拉 · 只有已有批注的单元格才能编辑，空单元格请先用「插入批注」。
        return texts;
    });

    // 表格操作 › 编辑：填充
    manager.registerTexts(QString::fromUtf8(UiNames::Action::Fill), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("Fill"));  // cn:填充
        texts.insert(QStringLiteral("summary"), tr("Fill the whole selection from a value inside it, or open the other fill directions."));  // cn:用选区里首行（或末行）的值填满整个选区，按钮主体就是向下填充；下拉箭头里还有向上填充、补空值和序列填充。
        texts.insert(QStringLiteral("step1"), tr("Select the cells to fill, including the source value"));  // cn:选中要填充的区域，含作为源值的单元格
        texts.insert(QStringLiteral("step2"), tr("Click Fill to copy the first row down through the selection"));  // cn:点击填充，用首行值向下填满选区
        texts.insert(QStringLiteral("step3"), tr("Undo with Ctrl+Z if the result is wrong"));  // cn:结果不对时按 Ctrl+Z 撤销
        texts.insert(QStringLiteral("footer"), tr("Table Operations > Edit · Click fills down (Ctrl+D); the drop-down lists other directions."));  // cn:入口：表格操作 › 编辑 · 点击按钮主体等同「向下填充」（Ctrl+D），下拉箭头里可选向上填充、向下/向上补空值和序列填充。
        return texts;
    });

    // 表格操作 › 编辑：向上填充空值（bfill）
    manager.registerTexts(QString::fromUtf8(UiNames::Action::FillBackward), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("Fill Backward (bfill)"));  // cn:向上填充空值(bfill)
        texts.insert(QStringLiteral("summary"), tr("Carry the next valid value upward into the empty cells of the selection, leaving existing values "
            "alone."));  // cn:在选区里把下一个非空值往上带，只补空单元格，已经有的值保持不动，常用于补齐每一段之前的分类标签。
        texts.insert(QStringLiteral("step1"), tr("Select a range that contains empty cells"));  // cn:选中含空单元格的区域
        texts.insert(QStringLiteral("step2"), tr("Click Fill Backward to carry values upward"));  // cn:点击向上填充空值，非空值往上带
        texts.insert(QStringLiteral("step3"), tr("Check that only the empty cells changed"));  // cn:确认只有空单元格被补上
        texts.insert(QStringLiteral("footer"), tr("Table Operations > Edit > Fill drop-down · Only blanks are filled; undo with Ctrl+Z."));  // cn:入口：表格操作 › 编辑 › 填充下拉 · 与「向下填充空值」方向相反，同样只补空值；操作写入撤销栈，Ctrl+Z 可撤销。
        return texts;
    });

    // 表格操作 › 编辑：向下填充
    manager.registerTexts(QString::fromUtf8(UiNames::Action::FillDown), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("Fill Down"));  // cn:向下填充
        texts.insert(QStringLiteral("summary"), tr("Copy the value of the first row in the selection into every row below it."));  // cn:用选区首行的值把下面每一行都填满，逐行向下铺开，适合把同一个常量、标签或分类值复制到底。
        texts.insert(QStringLiteral("step1"), tr("Select a range whose first row holds the source value"));  // cn:选中一段区域，首行放着源值
        texts.insert(QStringLiteral("step2"), tr("Click Fill Down, or press Ctrl+D"));  // cn:点击向下填充，或按 Ctrl+D
        texts.insert(QStringLiteral("step3"), tr("Check the filled rows and undo if needed"));  // cn:检查填充结果，必要时撤销
        texts.insert(QStringLiteral("footer"), tr("Table Operations > Edit > Fill drop-down · Ctrl+D; the whole range is overwritten and undoable."));  // cn:入口：表格操作 › 编辑 › 填充下拉 · 快捷键 Ctrl+D；选区里原有的内容会被覆盖，整次填充可以用 Ctrl+Z 撤销。
        return texts;
    });

    // 表格操作 › 编辑：向下填充空值（ffill）
    manager.registerTexts(QString::fromUtf8(UiNames::Action::FillForward), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("Fill Forward (ffill)"));  // cn:向下填充空值(ffill)
        texts.insert(QStringLiteral("summary"), tr("Carry the last valid value downward into the empty cells of the selection, leaving existing values "
            "alone."));  // cn:在选区里把最后一个非空值往下传，只补空单元格，已经有的值保持不动，适合补齐缺失的标签或分类。
        texts.insert(QStringLiteral("step1"), tr("Select a range that contains empty cells"));  // cn:选中含空单元格的区域
        texts.insert(QStringLiteral("step2"), tr("Click Fill Forward to carry values downward"));  // cn:点击向下填充空值，非空值往下传
        texts.insert(QStringLiteral("step3"), tr("Verify the gaps are filled and the original values kept"));  // cn:确认空值补上、原值没被改
        texts.insert(QStringLiteral("footer"), tr("Table Operations > Edit > Fill drop-down · Only blanks are filled, so it is safe on mixed data."));  // cn:入口：表格操作 › 编辑 › 填充下拉 · 只补空值、不动已有数据，适合做缺失值填补；操作写入撤销栈，Ctrl+Z 可撤销。
        return texts;
    });

    // 表格操作 › 编辑：序列填充
    manager.registerTexts(QString::fromUtf8(UiNames::Action::FillSeries), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("Fill Series"));  // cn:序列填充
        texts.insert(QStringLiteral("summary"), tr("Generate an arithmetic or date series into the selected column instead of copying one value."));  // cn:按起点和步长在选中列里生成等差序列或日期序列，数值逐行递增、递减，适合补编号、时间轴或等距刻度。
        texts.insert(QStringLiteral("step1"), tr("Select the column or cells that should hold the series"));  // cn:选中要生成序列的列或单元格区域
        texts.insert(QStringLiteral("step2"), tr("Click Fill Series and set the start value and step"));  // cn:点击序列填充，设置起始值与步长
        texts.insert(QStringLiteral("step3"), tr("Confirm to fill the whole selection"));  // cn:确定后填满整个选区
        texts.insert(QStringLiteral("footer"), tr("Table Operations > Edit > Fill drop-down · Writes values, not formulas; undo with Ctrl+Z."));  // cn:入口：表格操作 › 编辑 › 填充下拉 · 生成的是具体数值（不是公式），填完仍是普通单元格；操作写入撤销栈，Ctrl+Z 可撤销。
        return texts;
    });

    // 表格操作 › 编辑：向上填充
    manager.registerTexts(QString::fromUtf8(UiNames::Action::FillUp), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("Fill Up"));  // cn:向上填充
        texts.insert(QStringLiteral("summary"), tr("Copy the value of the last row in the selection upward into all the rows above it."));  // cn:用选区末行的值向上填充，上面的每一行都会变成这个值，适合把结尾处的汇总标签或常量往上铺。
        texts.insert(QStringLiteral("step1"), tr("Select a range whose last row holds the source value"));  // cn:选中一段区域，末行放着源值
        texts.insert(QStringLiteral("step2"), tr("Click Fill Up to copy the value upward"));  // cn:点击向上填充，把源值往上铺
        texts.insert(QStringLiteral("step3"), tr("Check the result, undo with Ctrl+Z if needed"));  // cn:检查结果，需要时用 Ctrl+Z 撤销
        texts.insert(QStringLiteral("footer"), tr("Table Operations > Edit > Fill drop-down · Overwrites the whole selection and is undoable."));  // cn:入口：表格操作 › 编辑 › 填充下拉 · 与「向下填充」方向相反，同样会覆盖选区原有内容，可以用 Ctrl+Z 撤销。
        return texts;
    });

    // 表格操作 › 编辑：查找
    manager.registerTexts(QString::fromUtf8(UiNames::Action::Find), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("Find"));  // cn:查找
        texts.insert(QStringLiteral("summary"), tr("Search the table for a keyword and jump between the matching cells one by one."));  // cn:在表里按关键字查找匹配的单元格，命中的格子会依次高亮并定位，可以逐个跳转，适合在大表里核对某个值。
        texts.insert(QStringLiteral("step1"), tr("Click in the table and press Ctrl+F, or click Find"));  // cn:在表中点击后按 Ctrl+F 或点查找
        texts.insert(QStringLiteral("step2"), tr("Type the keyword to highlight every match"));  // cn:输入关键字，命中的单元格高亮
        texts.insert(QStringLiteral("step3"), tr("Step through the matches and close when done"));  // cn:逐个查看命中项，看完关闭查找条
        texts.insert(QStringLiteral("footer"), tr("Table Operations > Edit · Ctrl+F opens the find bar and Esc closes it."));  // cn:入口：表格操作 › 编辑 · 快捷键 Ctrl+F；查找只定位不修改数据，Esc 关闭查找条，命中项在滚动时会保持高亮。
        return texts;
    });

    // 表格操作 › 视图：冻结列
    manager.registerTexts(QString::fromUtf8(UiNames::Action::FreezeColumns), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("Freeze Columns"));  // cn:冻结列
        texts.insert(QStringLiteral("summary"), tr("Pin the columns to the left edge so they stay visible while you scroll the rest of the table."));  // cn:把当前列和它左边的列钉在表格左侧，横向滚动时保持可见，长表里一边看行标签一边核对数据很方便。
        texts.insert(QStringLiteral("step1"), tr("Click inside the column that should stay visible"));  // cn:点击要固定住的那一列
        texts.insert(QStringLiteral("step2"), tr("Click Freeze Columns to pin everything to its left"));  // cn:点击冻结列，左侧各列被钉住
        texts.insert(QStringLiteral("step3"), tr("Scroll right and check the pinned area stays put"));  // cn:向右滚动，确认冻结区不动
        texts.insert(QStringLiteral("footer"), tr("Table Operations > View · The drop-down can freeze the first column, ask for N, or unfreeze."));  // cn:入口：表格操作 › 视图 · 下拉箭头里可以冻结首列、按 N 冻结或取消冻结；冻结只影响显示，不改变数据与列顺序。
        return texts;
    });

    // 表格操作 › 视图：冻结前 N 列
    manager.registerTexts(QString::fromUtf8(UiNames::Action::FreezeColumnsPrompt), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("Freeze First N Columns"));  // cn:冻结前 N 列
        texts.insert(QStringLiteral("summary"), tr("Choose how many leading columns to pin, for tables where two or three label columns must stay "
            "visible."));  // cn:按需要填写要冻结的列数，前 N 列一起钉在左侧，适合同时要看编号和名称这类多列表头的宽表。
        texts.insert(QStringLiteral("step1"), tr("Open the drop-down arrow on Freeze Columns"));  // cn:展开冻结列按钮的下拉箭头
        texts.insert(QStringLiteral("step2"), tr("Choose Freeze First N Columns and set the number"));  // cn:选择冻结前 N 列并填写列数
        texts.insert(QStringLiteral("step3"), tr("Confirm and scroll to verify the result"));  // cn:确定后滚动表格验证效果
        texts.insert(QStringLiteral("footer"), tr("Table Operations > View > Freeze Columns drop-down · N counts from the left edge."));  // cn:入口：表格操作 › 视图 › 冻结列下拉 · N 从最左侧开始计数，超过总列数时按实际列数处理；可随时在同一个菜单里取消。
        return texts;
    });

    // 表格操作 › 视图：冻结首列
    manager.registerTexts(QString::fromUtf8(UiNames::Action::FreezeFirstColumn), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("Freeze First Column"));  // cn:冻结首列
        texts.insert(QStringLiteral("summary"), tr("Pin only the first column so it stays visible while scrolling horizontally through many columns."));  // cn:只把第一列钉在左侧，右边再多列也能一边滚动一边看到行标签，是宽表最常用的冻结方式。
        texts.insert(QStringLiteral("step1"), tr("Open the drop-down arrow on Freeze Columns"));  // cn:展开冻结列按钮的下拉箭头
        texts.insert(QStringLiteral("step2"), tr("Choose Freeze First Column"));  // cn:在弹出的菜单里选择冻结首列
        texts.insert(QStringLiteral("step3"), tr("Scroll right; the first column stays in place"));  // cn:横向滚动，首列保持不动
        texts.insert(QStringLiteral("footer"), tr("Table Operations > View > Freeze Columns drop-down · Unfreeze from the same menu."));  // cn:入口：表格操作 › 视图 › 冻结列下拉 · 取消冻结也在同一个菜单里；冻结只影响显示，不会改变数据或列顺序。
        return texts;
    });

    // 表格操作 › 视图：定位单元格
    manager.registerTexts(QString::fromUtf8(UiNames::Action::GotoCell), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("Go To"));  // cn:定位
        texts.insert(QStringLiteral("summary"), tr("Jump straight to a given row number, index label or column instead of scrolling to find it."));  // cn:按行号、索引标签或列名直接跳到目标位置；大表里翻了几十屏，也能一步回到想看的那个单元格。
        texts.insert(QStringLiteral("step1"), tr("Click Go To to open the locate box"));  // cn:点击定位，打开定位框
        texts.insert(QStringLiteral("step2"), tr("Type a row number, an index label or a column name"));  // cn:输入行号、索引标签或列名
        texts.insert(QStringLiteral("step3"), tr("Confirm and the view jumps to that cell"));  // cn:确定后视图直接跳到该单元格
        texts.insert(QStringLiteral("footer"), tr("Table Operations > View · Only moves the view; nothing in the data is changed."));  // cn:入口：表格操作 › 视图 · 定位只移动视图、不改数据；目标不存在时状态栏会提示，可改用行号或精确的列名重试。
        return texts;
    });

    // 表格操作 › 列：定位最大值
    manager.registerTexts(QString::fromUtf8(UiNames::Action::GotoMax), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("Goto Max"));  // cn:跳转到最大值
        texts.insert(QStringLiteral("summary"), tr("Find the maximum value in the current column and scroll straight to that cell."));  // cn:在当前列里找出最大值，并自动滚动到那一格并高亮，右侧滚动条能看出它在整列里的位置，不必翻遍整表。
        texts.insert(QStringLiteral("step1"), tr("Click anywhere in the column to search"));  // cn:点击要查找的那一列
        texts.insert(QStringLiteral("step2"), tr("Click Goto Max; the view jumps to the biggest value"));  // cn:点击跳转到最大值，视图滚到该单元格
        texts.insert(QStringLiteral("step3"), tr("Edit or delete the value in place"));  // cn:就地修改或删除这个值
        texts.insert(QStringLiteral("footer"), tr("Table Operations > Column (also in the column header menu) · NaN and text are skipped."));  // cn:入口：表格操作 › 列（列标题右键菜单里也有） · 只对数值列有意义，空值（nan）与文本会被跳过；没有可比较的值时状态栏会提示。
        return texts;
    });

    // 表格操作 › 列：定位最小值
    manager.registerTexts(QString::fromUtf8(UiNames::Action::GotoMin), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("Goto Min"));  // cn:跳转到最小值
        texts.insert(QStringLiteral("summary"), tr("Find the minimum value in the current column and scroll straight to that cell."));  // cn:在当前列里找出最小值，并自动滚动到那一格并高亮，便于检查异常小值、极端值或缺失数据。
        texts.insert(QStringLiteral("step1"), tr("Click anywhere in the column to inspect"));  // cn:点击要检查的那一列
        texts.insert(QStringLiteral("step2"), tr("Click Goto Min; the view jumps to the smallest value"));  // cn:点击跳转到最小值，视图滚到该单元格
        texts.insert(QStringLiteral("step3"), tr("Check the cell and fix it if needed"));  // cn:检查该单元格并按需修正
        texts.insert(QStringLiteral("footer"), tr("Table Operations > Column (also in the column header menu) · Works on numeric columns."));  // cn:入口：表格操作 › 列（列标题右键菜单里也有） · 只对数值列有意义，文本与空值不参与比较；与「跳转到最大值」配合可快速看清数据范围。
        return texts;
    });

    // 表格操作 › 视图：隐藏列
    manager.registerTexts(QString::fromUtf8(UiNames::Action::HideColumn), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("Hide Column"));  // cn:隐藏列
        texts.insert(QStringLiteral("summary"), tr("Hide the selected columns from the view without deleting any data."));  // cn:把选中的列暂时从视图中隐藏，右侧列自动摊平补位；数据仍在表里，只是不显示，随时可以再放出来。
        texts.insert(QStringLiteral("step1"), tr("Select the columns to hide"));  // cn:选中要从视图里隐藏的列
        texts.insert(QStringLiteral("step2"), tr("Click Hide Column; the columns collapse away"));  // cn:点击隐藏列，选中的列收起
        texts.insert(QStringLiteral("step3"), tr("Bring them back with Show All Columns"));  // cn:需要时用显示所有列还原
        texts.insert(QStringLiteral("footer"), tr("Table Operations > View · Hiding is a display state, nothing is deleted."));  // cn:入口：表格操作 › 视图 · 隐藏只改显示，不删除数据、也不写入撤销栈；恢复用「显示所有列」，或在列管理里勾选回来。
        return texts;
    });

    // 表格操作 › 行与列：向左插入列
    manager.registerTexts(QString::fromUtf8(UiNames::Action::InsertColumnLeft), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("Insert Column(Left)"));  // cn:插入列(左)
        texts.insert(QStringLiteral("summary"), tr("Insert a blank column to the left of the current column, pushing that column and the rest right."));  // cn:在当前列左侧插入一整列空白数据，当前列及其后的列一起右移，适合在已有列前面补一列辅助数据或编号。
        texts.insert(QStringLiteral("step1"), tr("Put the cursor on the column that should move right"));  // cn:把光标放到将被右移的那一列
        texts.insert(QStringLiteral("step2"), tr("Open the drop-down arrow and pick Insert Column (Left)"));  // cn:展开下拉箭头，选择「插入列(左)」
        texts.insert(QStringLiteral("step3"), tr("Rename the new column and enter data"));  // cn:给新列改名并录入数据
        texts.insert(QStringLiteral("footer"), tr("Table Operations > Rows & Columns > Insert Column drop-down · The new column is empty and undoable."));  // cn:入口：表格操作 › 行与列 › 插入列右侧下拉箭头 · 新列整列为空值，与「插入列」只差插入位置，同样可以用 Ctrl+Z 撤销。
        return texts;
    });

    // 表格操作 › 行与列：插入列
    manager.registerTexts(QString::fromUtf8(UiNames::Action::InsertColumnRight), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("Insert Column"));  // cn:插入列
        texts.insert(QStringLiteral("summary"), tr("Insert a blank column to the right of the current column, and shift the following columns right."));  // cn:在当前列右侧插入一整列空白数据，右侧各列依次右移，列数增加一列；插入后可以立刻给新列命名并录入数据。
        texts.insert(QStringLiteral("step1"), tr("Put the cursor on the column that is closest to the new one"));  // cn:先把光标放到与新列相邻的那一列上
        texts.insert(QStringLiteral("step2"), tr("Click Insert Column to add a blank column on its right"));  // cn:点击插入列，在该列右侧新增空白列
        texts.insert(QStringLiteral("step3"), tr("Rename the new column and fill in data"));  // cn:给新列改名并录入数据
        texts.insert(QStringLiteral("footer"), tr("Table Operations > Rows & Columns · New columns are all nan; undo with Ctrl+Z."));  // cn:入口：表格操作 › 行与列 · 新列整列都是空值（nan）并写入撤销栈，Ctrl+Z 可撤销；要插到左侧请点下拉箭头选「插入列(左)」。
        return texts;
    });

    // 表格操作 › 编辑：插入批注
    manager.registerTexts(QString::fromUtf8(UiNames::Action::InsertNote), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("Insert Note"));  // cn:插入批注
        texts.insert(QStringLiteral("summary"), tr("Add a new note to the current cell, marked by a folded corner at its top right."));  // cn:在当前单元格新增一条批注，格子右上角出现折角标记，鼠标悬停就能看到备注内容，单元格里的数据不受影响。
        texts.insert(QStringLiteral("step1"), tr("Select the cell that should carry a note"));  // cn:选中要加批注的单元格
        texts.insert(QStringLiteral("step2"), tr("Open the drop-down and choose Insert Note"));  // cn:展开下拉菜单，选择插入批注
        texts.insert(QStringLiteral("step3"), tr("Write the note and confirm"));  // cn:写好备注内容后点确定
        texts.insert(QStringLiteral("footer"), tr("Table Operations > Edit > Note drop-down · One note per cell; it does not change the value."));  // cn:入口：表格操作 › 编辑 › 批注下拉 · 一个单元格只保留一条批注，已有批注会被覆盖；批注不影响取值，也不进导出数据。
        return texts;
    });

    // 表格操作 › 行与列：插入行
    manager.registerTexts(QString::fromUtf8(UiNames::Action::InsertRow), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("Insert Row"));  // cn:插入行
        texts.insert(QStringLiteral("summary"), tr("Insert a blank row right below the current row and push the following rows down."));  // cn:在当前行下方插入一整行空白数据，原有行依次下移，表格行数增加一行；插入后可以直接在新行里录入数据。
        texts.insert(QStringLiteral("step1"), tr("Click the table to put the cursor on a row"));  // cn:先在表中点击，把光标放到目标行
        texts.insert(QStringLiteral("step2"), tr("Choose Insert Row to add a blank row below it"));  // cn:点击插入行，在该行下方新增空白行
        texts.insert(QStringLiteral("step3"), tr("Type values into the new row"));  // cn:直接在新行里录入数据
        texts.insert(QStringLiteral("footer"), tr("Table Operations > Rows & Columns · Undo with Ctrl+Z; the drop-down can insert above instead."));  // cn:入口：表格操作 › 行与列 · 新行整行为空值并写入撤销栈，Ctrl+Z 可撤销；要插到当前行上方时，点按钮右侧下拉箭头选「插入行(上)」。
        return texts;
    });

    // 表格操作 › 行与列：向上插入行
    manager.registerTexts(QString::fromUtf8(UiNames::Action::InsertRowAbove), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("Insert Row(Above)"));  // cn:插入行(上)
        texts.insert(QStringLiteral("summary"), tr("Insert a blank row above the current row, so the row you are standing on moves down."));  // cn:在当前行上方插入一整行空白数据，当前行连同其后的行一起下移，用来在已有数据前面补一行而不打乱顺序。
        texts.insert(QStringLiteral("step1"), tr("Put the cursor on the row that should move down"));  // cn:把光标放到将被下移的那一行
        texts.insert(QStringLiteral("step2"), tr("Open the drop-down arrow and pick Insert Row (Above)"));  // cn:展开下拉箭头，选择「插入行(上)」
        texts.insert(QStringLiteral("step3"), tr("Enter values in the new blank row"));  // cn:在新空白行里录入数据
        texts.insert(QStringLiteral("footer"), tr("Table Operations > Rows & Columns > Insert Row drop-down · Undo with Ctrl+Z."));  // cn:入口：表格操作 › 行与列 › 插入行右侧下拉箭头 · 与「插入行」只差插入位置，同样写入撤销栈，Ctrl+Z 可撤销。
        return texts;
    });

    // 表格操作 › 视图：列管理
    manager.registerTexts(QString::fromUtf8(UiNames::Action::ManageColumns), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("Manage Columns"));  // cn:列管理
        texts.insert(QStringLiteral("summary"), tr("Open one panel to rename, reorder, hide and freeze columns, and switch their visibility on or off."));  // cn:集中管理一张表的列：改列名、调顺序、设置隐藏与冻结状态，在同一个清单里勾选就能控制某列显不显示。
        texts.insert(QStringLiteral("step1"), tr("Click Manage Columns to open the column list"));  // cn:点击列管理，打开列清单面板
        texts.insert(QStringLiteral("step2"), tr("Tick or untick a row to show or hide that column"));  // cn:勾选或取消勾选某一行，控制列的显隐
        texts.insert(QStringLiteral("step3"), tr("Drag rows to change the column order"));  // cn:拖动行可以调整列顺序
        texts.insert(QStringLiteral("footer"), tr("Table Operations > View · Changes act on the table structure and are saved with the project."));  // cn:入口：表格操作 › 视图 · 面板里的改动直接作用于表格结构，会随工程一起保存；改错了可以用 Ctrl+Z 撤销。
        return texts;
    });

    // 表格操作 › 编辑：批注
    manager.registerTexts(QString::fromUtf8(UiNames::Action::Note), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("Note"));  // cn:批注
        texts.insert(QStringLiteral("summary"), tr("Attach a short note to the current cell, or edit the note that is already on it."));  // cn:给当前单元格加一条批注；格子已有批注时直接进入编辑，右上角的折角标记提醒这一格带着备注。
        texts.insert(QStringLiteral("step1"), tr("Click the cell that needs a remark"));  // cn:点击需要写备注的单元格
        texts.insert(QStringLiteral("step2"), tr("Click Note to insert or edit its note"));  // cn:点击批注，插入或编辑这一格的备注
        texts.insert(QStringLiteral("step3"), tr("Type the text and confirm; a corner mark appears"));  // cn:输入内容并确定，格子右上角出现折角
        texts.insert(QStringLiteral("footer"), tr("Table Operations > Edit · The drop-down has insert/edit/delete/clear; notes travel with the table."));  // cn:入口：表格操作 › 编辑 · 下拉箭头里有插入、编辑、删除和清除本表批注；批注跟着表格一起保存，不影响单元格取值。
        return texts;
    });

    // 表格操作 › 列：快速绘图
    manager.registerTexts(QString::fromUtf8(UiNames::Action::QuickPlot), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("Quick Plot"));  // cn:快速绘图
        texts.insert(QStringLiteral("summary"), tr("Draw the selected columns as a floating chart inside the table for a quick look at the trend."));  // cn:在表格里弹出一个浮动小图，把选中列按当前顺序画成图表，用来快速判断趋势和异常值，不用切到绘图页。
        texts.insert(QStringLiteral("step1"), tr("Select the columns you want to look at"));  // cn:选中要观察的一个或多个列
        texts.insert(QStringLiteral("step2"), tr("Click Quick Plot to pop the floating chart"));  // cn:点击快速绘图，弹出表内浮动图
        texts.insert(QStringLiteral("step3"), tr("Drag or resize it, and hand it to the chart page when useful"));  // cn:拖动、缩放浮动图，满意后转到绘图区
        texts.insert(QStringLiteral("footer"), tr("Table Operations > Column · The floating chart is a preview; sending it to the chart area is "
            "undoable."));  // cn:入口：表格操作 › 列 · 浮动图只是临时预览，关闭表格页就消失；需要长期保留时用「转到绘图区」，该操作可以撤销。
        return texts;
    });

    // 表格操作 › 编辑：清空单元格
    manager.registerTexts(QString::fromUtf8(UiNames::Action::RemoveCell), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("Clear Cells"));  // cn:清空单元格
        texts.insert(QStringLiteral("summary"), tr("Empty the selected cells and leave them as missing values (nan), keeping rows and columns."));  // cn:把选中单元格的内容清空、置为空值（nan），行列结构完全保留；适合抹掉个别错误值又不想动整行整列。
        texts.insert(QStringLiteral("note"), tr("Rows and columns stay; only the values become nan."));  // cn:只把值置空，行列结构保留。
        texts.insert(QStringLiteral("step1"), tr("Select the cells whose content should go"));  // cn:选中要清空内容的那些单元格
        texts.insert(QStringLiteral("step2"), tr("Click Clear Cells to empty them"));  // cn:点击清空单元格，内容变成空值
        texts.insert(QStringLiteral("step3"), tr("Refill or recompute the empty cells later"));  // cn:需要时再补录或重新计算
        texts.insert(QStringLiteral("footer"), tr("Table Operations > Edit · Undo with Ctrl+Z; it is not the same as removing a row."));  // cn:入口：表格操作 › 编辑 · 与「删除行/列」不同，这里不改变表格结构，只清空选中的格子；操作写入撤销栈，Ctrl+Z 可撤销。
        return texts;
    });

    // 表格操作 › 行与列：删除列
    manager.registerTexts(QString::fromUtf8(UiNames::Action::RemoveColumn), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("Remove Column"));  // cn:删除列
        texts.insert(QStringLiteral("summary"), tr("Delete the current column from the table and pull the columns on its right left to fill the gap."));  // cn:把当前列整列从表中删除，右侧各列依次左移补位，列数减少一列；列名和整列数值一起移除，属于结构性删除。
        texts.insert(QStringLiteral("note"), tr("Removes the column name and all of its values, it is not hiding."));  // cn:列名和整列数值都会移除，不是隐藏。
        texts.insert(QStringLiteral("step1"), tr("Put the cursor on the column to delete"));  // cn:把光标放到要删除的那一列
        texts.insert(QStringLiteral("step2"), tr("Click Remove Column, or right-click the column header"));  // cn:点击删除列（列标题右键菜单里也有）
        texts.insert(QStringLiteral("step3"), tr("Undo with Ctrl+Z if needed"));  // cn:需要时按 Ctrl+Z 撤销
        texts.insert(QStringLiteral("footer"), tr("Table Operations > Columns · Column count changes; undo with Ctrl+Z."));  // cn:入口：表格操作 › 列（列标题右键菜单里也有） · 删除后列数减少、右侧列名整体左移；写入撤销栈，Ctrl+Z 可恢复。只想暂时不显示请用「隐藏列」。
        return texts;
    });

    // 表格操作 › 行与列：删除行
    manager.registerTexts(QString::fromUtf8(UiNames::Action::RemoveRow), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("Remove Row"));  // cn:删除行
        texts.insert(QStringLiteral("summary"), tr("Delete the current row from the table and pull the rows below up to fill the gap."));  // cn:把当前行整行从表中删除，下面的行依次上移补位，行数减少一行；整行数据一起消失，是结构性删除。
        texts.insert(QStringLiteral("note"), tr("Deletes the whole row, not just its values."));  // cn:删的是整行结构，不只是清空数值。
        texts.insert(QStringLiteral("step1"), tr("Put the cursor on the row to delete"));  // cn:把光标放到要删除的那一行
        texts.insert(QStringLiteral("step2"), tr("Click Remove Row to drop the whole row"));  // cn:点击删除行，整行被移除
        texts.insert(QStringLiteral("step3"), tr("Undo with Ctrl+Z if it was a mistake"));  // cn:误删时按 Ctrl+Z 撤销
        texts.insert(QStringLiteral("footer"), tr("Table Operations > Rows & Columns · Row count changes; undo with Ctrl+Z."));  // cn:入口：表格操作 › 行与列 · 删除后行数减少、下方内容整体上移；操作写入撤销栈，Ctrl+Z 可恢复。只想清空数据请用「清空单元格」。
        return texts;
    });

    // 表格操作 › 列：重命名列
    manager.registerTexts(QString::fromUtf8(UiNames::Action::RenameColumn), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("Rename Column"));  // cn:重命名此列
        texts.insert(QStringLiteral("summary"), tr("Rename the current column in place; the new name is used everywhere the column appears."));  // cn:给当前列改一个新名字，表头、数据管理面板和后续列操作里看到的列名会一起更新，列里的数据完全不受影响。
        texts.insert(QStringLiteral("step1"), tr("Click the column you want to rename"));  // cn:点击要改名的那一列
        texts.insert(QStringLiteral("step2"), tr("Click Rename Column to open the name editor"));  // cn:点击重命名此列，弹出改名输入框
        texts.insert(QStringLiteral("step3"), tr("Type the new name and press Enter"));  // cn:输入新列名后回车确认
        texts.insert(QStringLiteral("footer"), tr("Table Operations > Column (also in the column header menu) · Undo with Ctrl+Z."));  // cn:入口：表格操作 › 列（列标题右键菜单里也有） · 新列名不能与已有列重复；改名会写入撤销栈，Ctrl+Z 可撤销。
        return texts;
    });

    // 表格操作 › 编辑：替换
    manager.registerTexts(QString::fromUtf8(UiNames::Action::Replace), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("Replace"));  // cn:替换
        texts.insert(QStringLiteral("summary"), tr("Find occurrences of a value in the table and replace them with another value in one pass."));  // cn:在表里查找要替换的内容并换成新值，可以逐个确认或一次全部替换，适合批量修正同一种错误写法。
        texts.insert(QStringLiteral("step1"), tr("Press Ctrl+H or click Replace to open the replace bar"));  // cn:按 Ctrl+H 或点替换，打开替换条
        texts.insert(QStringLiteral("step2"), tr("Enter the old value and the new one"));  // cn:分别填写要查找和替换成的内容
        texts.insert(QStringLiteral("step3"), tr("Replace one by one, or replace all matches"));  // cn:逐个替换，或一次替换全部命中
        texts.insert(QStringLiteral("footer"), tr("Table Operations > Edit · Ctrl+H opens it; replace-all is undoable with Ctrl+Z."));  // cn:入口：表格操作 › 编辑 · 快捷键 Ctrl+H；全部替换前建议先用「查找」确认命中数量，整次替换可以用 Ctrl+Z 撤销。
        return texts;
    });

    // 表格操作 › 视图：显示所有列
    manager.registerTexts(QString::fromUtf8(UiNames::Action::ShowAllColumns), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("Show All Columns"));  // cn:显示所有列
        texts.insert(QStringLiteral("summary"), tr("Bring back every hidden column of the table at its original position."));  // cn:把所有被隐藏的列按原来的顺序重新显示出来，一步恢复成完整表头，不用逐列去找是哪一个被藏了。
        texts.insert(QStringLiteral("step1"), tr("Click Show All Columns in the View panel"));  // cn:在视图面板点击显示所有列
        texts.insert(QStringLiteral("step2"), tr("Hidden columns grow back at their own positions"));  // cn:被隐藏的列在原位置重新展开
        texts.insert(QStringLiteral("step3"), tr("Check the header row is complete again"));  // cn:确认表头列已经齐全
        texts.insert(QStringLiteral("footer"), tr("Table Operations > View · Only affects hidden columns; nothing is deleted, so no undo needed."));  // cn:入口：表格操作 › 视图 · 只把被隐藏的列放出来，不改变数据与列顺序，因此不写入撤销栈；显示后仍可以再隐藏。
        return texts;
    });

    // 表格操作 › 列：描述统计
    manager.registerTexts(QString::fromUtf8(UiNames::Action::ShowColumnDescribe), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("Show Statistics"));  // cn:显示统计信息
        texts.insert(QStringLiteral("summary"), tr("Open a statistics summary of the selected columns: count, min and max, quartiles and distribution."));  // cn:在可停靠的统计窗口里查看选中列的计数、最大最小、四分位数和分布直方图，多选几列还能并排对比。
        texts.insert(QStringLiteral("step1"), tr("Select the column or columns to summarise"));  // cn:选中要看统计的那一列或多列
        texts.insert(QStringLiteral("step2"), tr("Click Show Statistics to open the analysis window"));  // cn:点击显示统计信息，打开统计窗口
        texts.insert(QStringLiteral("step3"), tr("Read counts, quartiles and the histogram"));  // cn:查看计数、分位数与分布直方图
        texts.insert(QStringLiteral("footer"), tr("Table Operations > Column (also in the column header menu) · Read-only analysis in a dockable "
            "window."));  // cn:入口：表格操作 › 列（列标题右键菜单里也有） · 只读分析，不会修改数据；统计窗口可以停靠在任意一侧，再次点击会重新计算。
        return texts;
    });

    // 表格操作 › 类型与格式：设置单元格格式
    manager.registerTexts(QString::fromUtf8(UiNames::Action::TableFormatCells), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("Format Cells"));  // cn:设置单元格格式
        texts.insert(QStringLiteral("summary"), tr("Choose how the selected column shows numbers and dates, without changing the stored values."));  // cn:设置选中列的数值或日期显示格式（小数位、千分位、日期样式），只改显示、不改底层数值，计算和导出仍用原值。
        texts.insert(QStringLiteral("step1"), tr("Select the column to format"));  // cn:选中要设置格式的列
        texts.insert(QStringLiteral("step2"), tr("Click Format Cells and pick a format in the dialog"));  // cn:点击设置单元格格式，在对话框中选格式
        texts.insert(QStringLiteral("step3"), tr("Confirm and check the result in the table"));  // cn:确定后回表中查看显示效果
        texts.insert(QStringLiteral("footer"), tr("Table Operations > Type & Format · Display only; pick the default format to restore."));  // cn:入口：表格操作 › 类型与格式 · 格式只影响显示，不影响计算与导出；选回默认格式即可恢复原样，随时可以再改。
        return texts;
    });

    // 表格操作 › 视图：取消全部冻结
    manager.registerTexts(QString::fromUtf8(UiNames::Action::UnfreezeColumns), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("Unfreeze All Columns"));  // cn:取消全部冻结
        texts.insert(QStringLiteral("summary"), tr("Release every pinned column and let the table scroll as one piece again."));  // cn:解除表格里所有的列冻结，之前钉住的列重新跟随横向滚动，改列顺序、调列宽会顺手很多。
        texts.insert(QStringLiteral("step1"), tr("Open the drop-down arrow on Freeze Columns"));  // cn:展开冻结列按钮的下拉箭头
        texts.insert(QStringLiteral("step2"), tr("Choose Unfreeze All Columns"));  // cn:选择取消全部冻结
        texts.insert(QStringLiteral("step3"), tr("Scroll and confirm the columns move together"));  // cn:滚动表格，确认所有列一起移动
        texts.insert(QStringLiteral("footer"), tr("Table Operations > View > Freeze Columns drop-down · Display only, the data is unchanged."));  // cn:入口：表格操作 › 视图 › 冻结列下拉 · 只影响显示状态，不改变数据与列顺序；取消之后可以随时重新冻结。
        return texts;
    });

    manager.install();
}
}  // namespace DA
