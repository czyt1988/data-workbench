#ifndef DAUOBJECTNAMES_H
#define DAUOBJECTNAMES_H
//===================================================
// DAWorkbench UI objectName 契约常量（单一事实来源）
//
// 本文件集中定义主程序 UI 元素（ribbon category/panel、action、dock）的 objectName。
// 这些名称是主程序与插件之间的公开契约：
// - 主程序侧赋值（setObjectName / createAction）必须引用此处的常量，禁止手写字面量；
// - 插件侧查询（getCategoryByObjectName / getPanelByObjectName / findAction）必须引用此处的常量；
// - 修改任何常量的值都属于兼容性破坏：dock 名称参与 UI 状态持久化（saveUIState/restoreUIState），
//   全部名称参与插件的字符串查找，改名必须同步所有插件并重编译。
//
// 注意：历史名称中存在既成事实的拼写不一致（如 pannel 拼写、da-ribbon-pannel-main.common
// 与其他 da-pannel-* 前缀不统一），为保持兼容性一律原样保留，不做修正。
//===================================================
#include <QString>

namespace DA
{

namespace UiNames
{
/**
 * @brief Ribbon 的 category 与 panel 的 objectName 契约
 */
namespace Ribbon
{
// ---- 固定 category ----
constexpr char StartCategory[]  = "da-ribbon-category-main";    ///< 开始标签（对齐 Office 命名；值沿用历史 "main"，参与插件查找与 UI 状态持久化）
constexpr char DataCategory[]   = "da-ribbon-category-data";    ///< 数据标签
constexpr char ViewCategory[]   = "da-ribbon-category-view";    ///< 视图标签
constexpr char FigureCategory[] = "da-ribbon-category-figure";  ///< 绘图标签
constexpr char AgentCategory[]  = "da-ribbon-category-agent";   ///< AI分析标签
// ---- 上下文标签(context category) ----
constexpr char DataFrameContextCategory[] = "da-ribbon-contextcategory-dataframe";  ///< DataFrame上下文标签
constexpr char WorkflowContextCategory[]  = "da-ribbon-contextcategory-workflow";   ///< 工作流上下文标签
constexpr char ChartContextCategory[]     = "da-ribbon-contextcategory-chart";      ///< 图表上下文标签
constexpr char StatsContextCategory[]     = "da-ribbon-contextcategory-stats";      ///< 统计上下文标签（统计窗口显示时出现）
// ---- 上下文标签内部的 category ----
constexpr char DataFrameOperateCategory[] = "da-ribbon-category-dataframe.operate";  ///< DataFrame表格操作category
constexpr char DataFrameDataOperateCategory[] =
    "da-ribbon-category-dataframe.data-operate";                                     ///< DataFrame数据操作category
constexpr char DataFrameStyleCategory[] = "da-ribbon-category-dataframe.style";      ///< DataFrame样式category
constexpr char WorkflowEditCategory[]     = "da-ribbon-category-workflow.edit";      ///< 工作流编辑category
constexpr char WorkflowViewCategory[]     = "da-ribbon-category-workflow.view";      ///< 工作流视图category
constexpr char WorkflowRunCategory[]      = "da-ribbon-category-workflow.run";       ///< 工作流运行category
constexpr char ChartStyleCategory[]       = "da-ribbon-category-chart.style";        ///< 图表样式category
constexpr char ChartEditCategory[]        = "da-ribbon-category-chart.edit";         ///< 图表编辑category
constexpr char StatsOperateCategory[]     = "da-ribbon-category-stats.operate";      ///< 统计操作category
// ---- 开始标签下的 panel ----
// 面板排列：文件 -> 剪贴板 -> 撤销重做 -> 创建 -> [插件面板] -> 工具箱 -> 配置
constexpr char StartFilePanel[] =
    "da-ribbon-pannel-main.common";  ///< 开始-文件操作pannel（历史命名，前缀与其他panel不一致，保持兼容）
constexpr char StartClipboardPanel[] = "da-pannel-main.clipboard";  ///< 开始-剪贴板pannel
constexpr char StartUndoPanel[]      = "da-pannel-main.undo";       ///< 开始-撤销重做pannel
constexpr char StartCreatePanel[]    = "da-pannel-main.create";     ///< 开始-创建pannel
constexpr char StartToolboxPanel[]   = "da-pannel-main.toolbox";    ///< 开始-工具箱pannel（内含 gallery）
constexpr char StartSettingPanel[]   = "da-pannel-main.setting";    ///< 开始-配置pannel
// ---- 数据标签下的 panel ----
constexpr char DataOperatePanel[] = "da-pannel-data.data-opt";  ///< 数据操作pannel
constexpr char DataExportPanel[]  = "da-pannel-data.export";    ///< 数据导出pannel
// ---- 视图标签下的 panel ----
constexpr char ViewMainPanel[]       = "da-pannel-view.main";        ///< 视图显示pannel
constexpr char ViewLayoutPanel[]     = "da-pannel-view.layout";      ///< 视图布局pannel
constexpr char ViewAppearancePanel[] = "da-pannel-view.appearance";  ///< 视图外观pannel
// ---- 绘图标签下的 panel ----
constexpr char FigureChartAddPanel[]  = "da-pannel-figure.chart-add";   ///< 添加绘图pannel
constexpr char FigureStatsPlotPanel[] = "da-pannel-figure.stats-plot";  ///< 统计绘图pannel
// ---- DataFrame上下文标签下的 panel ----
constexpr char DataFrameOperateAxesPanel[]   = "da-pannel-dataframe.operate.axes";    ///< 行与列pannel（objectName 沿用 axes）
constexpr char DataFrameOperateColumnPanel[] = "da-pannel-dataframe.operate.column";  ///< 列操作pannel
constexpr char DataFrameOperateDTypePanel[]  = "da-pannel-dataframe.operate.type";    ///< 类型与格式pannel（显示格式已并入本面板）
constexpr char DataFrameOperateFormatPanel[] = "da-pannel-dataframe.operate.format";  ///< 已废弃：显示格式并入 type 面板，保留常量兼容外部插件
constexpr char DataFrameOperateEditPanel[]   = "da-pannel-dataframe.operate.edit";    ///< 编辑pannel（查找/替换/填充/批注/清空单元格）
constexpr char DataFrameOperateViewPanel[]   = "da-pannel-dataframe.operate.view";    ///< 视图pannel（006 T1.8：冻结列/隐藏列/列视图）
constexpr char DataFrameOperateSortPanel[]   = "da-pannel-dataframe.operate.sort";    ///< 已废弃：排序迁到 data-operate.sort-filter，保留常量兼容外部插件
constexpr char DataFrameDataOperateSortFilterPanel[] =
    "da-pannel-dataframe.data-operate.sort-filter";  ///< 数据操作-排序与筛选pannel（插件的数据过滤动作也挂此面板）
constexpr char DataFrameDataOperateComputedPanel[] =
    "da-pannel-dataframe.data-operate.computed";  ///< 数据操作-计算列pannel（计算列/全部重算）
constexpr char DataFrameDataOperateTransformPanel[] =
    "da-pannel-dataframe.data-operate.transform";  ///< 数据操作-数据变换pannel（分列/合列/分组/转置/melt）
constexpr char DataFrameDataOperateValidationPanel[] =
    "da-pannel-dataframe.data-operate.validation";  ///< 数据操作-数据校验pannel（校验规则/执行校验）
constexpr char DataFrameStyleFillPanel[]     = "da-pannel-dataframe.style.fill";      ///< 填充样式pannel
constexpr char DataFrameStyleFontPanel[]     = "da-pannel-dataframe.style.font";      ///< 字体样式pannel
constexpr char DataFrameStyleAlignPanel[]    = "da-pannel-dataframe.style.align";     ///< 对齐样式pannel（A1）
constexpr char DataFrameStyleBorderPanel[]   = "da-pannel-dataframe.style.border";    ///< 边框样式pannel（A2）
constexpr char DataFrameStyleClearPanel[]    = "da-pannel-dataframe.style.clear";     ///< 样式清除pannel
constexpr char DataFrameStyleConditionalPanel[] = "da-pannel-dataframe.style.conditional";  ///< 条件格式pannel（003 T1.5）
constexpr char DataFrameStyleViewPanel[] = "da-pannel-dataframe.style.view";  ///< 视图pannel（行高设置，2026-11）
// ---- 工作流上下文标签下的 panel ----
constexpr char WorkflowItemPanel[]       = "da-pannel-context.workflow.item";        ///< 条目pannel
constexpr char WorkflowTextPanel[]       = "da-pannel-context.workflow.text";        ///< 文本pannel
constexpr char WorkflowBackgroundPanel[] = "da-pannel-context.workflow.background";  ///< 背景pannel
constexpr char WorkflowGroupPanel[]      = "da-pannel-context.workflow.group";       ///< 分组pannel
constexpr char WorkflowViewPanel[]       = "da-pannel-context.workflow.view";        ///< 视图pannel
constexpr char WorkflowExportPanel[]     = "da-pannel-context.workflow.export";      ///< 导出pannel
constexpr char WorkflowRunPanel[]        = "da-pannel-context.workflow.run";         ///< 运行pannel
// ---- 图表上下文标签下的 panel ----
constexpr char ChartEditFigureSettingPanel[] = "da-pannel-context-chartedit.fig_setting";    ///< 绘图窗口设置pannel
constexpr char ChartEditChartSettingPanel[]  = "da-pannel-context-chartedit.chart_setting";  ///< 图表设置pannel
// ---- 统计上下文标签下的 panel ----
constexpr char StatsParamsPanel[] = "da-pannel-stats.params";  ///< 统计参数pannel（每个统计项一个动作）
constexpr char StatsTestsPanel[]  = "da-pannel-stats.tests";   ///< 检验pannel（正态性/置信区间/离群点）
constexpr char StatsPlotPanel[]   = "da-pannel-stats.plot";    ///< 绘图pannel（图型切换/帕累托选项/转入绘图区）
}  // namespace Ribbon

/**
 * @brief 主程序注册到 DAActionsInterface 的 action objectName 契约
 *
 * 常量名 = action objectName 去掉 "action" 前缀
 */
namespace Action
{
// ---- 主页 ----
constexpr char NewProject[]   = "actionNewProject";
constexpr char Open[]          = "actionOpen";
constexpr char Save[]          = "actionSave";
constexpr char SaveAs[]        = "actionSaveAs";
constexpr char AppendProject[] = "actionAppendProject";
constexpr char OpenMarkdown[]  = "actionOpenMarkdown";
constexpr char Setting[]       = "actionSetting";
constexpr char PluginManager[] = "actionPluginManager";
constexpr char About[]         = "actionAbout";
constexpr char Redo[]          = "actionRedo";  ///< 由QUndoGroup创建，在DAAppRibbonArea中补充objectName
constexpr char Undo[]          = "actionUndo";  ///< 由QUndoGroup创建，在DAAppRibbonArea中补充objectName
// ---- 主页剪贴板（按焦点路由到工作流/表格/图表） ----
constexpr char Cut[]       = "actionCut";
constexpr char Copy[]      = "actionCopy";
constexpr char Paste[]     = "actionPaste";
constexpr char Delete[]    = "actionDelete";
constexpr char SelectAll[] = "actionSelectAll";
// ---- 数据 ----
constexpr char AddData[]            = "actionAddData";
constexpr char RemoveData[]         = "actionRemoveData";
constexpr char RenameData[]         = "actionRenameData";
constexpr char ExportData[]         = "actionExportData";
constexpr char ExportDataCsv[]      = "actionExportDataCsv";
constexpr char ExportDataExcel[]    = "actionExportDataExcel";
constexpr char ExportDataPickle[]   = "actionExportDataPickle";
constexpr char ExportDataParquet[]  = "actionExportDataParquet";
constexpr char RemoveRow[]          = "actionRemoveRow";
constexpr char RemoveColumn[]       = "actionRemoveColumn";
constexpr char InsertRow[]          = "actionInsertRow";
constexpr char InsertRowAbove[]     = "actionInsertRowAbove";
constexpr char InsertColumnRight[]  = "actionInsertColumnRight";
constexpr char InsertColumnLeft[]   = "actionInsertColumnLeft";
constexpr char ManageColumns[]      = "actionManageColumns";  ///< 列管理（改名/顺序/隐藏/冻结）
constexpr char RenameColumn[]       = "actionRenameColumn";
constexpr char CopyColumnName[]     = "actionCopyColumnName";
constexpr char GotoMax[]            = "actionGotoMax";
constexpr char GotoMin[]            = "actionGotoMin";
constexpr char GotoCell[]           = "actionGotoCell";  ///< 定位（007 T1.7，Ctrl+G 在 DADataTableView，action 不设 shortcut）
constexpr char ShowColumnDescribe[] = "actionShowColumnDescribe";
constexpr char QuickPlot[]          = "actionQuickPlot";  ///< 快速绘图（表内图表浮窗）
constexpr char RemoveCell[]         = "actionRemoveCell";
constexpr char CastToNum[]          = "actionCastToNum";
constexpr char CastToString[]       = "actionCastToString";
constexpr char CastToDatetime[]     = "actionCastToDatetime";
constexpr char ChangeToIndex[]      = "actionChangeToIndex";
constexpr char ClearStyleSelected[] = "actionClearStyleSelected";
constexpr char ClearStyleAll[]      = "actionClearStyleAll";
constexpr char TableFormatCells[]   = "actionTableFormatCells";
constexpr char Find[]               = "actionFind";     ///< 表内查找（002 T1.4，快捷键在 DADataTableView，action 不设 shortcut 红线5）
constexpr char Replace[]            = "actionReplace";  ///< 表内替换（002 T1.4）
constexpr char ConditionalFormat[]  = "actionConditionalFormat";  ///< 条件格式（003 T1.5，Ribbon Table Style 面板 + 表体右键同入口，R16）
constexpr char TableBorder[]        = "actionTableBorder";        ///< 单元格边框（A2，Ribbon Table Style 面板，下拉预设）
constexpr char CellSize[]           = "actionCellSize";           ///< 单元格大小（A3，Ribbon View 面板，下拉：列宽自适应/设置列宽/设置行高）
constexpr char TableRowHeight[]     = "actionTableRowHeight";      ///< 行高（Ribbon Table Style 视图面板，主体弹设置对话框，下拉：紧凑/普通）
constexpr char WrapText[]           = "actionWrapText";           ///< 自动换行（A4 轻量，Ribbon Table Style 对齐面板，可勾选开关）
// ---- 排序（Ribbon「Sort」面板 + 列头右键排序组同入口；面板大按钮主体 = 自定义排序对话框）----
constexpr char Sort[]                       = "actionSort";                       ///< 排序（下拉根，主体 = 自定义排序对话框）
constexpr char SortAscending[]              = "actionSortAscending";              ///< 升序排序（按当前列）
constexpr char SortDescending[]             = "actionSortDescending";             ///< 降序排序（按当前列）
constexpr char SortCustom[]                 = "actionSortCustom";                 ///< 自定义排序…
constexpr char SortClear[]                  = "actionSortClear";                  ///< 清除排序（按索引恢复原始行序）
// ---- 数据工具（004，Ribbon「Data Tools」面板 + 表体右键同入口）----
constexpr char ComputedColumn[]             = "actionComputedColumn";             ///< 计算列（004 T1.23）
constexpr char RecomputeAllComputedColumns[] = "actionRecomputeAllComputedColumns";  ///< 全部重算计算列（004 T1.23）
constexpr char SplitColumn[]                = "actionSplitColumn";                ///< 分列（004 T1.9）
constexpr char MergeColumns[]               = "actionMergeColumns";               ///< 合并列（004 T1.9）
constexpr char GroupBy[]                    = "actionGroupBy";                    ///< 分组聚合（004 T1.22）
constexpr char Transpose[]                  = "actionTranspose";                  ///< 转置（004 T1.27）
constexpr char Melt[]                       = "actionMelt";                       ///< 宽转长 melt（004 T1.27）
// ---- 列视图（006 T1.8，Ribbon「View」面板 + 列头右键「列」子菜单同入口）----
constexpr char FreezeColumns[]              = "actionFreezeColumns";              ///< 冻结列（菜单主体 = 弹输入框）
constexpr char HideColumn[]                 = "actionHideColumn";                 ///< 隐藏列
constexpr char ShowAllColumns[]             = "actionShowAllColumns";             ///< 显示所有列
// 冻结菜单三项（照 mMenuInsertRow 先例：菜单项必须是 DAAppActions 的 action 才能进控制器绑定表）
constexpr char FreezeFirstColumn[]          = "actionFreezeFirstColumn";          ///< 冻结首列
constexpr char FreezeColumnsPrompt[]        = "actionFreezeColumnsPrompt";        ///< 冻结前 N 列…
constexpr char UnfreezeColumns[]            = "actionUnfreezeColumns";            ///< 取消冻结
// ---- 填充（005 T1.24，Ribbon「Edit」面板下拉 + 表体右键「填充」子菜单，快捷键 Ctrl+D 在视图）----
constexpr char Fill[]                       = "actionFill";                       ///< 填充下拉根（005 T1.24）
constexpr char FillDown[]                   = "actionFillDown";                   ///< 向下填充（005 T1.24）
constexpr char FillUp[]                     = "actionFillUp";                     ///< 向上填充（005 T1.24）
constexpr char FillForward[]                = "actionFillForward";                ///< 向下填充空值 ffill（005 T1.24）
constexpr char FillBackward[]               = "actionFillBackward";               ///< 向上填充空值 bfill（005 T1.24）
constexpr char FillSeries[]                 = "actionFillSeries";                 ///< 序列填充（005 T1.24）
// ---- 数据校验（005 T1.25，Ribbon「Data Tools」面板 + 表体右键同入口）----
constexpr char ValidationRules[]            = "actionValidationRules";            ///< 校验规则（005 T1.25）
constexpr char RunValidation[]              = "actionRunValidation";              ///< 执行校验（005 T1.25）
// ---- 单元格批注（005 T1.26，Ribbon「Edit」面板下拉 + 表体右键同入口）----
constexpr char Note[]                       = "actionNote";                       ///< 批注下拉根（005 T1.26）
constexpr char InsertNote[]                 = "actionInsertNote";                 ///< 插入批注（005 T1.26）
constexpr char EditNote[]                   = "actionEditNote";                   ///< 编辑批注（005 T1.26）
constexpr char DeleteNote[]                 = "actionDeleteNote";                 ///< 删除批注（005 T1.26）
constexpr char ClearNotes[]                 = "actionClearNotes";                 ///< 清除本表批注（005 T1.26）
// ---- 撤销历史（005 T1.21，Ribbon「视图」页入口，点击即 raise）----
constexpr char ShowUndoHistory[]            = "actionShowUndoHistory";            ///< 显示撤销历史面板（005 T1.21）
// ---- 绘图 ----
constexpr char AddFigure[]                  = "actionAddFigure";
constexpr char FigureNewXYAxis[]            = "actionFigureNewXYAxis";
constexpr char FigureSettingApplyAllChart[] = "actionFigureSettingApplyAllChart";
constexpr char ChartAddCurve[]              = "actionChartAddCurve";
constexpr char ChartAddScatter2D[]          = "actionChartAddScatter2D";
constexpr char ChartAddErrorBar[]           = "actionChartAddErrorBar";
constexpr char ChartAddBoxPlot[]            = "actionChartAddBoxPlot";
constexpr char ChartAddBar[]                = "actionChartAddBar";
constexpr char ChartAddMultiBar[]           = "actionChartAddMultiBar";
constexpr char ChartAddHistogramBar[]       = "actionChartAddHistogramBar";
constexpr char ChartAddContourMap[]         = "actionChartAddContourMap";
constexpr char ChartAddCloudMap[]           = "actionChartAddCloudMap";
constexpr char ChartAddVectorfield[]        = "actionChartAddVectorfield";
constexpr char ChartAdd3DSurface[]          = "actionChartAdd3DSurface";
constexpr char ChartAdd3DBar[]              = "actionChartAdd3DBar";
constexpr char ChartAdd3DLine[]             = "actionChartAdd3DLine";
// ---- 统计绘图 ----
constexpr char StatsHistplot[]    = "actionStatsHistplot";
constexpr char StatsKdeplot1d[]   = "actionStatsKdeplot1d";
constexpr char StatsKdeplot2d[]   = "actionStatsKdeplot2d";
constexpr char StatsBoxplot[]     = "actionStatsBoxplot";
constexpr char StatsHeatmap[]     = "actionStatsHeatmap";
constexpr char StatsScatterplot[] = "actionStatsScatterplot";
constexpr char StatsBarplot[]     = "actionStatsBarplot";
constexpr char StatsRegplot[]     = "actionStatsRegplot";
constexpr char StatsECDFplot[]    = "actionStatsECDFplot";
// ---- 图表操作 ----
constexpr char ChartEnableGrid[]               = "actionChartEnableGrid";
constexpr char ChartEnableGridX[]              = "actionChartEnableGridX";
constexpr char ChartEnableGridY[]              = "actionChartEnableGridY";
constexpr char ChartEnableGridXMin[]           = "actionChartEnableGridXMin";
constexpr char ChartEnableGridYMin[]           = "actionChartEnableGridYMin";
constexpr char ChartEnableZoom[]               = "actionChartEnableZoom";
constexpr char ChartZoomIn[]                   = "actionChartZoomIn";
constexpr char ChartZoomOut[]                  = "actionChartZoomOut";
constexpr char ChartZoomAll[]                  = "actionChartZoomAll";
constexpr char ChartEnablePan[]                = "actionChartEnablePan";
constexpr char ChartDisableZoomX[]             = "actionChartDisableZoomX";
constexpr char ChartDisableZoomY[]             = "actionChartDisableZoomY";
constexpr char ChartEnablePickerCross[]        = "actionChartEnablePickerCross";
constexpr char ChartEnablePickerXY[]           = "actionChartEnablePickerXY";
constexpr char ChartEnablePickerY[]            = "actionChartEnablePickerY";
constexpr char LinkAllPicker[]                 = "actionLinkAllPicker";
constexpr char ChartPickerTextAtLeftTop[]      = "actionChartPickerTextAtLeftTop";
constexpr char ChartPickerTextAtLeftBottom[]   = "actionChartPickerTextAtLeftBottom";
constexpr char ChartPickerTextAtRightTop[]     = "actionChartPickerTextAtRightTop";
constexpr char ChartPickerTextAtRightBottom[]  = "actionChartPickerTextAtRightBottom";
constexpr char ChartPickerTextFollowMouse[]    = "actionChartPickerTextFollowMouse";
constexpr char ChartYPickerShowXValueEnabled[] = "actionChartYPickerShowXValueEnabled";
constexpr char ChartEnableLegend[]             = "actionChartEnableLegend";
constexpr char CopyFigureInClipboard[]         = "actionCopyFigureInClipboard";
constexpr char ExportChartToFile[]             = "actionExportChartToFile";
constexpr char ChartLegendAtTop[]              = "actionChartLegendAtTop";
constexpr char ChartLegendAtBottom[]           = "actionChartLegendAtBottom";
constexpr char ChartLegendAtLeft[]             = "actionChartLegendAtLeft";
constexpr char ChartLegendAtRight[]            = "actionChartLegendAtRight";
constexpr char GroupChartLegendPosition[]      = "actionGroupChartLegendPosition";
constexpr char ChartEditorResizeSubChart[]     = "actionChartEditorResizeSubChart";
constexpr char ChartEditorPointerSelector[]    = "actionChartEditorPointerSelector";
constexpr char ChartEditorRectSelector[]       = "actionChartEditorRectSelector";
constexpr char ChartEditorEllipseSelector[]    = "actionChartEditorEllipseSelector";
constexpr char ChartEditorPolygonSelector[]    = "actionChartEditorPolygonSelector";
constexpr char ChartEditorAddCrossMarker[]     = "actionChartEditorAddCrossMarker";
constexpr char ChartEditorAddHLineMarker[]     = "actionChartEditorAddHLineMarker";
constexpr char ChartEditorAddVLineMarker[]     = "actionChartEditorAddVLineMarker";
constexpr char ChartEditorAddArrowMarker[]     = "actionChartEditorAddArrowMarker";
constexpr char ChartEditorAddTextMarker[]      = "actionChartEditorAddTextMarker";
constexpr char ChartEditorDataProbe[]          = "actionChartEditorDataProbe";
constexpr char ChartDataPickerSetting[]        = "actionChartDataPickerSetting";
// ---- 视图 ----
constexpr char ShowWorkFlowArea[]        = "actionShowWorkFlowArea";
constexpr char ShowWorkFlowManagerArea[] = "actionShowWorkFlowManagerArea";
constexpr char ShowChartArea[]           = "actionShowChartArea";
constexpr char ShowChartManagerArea[]    = "actionShowChartManagerArea";
constexpr char ShowDataArea[]            = "actionShowDataArea";
constexpr char ShowDataManagerArea[]     = "actionShowDataManagerArea";
constexpr char ShowMessageLogView[]      = "actionShowMessageLogView";
constexpr char ShowSettingWidget[]       = "actionShowSettingWidget";
constexpr char ShowLeftSideBar[]         = "actionShowLeftSideBar";
constexpr char ShowRightSideBar[]        = "actionShowRightSideBar";
constexpr char ShowAgentArea[]           = "actionShowAgentArea";
constexpr char ShowDataLinkTable[]      = "actionShowDataLinkTable";
constexpr char ShowMarkdownView[]       = "actionShowMarkdownView";
constexpr char ResetDefaultLayout[]      = "actionResetDefaultLayout";
constexpr char ManageLayouts[]           = "actionManageLayouts";
// ---- 工作流 ----
constexpr char WorkflowNew[]                   = "actionWorkflowNew";
constexpr char WorkflowEnableItemLinkageMove[] = "actionWorkflowEnableItemLinkageMove";
constexpr char ItemSetGroup[]                  = "actionItemSetGroup";
constexpr char ItemCancelGroup[]               = "actionItemCancelGroup";
constexpr char WorkflowLinkEnable[]            = "actionWorkflowLinkEnable";
constexpr char StartDrawRect[]                 = "actionStartDrawRect";
constexpr char StartDrawText[]                 = "actionStartDrawText";
constexpr char AddBackgroundPixmap[]           = "actionAddBackgroundPixmap";
constexpr char LockBackgroundPixmap[]          = "actionLockBackgroundPixmap";
constexpr char EnableItemMoveWithBackground[]  = "actionEnableItemMoveWithBackground";
constexpr char WorkflowShowGrid[]              = "actionWorkflowShowGrid";
constexpr char WorkflowViewLock[]              = "actionWorkflowViewLock";
constexpr char WorkflowViewMarker[]            = "actionWorkflowViewMarker";
constexpr char WorkflowRun[]                   = "actionWorkflowRun";
constexpr char WorkflowTerminate[]             = "actionWorkflowTerminate";
constexpr char ExportWorkflowSceneToImage[]    = "actionExportWorkflowSceneToImage";
constexpr char ExportWorkflowSceneToPNG[]      = "actionExportWorkflowSceneToPNG";
// ---- QActionGroup（objectName，非action，仅作统一登记） ----
constexpr char GroupChartPickers[]          = "actionGroupChartPickers";
constexpr char GroupChartPickerTextRegion[] = "actionGroupChartPickerTextRegion";
constexpr char GroupWorkflowStartEdit[]     = "actionGroupWorkflowStartEdit";
}  // namespace Action

/**
 * @brief 主程序创建的固定 dock 窗口及其内容 widget 的 objectName 契约
 *
 * dock 名称参与 UI 状态持久化（ADS saveState/restoreState 按名称序列化），禁止改值
 */
namespace Dock
{
// ---- dock 内容 widget ----
constexpr char WorkFlowOperateWidget[]  = "da_workFlowOperateWidget";
constexpr char WorkflowNodeListWidget[] = "da_workflowNodeListWidget";
constexpr char ChartOperateWidget[]     = "da_chartOperateWidget";
constexpr char ChartManageWidget[]      = "da_chartManageWidget";
constexpr char DataOperateWidget[]      = "da_dataOperateWidget";
constexpr char DataManageWidget[]       = "da_dataManageWidget";
constexpr char SettingContainerWidget[] = "da_settingContainerWidget";
constexpr char MessageLogViewWidget[]   = "da_messageLogViewWidget";
constexpr char UndoHistoryWidget[]      = "da_undoHistoryWidget";  ///< 撤销历史面板（005 T1.21，widget 在 DAGui）
constexpr char AgentDockWidget[]        = "da_agentDockWidget";
constexpr char MarkdownView[]           = "da_markdownView";
constexpr char DataLinkTableWidget[]    = "da_dataLinkTableWidget";
constexpr char DataStatsWidget[]        = "da_dataStatsWidget";  ///< 数据统计分析窗口（懒创建浮动 dock 的内容 widget）
// ---- dock 窗口 ----
constexpr char WorkFlowOperateWidgetDock[]  = "da_workFlowOperateWidgetDock";
constexpr char ChartOperateWidgetDock[]     = "da_chartOperateWidgetDock";
constexpr char DataOperateWidgetDock[]      = "da_dataOperateWidgetDock";
constexpr char WorkflowNodeListWidgetDock[] = "da_workflowNodeListWidgetDock";
constexpr char ChartManageWidgetDock[]      = "da_chartManageWidgetDock";
constexpr char DataManageWidgetDock[]       = "da_dataManageWidgetDock";
constexpr char SettingDock[]                = "da_settingDock";
constexpr char AgentDockWidgetDock[]        = "da_agentDockWidgetDock";
constexpr char MessageLogViewWidgetDock[]   = "da_messageLogViewWidgetDock";
constexpr char UndoHistoryWidgetDock[]      = "da_undoHistoryWidgetDock";
constexpr char MarkdownViewDock[]           = "da_markdownViewDock";
constexpr char DataLinkTableWidgetDock[]    = "da_dataLinkTableWidgetDock";
constexpr char DataStatsWidgetDock[]       = "da_dataStatsWidgetDock";  ///< 数据统计分析浮动 dock（懒创建）
}  // namespace Dock

/**
 * @brief 主程序创建的菜单 objectName 契约
 */
namespace Menu
{
constexpr char InsertRow[]                  = "menuInsertRow";
constexpr char InsertColumn[]               = "menuInsertColumn";
constexpr char Fill[]                       = "menuFill";  ///< 填充下拉子菜单（005 T1.24）
constexpr char Note[]                       = "menuNote";  ///< 批注下拉子菜单（005 T1.26）
constexpr char FreezeColumns[]              = "menuFreezeColumns";  ///< 冻结列下拉子菜单（006 T1.8，挂在 actionFreezeColumns 下）
constexpr char Sort[]                       = "menuSort";  ///< 排序下拉子菜单（挂在 actionSort 下）
constexpr char ExportData[]                 = "menuExportData";
constexpr char ExportWorkflowSceneToImage[] = "exportWorkflowSceneToImageMenu";
constexpr char ChartPickSetting[]           = "mMenuChartPickSetting";  ///< 历史命名，保留
constexpr char ChartLegendPosition[]        = "mMenuChartLegendPosition";  ///< 图例位置菜单（挂在actionChartEnableLegend下）
constexpr char ViewLineMarkers[]            = "menuViewLineMarkers";
}  // namespace Menu

/**
 * @brief 把契约常量转为 QString 的便捷函数
 */
inline QString uiName(const char* name)
{
    return QString::fromUtf8(name);
}

}  // namespace UiNames
}  // namespace DA
#endif  // DAUOBJECTNAMES_H
