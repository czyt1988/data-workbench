// DAFigureTitleOrderTest：绘图管理树与数据联动表的绘图顺序、绘图标题（名称与显示开关）回归测试
//
// 覆盖点：
// 1. 绘图管理树的顶层绘图节点按 figure 视觉顺序（从上到下、从左到右）排列，与加入顺序无关；
// 2. 已有树之后新增绘图，节点插入到正确的视觉位置；
// 3. 数据联动表的绘图分组按同样的视觉顺序排列，曲线挂在各自的绘图标题下；
// 4. 绘图参数面板提供「显示标题」开关，隐藏时标题文本仍保留；
// 5. 工程存档往返保留标题文本与隐藏状态。
// 6. 坐标轴设置面板可读写刻度标签前后缀（单位），切换目标/刻度样式不丢；

#include <QtTest/QtTest>
#include <QApplication>
#include <QCheckBox>
#include <QDomDocument>
#include <QLineEdit>
#include <QRadioButton>
#include <QSignalSpy>
#include <QStringList>
#include <QTreeView>

#include "DAChartWidget.h"
#include "DAChartUtil.h"
#include "DAFigureWidget.h"
#include "Models/DAFigureTreeModel.h"
#include "Chart/DADataLinkTableTab.h"
#include "Chart/DAChartItemsManager.h"
#include "Chart/Setting/DAChartAxisSettingPanel.h"
#include "Chart/Setting/DAChartPlotSettingPanel.h"
#include "Common/Settings/DAPropertyPanelContainerWidget.h"
#include "Archive/DAXmlHelper.h"
#include "qwt_plot.h"
#include "qwt_plot_curve.h"
#include "qwt_date_scale_draw.h"
#include "qwt_scale_widget.h"

