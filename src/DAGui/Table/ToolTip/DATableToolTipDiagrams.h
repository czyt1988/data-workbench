#ifndef DATABLETOOLTIPDIAGRAMS_H
#define DATABLETOOLTIPDIAGRAMS_H

#include "Common/ToolTip/DAToolTipContent.h"
#include "DAGUIAPI.h"
#include <QStringList>

namespace DA
{
/**
 * @brief 分列示意图的文案与示例数据
 *
 * 示意图本身不写死 UI 文案：所有文字由内容构造器注入（构造器内 tr()），
 * 这样同一张图可复用于中文/英文，也便于以后换示例数据。
 */
struct DAGUI_API DASplitColumnDiagramData
{
    QString sourceCaption;     ///< 顶部左侧：源列说明，如「源列：地区」
    QString sourceHeaderName;  ///< 源列表头示例名，如「地区」
    QString delimiterHint;     ///< 顶部右侧：拆分依据，如「按 , 拆分」
    QString resultHint;       ///< 结束徽标：结果列数，如「结果 %1 列」
    QString keepHint;         ///< 底部说明：如「原列保留」
    QStringList resultHeaders;  ///< 结果列表头（省/市/区）
    QStringList sampleRows;     ///< 示例行：完整源文本，逗号分隔
};

/**
 * @brief 「分列」动作的程序化示意图
 *
 * 时间轴：表格淡入 → 源列高亮 → 分隔符切分线 → 结果列逐列展开 → 结果徽标 + 原列保留。
 * 纯 QPainter 绘制，无图片资源，可随主题/DPI 自适应。
 */
class DAGUI_API DASplitColumnDiagram : public DAToolTipDiagram
{
public:
    explicit DASplitColumnDiagram(const DASplitColumnDiagramData& data = DASplitColumnDiagramData());

    QSize sizeHint() const override;
    int durationMs() const override;
    void paint(QPainter* painter,
               const QRectF& rect,
               qreal progress,
               const DAToolTipStyle& style) const override;

private:
    DASplitColumnDiagramData m_data;
};
}  // namespace DA

#endif  // DATABLETOOLTIPDIAGRAMS_H