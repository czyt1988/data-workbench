#ifndef DATOOLTIPMANAGER_H
#define DATOOLTIPMANAGER_H

#include "Common/ToolTip/DAToolTipContent.h"
#include "Common/ToolTip/DAToolTipResource.h"
#include "DAGuiAPI.h"
#include <QObject>
#include <QString>
#include <functional>

namespace DA
{
/**
 * @brief 富 Tooltip 的内容注册表与全局分发器
 *
 * 用法：
 * 1. 启动时按 action objectName 注册内容构造器（构造器内做 tr()，天然支持换语言）；
 * 2. install() 安装一个全局事件过滤器，拦截 QEvent::ToolTip；
 * 3. 命中注册 ID 时用 DARichToolTip 展示，并吞掉原生 ToolTip；未注册时保持原生行为。
 *
 * 监听成本：事件过滤器只做一次事件类型判断；未展示时几乎零开销。
 */
class DAGUI_API DAToolTipManager : public QObject
{
    Q_OBJECT
    DA_DECLARE_PRIVATE(DAToolTipManager)

public:
    ~DAToolTipManager() override;

    static DAToolTipManager& instance();

    // 安装全局事件过滤器（重复调用无副作用）
    void install();
    bool isInstalled() const;

    // 注册/注销内容；构造器在首次命中时调用，之后缓存
    void registerContent(const QString& id, std::function< DAToolTipContent() > builder);
    void unregisterContent(const QString& id);
    bool hasContent(const QString& id) const;
    QStringList contentIds() const;

    // 注册资源型 Tooltip 的 .ts 文案 token（资源包路径按 objectName 约定）
    void registerTexts(const QString& id, std::function< DAToolTipTextMap() > provider);

    // 动画总开关（默认 true；环境变量 DA_TOOLTIP_ANIMATION=0 可关闭）
    void setAnimationEnabled(bool on);
    bool isAnimationEnabled() const;

    // 立即隐藏当前 Tooltip
    void hideTip();

    // 开发预览：在 anchor（或当前活动窗口）附近展示指定 ID 的 Tooltip
    bool preview(const QString& id, QWidget* anchor = nullptr);

protected:
    bool eventFilter(QObject* watched, QEvent* event) override;

private:
    DAToolTipManager();
    QString resolveContentId(QWidget* widget, const QPoint& globalPos) const;
    DAToolTipContent contentFor(const QString& id);
    DAToolTipTextMap textsFor(const QString& id);
    bool showResourceFor(QWidget* anchor, const QPoint& globalPos, const QString& id);
    void showFor(QWidget* anchor, const QPoint& globalPos, const QString& id);
};
}  // namespace DA

#endif  // DATOOLTIPMANAGER_H