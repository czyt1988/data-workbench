#ifndef DAAPPRIBBONLABELEDWIDGET_H
#define DAAPPRIBBONLABELEDWIDGET_H
#include <QWidget>

class QLabel;
class QHBoxLayout;

namespace DA
{

/**
 * @brief Ribbon 面板内「前缀文字 + 控件」的行内容器
 *
 * @details 对应 SARibbon 2.x 的 `SARibbonLineWidgetContainer`（3.0 已删除，库内零使用），
 * 效果为 `[前缀文字][内嵌控件]`。3.0 的 `SARibbonPanel::addWidget()` 只托管一个普通
 * QWidget，所以前缀文字要由调用方自己组合：本类就是这一步的通用封装，
 * 让面板里「类型：下拉框」这类行内控件保持 2.x 的外观与调用方式（setPrefix/setWidget）。
 */
class DAAppRibbonLabeledWidget : public QWidget
{
    Q_OBJECT
public:
    // 构造：parent 为面板或其它父窗口
    explicit DAAppRibbonLabeledWidget(QWidget* parent = nullptr);
    ~DAAppRibbonLabeledWidget() override;

    // 设置内嵌控件（由本容器接管父对象，旧控件延迟释放）
    void setWidget(QWidget* innerWidget);
    // 设置前缀文字（语言切换时由 resetText 重新下发）
    void setPrefix(const QString& text);
    // 前缀文字标签
    QLabel* prefixLabel() const;

private:
    QLabel* mPrefixLabel { nullptr };
    QWidget* mInnerWidget { nullptr };
    QHBoxLayout* mLayout { nullptr };
};
}  // namespace DA
#endif  // DAAPPRIBBONLABELEDWIDGET_H
