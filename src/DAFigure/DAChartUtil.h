#ifndef DACHARTUTIL_H
#define DACHARTUTIL_H
#include "DAFigureAPI.h"
#include <QColor>
#include <QFont>
#include <QVector>
#include <QStringList>
#include <QRectF>
#include "qwt_date.h"
#include "qwt_plot.h"
#include "qwt_symbol.h"
#include "qwt_plot_item.h"
#include <QPainterPath>
#include <QList>
#include "qwt_series_store.h"

#include "qwt_plot_barchart.h"
#include "qwt_plot_histogram.h"
#include "qwt_plot_intervalcurve.h"
#include "qwt_plot_multi_barchart.h"
#include "qwt_plot_scaleitem.h"
#include "qwt_plot_spectrocurve.h"
#include "qwt_plot_tradingcurve.h"
#include "qwt_plot_spectrogram.h"
class QwtFigure;
class QwtPlotItem;
class QwtScaleDraw;
class QwtDateScaleDraw;
class QwtPlotCurve;
class QwtPlotBarChart;
namespace DA
{
///
/// \brief 这是一个辅助类，用于绘图的辅助
///
class DAFIGURE_API DAChartUtil
{
public:
    // 获取一个默认的绘图名称
    static QString plotTitle(const QwtPlot* plot, const QwtFigure* fig);
    /**
     * @brief 按 figure 中的视觉顺序（从上到下、从左到右）排列绘图
     * @param plots 待排列的绘图列表
     * @param fig 绘图所属的 figure，可为空
     * @return 排好序的新列表
     * @details 以绘图在 figure 中的归一化矩形为准：先按顶边从上到下分行，同一行内按左边从左到右排列；
     *          无法取得有效矩形的绘图按原相对顺序排在末尾。该顺序与绘图在 figure 中的插入顺序无关，
     *          用于绘图管理树、数据联动表等需要与画面顺序一致的列表。
     */
    static QList< QwtPlot* > sortPlotsByVisualOrder(const QList< QwtPlot* >& plots, const QwtFigure* fig);
    // 获取 figure 内全部绘图（宿主绘图），按视觉顺序（从上到下、从左到右）排列
    static QList< QwtPlot* > allPlotsInVisualOrder(const QwtFigure* fig);
    // QwtPlotItem的名字
    static QString plotItemName(const QwtPlotItem* item);
    // QwtPlotItem的图标
    static QIcon plotItemIcon(const QwtPlotItem* item);

    // 更加强制的replot，就算设置为不实时刷新也能实现重绘
    static void replot(QwtPlot* chart);

    // 根据筛选set获取item list
    static QwtPlotItemList filterPlotItem(const QwtPlot* chart, const QSet< int >& enableRtti);

    // 获取当前正在显示的区域
    static QRectF getVisibleRegionRang(QwtPlot* chart);

    // 获取当前正在显示的区域
    static QRectF getVisibleRegionRang(QwtPlot* chart, int xAxis, int yAxis);

    ////////////////////// dynamic 操作//////////////////////////////
    // 动态获取item的颜色，使用dynamic_cast,需要注意效率问题
    static QColor dynamicGetItemColor(const QwtPlotItem* item, const QColor& defaultColor = Qt::black);

    // 动态获取可绘图的item，使用dynamic_cast,需要注意效率问题
    static QwtPlotItemList dynamicGetPlotChartItemList(const QwtPlot* chart);

    // 动态判断是否是绘图item，使用dynamic_cast,需要注意效率问题
    static bool dynamicCheckIsPlotChartItem(const QwtPlotItem* item);

    // 动态获取XY series item，使用dynamic_cast,需要注意效率问题
    static QwtPlotItemList dynamicGetXYSeriesItemList(const QwtPlot* chart);

    // 动态获取plot chart item的数据点数，如果不是plot chart item,返回-1，使用dynamic_cast,需要注意效率问题
    static int dynamicGetPlotChartItemDataCount(const QwtPlotItem* item);

    ////////////////////// rtti 操作//////////////////////////////
    // 确定是否为绘图item，例如QwtPlotItem::Rtti_PlotCurve就属于曲线属于绘图，例如QwtPlotItem::Rtti_PlotBarChart也属于绘图，
    //  但QwtPlotItem::Rtti_PlotGrid和QwtPlotItem::Rtti_PlotMarker就不属于
    static bool isPlotGraphicsItem(QwtPlotItem* item);
    // 通过rtti获取item的颜色
    static bool setPlotItemColor(QwtPlotItem* item, const QColor& color);
    static QColor getPlotItemColor(const QwtPlotItem* item);
    // 获取item的颜色
    static QBrush getPlotItemBrush(const QwtPlotItem* item);
    // 通过rtti获取可绘图的item，
    static QwtPlotItemList getPlotChartItemList(const QwtPlot* chart);

