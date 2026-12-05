#ifndef DATOOLTIPRESOURCE_H
#define DATOOLTIPRESOURCE_H

#include "Common/ToolTip/DAToolTipStyle.h"
#include "DAGuiAPI.h"
#include <QHash>
#include <QString>

namespace DA
{
/**
 * @brief Tooltip 文案 token 表
 *
 * 由 catalog 用 tr() 填充；HTML 模板里只出现 {{token}}，不出现具体文案。
 */
using DAToolTipTextMap = QHash< QString, QString >;

/**
 * @brief 一次资源型 Tooltip 的加载结果
 */
struct DAGUI_API DAToolTipResourceContent
{
    QString html;              ///< 已替换 token 的 HTML（含 <!--ANIMATION--> 槽位标记）
    QString animationLight;    ///< 浅色主题 WebP 路径（qrc），空表示无动画
    QString animationDark;     ///< 深色主题 WebP 路径
    int slotHeight { 0 };      ///< 动画槽高度（逻辑像素）

    bool isValid() const { return !html.isEmpty(); }
    bool hasAnimation() const { return slotHeight > 0 && !animationLight.isEmpty(); }
};

/**
 * @brief 按 action objectName 约定加载 Tooltip 资源包
 *
 * 目录约定：:/tooltips/<objectName>/
 *   manifest.json
 *   tooltip.html
 *   anim_light.webp / anim_dark.webp
 *
 * 代码不注册任何 action；资源存在即启用，不存在回退原生 Tooltip。
 */
class DAGUI_API DAToolTipResourceLoader
{
public:
    static bool exists(const QString& id);
    // 解析当前 UI 字体族（QTextDocument 对中文别名支持不稳定，必要时回退英文名）
    static QString uiFontFamily();
    static DAToolTipResourceContent load(const QString& id, const DAToolTipTextMap& texts, const DAToolTipStyle& style);
};
}  // namespace DA

#endif  // DATOOLTIPRESOURCE_H