#ifndef DASETTINGPAGEGENERAL_H
#define DASETTINGPAGEGENERAL_H
#include "Common/Settings/DAAbstractSettingPage.h"
#include <QWidget>
#include "DAGuiAPI.h"
#include <QButtonGroup>
#include <QFont>
#include <QIcon>
#include <SARibbonWidgets/SARibbonBar.h>
namespace Ui
{
class DASettingPageGeneral;
}

namespace DA
{
class DAAppConfig;

/**
 * @brief 通用设置页：语言、Ribbon 样式/主题、应用字体、退出保存UI状态
 */
class DASettingPageGeneral : public DAAbstractSettingPage
{
    Q_OBJECT

public:
    explicit DASettingPageGeneral(QWidget* parent = nullptr);
    virtual ~DASettingPageGeneral() override;
    // 应用设置
    virtual void apply() override;
    // 设置页的标题
    virtual QString getSettingPageTitle() const override;
    // 设置页的图标
    virtual QIcon getSettingPageIcon() const override;
    // 设置配置
    bool setAppConfig(DAAppConfig* p);
private Q_SLOTS:
    void onButtonGroupRibbonStyleClicked(int id);
    void onButtonGroupPanelOverflowClicked(int id);
    void onComboBoxRibbonThemeCurrentIndexChanged(int index);
    void onComboBoxLanguageCurrentIndexChanged(int index);
    void onComboBoxDockTabPositionCurrentIndexChanged(int index);
    void onFontComboBoxAppFontCurrentFontChanged(const QFont& font);
    void onSpinBoxFontSizeValueChanged(int v);
    void onCheckBoxSaveUIStateChanged(int state);
    void onToolButtonClearSaveStateClicked();

private:
    // 填充 Ribbon 主题下拉（按主题系列分组）
    void fillRibbonThemeCombo();
    // 填充语言下拉
    void fillLanguageCombo();
    // 填充 dock 标签页方位下拉
    void fillDockTabPositionCombo();
    // 按当前设备像素比把 Ribbon 样式预览渲染到 labelImage
    void setRibbonStylePreview(const QIcon& icon);
    // 刷新面板放不下时的处理方案说明文字
    void updatePanelOverflowHint(bool compress);

private:
    Ui::DASettingPageGeneral* ui;
    DAAppConfig* mAppConfig { nullptr };
    QIcon mIconRibbonStandard;
    QIcon mIconRibbonStandard2Row;
    QIcon mIconRibbonLite;
    QIcon mIconRibbonLite2Row;
    QIcon mIconPanelCompress;
    QIcon mIconPanelScroll;
    QButtonGroup mButtonGroupRibbonStyle;
    QButtonGroup mButtonGroupPanelOverflow;
    SARibbonBar::RibbonStyles mOldRibbonStyle { SARibbonBar::RibbonStyleCompactTwoRow };
    SARibbonBar::RibbonStyles mNewRibbonStyle { SARibbonBar::RibbonStyleCompactTwoRow };
};
}
#endif  // DASETTINGPAGEGENERAL_H
