#ifndef DARICHTOOLTIP_H
#define DARICHTOOLTIP_H

#include "Common/ToolTip/DAToolTipContent.h"
#include "DAGuiAPI.h"
#include <QImage>
#include <QWidget>

namespace DA
{
/**
 * @brief 富 Tooltip 弹出层（图文 + 程序化动画）
 *
 * - 单实例复用：同一时刻只存在一个 Tooltip 窗口，避免反复创建顶层窗口；
 * - 静态层（标题/说明/步骤/页脚）预渲染为 QPixmap，动画只重绘示意图区域；
 * - 动画由 QTimer(30fps) 驱动，隐藏即停，空闲时零开销；
 * - 支持深浅色主题、高 DPI、屏幕边缘翻转。
 */
class DAGUI_API DARichToolTip : public QWidget
{
    Q_OBJECT
    DA_DECLARE_PRIVATE(DARichToolTip)

public:
    ~DARichToolTip() override;

    // 全局唯一实例（延迟创建；Qt 顶层窗口，退出时不主动析构）
    static DARichToolTip* instance();

    // 在 anchor 附近展示内容；globalPos 用于贴近鼠标定位
    void showContent(const DAToolTipContent& content,
                     const QRect& anchorGlobalRect,
                     const QPoint& globalPos,
                     QWidget* anchor);
    void hideTip();
    void replay();
    bool isTipVisible() const;

    // 动画开关（后续可由设置页/环境变量控制）
    void setAnimationEnabled(bool on);
    bool isAnimationEnabled() const;

    // 文档/截图/自动化测试用：离屏渲染时间轴上的某一帧（1x）
    static QImage renderPreview(const DAToolTipContent& content, qreal progress);

protected:
    void paintEvent(QPaintEvent* event) override;
    void showEvent(QShowEvent* event) override;
    void hideEvent(QHideEvent* event) override;
    bool event(QEvent* event) override;

private:
    explicit DARichToolTip(QWidget* parent = nullptr);
    Q_SLOT void onFrame();
};
}  // namespace DA

#endif  // DARICHTOOLTIP_H