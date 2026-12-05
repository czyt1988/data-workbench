#include "Common/ToolTip/DAToolTipHtmlToolTip.h"

#include "Common/ToolTip/DAToolTipStyle.h"
#include <QAbstractTextDocumentLayout>
#include <QApplication>
#include <QFontInfo>
#include <QGuiApplication>
#include <QLabel>
#include <QMovie>
#include <QPainter>
#include <QPainterPath>
#include <QPointer>
#include <QScreen>
#include <QTextDocument>
#include <QTextCharFormat>
#include <QTextCursor>
#include <QtMath>
#include <memory>

namespace DA
{
namespace
{
constexpr int kPanelWidth  = 460;
constexpr int kPadX        = 16;
constexpr int kPadTop      = 13;
constexpr int kPadBottom    = 11;
constexpr int kSlotGap     = 14;
constexpr qreal kPanelRadius = 7.0;
constexpr char kSlotMarker[] = "<!--ANIMATION-->";

void drawDocument(QPainter& painter, QTextDocument* document, int x, int y, const QPalette& palette)
{
    if (!document || document->isEmpty()) {
        return;
    }
    QAbstractTextDocumentLayout::PaintContext ctx;
    ctx.palette = palette;
    painter.save();
    painter.translate(x, y);
    document->documentLayout()->draw(&painter, ctx);
    painter.restore();
}

// QTextDocument 的 HTML 默认字体族不跟随 QApplication::font()，这里统一覆盖，
// 保证 Tooltip 与应用其它界面使用同一字体
void applyApplicationFont(QTextDocument* document)
{
    if (!document) {
        return;
    }
    document->setDefaultFont(QApplication::font());
    QTextCursor cursor(document);
    cursor.select(QTextCursor::Document);
    QTextCharFormat format;
    format.setFontFamily(DAToolTipResourceLoader::uiFontFamily());
    cursor.mergeCharFormat(format);
}
}  // namespace

class DAToolTipHtmlToolTip::PrivateData
{
public:
    DA_DECLARE_PUBLIC(DAToolTipHtmlToolTip)
    explicit PrivateData(DAToolTipHtmlToolTip* p) : q_ptr(p) {}

    DAToolTipResourceContent content;
    QPointer< QWidget > anchor;
    QTextDocument* topDoc { nullptr };
    QTextDocument* bottomDoc { nullptr };
    QLabel* animationLabel { nullptr };
    QMovie* movie { nullptr };
    QRect slotRect;
    int bottomTop { 0 };
    int movieFramesSeen { 0 };
    bool stoppingMovie { false };
    bool animationEnabled { true };

