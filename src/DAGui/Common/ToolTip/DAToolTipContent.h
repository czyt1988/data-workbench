#ifndef DATOOLTIPCONTENT_H
#define DATOOLTIPCONTENT_H

#include "Common/ToolTip/DAToolTipStyle.h"
#include "DAGuiAPI.h"
#include <QIcon>
#include <QSize>
#include <QString>
#include <QStringList>
#include <memory>

class QPainter;
class QRectF;

namespace DA
{
/**
 * @brief 富 Tooltip 示意图基类
 *
 * 示意图由代码绘制，不依赖 GIF/WebEngine：
 * - 分辨率无关，高 DPI 不糊；
 * - 颜色跟随主题；
 * - 文案由内容提供方注入，可国际化；
 * - progress 为 0~1 的时间轴，durationMs()==0 表示静态图。
 */
class DAGUI_API DAToolTipDiagram
{
public:
    virtual ~DAToolTipDiagram();

    // 建议尺寸（逻辑像素；宽度由 Tooltip 内容区决定，高度以此为准）
    virtual QSize sizeHint() const = 0;

    // 动画时长，0 表示静态
    virtual int durationMs() const { return 0; }

    // 绘制：rect 为示意图区域，progress 为 0~1 时间轴
    virtual void paint(QPainter* painter, const QRectF& rect, qreal progress, const DAToolTipStyle& style) const = 0;
};

/**
 * @brief 一条富 Tooltip 的完整内容
 *
 * 只描述“讲什么”，不关心怎么弹出/怎么计时；同一份内容可以被
 * 任意宿主（Ribbon 按钮、菜单项、表头、设置面板）复用。
 */
struct DAGUI_API DAToolTipContent
{
    QString title;                       ///< 标题（动作名）
    QString summary;                     ///< 一句话说明（可两行）
    QStringList steps;                   ///< 3 步以内的操作路径
    QString footer;                      ///< 入口/快捷键/注意事项
    QIcon icon;                          ///< 动作图标（可选）
    std::shared_ptr< DAToolTipDiagram > diagram;  ///< 示意图（可选）

    bool isValid() const { return !title.isEmpty(); }
    bool hasDiagram() const { return static_cast< bool >(diagram); }
};
}  // namespace DA

#endif  // DATOOLTIPCONTENT_H