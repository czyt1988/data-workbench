#include "DAAppRibbonLabeledWidget.h"
#include <QHBoxLayout>
#include <QLabel>

namespace DA
{

/**
 * @brief 构造函数
 * @param parent 父窗口
 */
DAAppRibbonLabeledWidget::DAAppRibbonLabeledWidget(QWidget* parent)
    : QWidget(parent), mPrefixLabel(new QLabel(this)), mLayout(new QHBoxLayout(this))
{
    // 与 2.x SARibbonLineWidgetContainer 一致：无外边距、无间距，贴着面板网格排布
    mLayout->setContentsMargins(0, 0, 0, 0);
    mLayout->setSpacing(0);
    mLayout->addWidget(mPrefixLabel);
}

/**
 * @brief 析构函数
 */
DAAppRibbonLabeledWidget::~DAAppRibbonLabeledWidget() = default;

/**
 * @brief 设置内嵌控件
 * @param innerWidget 要内嵌的控件，nullptr 表示移除现有控件
 */
void DAAppRibbonLabeledWidget::setWidget(QWidget* innerWidget)
{
    if (mInnerWidget) {
        mLayout->removeWidget(mInnerWidget);
        // 控件可能属于旧容器，交给事件循环释放，避免在信号回调里直接 delete
        mInnerWidget->deleteLater();
    }
    mInnerWidget = innerWidget;
    if (mInnerWidget) {
        mInnerWidget->setParent(this);
        mLayout->addWidget(mInnerWidget);
    }
}

/**
 * @brief 设置前缀文字
 * @param text 前缀文字
 */
void DAAppRibbonLabeledWidget::setPrefix(const QString& text)
{
    mPrefixLabel->setText(text);
}

/**
 * @brief 获取前缀文字标签
 * @return 前缀标签指针
 */
QLabel* DAAppRibbonLabeledWidget::prefixLabel() const
{
    return mPrefixLabel;
}
}  // namespace DA