    void rebuildDocuments();
    void layoutContent();
    void startMovie();
    void stopMovie();
    void positionNear(const QRect& anchorRect, const QPoint& globalPos);
};

// ---------------------------------------------------------------- 文档与布局

void DAToolTipHtmlToolTip::PrivateData::rebuildDocuments()
{
    const int markerIndex = content.html.indexOf(QLatin1String(kSlotMarker));
    const QString topHtml = markerIndex >= 0 ? content.html.left(markerIndex) : content.html;
    const QString bottomHtml = markerIndex >= 0 ? content.html.mid(markerIndex + int(sizeof(kSlotMarker) - 1)) : QString();

    const int contentWidth = kPanelWidth - 2 * kPadX;
    const QString family = DAToolTipResourceLoader::uiFontFamily();
    const QString sheet  = QStringLiteral("body { font-family: \"%1\"; }").arg(family);
    topDoc->setDefaultStyleSheet(sheet);
    topDoc->setDefaultFont(QApplication::font());
    topDoc->setDocumentMargin(0);
    topDoc->setHtml(topHtml);
    topDoc->setTextWidth(contentWidth);
    applyApplicationFont(topDoc);

    bottomDoc->setDefaultStyleSheet(sheet);
    bottomDoc->setDefaultFont(QApplication::font());
    bottomDoc->setDocumentMargin(0);
    bottomDoc->setHtml(bottomHtml);
    bottomDoc->setTextWidth(contentWidth);
    applyApplicationFont(bottomDoc);
}

void DAToolTipHtmlToolTip::PrivateData::layoutContent()
{
    const int topHeight    = qCeil(topDoc->size().height());
    const int bottomHeight = qCeil(bottomDoc->size().height());
    const int slotHeight   = content.hasAnimation() ? content.slotHeight : 0;

    int y = kPadTop + topHeight;
    if (slotHeight > 0) {
        y += kSlotGap;
        slotRect = QRect(kPadX, y, kPanelWidth - 2 * kPadX, slotHeight);
        y += slotHeight;
    } else {
        slotRect = QRect();
    }
    y += slotHeight > 0 ? kSlotGap : 0;
    bottomTop = y;
    y += bottomHeight + kPadBottom;

    q_ptr->resize(kPanelWidth, qMax(1, y));
    animationLabel->setGeometry(slotRect);
    animationLabel->setVisible(slotHeight > 0);
    if (slotHeight > 0) {
        animationLabel->raise();
    }
}

// ---------------------------------------------------------------- 动画

void DAToolTipHtmlToolTip::PrivateData::startMovie()
{
    const QString path = [&] {
        const DAToolTipStyle style = DAToolTipStyle::fromPalette(QApplication::palette());
        return style.dark ? content.animationDark : content.animationLight;
    }();
    if (!content.hasAnimation() || path.isEmpty()) {
        animationLabel->hide();
        return;
    }

    movie->stop();
    movie->setFileName(path);
    movie->setScaledSize(slotRect.size());
    movieFramesSeen = 0;
    stoppingMovie   = false;
    if (!movie->isValid()) {
        animationLabel->hide();
        return;
    }
    animationLabel->show();
    if (animationEnabled) {
        movie->start();
    } else {
        movie->jumpToFrame(qMax(0, movie->frameCount() - 1));
    }
}

void DAToolTipHtmlToolTip::PrivateData::stopMovie()
{
    if (movie) {
        movie->stop();
    }
}

// ---------------------------------------------------------------- 定位

void DAToolTipHtmlToolTip::PrivateData::positionNear(const QRect& anchorRect, const QPoint& globalPos)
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

// ---------------------------------------------------------------- 构造/公开接口

DAToolTipHtmlToolTip::DAToolTipHtmlToolTip(QWidget* parent) : QWidget(parent), d_ptr(new PrivateData(this))
{
    DA_D(d);
    setObjectName(QStringLiteral("DAToolTipHtmlToolTip"));
    setWindowFlags(Qt::ToolTip | Qt::FramelessWindowHint | Qt::NoDropShadowWindowHint);
    setAttribute(Qt::WA_TranslucentBackground, true);
    setAttribute(Qt::WA_ShowWithoutActivating, true);
    setAttribute(Qt::WA_TransparentForMouseEvents, true);
    setFocusPolicy(Qt::NoFocus);

    d->topDoc    = new QTextDocument(this);
    d->bottomDoc = new QTextDocument(this);
    d->animationLabel = new QLabel(this);
    d->animationLabel->setAttribute(Qt::WA_TransparentForMouseEvents, true);
    d->animationLabel->setStyleSheet(QStringLiteral("background: transparent;"));
    d->animationLabel->setAlignment(Qt::AlignCenter);
    d->animationLabel->setScaledContents(false);
    d->animationLabel->hide();

    d->movie = new QMovie(this);
    d->movie->setCacheMode(QMovie::CacheNone);
    d->animationLabel->setMovie(d->movie);
    // 素材通常带无限循环；数满一轮帧数后停住并停在最后一帧，保证 Tooltip 只播一次
    connect(d->movie, &QMovie::frameChanged, this, [this](int frame) {
        Q_UNUSED(frame)
        DA_D(d);
        if (d->stoppingMovie) {
            return;
        }
        ++d->movieFramesSeen;
        const int total = d->movie->frameCount();
        if (total > 0 && d->movieFramesSeen >= total) {
            d->stoppingMovie = true;
            d->movie->stop();
            d->movie->jumpToFrame(qMax(0, total - 1));
        }
    });
}

DAToolTipHtmlToolTip::~DAToolTipHtmlToolTip() = default;

DAToolTipHtmlToolTip* DAToolTipHtmlToolTip::instance()
{
    static DAToolTipHtmlToolTip* s_instance = new DAToolTipHtmlToolTip();
    return s_instance;
}

void DAToolTipHtmlToolTip::showContent(const DAToolTipResourceContent& content,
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
    d->rebuildDocuments();
    d->layoutContent();
    d->positionNear(anchorGlobalRect, globalPos);
    show();
    raise();
    d->startMovie();
    update();
}

void DAToolTipHtmlToolTip::hideTip()
{
    DA_D(d);
    d->stopMovie();
    d->anchor.clear();
    hide();
}

bool DAToolTipHtmlToolTip::isTipVisible() const
{
    return isVisible();
}

void DAToolTipHtmlToolTip::setAnimationEnabled(bool on)
{
    DA_D(d);
    d->animationEnabled = on;
    if (!on) {
        d->stopMovie();
        if (isVisible() && d->content.hasAnimation()) {
            d->movie->jumpToFrame(qMax(0, d->movie->frameCount() - 1));
        }
    } else if (isVisible() && d->content.hasAnimation()) {
        d->movieFramesSeen = 0;
        d->stoppingMovie   = false;
        d->movie->start();
    }
}

bool DAToolTipHtmlToolTip::isAnimationEnabled() const
{
    DA_DC(d);
    return d->animationEnabled;
}

// ---------------------------------------------------------------- 事件

void DAToolTipHtmlToolTip::paintEvent(QPaintEvent* event)
{
    Q_UNUSED(event)
    DA_D(d);
    const DAToolTipStyle style = DAToolTipStyle::fromPalette(QApplication::palette());

    QPainter painter(this);
    painter.setRenderHint(QPainter::Antialiasing, true);
    painter.setRenderHint(QPainter::TextAntialiasing, true);

    const QRectF panel(0.5, 0.5, width() - 1.0, height() - 1.0);
    QPainterPath path;
    path.addRoundedRect(panel, kPanelRadius, kPanelRadius);
    painter.setPen(QPen(style.border, 1.0));
    painter.setBrush(style.background);
    painter.drawPath(path);

    drawDocument(painter, d->topDoc, kPadX, kPadTop, palette());
    if (d->content.hasAnimation() && d->slotRect.isValid()) {
        painter.setPen(Qt::NoPen);
        painter.setBrush(style.diagramBackground);
        painter.drawRoundedRect(d->slotRect, 5.0, 5.0);
    }
    drawDocument(painter, d->bottomDoc, kPadX, d->bottomTop, palette());
}

void DAToolTipHtmlToolTip::showEvent(QShowEvent* event)
{
    QWidget::showEvent(event);
}

void DAToolTipHtmlToolTip::hideEvent(QHideEvent* event)
{
    QWidget::hideEvent(event);
    DA_D(d);
    d->stopMovie();
}
}  // namespace DA