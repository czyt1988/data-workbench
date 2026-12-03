#include "Common/ToolTip/DARichToolTip.h"

#include "Common/ToolTip/DAToolTipStyle.h"
#include <QApplication>
#include <QElapsedTimer>
#include <QFontInfo>
#include <QFontMetricsF>
#include <QGuiApplication>
#include <QPainter>
#include <QPainterPath>
#include <QPointer>
#include <QScreen>
#include <QTextLayout>
#include <QTextOption>
#include <QTimer>
#include <QtMath>
#include <memory>

namespace DA
{
namespace
{
// 面板尺寸与间距（逻辑像素）
constexpr int kPanelWidth    = 460;
constexpr int kPadX          = 16;
constexpr int kPadTop        = 13;
constexpr int kTitleH        = 22;
constexpr int kSummaryGap    = 6;
constexpr int kDiagramGapTop = 9;
constexpr int kDiagramGapBot = 11;
constexpr int kStepsGap      = 9;
constexpr int kFooterH       = 15;
constexpr int kPadBottom     = 11;
constexpr qreal kPanelRadius = 7.0;
constexpr qreal kStepRowH    = 22.0;
constexpr qreal kStepRowGap  = 4.0;

QFont scaledFont(const QFont& base, qreal deltaPt, bool bold)
{
    QFont f = base;
    qreal pt = f.pointSizeF();
    if (pt <= 0.0) {
        pt = QFontInfo(f).pointSizeF();
    }
    if (pt > 0.0) {
        f.setPointSizeF(qMax< qreal >(7.0, pt + deltaPt));
    }
    f.setBold(bold);
    return f;
}
}  // namespace

/**
 * @brief DARichToolTip 的私有实现
 */
class DARichToolTip::PrivateData
{
public:
    DA_DECLARE_PUBLIC(DARichToolTip)
    explicit PrivateData(DARichToolTip* p) : q_ptr(p) {}

    DAToolTipContent content;
    DAToolTipStyle style;
    QPointer< QWidget > anchor;

    QSize panelSize { kPanelWidth, 0 };
    QRectF diagramRect;
    QRect diagramRectI;
    qreal summaryTop { 0.0 };
    qreal summaryHeight { 0.0 };
    qreal footerTop { 0.0 };
    bool hasFooter { false };

    QFont titleFont;
    QFont bodyFont;
    QFont smallFont;
    QFont stepFont;
    std::unique_ptr< QTextLayout > summaryLayout;

    struct StepItem
    {
        QRectF badge;
        QRectF text;
        QString label;
        int number { 0 };
    };
    QVector< StepItem > stepItems;
    QVector< QPointF > stepArrows;
    qreal stepsHeight { 0.0 };

    // 静态层缓存（标题/正文/步骤/页脚/示意图底板）
    QPixmap staticCache;
    QSize cachedSize;
    qreal cachedDpr { 1.0 };
    bool cacheDirty { true };

    QTimer* frameTimer { nullptr };
    QElapsedTimer clock;
    qreal progress { 1.0 };
    int duration { 0 };
    bool animationEnabled { true };

