#ifndef DATOOLTIPSTYLE_H
#define DATOOLTIPSTYLE_H

#include "DAGuiAPI.h"
#include <QColor>
#include <QPalette>

namespace DA
{
/**
 * @brief 富 Tooltip 的配色与主题状态
 *
 * 浅色主题取 DESIGN.md §2 官方色板；深色主题从当前 QPalette 推导，
 * 避免在 SARibbon 暗色主题下出现刺眼的白底卡片。
 */
struct DAGUI_API DAToolTipStyle
{
    bool dark { false };
    QColor background;              ///< 面板底色
    QColor border;                  ///< 面板边框
    QColor title;                   ///< 标题文字
    QColor text;                    ///< 正文/步骤文字
    QColor muted;                   ///< 页脚/次要说明
    QColor accent;                  ///< 主蓝强调
    QColor accentSoft;              ///< 浅蓝底
    QColor success;                 ///< 绿色（结果/保留）
    QColor danger;                  ///< 橙红（警示）
    QColor diagramBackground;       ///< 示意图底板
    QColor cellBackground;          ///< 表格单元格
    QColor cellBorder;              ///< 单元格边框
    QColor gridLine;                ///< 分隔线
    QColor sourceHeaderBackground;  ///< 源列表头
    QColor sourceHeaderText;        ///< 源列表头文字
    QColor resultHeaderBackground;  ///< 结果列表头
    QColor resultHeaderText;        ///< 结果列表头文字
    QColor badgeBackground;         ///< 顶部提示胶囊底色
    QColor badgeText;               ///< 顶部提示胶囊文字

    // 从当前应用调色板推导（浅色走官方色板，深色按明度自动切换）
    static DAToolTipStyle fromPalette(const QPalette& palette);
};
}  // namespace DA

#endif  // DATOOLTIPSTYLE_H