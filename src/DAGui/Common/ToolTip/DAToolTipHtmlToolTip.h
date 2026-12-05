#ifndef DATOOLTIPHTMLTOOLTIP_H
#define DATOOLTIPHTMLTOOLTIP_H

#include "Common/ToolTip/DAToolTipResource.h"
#include "DAGuiAPI.h"
#include <QWidget>

namespace DA
{
class DAToolTipHtmlToolTipPrivate;

/**
 * @brief 资源型富 Tooltip（HTML 模板 + 固定 WebP 动画槽）
 *
 * - HTML 模板只含结构/样式和 {{token}}；文案由 .ts 注入；
 * - 动画用 QMovie 播放 WebP，固定槽位；
 * - 与 DARichToolTip 共用同一套显示/隐藏时机，但内容完全资源化。
 */
class DAGUI_API DAToolTipHtmlToolTip : public QWidget
{
    Q_OBJECT
    DA_DECLARE_PRIVATE(DAToolTipHtmlToolTip)

public:
    ~DAToolTipHtmlToolTip() override;

    static DAToolTipHtmlToolTip* instance();

    void showContent(const DAToolTipResourceContent& content,
                     const QRect& anchorGlobalRect,
                     const QPoint& globalPos,
                     QWidget* anchor);
    void hideTip();
    bool isTipVisible() const;

    void setAnimationEnabled(bool on);
    bool isAnimationEnabled() const;

protected:
    void paintEvent(QPaintEvent* event) override;
    void showEvent(QShowEvent* event) override;
    void hideEvent(QHideEvent* event) override;

private:
    explicit DAToolTipHtmlToolTip(QWidget* parent = nullptr);
};
}  // namespace DA

#endif  // DATOOLTIPHTMLTOOLTIP_H