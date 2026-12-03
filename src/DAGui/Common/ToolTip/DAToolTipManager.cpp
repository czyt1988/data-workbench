#include "Common/ToolTip/DAToolTipManager.h"

#include "Common/ToolTip/DAToolTipHtmlToolTip.h"
#include "Common/ToolTip/DAToolTipResource.h"
#include "Common/ToolTip/DARichToolTip.h"
#include <QAbstractButton>
#include <QAction>
#include <QApplication>
#include <QCoreApplication>
#include <QEvent>
#include <QHash>
#include <QHelpEvent>
#include <QKeyEvent>
#include <QMenu>
#include <QPointer>
#include <QToolBar>
#include <QToolButton>
#include <QVariant>

namespace DA
{
namespace
{
// 允许宿主通过动态属性显式指定 Tooltip ID（不是 QAction 的场景）
constexpr char kToolTipIdProperty[] = "daToolTipId";
}  // namespace

class DAToolTipManager::PrivateData
{
public:
    DA_DECLARE_PUBLIC(DAToolTipManager)
    explicit PrivateData(DAToolTipManager* p) : q_ptr(p) {}

    bool installed { false };
    bool animationEnabled { true };
    QHash< QString, std::function< DAToolTipContent() > > builders;
    QHash< QString, DAToolTipContent > cache;
    QHash< QString, std::function< DAToolTipTextMap() > > textProviders;
    QHash< QString, DAToolTipTextMap > textCache;
    QPointer< QWidget > anchor;
    QString currentId;
};

/**
 * @brief 单例（进程级）
 *
 * 采用 new 后不释放的方式，避免与 QApplication 析构顺序冲突。
 */
DAToolTipManager& DAToolTipManager::instance()
{
    static DAToolTipManager* s_instance = new DAToolTipManager();
    return *s_instance;
}

DAToolTipManager::DAToolTipManager() : QObject(nullptr), d_ptr(new PrivateData(this))
{
    DA_D(d);
    // 允许通过环境变量一键关闭动画（排查/低性能设备/录屏）
    const QByteArray env = qgetenv("DA_TOOLTIP_ANIMATION");
    if (env == "0" || env.compare("off", Qt::CaseInsensitive) == 0) {
        d->animationEnabled = false;
    }
    DARichToolTip::instance()->setAnimationEnabled(d->animationEnabled);
}

DAToolTipManager::~DAToolTipManager() = default;

void DAToolTipManager::install()
{
    DA_D(d);
    if (d->installed) {
        return;
    }
    if (QCoreApplication* app = QCoreApplication::instance()) {
        app->installEventFilter(this);
        d->installed = true;
    }
}

bool DAToolTipManager::isInstalled() const
{
    DA_DC(d);
    return d->installed;
}

void DAToolTipManager::registerContent(const QString& id, std::function< DAToolTipContent() > builder)
{
    DA_D(d);
    if (id.isEmpty() || !builder) {
        return;
    }
    d->builders.insert(id, std::move(builder));
    d->cache.remove(id);
}

void DAToolTipManager::registerTexts(const QString& id, std::function< DAToolTipTextMap() > provider)
{
    DA_D(d);
    if (id.isEmpty() || !provider) {
        return;
    }
    d->textProviders.insert(id, std::move(provider));
    d->textCache.remove(id);
}

void DAToolTipManager::unregisterContent(const QString& id)
{
    DA_D(d);
    d->builders.remove(id);
    d->cache.remove(id);
    if (d->currentId == id) {
        hideTip();
    }
}

bool DAToolTipManager::hasContent(const QString& id) const
{
    DA_DC(d);
    return d->builders.contains(id)
        || (DAToolTipResourceLoader::exists(id) && d->textProviders.contains(id));
}

QStringList DAToolTipManager::contentIds() const
{
    DA_DC(d);
    return d->builders.keys();
}

void DAToolTipManager::setAnimationEnabled(bool on)
{
    DA_D(d);
    d->animationEnabled = on;
    DARichToolTip::instance()->setAnimationEnabled(on);
    DAToolTipHtmlToolTip::instance()->setAnimationEnabled(on);
}

bool DAToolTipManager::isAnimationEnabled() const
{
    DA_DC(d);
    return d->animationEnabled;
}

void DAToolTipManager::hideTip()
{
    DA_D(d);
    d->currentId.clear();
    d->anchor.clear();
    DARichToolTip::instance()->hideTip();
    DAToolTipHtmlToolTip::instance()->hideTip();
}

DAToolTipContent DAToolTipManager::contentFor(const QString& id)
{
    DA_D(d);
    auto cached = d->cache.constFind(id);
    if (cached != d->cache.constEnd()) {
        return cached.value();
    }
    auto builder = d->builders.constFind(id);
    if (builder == d->builders.constEnd()) {
        return DAToolTipContent();
    }
    DAToolTipContent content = builder.value()();
    if (content.isValid()) {
        d->cache.insert(id, content);
    }
    return content;
}

/**
 * @brief 从当前悬停控件解析内容 ID
 *
 * 解析顺序：QAction objectName → QAction 动态属性 → 控件动态属性 → 父控件动态属性。
 * QMenu 用 actionAt() 解析当前高亮项；QToolBar/QToolButton 走 defaultAction()。
 */
QString DAToolTipManager::resolveContentId(QWidget* widget, const QPoint& globalPos) const
{
    if (!widget) {
        return QString();
    }

    QAction* action = nullptr;
    if (QToolButton* button = qobject_cast< QToolButton* >(widget)) {
        action = button->defaultAction();
    } else if (QMenu* menu = qobject_cast< QMenu* >(widget)) {
        action = menu->actionAt(menu->mapFromGlobal(globalPos));
    } else if (QToolBar* toolbar = qobject_cast< QToolBar* >(widget)) {
        action = toolbar->actionAt(toolbar->mapFromGlobal(globalPos));
    }

    if (action) {
        QString id = action->objectName();
        if (id.isEmpty()) {
            id = action->property(kToolTipIdProperty).toString();
        }
        if (!id.isEmpty()) {
            return id;
        }
    }

    for (QWidget* current = widget; current; current = current->parentWidget()) {
        const QString id = current->property(kToolTipIdProperty).toString();
        if (!id.isEmpty()) {
            return id;
        }
        if (current->isWindow()) {
            break;
        }
    }
    return QString();
}

DAToolTipTextMap DAToolTipManager::textsFor(const QString& id)
{
    DA_D(d);
    auto cached = d->textCache.constFind(id);
    if (cached != d->textCache.constEnd()) {
        return cached.value();
    }
    auto provider = d->textProviders.constFind(id);
    if (provider == d->textProviders.constEnd()) {
        return DAToolTipTextMap();
    }
    DAToolTipTextMap texts = provider.value()();
    if (!texts.isEmpty()) {
        d->textCache.insert(id, texts);
    }
    return texts;
}

/**
 * @brief 尝试用资源包展示 Tooltip
 *
 * 资源存在 + 有 .ts token 才走这里；否则返回 false，让调用方回退旧内容/原生。
 */
bool DAToolTipManager::showResourceFor(QWidget* anchor, const QPoint& globalPos, const QString& id)
{
    DA_D(d);
    if (!anchor || !DAToolTipResourceLoader::exists(id)) {
        return false;
    }
    const DAToolTipTextMap texts = textsFor(id);
    if (texts.isEmpty()) {
        return false;
    }
    const DAToolTipResourceContent content =
        DAToolTipResourceLoader::load(id, texts, DAToolTipStyle::fromPalette(QApplication::palette()));
    if (!content.isValid()) {
        return false;
    }
    d->currentId = id;
    d->anchor    = anchor;
    DARichToolTip::instance()->hideTip();
    const QRect anchorRect(anchor->mapToGlobal(QPoint(0, 0)), anchor->size());
    DAToolTipHtmlToolTip::instance()->showContent(content, anchorRect, globalPos, anchor);
    return true;
}

void DAToolTipManager::showFor(QWidget* anchor, const QPoint& globalPos, const QString& id)
{
    DA_D(d);
    if (!anchor) {
        return;
    }
    DAToolTipContent content = contentFor(id);
    if (!content.isValid()) {
        return;
    }
    d->currentId = id;
    d->anchor    = anchor;
    DAToolTipHtmlToolTip::instance()->hideTip();
    const QRect anchorRect(anchor->mapToGlobal(QPoint(0, 0)), anchor->size());
    DARichToolTip::instance()->showContent(content, anchorRect, globalPos, anchor);
}

bool DAToolTipManager::preview(const QString& id, QWidget* anchor)
{
    DA_D(d);
    QWidget* host = anchor;
    if (!host) {
        host = QApplication::activeWindow();
    }
    if (!host) {
        return false;
    }
    const QPoint pos = host->mapToGlobal(QPoint(host->width() / 2, host->height() / 2));
    if (showResourceFor(host, pos, id)) {
        return true;
    }
    if (!d->builders.contains(id)) {
        return false;
    }
    showFor(host, pos, id);
    return true;
}

bool DAToolTipManager::eventFilter(QObject* watched, QEvent* event)
{
    DA_D(d);
    const QEvent::Type type = event->type();

    // 语言/主题变化：丢弃缓存并收起，避免旧文案/旧配色残留
    if (type == QEvent::LanguageChange) {
        d->cache.clear();
        d->textCache.clear();
        hideTip();
        return QObject::eventFilter(watched, event);
    }
    if (type == QEvent::ApplicationPaletteChange || type == QEvent::ThemeChange) {
        hideTip();
        return QObject::eventFilter(watched, event);
    }

    if (type == QEvent::ToolTip) {
        QWidget* widget = qobject_cast< QWidget* >(watched);
        if (!widget) {
            return false;
        }
        QHelpEvent* help = static_cast< QHelpEvent* >(event);
        const QString id = resolveContentId(widget, help->globalPos());
        if (id.isEmpty()) {
            return false;  // 未注册：保持 Qt 原生 Tooltip
        }
        if (showResourceFor(widget, help->globalPos(), id)) {
            return true;
        }
        if (!d->builders.contains(id)) {
            return false;
        }
        showFor(widget, help->globalPos(), id);
        return true;
    }

    // 以下只在 Tooltip 显示期间处理，避免影响普通事件路径
    if (d->currentId.isEmpty()) {
        return QObject::eventFilter(watched, event);
    }
    switch (type) {
    case QEvent::Leave:
    case QEvent::Hide:
        if (watched == d->anchor.data()) {
            hideTip();
        }
        break;
    case QEvent::MouseButtonPress:
    case QEvent::Wheel:
        hideTip();
        break;
    case QEvent::KeyPress:
        if (static_cast< QKeyEvent* >(event)->key() == Qt::Key_Escape) {
            hideTip();
        }
        break;
    case QEvent::ApplicationDeactivate:
    case QEvent::WindowDeactivate:
        hideTip();
        break;
    default:
        break;
    }
    return QObject::eventFilter(watched, event);
}
}  // namespace DA