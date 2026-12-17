#include "DASettingPageGeneral.h"
#include <QSignalBlocker>
#include <QMessageBox>
#include <QApplication>
#include <QFileInfo>
#include <QPixmap>
#include <QSet>
#include <QStandardItemModel>
#include "ui_DASettingPageGeneral.h"
#include "AppMainWindow.h"
#include <SARibbonWidgets/SARibbonBar.h>
#include <SARibbonWidgets/SARibbonGlobal.h>
#include <SARibbonWidgets/SARibbonMainWindow.h>
#include <SARibbonCore/SARibbonEnums.h>
#include <SARibbonCore/SARibbonThemeData.h>
#include "DAAppConfig.h"
#include "DATranslatorManeger.h"
#include "DALogCategory.h"
namespace DA
{

namespace
{
// 面板压缩方案在按钮组里的 id（与 QButtonGroup 的 addButton 一一对应）
constexpr int kPanelOverflowCompress = 1;
constexpr int kPanelOverflowScroll   = 0;
// 主题下拉里分类标题的占位数据，任何情况下都不对应一个可选主题
constexpr int kThemeFamilyHeaderData = -2;

/**
 * @brief 主题系列的界面显示名
 *
 * 英文原文 + 行内中文注释，实际显示文本由 .ts 翻译提供。
 */
QString ribbonFamilyText(SARibbonThemeFamily family)
{
    switch (family) {
    case SARibbonThemeFamily::Modern:
        return DASettingPageGeneral::tr("Modern");  // cn:现代
    case SARibbonThemeFamily::Engineering:
        return DASettingPageGeneral::tr("Engineering");  // cn:工程
    case SARibbonThemeFamily::HighContrast:
        return DASettingPageGeneral::tr("High Contrast");  // cn:高对比
    case SARibbonThemeFamily::Windows7:
        return DASettingPageGeneral::tr("Windows 7");  // cn:Windows 7
    case SARibbonThemeFamily::Office2013:
        return DASettingPageGeneral::tr("Office 2013");  // cn:Office 2013
    case SARibbonThemeFamily::Office2016:
        return DASettingPageGeneral::tr("Office 2016");  // cn:Office 2016
    case SARibbonThemeFamily::Classic:
        return DASettingPageGeneral::tr("Classic");  // cn:经典
    case SARibbonThemeFamily::Tonal:
        return DASettingPageGeneral::tr("Tonal");  // cn:色调
    }
    return SARibbon::Core::SARibbonThemeData::familyDisplayName(family);
}

/**
 * @brief 主题的界面显示名
 *
 * 英文原文 + 行内中文注释；SARibbon 后续新增而本页尚未收录的主题回退到库里的英文名。
 */
QString ribbonThemeText(SARibbonTheme theme)
{
    switch (theme) {
    case SARibbonTheme::RibbonThemeModernLight:
        return DASettingPageGeneral::tr("Modern Light");  // cn:现代 浅色
    case SARibbonTheme::RibbonThemeModernBlue:
        return DASettingPageGeneral::tr("Modern Blue");  // cn:现代 蓝色
    case SARibbonTheme::RibbonThemeModernGreen:
        return DASettingPageGeneral::tr("Modern Green");  // cn:现代 绿色
    case SARibbonTheme::RibbonThemeModernDark:
        return DASettingPageGeneral::tr("Modern Dark");  // cn:现代 深色
    case SARibbonTheme::RibbonThemeModernMidnight:
        return DASettingPageGeneral::tr("Modern Midnight");  // cn:现代 午夜
    case SARibbonTheme::RibbonThemeEngineeringLight:
        return DASettingPageGeneral::tr("Engineering Light");  // cn:工程 浅色
    case SARibbonTheme::RibbonThemeEngineeringDark:
        return DASettingPageGeneral::tr("Engineering Dark");  // cn:工程 深色
    case SARibbonTheme::RibbonThemeEngineeringSilver:
        return DASettingPageGeneral::tr("Engineering Silver");  // cn:工程 银灰
    case SARibbonTheme::RibbonThemeEngineeringAmber:
        return DASettingPageGeneral::tr("Engineering Amber");  // cn:工程 琥珀
    case SARibbonTheme::RibbonThemeEngineeringBlueprint:
        return DASettingPageGeneral::tr("Engineering Blueprint");  // cn:工程 蓝图
    case SARibbonTheme::RibbonThemeEngineeringDrafting:
        return DASettingPageGeneral::tr("Engineering Drafting");  // cn:工程 绘图纸
    case SARibbonTheme::RibbonThemeHighContrastYellow:
        return DASettingPageGeneral::tr("High Contrast Yellow");  // cn:高对比 黄
    case SARibbonTheme::RibbonThemeHighContrastCyan:
        return DASettingPageGeneral::tr("High Contrast Cyan");  // cn:高对比 青
    case SARibbonTheme::RibbonThemeHighContrastWhite:
        return DASettingPageGeneral::tr("High Contrast White");  // cn:高对比 白
    case SARibbonTheme::RibbonThemeWindows7Aero:
        return DASettingPageGeneral::tr("Windows 7 Aero");  // cn:Windows 7 玻璃
    case SARibbonTheme::RibbonThemeOffice2013White:
        return DASettingPageGeneral::tr("Office 2013 White");  // cn:Office 2013 白色
    case SARibbonTheme::RibbonThemeOffice2016Blue:
        return DASettingPageGeneral::tr("Office 2016 Blue");  // cn:Office 2016 蓝色
    case SARibbonTheme::RibbonThemeOffice2016Green:
        return DASettingPageGeneral::tr("Office 2016 Green");  // cn:Office 2016 绿色
    case SARibbonTheme::RibbonThemeOffice2016Dark:
        return DASettingPageGeneral::tr("Office 2016 Dark");  // cn:Office 2016 深色
    case SARibbonTheme::RibbonThemeClassicBlue:
        return DASettingPageGeneral::tr("Classic Blue");  // cn:经典 蓝色
    case SARibbonTheme::RibbonThemeClassicSilver:
        return DASettingPageGeneral::tr("Classic Silver");  // cn:经典 银灰
    case SARibbonTheme::RibbonThemeTonalLight:
        return DASettingPageGeneral::tr("Tonal Light");  // cn:色调 浅色
    case SARibbonTheme::RibbonThemeTonalDark:
        return DASettingPageGeneral::tr("Tonal Dark");  // cn:色调 深色
    default:
        break;
    }
    return SARibbon::Core::SARibbonThemeData::themeDisplayName(theme);
}

/**
 * @brief 往主题下拉里插一条不可选的分类标题
 */
void addThemeFamilyHeader(QComboBox* combo, const QString& text)
{
    combo->addItem(QStringLiteral("— %1 —").arg(text), kThemeFamilyHeaderData);
    QStandardItemModel* model = qobject_cast< QStandardItemModel* >(combo->model());
    if (nullptr == model) {
        return;
    }
    QStandardItem* item = model->item(combo->count() - 1);
    if (nullptr == item) {
        return;
    }
    // 分类标题只是分组标题：不可选、加粗，避免被当成可选主题
    item->setFlags(Qt::NoItemFlags);
    QFont font = item->font();
    font.setBold(true);
    item->setFont(font);
}
}  // namespace

DASettingPageGeneral::DASettingPageGeneral(QWidget* parent)
    : DAAbstractSettingPage(parent)
    , ui(new Ui::DASettingPageGeneral)
    , mIconRibbonStandard(":/app/settingpages/Icon/settingpages/ribbon-style-standard-3r.svg")
    , mIconRibbonStandard2Row(":/app/settingpages/Icon/settingpages/ribbon-style-standard-2r.svg")
    , mIconRibbonLite(":/app/settingpages/Icon/settingpages/ribbon-style-lite-3r.svg")
    , mIconRibbonLite2Row(":/app/settingpages/Icon/settingpages/ribbon-style-lite-2r.svg")
    , mIconPanelCompress(":/app/settingpages/Icon/settingpages/ribbon-panel-overflow-compress.svg")
    , mIconPanelScroll(":/app/settingpages/Icon/settingpages/ribbon-panel-overflow-scroll.svg")
{
    ui->setupUi(this);
    mButtonGroupRibbonStyle.setExclusive(true);
    mButtonGroupRibbonStyle.addButton(ui->radioButtonStandardStyle,
                                      static_cast< int >(SARibbonBar::RibbonStyleLooseThreeRow));
    mButtonGroupRibbonStyle.addButton(ui->radioButtonStandardStyle2Row,
                                      static_cast< int >(SARibbonBar::RibbonStyleLooseTwoRow));
    mButtonGroupRibbonStyle.addButton(ui->radioButtonLiteStyle, static_cast< int >(SARibbonBar::RibbonStyleCompactThreeRow));
    mButtonGroupRibbonStyle.addButton(ui->radioButtonLiteStyle2Row,
                                      static_cast< int >(SARibbonBar::RibbonStyleCompactTwoRow));
#if QT_VERSION >= QT_VERSION_CHECK(5, 15, 0)
    connect(&mButtonGroupRibbonStyle, &QButtonGroup::idClicked, this, &DASettingPageGeneral::onButtonGroupRibbonStyleClicked);
#else
    connect(&mButtonGroupRibbonStyle,
            QOverload< int >::of(&QButtonGroup::buttonClicked),
            this,
            &DASettingPageGeneral::onButtonGroupRibbonStyleClicked);
#endif
    // 标签页放不下的面板：压缩为按钮 / 横向滚动
    mButtonGroupPanelOverflow.setExclusive(true);
    mButtonGroupPanelOverflow.addButton(ui->radioButtonPanelCompress, kPanelOverflowCompress);
    mButtonGroupPanelOverflow.addButton(ui->radioButtonPanelScroll, kPanelOverflowScroll);
#if QT_VERSION >= QT_VERSION_CHECK(5, 15, 0)
    connect(&mButtonGroupPanelOverflow,
            &QButtonGroup::idClicked,
            this,
            &DASettingPageGeneral::onButtonGroupPanelOverflowClicked);
#else
    connect(&mButtonGroupPanelOverflow,
            QOverload< int >::of(&QButtonGroup::buttonClicked),
            this,
            &DASettingPageGeneral::onButtonGroupPanelOverflowClicked);
#endif
    ui->radioButtonPanelCompress->setIcon(mIconPanelCompress);
    ui->radioButtonPanelScroll->setIcon(mIconPanelScroll);
    connect(ui->comboBoxRibbonTheme,
            QOverload< int >::of(&QComboBox::currentIndexChanged),
            this,
            &DASettingPageGeneral::onComboBoxRibbonThemeCurrentIndexChanged);
    connect(ui->comboBoxLanguage,
            QOverload< int >::of(&QComboBox::currentIndexChanged),
            this,
            &DASettingPageGeneral::onComboBoxLanguageCurrentIndexChanged);
    connect(ui->comboBoxDockTabPosition,
            QOverload< int >::of(&QComboBox::currentIndexChanged),
            this,
            &DASettingPageGeneral::onComboBoxDockTabPositionCurrentIndexChanged);
    connect(ui->fontComboBoxAppFont,
            &QFontComboBox::currentFontChanged,
            this,
            &DASettingPageGeneral::onFontComboBoxAppFontCurrentFontChanged);
    connect(ui->spinBoxFontSize,
            QOverload< int >::of(&QSpinBox::valueChanged),
            this,
            &DASettingPageGeneral::onSpinBoxFontSizeValueChanged);
    connect(ui->checkBoxSaveUIState, &QCheckBox::stateChanged, this, &DASettingPageGeneral::onCheckBoxSaveUIStateChanged);
    connect(ui->toolButtonClearSaveState, &QToolButton::clicked, this, &DASettingPageGeneral::onToolButtonClearSaveStateClicked);
    // 填充下拉
    fillRibbonThemeCombo();
    fillLanguageCombo();
    fillDockTabPositionCombo();
    updatePanelOverflowHint(true);
    // 字号默认
    ui->spinBoxFontSize->setRange(6, 72);
    ui->spinBoxFontSize->setValue(QApplication::font().pointSize() > 0 ? QApplication::font().pointSize() : 9);
}

DASettingPageGeneral::~DASettingPageGeneral()
{
    delete ui;
}

void DASettingPageGeneral::setRibbonStylePreview(const QIcon& icon)
{
    // 预览为 SVG：宽度固定，高度按样式图自身比例（四种样式的图高度不同），
    // 再按当前设备像素比渲染物理尺寸，避免高分屏拉伸发虚
    const qreal dpr         = devicePixelRatioF();
    const QSize logicalSize = icon.actualSize(QSize(240, 240), QIcon::Normal);
    const QSize physicalSize(qRound(logicalSize.width() * dpr), qRound(logicalSize.height() * dpr));
    QPixmap pm = icon.pixmap(physicalSize);
    pm.setDevicePixelRatio(dpr);
    ui->labelImage->setPixmap(pm);
}

void DASettingPageGeneral::fillRibbonThemeCombo()
{
    ui->comboBoxRibbonTheme->blockSignals(true);
    ui->comboBoxRibbonTheme->clear();
    // 第一项表示“不覆盖框架默认主题”：框架默认主题会跟随系统深浅色自动切换
    const int defaultThemeValue = -1;
    ui->comboBoxRibbonTheme->addItem(tr("Default (follow the system)"), defaultThemeValue);  // cn:默认（跟随系统）
    // 其余条目按 SARibbon 的主题系列分组列出全部内置主题（3.0 共 8 个系列 23 套）
    const QList< SARibbonThemeFamily > families = SARibbon::Core::SARibbonThemeData::families();
    for (SARibbonThemeFamily family : families) {
        const QList< SARibbonTheme > themes = SARibbon::Core::SARibbonThemeData::themesOfFamily(family);
        if (themes.isEmpty()) {
            continue;
        }
        addThemeFamilyHeader(ui->comboBoxRibbonTheme, ribbonFamilyText(family));
        for (SARibbonTheme theme : themes) {
            ui->comboBoxRibbonTheme->addItem(ribbonThemeText(theme), static_cast< int >(theme));
        }
    }
    ui->comboBoxRibbonTheme->blockSignals(false);
}

/**
 * @brief 刷新“面板放不下时如何处理”的说明文字
 * @param compress true 表示压缩为按钮，false 表示横向滚动
 */
void DASettingPageGeneral::updatePanelOverflowHint(bool compress)
{
    if (compress) {
        ui->labelPanelOverflowHint->setText(
            tr("Panels that do not fit the window width are collapsed into one button; click the button to open "
               "the panel in a popup."));  // cn:窗口宽度放不下的面板会折叠为一个按钮，点击按钮以弹窗显示该面板
    } else {
        ui->labelPanelOverflowHint->setText(
            tr("The panel row keeps scrolling left and right with the arrow buttons at both ends."));  // cn:面板排两端显示左右滚动按钮，通过滚动查看全部面板
    }
}

void DASettingPageGeneral::fillLanguageCombo()
{
    ui->comboBoxLanguage->blockSignals(true);
    ui->comboBoxLanguage->clear();
    // 0: 跟随系统
    ui->comboBoxLanguage->addItem(tr("System"), QString());  // cn:跟随系统
    // 扫描内置翻译文件，提取可用语言代码
    const QList< QString > paths = DA::DATranslatorManeger::getDefaultTranslatorFilePath();
    QSet< QString > langs;
    for (const QString& p : paths) {
        QString base = QFileInfo(p).baseName();  // 如 da_en_US
        if (base.startsWith("da_")) {
            QString lang = base.mid(3);  // en_US
            if (!langs.contains(lang)) {
                langs.insert(lang);
                ui->comboBoxLanguage->addItem(lang, lang);
            }
        }
    }
    ui->comboBoxLanguage->blockSignals(false);
}

void DASettingPageGeneral::fillDockTabPositionCombo()
{
    ui->comboBoxDockTabPosition->blockSignals(true);
    ui->comboBoxDockTabPosition->clear();
    ui->comboBoxDockTabPosition->addItem(tr("Top"), QStringLiteral("top"));       // cn:上方
    ui->comboBoxDockTabPosition->addItem(tr("Bottom"), QStringLiteral("bottom"));  // cn:下方
    ui->comboBoxDockTabPosition->blockSignals(false);
}

void DASettingPageGeneral::apply()
{
    if (nullptr == mAppConfig) {
        return;
    }
    // 记录旧值
    mOldRibbonStyle = static_cast< SARibbonBar::RibbonStyles >(mAppConfig->ui().ribbonStyle);
    // 更新
    DAUISettings s        = mAppConfig->ui();
    s.ribbonStyle         = static_cast< int >(mNewRibbonStyle);
    s.ribbonTheme         = ui->comboBoxRibbonTheme->currentData().toInt();
    s.ribbonPanelCompress = ui->radioButtonPanelCompress->isChecked();
    s.language            = ui->comboBoxLanguage->currentData().toString();
    s.dockTabPosition     = (ui->comboBoxDockTabPosition->currentData().toString() == QLatin1String("top"))
                                ? DADockTabPosition::Top
                                : DADockTabPosition::Bottom;
    QFont f               = ui->fontComboBoxAppFont->currentFont();
    s.fontFamily          = f.family();
    s.fontPointSize       = ui->spinBoxFontSize->value();
    s.saveUiStateOnClose  = ui->checkBoxSaveUIState->isChecked();
    // setUI 会发出 sectionChanged，由主窗口负责热应用；保存由设置对话框触发
    mAppConfig->setUI(s);
    emit settingApplyed();
}

QString DASettingPageGeneral::getSettingPageTitle() const
{
    return tr("General");  // cn:通用
}

QIcon DASettingPageGeneral::getSettingPageIcon() const
{
    return QIcon(":/DAGui/icon/setting-common.svg");
}

bool DASettingPageGeneral::setAppConfig(DAAppConfig* p)
{
    if (nullptr == p) {
        return false;
    }
    QSignalBlocker blocker(this);
    mAppConfig                 = p;
    const DAUISettings& cfgUI  = p->ui();
    // ribbon style
    SARibbonBar::RibbonStyles ribbonStyle = static_cast< SARibbonBar::RibbonStyles >(cfgUI.ribbonStyle);
    mOldRibbonStyle = ribbonStyle;
    mNewRibbonStyle = ribbonStyle;
    switch (ribbonStyle) {
    case SARibbonBar::RibbonStyleCompactThreeRow:
        ui->radioButtonLiteStyle->setChecked(true);
        setRibbonStylePreview(mIconRibbonLite);
        break;
    case SARibbonBar::RibbonStyleCompactTwoRow:
        ui->radioButtonLiteStyle2Row->setChecked(true);
        setRibbonStylePreview(mIconRibbonLite2Row);
        break;
    case SARibbonBar::RibbonStyleLooseThreeRow:
        ui->radioButtonStandardStyle->setChecked(true);
        setRibbonStylePreview(mIconRibbonStandard);
        break;
    case SARibbonBar::RibbonStyleLooseTwoRow:
        ui->radioButtonStandardStyle2Row->setChecked(true);
        setRibbonStylePreview(mIconRibbonStandard2Row);
        break;
    default:
        break;
    }
    // ribbon theme
    int theme = cfgUI.ribbonTheme;
    int tidx  = ui->comboBoxRibbonTheme->findData(theme);
    if (tidx >= 0) {
        ui->comboBoxRibbonTheme->setCurrentIndex(tidx);
    } else {
        // 无法识别的主题编号（正常已被配置层兜底）回退到“默认（跟随系统）”
        ui->comboBoxRibbonTheme->setCurrentIndex(0);
    }
    // 面板放不下时的处理方案
    const bool panelCompress = cfgUI.ribbonPanelCompress;
    ui->radioButtonPanelCompress->setChecked(panelCompress);
    ui->radioButtonPanelScroll->setChecked(!panelCompress);
    updatePanelOverflowHint(panelCompress);
    // language
    QString lang = cfgUI.language;
    int lidx    = ui->comboBoxLanguage->findData(lang);
    ui->comboBoxLanguage->setCurrentIndex(lidx >= 0 ? lidx : 0);
    // 操作窗口标签页方位（取值已在加载时规范化）
    const QString tabPos = (cfgUI.dockTabPosition == DADockTabPosition::Top) ? QStringLiteral("top")
                                                                            : QStringLiteral("bottom");
    int pidx             = ui->comboBoxDockTabPosition->findData(tabPos);
    ui->comboBoxDockTabPosition->setCurrentIndex(pidx >= 0 ? pidx : 0);
    // font
    QFont f;
    if (!cfgUI.fontFamily.isEmpty()) {
        f.setFamily(cfgUI.fontFamily);
    }
    ui->fontComboBoxAppFont->setCurrentFont(f);
    double sz = cfgUI.fontPointSize;
    ui->spinBoxFontSize->setValue(sz > 0 ? static_cast< int >(sz)
                                         : (QApplication::font().pointSize() > 0 ? QApplication::font().pointSize() : 9));
    // 是否记录ui
    ui->checkBoxSaveUIState->setChecked(cfgUI.saveUiStateOnClose);

    return true;
}

void DASettingPageGeneral::onButtonGroupRibbonStyleClicked(int id)
{
    SARibbonBar::RibbonStyles ribbonStyle = static_cast< SARibbonBar::RibbonStyles >(id);
    switch (ribbonStyle) {
    case SARibbonBar::RibbonStyleCompactThreeRow:
        setRibbonStylePreview(mIconRibbonLite);
        break;
    case SARibbonBar::RibbonStyleCompactTwoRow:
        setRibbonStylePreview(mIconRibbonLite2Row);
        break;
    case SARibbonBar::RibbonStyleLooseThreeRow:
        setRibbonStylePreview(mIconRibbonStandard);
        break;
    case SARibbonBar::RibbonStyleLooseTwoRow:
        setRibbonStylePreview(mIconRibbonStandard2Row);
        break;
    default:
        break;
    }
    mNewRibbonStyle = ribbonStyle;
    if (mOldRibbonStyle != mNewRibbonStyle) {
        emit settingChanged();
    }
}

void DASettingPageGeneral::onComboBoxRibbonThemeCurrentIndexChanged(int index)
{
    Q_UNUSED(index);
    emit settingChanged();
}

/**
 * @brief 面板放不下时的处理方案被切换
 * @param id 按钮组 id（kPanelOverflowCompress / kPanelOverflowScroll）
 */
void DASettingPageGeneral::onButtonGroupPanelOverflowClicked(int id)
{
    updatePanelOverflowHint(id == kPanelOverflowCompress);
    emit settingChanged();
}

void DASettingPageGeneral::onComboBoxLanguageCurrentIndexChanged(int index)
{
    Q_UNUSED(index);
    emit settingChanged();
}

void DASettingPageGeneral::onComboBoxDockTabPositionCurrentIndexChanged(int index)
{
    Q_UNUSED(index);
    emit settingChanged();
}

void DASettingPageGeneral::onFontComboBoxAppFontCurrentFontChanged(const QFont& font)
{
    Q_UNUSED(font);
    emit settingChanged();
}

void DASettingPageGeneral::onSpinBoxFontSizeValueChanged(int v)
{
    Q_UNUSED(v);
    emit settingChanged();
}

void DASettingPageGeneral::onCheckBoxSaveUIStateChanged(int state)
{
    Q_UNUSED(state);
    emit settingChanged();
}

/**
 * @brief 把保存文件删除
 */
void DASettingPageGeneral::onToolButtonClearSaveStateClicked()
{
    auto btn =
        QMessageBox::question(this,
                              tr("Question"),  // cn:疑问
                              tr("This operation will delete the file that records the window state information. After "
                                 "deleting the file, if the window state information recording is not enabled, the "
                                 "window will open in the default layout"),  // cn:此操作将删除记录窗口位置信息的文件，删除文件后，如果不开启窗口位置信息记录，窗口将以默认布局打开
                              QMessageBox::Yes | QMessageBox::No,
                              QMessageBox::No);
    if (btn != QMessageBox::Yes) {
        return;
    }
    if (AppMainWindow::removeStateSettingFile()) {
        daInfo << tr("Successfully removed window state record file");  // cn:成功删除窗口状态记录文件
    }
}

}  // end DA