    // 通过rtti判断是否是绘图item
    static bool checkIsPlotChartItem(const QwtPlotItem* item);

    // 通过rtti获取XY series item
    static QwtPlotItemList getXYSeriesItemList(const QwtPlot* chart);

    // 通过rtti判断是否是XY series item
    static bool checkIsXYSeriesItem(const QwtPlotItem* item);

    // 通过rtti获取所有plot的数据范围，并做并集
    static void
    dataRange(const QwtPlot* chart, QwtInterval* yLeft, QwtInterval* yRight, QwtInterval* xBottom, QwtInterval* xTop);

    ////////////////////// 坐标变换相关操作//////////////////////////////
    // 坐标轴数据互转（把坐标轴转换为另外一个坐标轴数据而保持屏幕位置不变）
    static QPointF transformValue(QwtPlot* chart, const QPointF& p, int orgXAxis, int orgYAxis, int otherXAxis, int otherYAxis);

    // 坐标轴数据互转（把坐标轴转换为另外一个坐标轴数据而保持屏幕位置不变）
    static QPainterPath
    transformPath(QwtPlot* chart, const QPainterPath& p, int orgXAxis, int orgYAxis, int otherXAxis, int otherYAxis);

    // 图中1像素在实际数据的偏移(正向)
    static QPointF calcOnePixelOffset(QwtPlot* chart, int xaxis, int yaxis);

    // 屏幕坐标转到对应的绘图坐标
    static QPointF screenPointToPlotPoint(QwtPlot* chart, const QPointF& screen, int xAxis, int yAxis);

    ////////////////////// 坐标轴相关操作//////////////////////////////

    // 是否允许显示坐标轴
    static void setAxisEnable(QwtPlot* chart, int axisID, bool b);

    // 设置坐标轴的标题
    static void setAxisTitle(QwtPlot* chart, int axisID, const QString& text);

    // 设置坐标轴文字的字体
    static void setAxisFont(QwtPlot* chart, int axisID, const QFont& font);

    // 设置坐标轴文字的字体
    static void setAxisFontColor(QwtPlot* chart, int axisID, const QColor& color);

    // 设置坐标轴文字的旋转
    static void setAxisLabelRotation(QwtPlot* chart, int axisID, double v);

    // 设置坐标轴最小刻度
    static void setAxisScaleMin(QwtPlot* chart, int axisID, double v);

    // 设置坐标轴最大刻度
    static void setAxisScaleMax(QwtPlot* chart, int axisID, double v);

    // 指定坐标轴端点到窗体的距离-影响坐标轴标题的显示
    static void setAxisBorderDistStart(QwtPlot* chart, int axisID, int v);

    // 指定坐标轴端点到窗体的距离-影响坐标轴标题的显示
    static void setAxisBorderDistEnd(QwtPlot* chart, int axisID, int v);

    // 设置坐标轴和画板的偏移距离
    static void setAxisMargin(QwtPlot* chart, int axisID, int v);

    // 设置坐标轴的间隔
    static void setAxisSpacing(QwtPlot* chart, int axisID, int v);

    // 设置坐标轴文字的对齐方式
    static void setAxisLabelAlignment(QwtPlot* chart, int axisID, Qt::Alignment v);

    // 设置为普通线性坐标轴
    static QwtScaleDraw* setAxisNormalScale(QwtPlot* chart, int axisID);

    // 设置坐标轴为字符串类别刻度（在 tickPositions 指定的位置显示 labels 字符串）
    // dataLower/dataUpper 为该轴数据的实际范围（含所有箱体/数据点），用于确定坐标轴显示区间，
    // 与 tickPositions 解耦——例如 hue 分组时 tickPositions 为各列中心，但数据范围需覆盖全部箱体。
    static QwtScaleDraw* setAxisCategoryScale(QwtPlot* chart, int axisID,
                                              const QVector<double>& tickPositions,
                                              const QStringList& labels,
                                              double dataLower, double dataUpper);

    // 设置坐标轴为时间坐标
    static QwtDateScaleDraw* setAxisDateTimeScale(QwtPlot* chart, int axisID, const QString& fullDateformat);

