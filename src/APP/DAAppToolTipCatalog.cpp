#include "DAAppToolTipCatalog.h"

#include "Common/ToolTip/DAToolTipManager.h"
#include "Common/ToolTip/DAToolTipResource.h"
#include "DAUiObjectNames.h"

namespace DA
{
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

    // ===== 数据操作 › 数据变换 =====

    // 分列（004 T1.9）：HTML 模板 + WebP 动画；文案走 .ts
    manager.registerTexts(QString::fromUtf8(UiNames::Action::SplitColumn), [] {
        DAToolTipTextMap texts;
        texts.insert(QStringLiteral("title"), tr("Split Column"));  // cn:分列
        texts.insert(QStringLiteral("summary"),
                     tr("Split one column into several by a delimiter, a regular expression or fixed widths; "
                        "the source column is kept."));  // cn:按分隔符、正则或固定宽度拆成多列，原列保留。
        texts.insert(QStringLiteral("step1"), tr("Select one column"));        // cn:选中一列
        texts.insert(QStringLiteral("step2"), tr("Choose a split mode"));      // cn:选择拆分方式
        texts.insert(QStringLiteral("step3"), tr("Preview and confirm"));      // cn:预览并确认
        texts.insert(QStringLiteral("footer"),
                     tr("Data Operations > Data Transform (or table context menu) · Undo with Ctrl+Z"));  // cn:入口：数据操作 > 数据变换（或表体右键） · Ctrl+Z 可撤销
        return texts;
    });

    manager.install();
}
}  // namespace DA