namespace DA
{
/**
 * @brief 绘图顺序与标题行为测试
 */
class TSTDAFigureTitleOrderTest : public QObject
{
    Q_OBJECT
private Q_SLOTS:
    // 树顶层节点按视觉顺序排列（乱序加入）
    void testTreeOrderMatchesVisualLayout();
    // 树已存在时新增绘图插入到正确的视觉位置
    void testNewPlotInsertedInVisualOrder();
    // 数据联动表的绘图分组同样按视觉顺序，曲线挂在标题下
    void testDataLinkTableUsesVisualOrderAndTitles();
    // 参数面板显示/隐藏绘图标题，隐藏时保留文本
    void testPlotTitleVisibilitySettingPanel();
    // 工程存档往返保留标题文本与隐藏状态
    void testTitleVisibilitySurvivesArchive();
    // 坐标轴设置面板：刻度标签前后缀（单位）读取、编辑写回与用户可见效果
    void testAxisUnitSettingPanel();
    // 无法取得矩形/空列表的边界
    void testVisualOrderEdgeCases();

private:
    static DAChartWidget* addGridChart(DAFigureWidget* fig, int row, int col, const QString& title);
};

DAChartWidget* TSTDAFigureTitleOrderTest::addGridChart(DAFigureWidget* fig, int row, int col, const QString& title)
{
    auto* chart = new DAChartWidget();
    chart->setTitle(title);
    if (!fig->setGridCell(chart, row, col)) {
        delete chart;
        return nullptr;
    }
    return chart;
}

void TSTDAFigureTitleOrderTest::testTreeOrderMatchesVisualLayout()
{
    DAFigureWidget fig;
    QVERIFY(fig.enableGridLayout(2, 2));
    DAChartWidget* p11 = addGridChart(&fig, 1, 1, QStringLiteral("D-右下"));
    DAChartWidget* p01 = addGridChart(&fig, 0, 1, QStringLiteral("B-右上"));
    DAChartWidget* p10 = addGridChart(&fig, 1, 0, QStringLiteral("C-左下"));
    DAChartWidget* p00 = addGridChart(&fig, 0, 0, QStringLiteral("A-左上"));
    QVERIFY(p11 && p01 && p10 && p00);

    DAFigureTreeModel model;
    model.setFigureWidget(&fig);
    QCOMPARE(model.rowCount(), 4);
    QStringList texts;
    QList< QwtPlot* > treePlots;
    for (int r = 0; r < model.rowCount(); ++r) {
        texts << model.item(r, 0)->text();
        treePlots << model.plotFromItem(model.item(r, 0));
    }
    QCOMPARE(texts, QStringList() << QStringLiteral("A-左上") << QStringLiteral("B-右上")
                                  << QStringLiteral("C-左下") << QStringLiteral("D-右下"));
    QCOMPARE(treePlots, QList< QwtPlot* >() << p00 << p01 << p10 << p11);
}

void TSTDAFigureTitleOrderTest::testNewPlotInsertedInVisualOrder()
{
    DAFigureWidget fig;
    QVERIFY(fig.enableGridLayout(3, 2));
    DAChartWidget* p20 = addGridChart(&fig, 2, 0, QStringLiteral("F-最后一行"));
    DAChartWidget* p01 = addGridChart(&fig, 0, 1, QStringLiteral("B-右上"));
    DAChartWidget* p00 = addGridChart(&fig, 0, 0, QStringLiteral("A-左上"));
    QVERIFY(p20 && p01 && p00);

    DAFigureTreeModel model;
    model.setFigureWidget(&fig);
    auto collect = [ &model ]() {
        QStringList list;
        for (int r = 0; r < model.rowCount(); ++r) {
            list << model.item(r, 0)->text();
        }
        return list;
    };
    QCOMPARE(collect(), QStringList() << QStringLiteral("A-左上") << QStringLiteral("B-右上")
                                      << QStringLiteral("F-最后一行"));

    // 再在中间一行加入绘图：树节点应插入到 A、B 之后，而不是追加到末尾
    DAChartWidget* p10 = addGridChart(&fig, 1, 0, QStringLiteral("C-中间"));
    QVERIFY(p10);
    QCOMPARE(collect(), QStringList() << QStringLiteral("A-左上") << QStringLiteral("B-右上")
                                      << QStringLiteral("C-中间") << QStringLiteral("F-最后一行"));
}

void TSTDAFigureTitleOrderTest::testDataLinkTableUsesVisualOrderAndTitles()
{
    DAFigureWidget fig;
    QVERIFY(fig.enableGridLayout(2, 2));
    DAChartWidget* p11 = addGridChart(&fig, 1, 1, QStringLiteral("D-绘图"));
    DAChartWidget* p01 = addGridChart(&fig, 0, 1, QStringLiteral("B-绘图"));
    DAChartWidget* p10 = addGridChart(&fig, 1, 0, QStringLiteral("C-绘图"));
    DAChartWidget* p00 = addGridChart(&fig, 0, 0, QStringLiteral("A-绘图"));
    QVERIFY(p11 && p01 && p10 && p00);
    // 模拟模板：标题仅作为名称隐藏（不在画布上显示），数据联动表仍应按标题分组显示曲线
    for (QwtPlot* p : { static_cast< QwtPlot* >(p11), static_cast< QwtPlot* >(p01),
                        static_cast< QwtPlot* >(p10), static_cast< QwtPlot* >(p00) }) {
        p->setTitleVisible(false);
    }
    QVERIFY(!p00->isTitleVisible());

    const QList< QPair< QwtPlot*, QString > > curves = {
        { p11, QStringLiteral("曲线D") },
        { p01, QStringLiteral("曲线B") },
        { p10, QStringLiteral("曲线C") },
        { p00, QStringLiteral("曲线A") },
    };
    for (const auto& c : curves) {
        auto* curve = new QwtPlotCurve(c.second);
        curve->attach(c.first);
    }

    DADataLinkTableTab tab(&fig);
    QTreeView* view = tab.findChild< QTreeView* >();
    QVERIFY(view);
    QAbstractItemModel* m = view->model();
    QVERIFY(m);
    QCOMPARE(m->rowCount(QModelIndex()), 4);
    const QStringList expectedTitles = { QStringLiteral("A-绘图"), QStringLiteral("B-绘图"),
                                         QStringLiteral("C-绘图"), QStringLiteral("D-绘图") };
    const QStringList expectedCurves = { QStringLiteral("曲线A"), QStringLiteral("曲线B"),
                                         QStringLiteral("曲线C"), QStringLiteral("曲线D") };
    for (int r = 0; r < expectedTitles.size(); ++r) {
        QModelIndex topIdx = m->index(r, 0);
        QCOMPARE(topIdx.data(Qt::DisplayRole).toString(), expectedTitles.at(r));
        // 曲线子行挂在对应绘图标题行下
        QCOMPARE(m->rowCount(topIdx), 1);
        QCOMPARE(m->index(0, 0, topIdx).data(Qt::DisplayRole).toString(), expectedCurves.at(r));
    }

    // 绘图改名后，数据联动表的绘图分组标题跟随刷新
    p11->setTitle(QStringLiteral("D-新名称"));
    tab.refreshPlotTitles();
    QCOMPARE(m->index(3, 0).data(Qt::DisplayRole).toString(), QStringLiteral("D-新名称"));
}

void TSTDAFigureTitleOrderTest::testPlotTitleVisibilitySettingPanel()
{
    DAChartWidget chart;
    chart.setTitle(QStringLiteral("仅作名称的标题"));
    chart.setTitleVisible(false);

    DAChartPlotSettingPanel panel;
    panel.setTarget(&chart);
    DAPropertyPanelContainerWidget* pp = panel.propertyPanel();
    QVERIFY(pp);
    QCOMPARE(pp->getStringValue(DAChartPlotSettingPanel::PID_TitleText), QStringLiteral("仅作名称的标题"));
    QCOMPARE(pp->getBoolValue(DAChartPlotSettingPanel::PID_TitleVisible), false);
    // 隐藏时不改变标题文本
    QCOMPARE(chart.title().text(), QStringLiteral("仅作名称的标题"));
    QVERIFY(!chart.isTitleVisible());

    QSignalSpy spy(&panel, &DAChartPlotSettingPanel::propertyValueChanged);
    // 模拟用户在面板勾选「显示标题」：标题恢复显示，文本不变
    QCheckBox* titleCheck = panel.findChild< QCheckBox* >();
    QVERIFY(titleCheck);
    titleCheck->setChecked(true);
    QVERIFY(spy.count() >= 1);
    QVERIFY(chart.isTitleVisible());
    QCOMPARE(chart.title().text(), QStringLiteral("仅作名称的标题"));

    // 重新隐藏
    titleCheck->setChecked(false);
    QVERIFY(!chart.isTitleVisible());
    QCOMPARE(chart.title().text(), QStringLiteral("仅作名称的标题"));

    // 切换到另一个绘图时，面板回读该绘图的状态
    DAChartWidget visibleChart;
    visibleChart.setTitle(QStringLiteral("可见标题"));
    visibleChart.setTitleVisible(true);
    panel.setTarget(&visibleChart);
    QCOMPARE(pp->getBoolValue(DAChartPlotSettingPanel::PID_TitleVisible), true);
    QCOMPARE(pp->getStringValue(DAChartPlotSettingPanel::PID_TitleText), QStringLiteral("可见标题"));
}

void TSTDAFigureTitleOrderTest::testTitleVisibilitySurvivesArchive()
{
    QDomDocument doc;
    DAChartItemsManager writeMgr;
    DAChartWidget source;
    source.setTitle(QStringLiteral("存档名称"));
    source.setTitleVisible(false);
    QDomElement chartEle = DAXmlHelper::makeElement(&source, QStringLiteral("chart"), &doc, &writeMgr);
    QVERIFY(!chartEle.isNull());
    doc.appendChild(chartEle);

    DAChartWidget loaded;
    DAChartItemsManager readMgr;
    QVERIFY(DAXmlHelper::loadElement(&loaded, &chartEle, &readMgr));
    QCOMPARE(loaded.title().text(), QStringLiteral("存档名称"));
    QVERIFY(!loaded.isTitleVisible());

    // 隐藏状态与显示状态互不影响
    source.setTitleVisible(true);
    chartEle = DAXmlHelper::makeElement(&source, QStringLiteral("chart"), &doc, &writeMgr);
    DAChartWidget loadedVisible;
    QVERIFY(DAXmlHelper::loadElement(&loadedVisible, &chartEle, &readMgr));
    QVERIFY(loadedVisible.isTitleVisible());
    QCOMPARE(loadedVisible.title().text(), QStringLiteral("存档名称"));
}

void TSTDAFigureTitleOrderTest::testAxisUnitSettingPanel()
{
    DAChartWidget chart;
    QwtScaleWidget* scaleWidget = chart.axisWidget(QwtAxis::YLeft);
    QVERIFY(scaleWidget);
    chart.setAxisScale(QwtAxis::YLeft, 0.0, 100.0);
    scaleWidget->setPrefix(QStringLiteral("["));
    scaleWidget->setSuffix(QStringLiteral(" mm]"));
    chart.replot();

    DAChartAxisSettingPanel panel(QwtAxis::YLeft);
    panel.setTarget(&chart);
    DAPropertyPanelContainerWidget* pp = panel.propertyPanel();
    QVERIFY(pp);
    // 面板回读当前坐标轴的前后缀
    QCOMPARE(pp->getStringValue(DAChartAxisSettingPanel::PID_LabelPrefix), QStringLiteral("["));
    QCOMPARE(pp->getStringValue(DAChartAxisSettingPanel::PID_LabelSuffix), QStringLiteral(" mm]"));

    DAPropertyItemWidget* prefixItem = pp->getPropertyItem(DAChartAxisSettingPanel::PID_LabelPrefix);
    DAPropertyItemWidget* suffixItem = pp->getPropertyItem(DAChartAxisSettingPanel::PID_LabelSuffix);
    QVERIFY(prefixItem && suffixItem);
    auto* prefixEdit = qobject_cast< QLineEdit* >(prefixItem->editorWidget());
    auto* suffixEdit = qobject_cast< QLineEdit* >(suffixItem->editorWidget());
    QVERIFY2(prefixEdit && suffixEdit, "prefix/suffix must be editable line edits");
    QCOMPARE(prefixEdit->text(), QStringLiteral("["));
    QCOMPARE(suffixEdit->text(), QStringLiteral(" mm]"));

    QSignalSpy spy(&panel, &DAChartAxisSettingPanel::propertyValueChanged);
    // 模拟用户在前缀输入框编辑：只改前缀，后缀保持不变
    prefixEdit->clear();
    QTest::keyClicks(prefixEdit, QStringLiteral("Q"));
    QVERIFY(spy.count() >= 1);
    QCOMPARE(scaleWidget->prefix(), QStringLiteral("Q"));
    QCOMPARE(scaleWidget->suffix(), QStringLiteral(" mm]"));

    // 模拟用户编辑后缀
    suffixEdit->clear();
    QTest::keyClicks(suffixEdit, QStringLiteral("min"));
    QCOMPARE(scaleWidget->prefix(), QStringLiteral("Q"));
    QCOMPARE(scaleWidget->suffix(), QStringLiteral("min"));

    // 用户可见效果：前后缀只出现在刻度下界标签上，其它主刻度标签保持原样
    QwtScaleDraw* sd = scaleWidget->scaleDraw();
    QVERIFY(sd);
    QCOMPARE(sd->label(0.0).text(), QStringLiteral("Q0min"));
    QCOMPARE(sd->label(50.0).text(), QStringLiteral("50"));
    QCOMPARE(sd->label(100.0).text(), QStringLiteral("100"));
    // 只影响当前面板对应的坐标轴，不波及其它轴
    QwtScaleWidget* bottomWidget = chart.axisWidget(QwtAxis::XBottom);
    QVERIFY(bottomWidget);
    QVERIFY(bottomWidget->prefix().isEmpty());
    QVERIFY(bottomWidget->suffix().isEmpty());

    // 切换刻度样式（普通 ↔ 日期时间）会替换刻度绘制器；qwt 7.7.0 起前后缀随绘制器保留，
    // 单位文本不能在切换后丢失
    const QList< QRadioButton* > radios = panel.findChildren< QRadioButton* >();
    QCOMPARE(radios.size(), 2);
    QRadioButton* normalRadio   = nullptr;
    QRadioButton* dateTimeRadio = nullptr;
    for (QRadioButton* rb : radios) {
        if (rb->isChecked()) {
            normalRadio = rb;
        } else {
            dateTimeRadio = rb;
        }
    }
    QVERIFY(normalRadio && dateTimeRadio);
    dateTimeRadio->click();
    QVERIFY2(dynamic_cast< QwtDateScaleDraw* >(scaleWidget->scaleDraw()) != nullptr,
             "clicking the other radio must switch the axis to a date-time scale draw");
    QCOMPARE(scaleWidget->prefix(), QStringLiteral("Q"));
    QCOMPARE(scaleWidget->suffix(), QStringLiteral("min"));
    const double dateLower = scaleWidget->scaleDraw()->scaleDiv().lowerBound();
    const QString dateLabel = scaleWidget->scaleDraw()->label(dateLower).text();
    QVERIFY2(dateLabel.startsWith(QStringLiteral("Q")) && dateLabel.endsWith(QStringLiteral("min")),
             "date-time lower-bound label must keep the prefix and suffix");

    normalRadio->click();
    QVERIFY2(dynamic_cast< QwtDateScaleDraw* >(scaleWidget->scaleDraw()) == nullptr,
             "clicking back must restore the normal scale draw");
    QCOMPARE(scaleWidget->prefix(), QStringLiteral("Q"));
    QCOMPARE(scaleWidget->suffix(), QStringLiteral("min"));
    QVERIFY(scaleWidget->scaleDraw());
    QCOMPARE(scaleWidget->scaleDraw()->label(0.0).text(), QStringLiteral("Q0min"));

    // 同一绘图的不同坐标轴面板互不串读
    DAChartAxisSettingPanel xPanel(QwtAxis::XBottom);
    xPanel.setTarget(&chart);
    QCOMPARE(xPanel.propertyPanel()->getStringValue(DAChartAxisSettingPanel::PID_LabelPrefix), QString());
    QCOMPARE(xPanel.propertyPanel()->getStringValue(DAChartAxisSettingPanel::PID_LabelSuffix), QString());

    // 切换到另一个绘图时，面板回读新绘图对应坐标轴的前后缀
    DAChartWidget other;
    QwtScaleWidget* otherWidget = other.axisWidget(QwtAxis::YLeft);
    QVERIFY(otherWidget);
    otherWidget->setPrefix(QStringLiteral("<"));
    otherWidget->setSuffix(QStringLiteral(">"));
    panel.setTarget(&other);
    QCOMPARE(pp->getStringValue(DAChartAxisSettingPanel::PID_LabelPrefix), QStringLiteral("<"));
    QCOMPARE(pp->getStringValue(DAChartAxisSettingPanel::PID_LabelSuffix), QStringLiteral(">"));
    QCOMPARE(prefixEdit->text(), QStringLiteral("<"));
    QCOMPARE(suffixEdit->text(), QStringLiteral(">"));

    // 无目标绘图时清空前后缀字段
    panel.setTarget(nullptr);
    QCOMPARE(pp->getStringValue(DAChartAxisSettingPanel::PID_LabelPrefix), QString());
    QCOMPARE(pp->getStringValue(DAChartAxisSettingPanel::PID_LabelSuffix), QString());
}

void TSTDAFigureTitleOrderTest::testVisualOrderEdgeCases()
{
    // 空 figure / 空指针安全
    QVERIFY(DAChartUtil::allPlotsInVisualOrder(nullptr).isEmpty());
    QVERIFY(DAChartUtil::sortPlotsByVisualOrder(QList< QwtPlot* >(), nullptr).isEmpty());

    // 非网格自由布局：按从上到下、从左到右排列
    DAFigureWidget fig;
    auto* topRight    = new DAChartWidget();
    auto* bottomLeft  = new DAChartWidget();
    auto* topLeft     = new DAChartWidget();
    auto* bottomRight = new DAChartWidget();
    topRight->setTitle(QStringLiteral("TR"));
    bottomLeft->setTitle(QStringLiteral("BL"));
    topLeft->setTitle(QStringLiteral("TL"));
    bottomRight->setTitle(QStringLiteral("BR"));
    fig.addChart(topRight, 0.5, 0.05, 0.45, 0.4);
    fig.addChart(bottomLeft, 0.05, 0.55, 0.4, 0.4);
    fig.addChart(topLeft, 0.05, 0.05, 0.4, 0.4);
    fig.addChart(bottomRight, 0.55, 0.55, 0.4, 0.4);
    const QList< QwtPlot* > ordered = DAChartUtil::allPlotsInVisualOrder(fig.figure());
    QCOMPARE(ordered, QList< QwtPlot* >() << topLeft << topRight << bottomLeft << bottomRight);
}
}  // namespace DA

QTEST_MAIN(DA::TSTDAFigureTitleOrderTest)
#include "main.moc"