    // 给时间坐标轴设置完整的日期格式
    static void setupSmartDateFormat(QwtDateScaleDraw* scaleDraw, const QString& fullFormat);

    // 获取时间坐标轴，若当前不是时间坐标轴，返回nullptr
    static QwtDateScaleDraw* getAxisDateTimeScale(QwtPlot* chart, int axisID);

    // 获取对应坐标轴的id,如 xTop会返回xBottom
    static int otherAxis(int axisID);

    // 判断是否是x轴
    static bool isXAxis(int axisID);

    // 判断是否是y轴
    static bool isYAxis(int axisID);

    ////////////////////// 曲线数据相关操作//////////////////////////////
    ///
    /// \brief 获取QwtSeriesStore<T>对应的值
    /// \param vec 输出的QVector<T>
    /// \param series 输入的QwtSeriesStore<T>
    ///
    template< typename T >
    static void getSeriesData(QVector< T >& vec, const QwtSeriesStore< T >* series);

    ///
    /// \brief 获取QwtSeriesStore<T>对应的值
    /// \param vec 输出的QVector<T>
    /// \param series 输入的QwtSeriesStore<T>
    /// \param startIndex 开始的索引
    /// \param endIndex 结束的索引号(包括)
    ///
    template< typename T >
    static void getSeriesData(QVector< T >& vec, const QwtSeriesStore< T >* series, int startIndex, int endIndex);

    // 获取item的数据
    static int getItemDataSize(const QwtPlotItem* item);

    // 获取一个曲线的xy值
    static void getXYDatas(const QVector< QPointF >& xys, QVector< double >* xs, QVector< double >* ys);
    static void getXYDatas(QVector< QPointF >& xys, const QwtSeriesStore< QPointF >* cur);
    static void getXYDatas(QVector< double >* xs, QVector< double >* ys, const QwtSeriesStore< QPointF >* cur);
    static size_t
    getXYDatas(QVector< QPointF >& xys, QVector< int >* indexs, const QwtSeriesStore< QPointF >* cur, const QRectF& rang);
    static size_t getXYDatas(QVector< double >* xs,
                             QVector< double >* ys,
                             QVector< int >* indexs,
                             const QwtSeriesStore< QPointF >* cur,
                             const QRectF& rang);

    // 对2d数据点的提取操作
    static size_t getXYDatas(QVector< QPointF >& xys,
                             QVector< int >* indexs,
                             const QwtSeriesStore< QPointF >* series,
                             const QPainterPath& rang);
    static size_t getXYDatas(QVector< double >* xs,
                             QVector< double >* ys,
                             QVector< int >* indexs,
                             const QwtSeriesStore< QPointF >* series,
                             const QPainterPath& rang);

    // 对3d数据提取
    static void getXYZDatas(QVector< QwtPoint3D >& xyzs, const QwtSeriesStore< QwtPoint3D >* cur);

    // 获取间隔数据
    static void getIntervalSampleDatas(QVector< QwtIntervalSample >& intv, const QwtSeriesStore< QwtIntervalSample >* cur);

    // 判断点是否在选择的范围内
    static bool isPointInRange(const QPainterPath& range, const QPointF& point);
    static bool isHistogramSampleInRange(const QPainterPath& selectRange, const QwtIntervalSample& val);
    static bool isIntervalCurveSampleInRange(const QPainterPath& selectRange, const QwtIntervalSample& val);
    static bool isMultiBarChartSampleInRange(const QPainterPath& selectRange, const QwtSetSample& val);
    static bool isTradingCurveSampleInRange(const QPainterPath& selectRange, const QwtOHLCSample& val);
    static bool isSpectroCurveSampleInRange(const QPainterPath& selectRange, const QwtPoint3D& val);

    // 偏移
    static void offsetPointSample(QPointF& sample, const double& xoffset, const double& yoffset);
    static void offsetHistogramSample(QwtIntervalSample& sample, const double& xoffset, const double& yoffset);
    static void offsetIntervalCurveSample(QwtIntervalSample& sample, const double& xoffset, const double& yoffset);
    static void offsetMultiBarChartSample(QwtSetSample& sample, const double& xoffset, const double& yoffset);
    static void offsetTradingCurveSample(QwtOHLCSample& sample, const double& xoffset, const double& yoffset);
    static void offsetSpectroCurveSample(QwtPoint3D& sample, const double& xoffset, const double& yoffset);

