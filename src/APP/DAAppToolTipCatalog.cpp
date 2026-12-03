#include "DAAppToolTipCatalog.h"

#include "Common/ToolTip/DAToolTipManager.h"
#include "DAUiObjectNames.h"
#include "Table/ToolTip/DATableToolTipDiagrams.h"

#include <QIcon>
#include <memory>

namespace DA
{
DAAppToolTipCatalog::DAAppToolTipCatalog(QObject* parent) : QObject(parent) {}

/**
 * @brief 注册内置富 Tooltip 并安装分发器
 *
 * 目前只覆盖「分列」作为参考实现；后续按本文件的分组逐条补齐。
 */
void DAAppToolTipCatalog::install()
{
    DAToolTipManager& manager = DAToolTipManager::instance();

    // ===== 数据操作 › 数据变换 =====

    // 分列（004 T1.9）：单列 → 多列，原列保留
    manager.registerContent(QString::fromUtf8(UiNames::Action::SplitColumn), [] {
        DASplitColumnDiagramData data;
        data.sourceCaption    = tr("Source column: %1").arg(tr("Region"));  // cn:源列：%1
        data.sourceHeaderName = tr("Region");                                // cn:地区
        data.delimiterHint    = tr("Split by \",\"");                        // cn:按「,」拆分
        data.resultHint       = tr("Result: %1 columns");                    // cn:结果 %1 列
        data.keepHint         = tr("Source column kept");                    // cn:原列保留
        data.resultHeaders    = QStringList { tr("Province"), tr("City"), tr("District") };  // cn:省/市/区
        data.sampleRows       = QStringList {
            tr("Zhejiang,Hangzhou,Xihu"),   // cn:浙江,杭州,西湖
            tr("Jiangsu,Nanjing,Xuanwu"),   // cn:江苏,南京,玄武
            tr("Guangdong,Shenzhen,Nanshan")  // cn:广东,深圳,南山
        };

        DAToolTipContent content;
        content.title   = tr("Split Column");  // cn:分列
        content.summary = tr("Split one column into several by a delimiter, a regular expression or fixed widths; "
                             "the source column is kept.");  // cn:按分隔符、正则或固定宽度拆成多列，原列保留。
        content.steps   = QStringList {
            tr("Select one column"),        // cn:选中一列
            tr("Choose a split mode"),      // cn:选择拆分方式
            tr("Preview and confirm"),      // cn:预览并确认
        };
        content.footer = tr("Data Operations > Data Transform (or table context menu) · Undo with Ctrl+Z");  // cn:入口：数据操作 > 数据变换（或表体右键） · Ctrl+Z 可撤销
        content.icon   = QIcon(QStringLiteral(":/DAGui/icon/split-column.svg"));
        content.diagram = std::make_shared< DASplitColumnDiagram >(data);
        return content;
    });

    manager.install();
}
}  // namespace DA