    void layout();
    void ensureStaticCache();
    void paintStatic(QPainter& p);
    void paintAll(QPainter& p, qreal timeline);
    void positionNear(const QRect& anchorRect, const QPoint& globalPos);
    void startAnimation();
};

namespace
{
qreal smoothStep(qreal edge0, qreal edge1, qreal x)
{
    if (qFuzzyCompare(edge0, edge1)) {
        return x >= edge1 ? 1.0 : 0.0;
    }
    const qreal t = qBound< qreal >(0.0, (x - edge0) / (edge1 - edge0), 1.0);
    return t * t * (3.0 - 2.0 * t);
}
}  // namespace

// ---------------------------------------------------------------- 布局

void DARichToolTip::PrivateData::layout()
{
    style = DAToolTipStyle::fromPalette(QApplication::palette());

    titleFont = scaledFont(q_ptr->font(), 1.5, true);
    bodyFont  = scaledFont(q_ptr->font(), 0.0, false);
    smallFont = scaledFont(q_ptr->font(), -0.5, false);
    stepFont  = scaledFont(q_ptr->font(), -0.5, false);

    const qreal contentW = kPanelWidth - 2 * kPadX;

    summaryLayout.reset();
    summaryHeight = 0.0;

    qreal y = kPadTop + kTitleH;

    if (!content.summary.isEmpty()) {
        summaryLayout.reset(new QTextLayout(content.summary, bodyFont));
        QTextOption option;
        option.setWrapMode(QTextOption::WrapAtWordBoundaryOrAnywhere);
        option.setAlignment(Qt::AlignLeft | Qt::AlignTop);
        summaryLayout->setTextOption(option);
        summaryLayout->beginLayout();
        qreal lineY = 0.0;
        while (true) {
            QTextLine line = summaryLayout->createLine();
            if (!line.isValid()) {
                break;
            }
            line.setLineWidth(contentW);
            line.setPosition(QPointF(0.0, lineY));
            lineY += line.height();
        }
        summaryLayout->endLayout();
        summaryHeight = lineY;
        y += kSummaryGap;
        summaryTop = y;
        y += summaryHeight;
    }

    diagramRect = QRectF();
    if (content.diagram) {
        const QSize hint = content.diagram->sizeHint();
        y += kDiagramGapTop;
        diagramRect = QRectF(kPadX, y, contentW, qMax(48, hint.height()));
        y += diagramRect.height();
    }

    // 步骤：先按内容区宽度折行，再整体平移到 stepsTop
    stepItems.clear();
    stepArrows.clear();
    qreal stepsTop = 0.0;
    if (!content.steps.isEmpty()) {
        const QFontMetricsF fm(stepFont);
        const qreal badgeD    = 18.0;
        const qreal badgeGap  = 6.0;
        const qreal arrowGap  = 20.0;
        qreal rowY            = 0.0;
        qreal x               = 0.0;
        int row               = 0;
        QVector< int > rowOfItem;
        for (int i = 0; i < content.steps.size(); ++i) {
            const QString label = fm.elidedText(content.steps.at(i), Qt::ElideRight, int(contentW - badgeD - badgeGap));
            const qreal textW   = fm.horizontalAdvance(label);
            const qreal itemW   = badgeD + badgeGap + textW;
            if (x > 0.0 && x + itemW > contentW) {
                rowY += kStepRowH + kStepRowGap;
                x = 0.0;
                ++row;
            }
            StepItem item;
            item.number = i + 1;
            item.label  = label;
            item.badge  = QRectF(kPadX + x, rowY + (kStepRowH - badgeD) / 2.0, badgeD, badgeD);
            item.text   = QRectF(kPadX + x + badgeD + badgeGap, rowY, textW, kStepRowH);
            stepItems.append(item);
            rowOfItem.append(row);
            x += itemW + arrowGap;
        }
        for (int i = 0; i + 1 < stepItems.size(); ++i) {
            if (rowOfItem.at(i) != rowOfItem.at(i + 1)) {
                continue;
            }
            const StepItem& item = stepItems.at(i);
            stepArrows.append(QPointF(item.text.right() + 7.0, item.text.center().y()));
        }
        stepsHeight = rowY + kStepRowH;

        y += kDiagramGapBot;
        stepsTop = y;
        y += stepsHeight;
    }

    hasFooter = !content.footer.isEmpty();
    footerTop = 0.0;
    if (hasFooter) {
        y += kStepsGap;
        footerTop = y;
        y += kFooterH;
    }
    y += kPadBottom;

    for (StepItem& item : stepItems) {
        item.badge.translate(0.0, stepsTop);
        item.text.translate(0.0, stepsTop);
    }
    for (QPointF& p : stepArrows) {
        p.setY(p.y() + stepsTop);
    }

    panelSize = QSize(kPanelWidth, qCeil(y));
    diagramRectI = diagramRect.toRect().adjusted(-2, -2, 2, 2);
}

// ---------------------------------------------------------------- 静态层

void DARichToolTip::PrivateData::ensureStaticCache()
{
    const qreal dpr = q_ptr->devicePixelRatioF();
    if (!cacheDirty && cachedSize == q_ptr->size() && qFuzzyCompare(cachedDpr, dpr)) {
        return;
    }
    if (q_ptr->width() <= 0 || q_ptr->height() <= 0) {
        return;
    }
    QPixmap pixmap(QSize(qCeil(q_ptr->width() * dpr), qCeil(q_ptr->height() * dpr)));
    pixmap.setDevicePixelRatio(dpr);
    pixmap.fill(Qt::transparent);

    QPainter p(&pixmap);
    p.setRenderHint(QPainter::Antialiasing, true);
    p.setRenderHint(QPainter::TextAntialiasing, true);
    paintStatic(p);
    p.end();

    staticCache = pixmap;
    cachedSize  = q_ptr->size();
    cachedDpr   = dpr;
    cacheDirty  = false;
}

void DARichToolTip::PrivateData::paintStatic(QPainter& p)
{
    const QRectF panel(0.5, 0.5, panelSize.width() - 1.0, panelSize.height() - 1.0);
    QPainterPath path;
    path.addRoundedRect(panel, kPanelRadius, kPanelRadius);
    p.setPen(QPen(style.border, 1.0));
    p.setBrush(style.background);
    p.drawPath(path);

    // —— 标题行 ——
    qreal x = kPadX;
    if (!content.icon.isNull()) {
        const QRect iconRect(int(x), kPadTop + 1, 20, 20);
        content.icon.paint(&p, iconRect, Qt::AlignCenter, QIcon::Normal, QIcon::Off);
        x += 28.0;
    }
    QFontMetricsF titleMetrics(titleFont);
    p.setFont(titleFont);
    p.setPen(style.title);
    const qreal baseline = kPadTop + (kTitleH + titleMetrics.ascent() - titleMetrics.descent()) / 2.0;
    const QString titleText =
        titleMetrics.elidedText(content.title, Qt::ElideRight, int(kPanelWidth - kPadX - x));
    p.drawText(QPointF(x, baseline), titleText);

    // —— 一句话说明 ——
    if (summaryLayout) {
        p.save();
        p.translate(kPadX, summaryTop);
        p.setPen(style.text);
        summaryLayout->draw(&p, QPointF(0.0, 0.0));
        p.restore();
    }

    // —— 示意图底板（示意图本身在动画层绘制）——
    if (content.diagram) {
        p.setPen(Qt::NoPen);
        p.setBrush(style.diagramBackground);
        p.drawRoundedRect(diagramRect, 5.0, 5.0);
    }

    // —— 步骤 ——
    for (const StepItem& item : stepItems) {
        p.setPen(Qt::NoPen);
        p.setBrush(style.accentSoft);
        p.drawEllipse(item.badge);

        p.setFont(stepFont);
        p.setPen(style.accent);
        p.drawText(item.badge, Qt::AlignCenter, QString::number(item.number));

        p.setPen(style.text);
        p.drawText(item.text, Qt::AlignVCenter | Qt::AlignLeft, item.label);
    }

    if (!stepArrows.isEmpty()) {
        QFont arrowFont = smallFont;
        if (arrowFont.pointSizeF() > 0.0) {
            arrowFont.setPointSizeF(arrowFont.pointSizeF() + 2.0);
        }
        p.setFont(arrowFont);
        p.setPen(style.muted);
        for (const QPointF& pt : stepArrows) {
            p.drawText(QRectF(pt.x() - 5.0, pt.y() - 9.0, 10.0, 18.0), Qt::AlignCenter, QString(QChar(0x203A)));
        }
    }

    // —— 页脚 ——
    if (hasFooter) {
        p.setPen(QPen(style.gridLine, 1.0));
        p.drawLine(QPointF(kPadX, footerTop - 5.0), QPointF(kPanelWidth - kPadX, footerTop - 5.0));

        QFontMetricsF fm(smallFont);
        p.setFont(smallFont);
        p.setPen(style.muted);
        const QString footerText = fm.elidedText(content.footer, Qt::ElideRight, int(kPanelWidth - 2 * kPadX));
        p.drawText(QRectF(kPadX, footerTop, kPanelWidth - 2 * kPadX, kFooterH),
                   Qt::AlignVCenter | Qt::AlignLeft,
                   footerText);
    }
}

void DARichToolTip::PrivateData::paintAll(QPainter& p, qreal timeline)
{
    ensureStaticCache();
    if (!staticCache.isNull()) {
        p.drawPixmap(0, 0, staticCache);
    }
    if (content.diagram) {
        p.save();
        p.setClipRect(diagramRect);
        p.translate(diagramRect.topLeft());
        content.diagram->paint(&p,
                               QRectF(QPointF(0.0, 0.0), diagramRect.size()),
                               qBound< qreal >(0.0, timeline, 1.0),
                               style);
        p.restore();
    }
}

// ---------------------------------------------------------------- 定位与动画

void DARichToolTip::PrivateData::positionNear(const QRect& anchorRect, const QPoint& globalPos)
{
    const QPoint base = globalPos.isNull() ? anchorRect.bottomLeft() + QPoint(0, 12) : globalPos;
    QScreen* screen   = QGuiApplication::screenAt(base);
    if (!screen) {
        screen = QGuiApplication::primaryScreen();
    }
    if (!screen) {
        q_ptr->move(base + QPoint(18, 22));
        return;
    }
    const QRect avail = screen->availableGeometry();
    const int w       = q_ptr->width();
    const int h       = q_ptr->height();
    int x             = base.x() + 18;
    int y             = base.y() + 22;
    if (x + w > avail.right() - 8) {
        x = base.x() - w - 12;
    }
    if (y + h > avail.bottom() - 8) {
        y = base.y() - h - 12;
    }
    x = qBound(avail.left() + 8, x, qMax(avail.left() + 8, avail.right() - w - 8));
    y = qBound(avail.top() + 8, y, qMax(avail.top() + 8, avail.bottom() - h - 8));
    q_ptr->move(x, y);
}

void DARichToolTip::PrivateData::startAnimation()
{
    if (!animationEnabled || !content.diagram || content.diagram->durationMs() <= 0) {
        progress = 1.0;
        frameTimer->stop();
        q_ptr->update();
        return;
    }
    duration = content.diagram->durationMs();
    progress = 0.0;
    clock.restart();
    frameTimer->start();
    if (q_ptr->isVisible() && !diagramRectI.isNull()) {
        q_ptr->update(diagramRectI);
    } else {
        q_ptr->update();
    }
}

// ---------------------------------------------------------------- 构造与公开接口

DARichToolTip::DARichToolTip(QWidget* parent) : QWidget(parent), d_ptr(new PrivateData(this))
{
    DA_D(d);
    setObjectName(QStringLiteral("DARichToolTip"));
    setWindowFlags(Qt::ToolTip | Qt::FramelessWindowHint | Qt::NoDropShadowWindowHint);
    setAttribute(Qt::WA_TranslucentBackground, true);
    setAttribute(Qt::WA_ShowWithoutActivating, true);
    setAttribute(Qt::WA_TransparentForMouseEvents, true);
    setFocusPolicy(Qt::NoFocus);
    setMouseTracking(false);

    d->frameTimer = new QTimer(this);
    d->frameTimer->setInterval(33);  // 30fps，够用且 CPU 占用极低
    d->frameTimer->setTimerType(Qt::CoarseTimer);
    connect(d->frameTimer, &QTimer::timeout, this, &DARichToolTip::onFrame);
}

DARichToolTip::~DARichToolTip() = default;

DARichToolTip* DARichToolTip::instance()
{
    static DARichToolTip* s_instance = new DARichToolTip();
    return s_instance;
}

void DARichToolTip::showContent(const DAToolTipContent& content,
                                const QRect& anchorGlobalRect,
                                const QPoint& globalPos,
                                QWidget* anchor)
{
    DA_D(d);
    if (!content.isValid()) {
        return;
    }
    d->content = content;
    d->anchor  = anchor;
    d->layout();
    resize(d->panelSize);
    d->cacheDirty = true;
    d->positionNear(anchorGlobalRect, globalPos);
    d->progress = 0.0;
    show();
    raise();
    d->startAnimation();
    update();
}

void DARichToolTip::hideTip()
{
    DA_D(d);
    d->frameTimer->stop();
    d->anchor.clear();
    hide();
}

void DARichToolTip::replay()
{
    DA_D(d);
    if (!isVisible()) {
        return;
    }
    d->startAnimation();
}

bool DARichToolTip::isTipVisible() const
{
    return isVisible();
}

void DARichToolTip::setAnimationEnabled(bool on)
{
    DA_D(d);
    d->animationEnabled = on;
    if (!on) {
        d->frameTimer->stop();
        d->progress = 1.0;
        update();
    }
}

bool DARichToolTip::isAnimationEnabled() const
{
    DA_DC(d);
    return d->animationEnabled;
}

void DARichToolTip::onFrame()
{
    DA_D(d);
    const qreal timeline = d->duration > 0 ? qreal(d->clock.elapsed()) / qreal(d->duration) : 1.0;
    qreal next           = qBound< qreal >(0.0, timeline, 1.0);
    if (next >= 1.0) {
        d->frameTimer->stop();
        next = 1.0;
    }
    if (qAbs(next - d->progress) < 0.0005 && next < 1.0) {
        return;
    }
    d->progress = next;
    if (!d->diagramRectI.isNull()) {
        update(d->diagramRectI);
    } else {
        update();
    }
}

// ---------------------------------------------------------------- 事件

void DARichToolTip::paintEvent(QPaintEvent* event)
{
    Q_UNUSED(event)
    DA_D(d);
    QPainter p(this);
    p.setRenderHint(QPainter::Antialiasing, true);
    p.setRenderHint(QPainter::TextAntialiasing, true);
    d->paintAll(p, d->progress);
}

void DARichToolTip::showEvent(QShowEvent* event)
{
    QWidget::showEvent(event);
    DA_D(d);
    if (!qFuzzyCompare(d->cachedDpr, devicePixelRatioF())) {
        d->cacheDirty = true;
    }
}

void DARichToolTip::hideEvent(QHideEvent* event)
{
    QWidget::hideEvent(event);
    DA_D(d);
    d->frameTimer->stop();
}

bool DARichToolTip::event(QEvent* event)
{
    const QEvent::Type type = event->type();
    if (type == QEvent::ApplicationPaletteChange || type == QEvent::PaletteChange || type == QEvent::ThemeChange
        || type == QEvent::FontChange || type == QEvent::ApplicationFontChange) {
        DA_D(d);
        if (d->content.isValid()) {
            d->layout();
            resize(d->panelSize);
            d->cacheDirty = true;
            update();
        }
    }
    return QWidget::event(event);
}

QImage DARichToolTip::renderPreview(const DAToolTipContent& content, qreal progress)
{
    DARichToolTip* tip = instance();
    PrivateData* d     = tip->d_func();
    d->content              = content;
    d->layout();
    tip->resize(d->panelSize);
    d->cacheDirty = true;
    d->ensureStaticCache();

    QImage image(d->panelSize, QImage::Format_ARGB32_Premultiplied);
    image.fill(Qt::transparent);
    QPainter p(&image);
    p.setRenderHint(QPainter::Antialiasing, true);
    p.setRenderHint(QPainter::TextAntialiasing, true);
    d->paintAll(p, qBound< qreal >(0.0, progress, 1.0));
    return image;
}
}  // namespace DA