    // 把范围内的数据移除 返回移除的个数
    static int removeDataInRang(const QRectF& removeRang, const QVector< QPointF >& rawData, QVector< QPointF >& newData);
    static int removeDataInRang(const QPainterPath& removeRang, const QVector< QPointF >& rawData, QVector< QPointF >& newData);
    static int removeDataInRang(const QRectF& removeRang, QwtSeriesStore< QPointF >* curve);
    static int removeDataInRang(const QPainterPath& removeRang, QwtSeriesStore< QPointF >* curve);

    ////////////////////// 针对QwtSeriesStore<T>的设置操作//////////////////////////////
    template< typename T, typename PlotItemType >
    static void setVectorSampleData(QwtPlotItem* item, const QVector< T >& datas);

    template< typename T, typename PlotItemType >
    static void getVectorSampleData(QwtPlotItem* item, QVector< T >& datas);

    // setSample;
    static void setPlotCurveSample(QwtPlotItem* p, const QVector< QPointF >& datas);
    static void setPlotBarChartSample(QwtPlotItem* p, const QVector< QPointF >& datas);
    static void setPlotHistogramSample(QwtPlotItem* p, const QVector< QwtIntervalSample >& datas);
    static void setPlotIntervalCurveSample(QwtPlotItem* p, const QVector< QwtIntervalSample >& datas);
    static void setPlotMultiBarChartSample(QwtPlotItem* p, const QVector< QwtSetSample >& datas);
    static void setPlotTradingCurveSample(QwtPlotItem* p, const QVector< QwtOHLCSample >& datas);
    static void setPlotSpectroCurveSample(QwtPlotItem* p, const QVector< QwtPoint3D >& datas);

    // getSample
    static void getPlotCurveSample(QwtPlotItem* p, QVector< QPointF >& datas);
    static void getPlotBarChartSample(QwtPlotItem* p, QVector< QPointF >& datas);
    static void getPlotHistogramSample(QwtPlotItem* p, QVector< QwtIntervalSample >& datas);
    static void getPlotIntervalCurveSample(QwtPlotItem* p, QVector< QwtIntervalSample >& datas);
    static void getPlotMultiBarChartSample(QwtPlotItem* p, QVector< QwtSetSample >& datas);
    static void getPlotTradingCurveSample(QwtPlotItem* p, QVector< QwtOHLCSample >& datas);
    static void getPlotSpectroCurveSample(QwtPlotItem* p, QVector< QwtPoint3D >& datas);

    //

    ////////////////////// QwtPlotCurve 曲线相关操作//////////////////////////////

    // 设置符号
    static void setCurveSymbol(QwtPlotCurve* cur, QwtSymbol::Style style, const QSize& size = QSize(8, 8));
    static void setCurveLinePenStyle(QwtPlotCurve* cur, Qt::PenStyle style);

    // 设置曲线的样式
    static void setCurvePenStyle(QwtPlotCurve* cur, Qt::PenStyle style);

    ////////////////////// QwtPlotBarChart曲线相关操作//////////////////////////////
    // 获取屏幕位置离bar最近的点，类似于QwtPlotCurve::closestPoint
    static int closestPoint(const QwtPlotBarChart* bar, const QPoint& pos, double* dist);

    // 通过点数量推荐线宽
    static qreal recommendCurveLinePenWidth(int pointsNumber);
};

template< typename T >
void DAChartUtil::getSeriesData(QVector< T >& vec, const QwtSeriesStore< T >* series)
{
    const int size = static_cast< int >(series->dataSize());

    if (vec.size() < size) {
        vec.reserve(size);
    }
    for (int i = 0; i < size; ++i) {
        vec.push_back(series->sample(i));
    }
}

template< typename T >
void DAChartUtil::getSeriesData(QVector< T >& vec, const QwtSeriesStore< T >* series, int startIndex, int endIndex)
{
    const int end = endIndex + 1;

    for (int i = startIndex; i < end; ++i) {
        vec.push_back(series->sample(i));
    }
}

template< typename T, typename PlotItemType >
void DAChartUtil::setVectorSampleData(QwtPlotItem* item, const QVector< T >& datas)
{
    static_cast< PlotItemType* >(item)->setSamples(datas);
}

template< typename T, typename PlotItemType >
void DAChartUtil::getVectorSampleData(QwtPlotItem* item, QVector< T >& datas)
{
    PlotItemType* c = static_cast< PlotItemType* >(item);
    const auto size = c->dataSize();

    datas.reserve(static_cast< int >(size));
    for (auto i = 0; i < size; ++i) {
        datas.push_back(c->sample(i));
    }
}
}  // End Of Namespace DA
#endif  // SACHART_H
