#include "Table/ToolTip/DATableToolTipDiagrams.h"

#include <QFont>
#include <QFontMetricsF>
#include <QPainter>
#include <QPen>
#include <QRectF>
#include <QVector>
#include <QtMath>

namespace DA
{
namespace
{
constexpr qreal kSourceW = 168.0;
constexpr qreal kColumnW = 62.0;
constexpr qreal kColumnGap = 4.0;
constexpr qreal kSourceGap = 5.0;
constexpr qreal kHeaderH = 21.0;
constexpr qreal kRowH = 21.0;

qreal smoothStep(qreal edge0, qreal edge1, qreal x)
{
    if (qFuzzyCompare(edge0, edge1)) {
        return x >= edge1 ? 1.0 : 0.0;
    }
    const qreal t = qBound< qreal >(0.0, (x - edge0) / (edge1 - edge0), 1.0);
    return t * t * (3.0 - 2.0 * t);
}

QColor colorWithAlpha(const QColor& color, qreal alpha)
{
    QColor c = color;
    c.setAlphaF(qBound< qreal >(0.0, c.alphaF() * alpha, 1.0));
    return c;
}

QColor colorWithAlpha(const QColor& color, int alpha)
{
    return colorWithAlpha(color, alpha / 255.0);
}

QFont scaledFont(const QFont& base, qreal deltaPt, bool bold = false)
{
    QFont f = base;
    const qreal pt = f.pointSizeF() > 0.0 ? f.pointSizeF() : 9.0;
    f.setPointSizeF(qMax< qreal >(6.5, pt + deltaPt));
    f.setBold(bold);
    return f;
}

void drawBadge(QPainter* painter,
               const QRectF& rightAnchor,
               const QFont& font,
               const QString& text,
               qreal alpha,
               const QColor& background,
               const QColor& foreground)
{
    if (alpha <= 0.001) {
        return;
    }
    const QFontMetricsF fm(font);
    const qreal textW  = fm.horizontalAdvance(text);
    const qreal width  = textW + 18.0;
    const qreal height = 18.0;
    const QRectF rect(rightAnchor.right() - width, rightAnchor.top(), width, height);

    painter->setPen(Qt::NoPen);
    painter->setBrush(colorWithAlpha(background, alpha));
    painter->drawRoundedRect(rect, height / 2.0, height / 2.0);

    painter->setFont(font);
    painter->setPen(colorWithAlpha(foreground, alpha));
    painter->drawText(rect, Qt::AlignCenter, text);
}
}  // namespace

/**
 * @brief 默认（英文）示意图数据
 *
 * 正式内容由 DAAppToolTipCatalog 用 tr() 覆盖为当前语言。
 */
DASplitColumnDiagram::DASplitColumnDiagram(const DASplitColumnDiagramData& data) : m_data(data)
{
    if (m_data.sourceCaption.isEmpty()) {
        m_data.sourceCaption = QStringLiteral("Source: Region");
    }
    if (m_data.sourceHeaderName.isEmpty()) {
        m_data.sourceHeaderName = QStringLiteral("Region");
    }
    if (m_data.delimiterHint.isEmpty()) {
        m_data.delimiterHint = QStringLiteral("Split by \",\"");
    }
    if (m_data.resultHint.isEmpty()) {
        m_data.resultHint = QStringLiteral("%1 columns");
    }
    if (m_data.keepHint.isEmpty()) {
        m_data.keepHint = QStringLiteral("Source column kept");
    }
    if (m_data.resultHeaders.isEmpty()) {
        m_data.resultHeaders = QStringList { QStringLiteral("Province"),
                                             QStringLiteral("City"),
                                             QStringLiteral("District") };
    }
    if (m_data.sampleRows.isEmpty()) {
        m_data.sampleRows = QStringList { QStringLiteral("Zhejiang,Hangzhou,Xihu"),
                                          QStringLiteral("Jiangsu,Nanjing,Xuanwu"),
                                          QStringLiteral("Guangdong,Shenzhen,Nanshan") };
    }
}

QSize DASplitColumnDiagram::sizeHint() const
{
    return QSize(428, 132);
}

int DASplitColumnDiagram::durationMs() const
{
    return 1600;
}

/**
 * @brief 绘制分列示意图（时间轴见类注释）
 */
void DASplitColumnDiagram::paint(QPainter* painter,
                                 const QRectF& rect,
                                 qreal progress,
                                 const DAToolTipStyle& style) const
{
    const qreal p = qBound< qreal >(0.0, progress, 1.0);
    if (p <= 0.0) {
        return;
    }

    const qreal reveal        = smoothStep(0.0, 0.10, p);
    const qreal sourceActive  = smoothStep(0.06, 0.16, p);
    const qreal guideAlpha    = smoothStep(0.14, 0.24, p) * (1.0 - smoothStep(0.66, 0.78, p));
    const qreal splitProgress = smoothStep(0.36, 0.78, p);

    const int columnCount = qMax(1, m_data.resultHeaders.size());
    const qreal tableW    = kSourceW + kSourceGap + columnCount * kColumnW + (columnCount - 1) * kColumnGap;
    const qreal tableH    = kHeaderH + m_data.sampleRows.size() * kRowH;
    const qreal top       = rect.top() + 26.0;
    const qreal left      = rect.left() + (rect.width() - tableW) / 2.0;
    const qreal tableBottom = top + tableH;

    painter->save();
    painter->setRenderHint(QPainter::Antialiasing, true);
    painter->setRenderHint(QPainter::TextAntialiasing, true);

    const QFont baseFont = painter->font();
    const QFont cellFont = scaledFont(baseFont, -1.0);
    const QFont headFont = scaledFont(baseFont, -1.0, true);
    const QFont smallFont = scaledFont(baseFont, -1.6);
    const QFontMetricsF cellMetrics(cellFont);
    const QFontMetricsF smallMetrics(smallFont);
    const qreal commaWidth = cellMetrics.horizontalAdvance(QStringLiteral(","));

    const QPen gridPen(style.cellBorder, 1.0);

    // 预解析示例行（逗号分隔），保证每列取到同一行同一段
    QVector< QStringList > rowParts;
    rowParts.reserve(m_data.sampleRows.size());
    for (const QString& row : m_data.sampleRows) {
        rowParts.append(row.split(QLatin1Char(',')));
    }

    // —— 表格主体（整体淡入）——
    painter->save();
    painter->setOpacity(reveal);

    // 源列表头
    painter->setPen(gridPen);
    painter->setBrush(style.sourceHeaderBackground);
    painter->drawRect(QRectF(left, top, kSourceW, kHeaderH));
    painter->setFont(headFont);
    painter->setPen(style.sourceHeaderText);
    painter->drawText(QRectF(left, top, kSourceW, kHeaderH), Qt::AlignCenter, m_data.sourceHeaderName);

    // 源列数据行
    for (int r = 0; r < rowParts.size(); ++r) {
        const qreal rowTop = top + kHeaderH + r * kRowH;
        painter->setPen(gridPen);
        painter->setBrush(style.cellBackground);
        painter->drawRect(QRectF(left, rowTop, kSourceW, kRowH));

        const qreal baseline = rowTop + (kRowH + cellMetrics.ascent() - cellMetrics.descent()) / 2.0;
        qreal x              = left + 8.0;
        const QStringList& parts = rowParts.at(r);
        painter->setFont(cellFont);
        for (int k = 0; k < parts.size(); ++k) {
            painter->setPen(style.text);
            painter->drawText(QPointF(x, baseline), parts.at(k));
            x += cellMetrics.horizontalAdvance(parts.at(k));
            if (k + 1 < parts.size()) {
                const QColor commaColor = guideAlpha > 0.001 ? colorWithAlpha(style.accent, guideAlpha) : style.text;
                painter->setPen(commaColor);
                painter->drawText(QPointF(x, baseline), QStringLiteral(","));
                x += commaWidth;
            }
        }
    }

    // 分隔符切分线：逐行计算逗号位置，避免不同行宽度不一致时错位
    if (guideAlpha > 0.001) {
        QPen guidePen(colorWithAlpha(style.accent, 0.95 * guideAlpha), 1.2, Qt::DashLine);
        guidePen.setDashPattern(QVector< qreal > { 2.0, 2.0 });
        for (int r = 0; r < rowParts.size(); ++r) {
            const QStringList& parts = rowParts.at(r);
            if (parts.size() < 2) {
                continue;
            }
            const qreal rowTop = top + kHeaderH + r * kRowH;
            qreal x            = left + 8.0;
            for (int k = 0; k + 1 < parts.size(); ++k) {
                x += cellMetrics.horizontalAdvance(parts.at(k));
                const qreal cutX = x + commaWidth / 2.0;
                painter->setPen(guidePen);
                painter->drawLine(QPointF(cutX, rowTop), QPointF(cutX, rowTop + kRowH));
                x += commaWidth;
            }
        }
    }

    // 源列强调边框（说明“这一列是源”）
    if (sourceActive > 0.001) {
        QPen sourcePen(colorWithAlpha(style.accent, 0.9 * sourceActive), 1.4);
        painter->setPen(sourcePen);
        painter->setBrush(Qt::NoBrush);
        painter->drawRect(QRectF(left + 0.7, top + 0.7, kSourceW - 1.4, tableH - 1.4));
    }

    // —— 结果列：连续展开（每列跟随前一列的当前宽度），文字在列宽足够后淡入 ——
    qreal columnLeft = left + kSourceW + kSourceGap;
    for (int i = 0; i < columnCount; ++i) {
        const qreal stagger = 0.04 * i;
        const qreal grow    = smoothStep(0.36 + stagger, 0.70 + stagger, p);
        if (grow <= 0.001) {
            continue;
        }
        const qreal visibleW  = kColumnW * grow;
        const qreal textAlpha = smoothStep(0.48 + stagger, 0.68 + stagger, p);

        painter->save();
        painter->setClipRect(QRectF(columnLeft, top, visibleW, tableH), Qt::IntersectClip);

        // 结果列表头
        painter->setPen(gridPen);
        painter->setBrush(style.resultHeaderBackground);
        painter->drawRect(QRectF(columnLeft, top, kColumnW, kHeaderH));
        painter->setFont(headFont);
        painter->setPen(colorWithAlpha(style.resultHeaderText, textAlpha));
        painter->drawText(QRectF(columnLeft, top, kColumnW, kHeaderH),
                          Qt::AlignCenter,
                          m_data.resultHeaders.value(i));

        // 结果列数据
        for (int r = 0; r < rowParts.size(); ++r) {
            const qreal rowTop = top + kHeaderH + r * kRowH;
            painter->setPen(gridPen);
            painter->setBrush(style.cellBackground);
            painter->drawRect(QRectF(columnLeft, rowTop, kColumnW, kRowH));
            painter->setFont(cellFont);
            painter->setPen(colorWithAlpha(style.text, textAlpha));
            painter->drawText(QRectF(columnLeft + 6.0, rowTop, kColumnW - 8.0, kRowH),
                              Qt::AlignVCenter | Qt::AlignLeft,
                              rowParts.value(r).value(i));
        }
        painter->restore();

        if (visibleW > 0.5) {
            columnLeft += visibleW + kColumnGap;
        }
    }

    painter->restore();  // reveal

    // —— 顶部左侧：源列说明 ——
    painter->setFont(smallFont);
    painter->setPen(Qt::NoPen);
    painter->setBrush(style.accent);
    painter->drawEllipse(QPointF(left + 3.0, rect.top() + 8.5), 2.6, 2.6);
    painter->setPen(style.muted);
    painter->drawText(QPointF(left + 10.0, rect.top() + 12.0), m_data.sourceCaption);

    // —— 顶部右侧：拆分依据 → 结果徽标（交叉淡出）——
    const QRectF badgeAnchor(rect.left(), rect.top(), rect.width(), 20.0);
    const qreal hintAlpha = smoothStep(0.14, 0.23, p) * (1.0 - smoothStep(0.48, 0.56, p));
    drawBadge(painter,
              badgeAnchor,
              smallFont,
              m_data.delimiterHint,
              hintAlpha * reveal,
              style.badgeBackground,
              style.badgeText);

    const qreal resultAlpha = smoothStep(0.70, 0.84, p);
    const QString resultText = QString(QChar(0x2713)) + QStringLiteral(" ")
        + m_data.resultHint.arg(columnCount);
    drawBadge(painter,
              badgeAnchor,
              smallFont,
              resultText,
              resultAlpha * reveal,
              colorWithAlpha(style.success, 0.16),
              style.success);

    // —— 底部：原列保留 ——
    const qreal keepAlpha = smoothStep(0.74, 0.86, p);
    if (keepAlpha > 0.001) {
        painter->setFont(smallFont);
        painter->setPen(colorWithAlpha(style.success, keepAlpha));
        painter->drawText(QPointF(left, tableBottom + 14.0), QString(QChar(0x2713)) + QStringLiteral(" ") + m_data.keepHint);
    }

    // —— 底部右侧：展开进度（让“结果列在增加”这件事可读）——
    if (splitProgress > 0.001 && resultAlpha < 0.5) {
        painter->setFont(smallFont);
        painter->setPen(colorWithAlpha(style.muted, 0.9 * (1.0 - resultAlpha)));
        const QString progressText = m_data.resultHint.arg(columnCount);
        painter->drawText(QRectF(left, tableBottom + 2.0, tableW, 16.0),
                          Qt::AlignRight | Qt::AlignVCenter,
                          progressText);
    }

    painter->restore();
}
}  // namespace DA