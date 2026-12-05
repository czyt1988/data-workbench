#include "Common/ToolTip/DAToolTipStyle.h"

namespace DA
{
namespace
{
QColor withAlpha(const QColor& c, int alpha)
{
    QColor copy = c;
    copy.setAlpha(alpha);
    return copy;
}
}  // namespace

/**
 * @brief 从调色板推导 Tooltip 配色
 *
 * 浅色主题严格使用 DESIGN.md §2 官方色板；深色主题不引入新的固定色值，
 * 而是以调色板 Window/Text 为基底做明度推导，保证在任意 SARibbon 主题下可读。
 */
DAToolTipStyle DAToolTipStyle::fromPalette(const QPalette& palette)
{
    DAToolTipStyle s;
    const QColor window = palette.color(QPalette::Window);
    s.dark             = window.lightness() < 128;
    if (!s.dark) {
        s.background             = QColor(0xFF, 0xFF, 0xFF);
        s.border                 = QColor(0xB2, 0xB2, 0xB2);
        s.title                  = QColor(0x5D, 0x6D, 0x7E);
        s.text                   = QColor(0x5D, 0x6D, 0x7E);
        s.muted                  = QColor(0x72, 0x72, 0x72);
        s.accent                 = QColor(0x52, 0x80, 0xC1);
        s.accentSoft             = QColor(0xBD, 0xCD, 0xE8);
        s.success                = QColor(0x66, 0x9E, 0x8B);
        s.danger                 = QColor(0xCE, 0x60, 0x43);
        s.diagramBackground      = withAlpha(QColor(0xBD, 0xCD, 0xE8), 46);
        s.cellBackground         = QColor(0xFF, 0xFF, 0xFF);
        s.cellBorder             = withAlpha(QColor(0xBD, 0xCD, 0xE8), 230);
        s.gridLine               = withAlpha(QColor(0xB2, 0xB2, 0xB2), 90);
        s.sourceHeaderBackground = QColor(0xBD, 0xCD, 0xE8);
        s.sourceHeaderText       = QColor(0x5D, 0x6D, 0x7E);
        s.resultHeaderBackground = QColor(0x52, 0x80, 0xC1);
        s.resultHeaderText       = QColor(0xFF, 0xFF, 0xFF);
        s.badgeBackground        = withAlpha(QColor(0xBD, 0xCD, 0xE8), 140);
        s.badgeText              = QColor(0x49, 0x7C, 0xAD);
    } else {
        const QColor text = palette.color(QPalette::Text);
        s.background             = window.lighter(135);
        s.border                 = window.lighter(205);
        s.title                  = text.lighter(115);
        s.text                   = text;
        s.muted                  = withAlpha(text, 170);
        s.accent                 = QColor(0x6E, 0x9B, 0xD8);
        s.accentSoft             = withAlpha(QColor(0x52, 0x80, 0xC1), 110);
        s.success                = QColor(0x7F, 0xB6, 0xA4);
        s.danger                 = QColor(0xE1, 0x86, 0x6B);
        s.diagramBackground      = withAlpha(QColor(0xFF, 0xFF, 0xFF), 16);
        s.cellBackground         = withAlpha(QColor(0xFF, 0xFF, 0xFF), 20);
        s.cellBorder             = withAlpha(QColor(0xFF, 0xFF, 0xFF), 55);
        s.gridLine               = withAlpha(QColor(0xFF, 0xFF, 0xFF), 28);
        s.sourceHeaderBackground = withAlpha(QColor(0x52, 0x80, 0xC1), 150);
        s.sourceHeaderText       = text;
        s.resultHeaderBackground = QColor(0x52, 0x80, 0xC1);
        s.resultHeaderText       = QColor(0xFF, 0xFF, 0xFF);
        s.badgeBackground        = withAlpha(QColor(0x52, 0x80, 0xC1), 90);
        s.badgeText              = text;
    }
    return s;
}
}  // namespace DA