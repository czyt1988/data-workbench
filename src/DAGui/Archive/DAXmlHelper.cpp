#include "Archive/DAXmlHelper.h"
#include <QObject>
#include <QDebug>
#include "DALogCategory.h"
#include "DASlowLog.h"
// Qt
#include <QBuffer>
#include <QDomDocument>
#include <QFile>
#include <QScopedPointer>
#include <QVariant>
#include <QPen>
#include <QSet>
// DA
#include "DAQtEnumTypeStringUtils.h"
#include "DAGraphicsViewEnumStringUtils.h"
#include "DAPyWorkFlowEnumStringUtils.h"
#include "DAPyBindQt/DAPybind11QtCaster.hpp"
#include "DAGuiEnumStringUtils.h"
#include "Workflow/DACommandsForWorkFlow.h"
#include "DAPyWorkFlowSceneSerializer.h"
#include "Workflow/DAPyWorkFlowGraphicsScene.h"
#include "DAGraphicsPixmapItem.h"
#include "DAGraphicsItemFactory.h"
#include "DAPyNodeFactory.h"
#include "DAPyNodeFactory.h"
#include "DAPyNodeGraphicsItem.h"
#include "DAPyLinkGraphicsItem.h"
#include "DAPyNode.h"
#include "DAPyWorkFlow.h"
#include "DAPyWorkFlowManager.h"
#include "DAPyBindQt/DAPyGILGuard.h"
#include "DAGraphicsItem.h"
#include "DAXMLFileInterface.h"
#include "DAStringUtil.h"
#include "Workflow/DAPyWorkFlowOperateWidget.h"
#include "Workflow/DAPyWorkFlowEditWidget.h"
#include "DAQtContainerUtil.hpp"
#include "da_qt5qt6_compat.hpp"
#include "Chart/DAChartOperateWidget.h"
#include "DAFigureWidget.h"
#include "DAChartWidget.h"
#include "DAChart3DWidget.h"
#include "DAChart3DItemsManager.h"
#include "Chart/DAChartItemsManager.h"
#include "DAChartAxisRangeBinder.h"
// qwt
#include "qwt_figure.h"
#include "qwt_figure_grid.h"
#include "qwt_plot.h"
#include "qwt_plot_canvas.h"
#include "qwt_scale_draw.h"
#include "qwt_date_scale_draw.h"
#include "qwt_text_scale_draw.h"
#include "qwt_date_scale_engine.h"
#include "qwt_plot_curve.h"
#include "qwt_plot_layout.h"
#include "qwt_scale_widget.h"
#include "qwt_scale_div.h"
#include "qwt_colormap.h"
#include "qwt_interval.h"
#include "qwt_plot_series_data_picker.h"
// qwt3d（3D 子图持久化）
#include "qwt3d_plot.h"
#include "qwt3d_coordsys.h"
#include "qwt3d_serialize.h"
#include <QFont>
#include <QDataStream>
#include <QIODevice>
#include <QStringList>
namespace DA
{
//==============================================================
// figure 网格/3D 子图序列化辅助
//==============================================================
namespace
{
/// 字体/主题二进制块使用的 QDataStream 版本（跨 Qt5/Qt6 固定，便于旧工程读取）
constexpr QDataStream::Version c_xmlDataStreamVersion = QDataStream::Qt_5_12;

/// 把实数列表编码为逗号分隔字符串（保留足够精度以完成往返）
QString sizeListToString(const QList< qreal >& sizes)
{
    QStringList parts;
    parts.reserve(sizes.size());
    for (qreal v : sizes) {
        parts.append(QString::number(v, 'g', 12));
    }
    return parts.join(QLatin1Char(','));
}

/// 解析逗号分隔的实数列表，忽略空项
QList< qreal > parseSizeList(const QString& text)
{
    QList< qreal > res;
    const QStringList parts = text.split(QLatin1Char(','), Qt::SkipEmptyParts);
    res.reserve(parts.size());
    for (const QString& part : parts) {
        bool ok = false;
        const qreal v = part.trimmed().toDouble(&ok);
        if (ok) {
            res.append(v);
        }
    }
    return res;
}

/// QFont 编码为 base64（3D 坐标轴字体属性）
QString fontToBase64(const QFont& f)
{
    QByteArray byte;
    {
        QDataStream st(&byte, QIODevice::WriteOnly);
        st.setVersion(c_xmlDataStreamVersion);
        st << f;
    }
    return QString::fromLatin1(byte.toBase64());
}

/// 从 base64 还原 QFont，失败返回默认字体并置 ok=false
QFont fontFromBase64(const QString& text, bool* ok)
{
    const QByteArray byte = QByteArray::fromBase64(text.toLatin1());
    if (byte.isEmpty()) {
        if (ok) {
            *ok = false;
        }
        return QFont();
    }
    QDataStream st(byte);
    st.setVersion(c_xmlDataStreamVersion);
    QFont f;
    st >> f;
    if (ok) {
        *ok = (st.status() == QDataStream::Ok);
    }
    return f;
}

/// Qwt3DTheme 编码为 base64（3D 主题是复杂的值类型，逐字段写 XML 不稳定）
QString themeToBase64(const Qwt3DTheme& theme)
{
    QByteArray byte;
    {
        QDataStream st(&byte, QIODevice::WriteOnly);
        st.setVersion(c_xmlDataStreamVersion);
        st << theme;
    }
    return QString::fromLatin1(byte.toBase64());
}

/// 从 base64 还原 Qwt3DTheme，失败返回 false
bool themeFromBase64(const QString& text, Qwt3DTheme* theme)
{
    if (!theme) {
        return false;
    }
    const QByteArray byte = QByteArray::fromBase64(text.toLatin1());
    if (byte.isEmpty()) {
        return false;
    }
    QDataStream st(byte);
    st.setVersion(c_xmlDataStreamVersion);
    st >> *theme;
    return st.status() == QDataStream::Ok;
}

bool readDoubleAttr(const QDomElement& ele, const QString& name, double* out)
{
    bool ok = false;
    const double v = ele.attribute(name).toDouble(&ok);
    if (ok && out) {
        *out = v;
    }
    return ok;
}

bool readIntAttr(const QDomElement& ele, const QString& name, int* out)
{
    bool ok = false;
    const int v = ele.attribute(name).toInt(&ok);
    if (ok && out) {
        *out = v;
    }
    return ok;
}

/**
 * @brief 读取枚举属性并按有效值区间校验
 *
 * XML 可被手工编辑，直接 static_cast 会把越界值塞进枚举（Qwt3D 侧按枚举值分支，越界即未定义行为）。
 * 属性缺失时保持调用方的默认值（返回 false 且不 qWarning）；属性存在但越界时 qWarning 后仍返回 false，
 * 调用方据此保留默认值。
 * @param ele 元素
 * @param name 属性名
 * @param minValue 有效值下界（含）
 * @param maxValue 有效值上界（含）
 * @param out 输出：通过校验的枚举值
 * @return 属性存在且取值为 [minValue, maxValue] 内返回true
 */
bool readEnumChecked(const QDomElement& ele, const QString& name, int minValue, int maxValue, int* out)
{
    int v = 0;
    if (!readIntAttr(ele, name, &v)) {
        return false;
    }
    if (v < minValue || v > maxValue) {
        qWarning() << "DAXmlHelper::loadElement(chart3d): attribute" << name << "value" << v << "out of range ["
                   << minValue << "," << maxValue << "], keep default";
        return false;
    }
    if (out) {
        *out = v;
    }
    return true;
}

bool readBoolAttr(const QDomElement& ele, const QString& name, bool* out)
{
    if (!ele.hasAttribute(name)) {
        return false;
    }
    if (out) {
        *out = (ele.attribute(name).toInt() != 0);
    }
    return true;
}

/// 以 12 位有效数字把实数编码为 XML 属性值（保证视图/外观参数往返精度）
QString numberToString(qreal v)
{
    return QString::number(v, 'g', 12);
}

/// 写实数属性，统一精度
void setNumberAttribute(QDomElement& ele, const QString& name, qreal v)
{
    ele.setAttribute(name, numberToString(v));
}

/// RGBA 编码为 "r,g,b,a"
QString rgbaToString(const RGBA& c)
{
    return QStringLiteral("%1,%2,%3,%4")
        .arg(numberToString(c.r), numberToString(c.g), numberToString(c.b), numberToString(c.a));
}

/// 解析 "r,g,b,a"，格式不合法返回 false
bool rgbaFromString(const QString& text, RGBA* out)
{
    const QList< qreal > parts = parseSizeList(text);
    if (parts.size() != 4 || !out) {
        return false;
    }
    *out = RGBA(parts[ 0 ], parts[ 1 ], parts[ 2 ], parts[ 3 ]);
    return true;
}

/**
 * @brief 写 3D 运行期颜色到 <view>
 *
 * 3D 设置面板的「坐标轴/数字/标签/网格线颜色」直接修改 Qwt3DCoordinateSystem，
 * 并不会同步回 Qwt3DTheme，只存 <theme> 会丢掉这些用户设置，因此单独按运行期值持久化。
 */
void save3DColorAttributes(Qwt3DCoordinateSystem* coordSys, QDomElement& viewEle)
{
    if (!coordSys) {
        return;
    }
    viewEle.setAttribute(QStringLiteral("axescolor"), rgbaToString(coordSys->axesColor()));
    viewEle.setAttribute(QStringLiteral("numbercolor"), rgbaToString(coordSys->numberColor()));
    viewEle.setAttribute(QStringLiteral("labelcolor"), rgbaToString(coordSys->labelColor()));
    viewEle.setAttribute(QStringLiteral("gridlinescolor"), rgbaToString(coordSys->gridLinesColor()));
    viewEle.setAttribute(QStringLiteral("interiorgridlinescolor"),
                         rgbaToString(coordSys->interiorGridLinesColor()));
}

/// 从 <view> 恢复 3D 运行期颜色（须在应用主题之后调用）
void load3DColorAttributes(Qwt3DCoordinateSystem* coordSys, const QDomElement& viewEle)
{
    if (!coordSys) {
        return;
    }
    RGBA c;
    if (viewEle.hasAttribute(QStringLiteral("axescolor"))
        && rgbaFromString(viewEle.attribute(QStringLiteral("axescolor")), &c)) {
        coordSys->setAxesColor(c);
    }
    if (viewEle.hasAttribute(QStringLiteral("numbercolor"))
        && rgbaFromString(viewEle.attribute(QStringLiteral("numbercolor")), &c)) {
        coordSys->setNumberColor(c);
    }
    if (viewEle.hasAttribute(QStringLiteral("labelcolor"))
        && rgbaFromString(viewEle.attribute(QStringLiteral("labelcolor")), &c)) {
        coordSys->setLabelColor(c);
    }
    if (viewEle.hasAttribute(QStringLiteral("gridlinescolor"))
        && rgbaFromString(viewEle.attribute(QStringLiteral("gridlinescolor")), &c)) {
        coordSys->setGridLinesColor(c);
    }
    if (viewEle.hasAttribute(QStringLiteral("interiorgridlinescolor"))
        && rgbaFromString(viewEle.attribute(QStringLiteral("interiorgridlinescolor")), &c)) {
        coordSys->setInteriorGridLinesColor(c);
    }
}

/**
 * @brief 写 figure 的 <grid> 节点
 *
 * 只在保留式网格启用时写；成员网格坐标由调用方写到各自的 chart/chart3d 节点。
 * 同时仍写 x/y/w/h（由 widgetNormRect 按网格换算而来），供旧版本/降级路径读取。
 * wspace/hspace 写保留式网格的归一化间距（与 rowSizes/colSizes 同精度），
 * 旧工程没有这两个属性时读取端按 0 处理。
 */
void saveGridElement(const DAFigureWidget* fig, QDomDocument* doc, QDomElement& figEle)
{
    if (!fig || !fig->isGridLayoutEnabled()) {
        return;
    }
    QwtFigureGrid* grid = fig->grid();
    if (!grid || !grid->isEnabled()) {
        return;
    }
    QDomElement gridEle = doc->createElement(QStringLiteral("grid"));
    gridEle.setAttribute(QStringLiteral("rows"), grid->rowCount());
    gridEle.setAttribute(QStringLiteral("cols"), grid->columnCount());
    gridEle.setAttribute(QStringLiteral("rowSizes"), sizeListToString(fig->gridRowSizes()));
    gridEle.setAttribute(QStringLiteral("colSizes"), sizeListToString(fig->gridColumnSizes()));
    gridEle.setAttribute(QStringLiteral("wspace"), QString::number(grid->wspace(), 'g', 12));
    gridEle.setAttribute(QStringLiteral("hspace"), QString::number(grid->hspace(), 'g', 12));
    figEle.appendChild(gridEle);
}

/**
 * @brief 读取 figure 的 <grid> 节点并启用网格
 * @return 网格成功启用返回true；无 <grid> 节点返回false（走旧的自由布局路径）
 */
bool loadGridElement(DAFigureWidget* fig, const QDomElement& gridEle)
{
    if (!fig || gridEle.isNull()) {
        return false;
    }
    const int rows = gridEle.attribute(QStringLiteral("rows")).toInt();
    const int cols = gridEle.attribute(QStringLiteral("cols")).toInt();
    if (rows <= 0 || cols <= 0) {
        qWarning() << "DAXmlHelper::loadElement(figure): invalid <grid> row/column count" << rows << cols;
        return false;
    }
    if (!fig->enableGridLayout(rows, cols)) {
        qWarning() << "DAXmlHelper::loadElement(figure): enable grid layout failed" << rows << cols;
        return false;
    }
    // 可选 spacing：旧工程（无这两个属性）按默认值 0 处理，不覆盖已启用的等分轨道。
    // 先设 spacing 再 setGridSizes：setGridSizes 末尾会把撤销基线同步为当前比例。
    bool okW = false;
    bool okH = false;
    const qreal wspace = gridEle.attribute(QStringLiteral("wspace")).toDouble(&okW);
    const qreal hspace = gridEle.attribute(QStringLiteral("hspace")).toDouble(&okH);
    bool spacingApplied = false;
    if (okW && okH) {
        if (QwtFigureGrid* grid = fig->grid()) {
            grid->setSpacing(wspace, hspace);
            spacingApplied = true;
        }
    }
    const QList< qreal > rowSizes = parseSizeList(gridEle.attribute(QStringLiteral("rowSizes")));
    const QList< qreal > colSizes = parseSizeList(gridEle.attribute(QStringLiteral("colSizes")));
    if (rowSizes.size() == rows && colSizes.size() == cols) {
        if (!fig->setGridSizes(rowSizes, colSizes)) {
            qWarning() << "DAXmlHelper::loadElement(figure): apply grid sizes failed";
        }
    } else {
        if (!rowSizes.isEmpty() || !colSizes.isEmpty()) {
            qWarning() << "DAXmlHelper::loadElement(figure): grid size count mismatch, keep equal tracks, expected"
                       << rows << cols << "got" << rowSizes.size() << colSizes.size();
        }
        if (spacingApplied) {
            // setSpacing 已经发过 sizesChanged（会置上“交互变更中”标记），这里用当前轨道比例
            // 重新 setGridSizes（数值不变）把撤销基线与交互标记复位
            fig->setGridSizes(fig->gridRowSizes(), fig->gridColumnSizes());
        }
    }
    return true;
}

/**
 * @brief 写单个 3D 子图的 <chart3d> 节点
 *
 * 持久化「存在性 + 布局 + 视图 + 坐标轴 + 主题 + 3D 图元索引」：
 * 图元本身不进 XML，只在 `<items>` 里记 key，图元字节由 @ref DAChart3DItemArchive 写到
 * chart3d-data/（与二维 chart/chart-data 同一套 key+索引模型）。transient 图元是派生数据
 * （加载后由占用方按参数重算重建），不记 key。
 */
QDomElement make3DChartElement(DAChart3DWidget* chart3d, QDomDocument* doc)
{
    QDomElement chart3dEle = doc->createElement(QStringLiteral("chart3d"));
    Qwt3DPlot* plot        = static_cast< Qwt3DPlot* >(chart3d);
    // 持久 id（c3d-<n>，与 QwtPlot::plotId 的 2D 子图 id 是两套命名空间）
    const QString chart3dId = chart3d->getChart3DId();
    if (!chart3dId.isEmpty()) {
        chart3dEle.setAttribute(QStringLiteral("id"), chart3dId);
    }
    // 显隐：热图与三维瀑布同格按模式切换时，隐藏的 3D 子图也要在重开后保持隐藏。
    // 用 isHidden()（是否被显式隐藏）而不是 isVisible()：figure 所在停靠页/标签页不可见时
    // isVisible() 为 false，会把用户认为可见的子图存成隐藏。
    chart3dEle.setAttribute(QStringLiteral("visible"), chart3d->isHidden() ? 0 : 1);
    // --- view：旋转/平移/缩放/投影/背景/标题/光照/图例/坐标系 ---
    QDomElement viewEle = doc->createElement(QStringLiteral("view"));
    setNumberAttribute(viewEle, QStringLiteral("xrot"), plot->xRotation());
    setNumberAttribute(viewEle, QStringLiteral("yrot"), plot->yRotation());
    setNumberAttribute(viewEle, QStringLiteral("zrot"), plot->zRotation());
    setNumberAttribute(viewEle, QStringLiteral("xshift"), plot->xShift());
    setNumberAttribute(viewEle, QStringLiteral("yshift"), plot->yShift());
    setNumberAttribute(viewEle, QStringLiteral("zshift"), plot->zShift());
    setNumberAttribute(viewEle, QStringLiteral("xviewportshift"), plot->xViewportShift());
    setNumberAttribute(viewEle, QStringLiteral("yviewportshift"), plot->yViewportShift());
    setNumberAttribute(viewEle, QStringLiteral("xscale"), plot->xScale());
    setNumberAttribute(viewEle, QStringLiteral("yscale"), plot->yScale());
    setNumberAttribute(viewEle, QStringLiteral("zscale"), plot->zScale());
    setNumberAttribute(viewEle, QStringLiteral("zoom"), plot->zoom());
    viewEle.setAttribute(QStringLiteral("ortho"), plot->ortho() ? 1 : 0);
    viewEle.setAttribute(QStringLiteral("aspectmode"), static_cast< int >(plot->aspectRatioMode()));
    const RGBA bg = plot->backgroundRGBAColor();
    viewEle.setAttribute(QStringLiteral("background"), rgbaToString(bg));
    viewEle.setAttribute(QStringLiteral("title"), plot->title());
    viewEle.setAttribute(QStringLiteral("lighting"), plot->lightingEnabled() ? 1 : 0);
    setNumberAttribute(viewEle, QStringLiteral("xlightrot"), plot->xLightRotation());
    setNumberAttribute(viewEle, QStringLiteral("ylightrot"), plot->yLightRotation());
    setNumberAttribute(viewEle, QStringLiteral("zlightrot"), plot->zLightRotation());
    setNumberAttribute(viewEle, QStringLiteral("xlightshift"), plot->xLightShift());
    setNumberAttribute(viewEle, QStringLiteral("ylightshift"), plot->yLightShift());
    setNumberAttribute(viewEle, QStringLiteral("zlightshift"), plot->zLightShift());
    viewEle.setAttribute(QStringLiteral("legend"), plot->isColorLegendShown() ? 1 : 0);
    if (Qwt3DCoordinateSystem* coordSys = plot->coordinates()) {
        viewEle.setAttribute(QStringLiteral("coordstyle"), static_cast< int >(coordSys->style()));
        double ticMajor = 0.0;
        double ticMinor = 0.0;
        coordSys->ticLength(ticMajor, ticMinor);
        setNumberAttribute(viewEle, QStringLiteral("ticmajor"), ticMajor);
        setNumberAttribute(viewEle, QStringLiteral("ticminor"), ticMinor);
        viewEle.setAttribute(QStringLiteral("autoscale"), coordSys->autoScale() ? 1 : 0);
        viewEle.setAttribute(QStringLiteral("linesmooth"), coordSys->lineSmooth() ? 1 : 0);
        viewEle.setAttribute(QStringLiteral("autodecoration"), coordSys->autoDecoration() ? 1 : 0);
        viewEle.setAttribute(QStringLiteral("tickposition"), static_cast< int >(coordSys->tickPosition()));
        // 运行期颜色（设置面板直接改 coordsys，不会同步进 theme，必须单独持久化）
        save3DColorAttributes(coordSys, viewEle);
        // --- axes：12 根坐标轴的标签/刻度/缩放/范围/字体 ---
        QDomElement axesEle = doc->createElement(QStringLiteral("axes"));
        const std::vector< Qwt3DAxis >& axes = coordSys->axes;
        for (size_t i = 0; i < axes.size(); ++i) {
            const Qwt3DAxis& axis = axes[ i ];
            QDomElement axisEle   = doc->createElement(QStringLiteral("axis"));
            axisEle.setAttribute(QStringLiteral("index"), static_cast< uint >(i));
            axisEle.setAttribute(QStringLiteral("label"), axis.labelString());
            axisEle.setAttribute(QStringLiteral("majors"), axis.majors());
            axisEle.setAttribute(QStringLiteral("minors"), axis.minors());
            axisEle.setAttribute(QStringLiteral("scaling"), axis.scaling() ? 1 : 0);
            axisEle.setAttribute(QStringLiteral("numbers"), axis.numbers() ? 1 : 0);
            axisEle.setAttribute(QStringLiteral("autoscale"), axis.autoScale() ? 1 : 0);
            double limStart = 0.0;
            double limStop  = 0.0;
            axis.limits(limStart, limStop);
            setNumberAttribute(axisEle, QStringLiteral("limstart"), limStart);
            setNumberAttribute(axisEle, QStringLiteral("limstop"), limStop);
            axisEle.setAttribute(QStringLiteral("labelfont"), fontToBase64(axis.labelFont()));
            axisEle.setAttribute(QStringLiteral("numberfont"), fontToBase64(axis.numberFont()));
            // 逐轴标签/数字颜色：3D 轴设置面板直接写 Qwt3DAxis（不写 theme/coordsys 公共色），
            // 这里按轴持久化，加载时在公共色之后恢复
            axisEle.setAttribute(QStringLiteral("labelcolor"), rgbaToString(axis.labelColor()));
            axisEle.setAttribute(QStringLiteral("numbercolor"), rgbaToString(axis.numberColor()));
            axesEle.appendChild(axisEle);
        }
        chart3dEle.appendChild(axesEle);
    }
    chart3dEle.appendChild(viewEle);
    // --- theme：复杂值类型，base64 保存完整主题 ---
    QDomElement themeEle = doc->createElement(QStringLiteral("theme"));
    themeEle.appendChild(doc->createTextNode(themeToBase64(plot->theme())));
    chart3dEle.appendChild(themeEle);
    // --- items：3D 图元索引（key 对应 chart3d-data/<key> 里的二进制） ---
    // 只记 key、不记内容：图元字节由 DAChart3DItemArchive 在 GUI 线程序列化成快照后由存档任务写入。
    // transient 图元（信号分析瀑布等派生数据）跳过，加载后由占用方重建。
    QDomElement items3dEle            = doc->createElement(QStringLiteral("items"));
    DAChart3DItemsManager* items3dMgr = chart3d->items3DManager();
    // 口径与 DAChart3DItemArchive::makeChart3DSnapshots 一致（persistentItems 已排除 transient）
    const QList< Qwt3DPlotItem* > items3d = chart3d->persistentItems();
    for (Qwt3DPlotItem* item : items3d) {
        if (!item) {
            continue;
        }
        QString key = items3dMgr ? items3dMgr->itemToKey(item) : QString();
        if (key.isEmpty() && items3dMgr) {
            // 防御：图元未登记（绕过本类 attach 的路径）时补登记，避免存档静默丢掉图元
            key = items3dMgr->recordItem(item);
        }
        if (key.isEmpty()) {
            qWarning() << "DAXmlHelper::makeElement(chart3d): 3D plot item has no key, skipped";
            continue;
        }
        QDomElement itemEle = doc->createElement(QStringLiteral("item"));
        itemEle.setAttribute(QStringLiteral("key"), key);
        items3dEle.appendChild(itemEle);
    }
    chart3dEle.appendChild(items3dEle);
    return chart3dEle;
}

/// 从 <view> 节点恢复 3D 视图参数（缺省属性保持当前值）
void load3DViewElement(Qwt3DPlot* plot, const QDomElement& viewEle)
{
    if (!plot || viewEle.isNull()) {
        return;
    }
    double v0 = 0.0;
    double v1 = 0.0;
    double v2 = 0.0;
    if (readDoubleAttr(viewEle, QStringLiteral("xrot"), &v0) && readDoubleAttr(viewEle, QStringLiteral("yrot"), &v1)
        && readDoubleAttr(viewEle, QStringLiteral("zrot"), &v2)) {
        plot->setRotation(v0, v1, v2);
    }
    if (readDoubleAttr(viewEle, QStringLiteral("xshift"), &v0) && readDoubleAttr(viewEle, QStringLiteral("yshift"), &v1)
        && readDoubleAttr(viewEle, QStringLiteral("zshift"), &v2)) {
        plot->setShift(v0, v1, v2);
    }
    if (readDoubleAttr(viewEle, QStringLiteral("xviewportshift"), &v0)
        && readDoubleAttr(viewEle, QStringLiteral("yviewportshift"), &v1)) {
        plot->setViewportShift(v0, v1);
    }
    if (readDoubleAttr(viewEle, QStringLiteral("xscale"), &v0) && readDoubleAttr(viewEle, QStringLiteral("yscale"), &v1)
        && readDoubleAttr(viewEle, QStringLiteral("zscale"), &v2)) {
        plot->setScale(v0, v1, v2);
    }
    if (readDoubleAttr(viewEle, QStringLiteral("zoom"), &v0)) {
        plot->setZoom(v0);
    }
    bool b = false;
    if (readBoolAttr(viewEle, QStringLiteral("ortho"), &b)) {
        plot->setOrtho(b);
    }
    int iv = 0;
    if (readEnumChecked(viewEle,
                        QStringLiteral("aspectmode"),
                        static_cast< int >(AUTOFILL),
                        static_cast< int >(DATARATIO),
                        &iv)) {
        plot->setAspectRatioMode(static_cast< ASPECTRATIOMODE >(iv));
    }
    if (viewEle.hasAttribute(QStringLiteral("background"))) {
        RGBA bg;
        if (rgbaFromString(viewEle.attribute(QStringLiteral("background")), &bg)) {
            plot->setBackgroundColor(bg);
        }
    }
    if (viewEle.hasAttribute(QStringLiteral("title"))) {
        plot->setTitle(viewEle.attribute(QStringLiteral("title")));
    }
    if (readBoolAttr(viewEle, QStringLiteral("legend"), &b)) {
        plot->showColorLegend(b);
    }
    Qwt3DCoordinateSystem* coordSys = plot->coordinates();
    if (!coordSys) {
        return;
    }
    if (readEnumChecked(viewEle,
                        QStringLiteral("coordstyle"),
                        static_cast< int >(NOCOORD),
                        static_cast< int >(FRAME),
                        &iv)) {
        coordSys->setStyle(static_cast< COORDSTYLE >(iv));
    }
    if (readDoubleAttr(viewEle, QStringLiteral("ticmajor"), &v0)
        && readDoubleAttr(viewEle, QStringLiteral("ticminor"), &v1)) {
        coordSys->setTicLength(v0, v1);
    }
    if (readBoolAttr(viewEle, QStringLiteral("autoscale"), &b)) {
        coordSys->setAutoScale(b);
    }
    if (readBoolAttr(viewEle, QStringLiteral("linesmooth"), &b)) {
        coordSys->setLineSmooth(b);
    }
    if (readBoolAttr(viewEle, QStringLiteral("autodecoration"), &b)) {
        coordSys->setAutoDecoration(b);
    }
    if (readEnumChecked(viewEle,
                        QStringLiteral("tickposition"),
                        static_cast< int >(TICK_BOTTOM),
                        static_cast< int >(TICK_TOP),
                        &iv)) {
        coordSys->setTickPosition(static_cast< TICKPOSITION >(iv));
    }
    // 运行期颜色：必须在应用主题之后恢复，否则会被主题里的旧颜色覆盖
    load3DColorAttributes(coordSys, viewEle);
}

/**
 * @brief 恢复 3D 光照设置
 *
 * 必须在主题之后应用：Qwt3DTheme 内含光照预设，先设主题再按保存值覆盖光照开关/角度，
 * 与既有 QDataStream 路径（theme → lightingEnabled）保持一致的语义。
 */
void load3DLightingElement(Qwt3DPlot* plot, const QDomElement& viewEle)
{
    if (!plot || viewEle.isNull()) {
        return;
    }
    bool b = false;
    if (readBoolAttr(viewEle, QStringLiteral("lighting"), &b)) {
        plot->enableLighting(b);
    }
    double lr0 = 0.0;
    double lr1 = 0.0;
    double lr2 = 0.0;
    if (readDoubleAttr(viewEle, QStringLiteral("xlightrot"), &lr0)
        && readDoubleAttr(viewEle, QStringLiteral("ylightrot"), &lr1)
        && readDoubleAttr(viewEle, QStringLiteral("zlightrot"), &lr2)) {
        plot->setLightRotation(lr0, lr1, lr2);
    }
    if (readDoubleAttr(viewEle, QStringLiteral("xlightshift"), &lr0)
        && readDoubleAttr(viewEle, QStringLiteral("ylightshift"), &lr1)
        && readDoubleAttr(viewEle, QStringLiteral("zlightshift"), &lr2)) {
        plot->setLightShift(lr0, lr1, lr2);
    }
}

/// 从 <axes> 节点恢复 3D 坐标轴设置（仅恢复存在的轴，越界/坏数据跳过）
void load3DAxesElement(DAChart3DWidget* chart3d, const QDomElement& axesEle)
{
    Qwt3DPlot* plot = static_cast< Qwt3DPlot* >(chart3d);
    if (!plot || axesEle.isNull()) {
        return;
    }
    Qwt3DCoordinateSystem* coordSys = plot->coordinates();
    if (!coordSys) {
        return;
    }
    QDomElement axisEle = axesEle.firstChildElement(QStringLiteral("axis"));
    while (!axisEle.isNull()) {
        int index = -1;
        if (readIntAttr(axisEle, QStringLiteral("index"), &index)
            && index >= 0 && index < static_cast< int >(coordSys->axes.size())) {
            Qwt3DAxis& axis = coordSys->axes[ static_cast< size_t >(index) ];
            if (axisEle.hasAttribute(QStringLiteral("label"))) {
                // 走 DAChart3DWidget 的公开接口而不是直接改 Qwt3DAxis：
                // get3DAxisLabel() 读的是 PrivateData 的标签缓存，直接改底层轴会让 getter 与真实状态不一致
                chart3d->set3DAxisLabel(static_cast< AXIS >(index), axisEle.attribute(QStringLiteral("label")));
            }
            int iv = 0;
            if (readIntAttr(axisEle, QStringLiteral("majors"), &iv)) {
                axis.setMajors(iv);
            }
            if (readIntAttr(axisEle, QStringLiteral("minors"), &iv)) {
                axis.setMinors(iv);
            }
            bool b = false;
            if (readBoolAttr(axisEle, QStringLiteral("scaling"), &b)) {
                axis.setScaling(b);
            }
            if (readBoolAttr(axisEle, QStringLiteral("numbers"), &b)) {
                axis.setNumbers(b);
            }
            if (readBoolAttr(axisEle, QStringLiteral("autoscale"), &b)) {
                axis.setAutoScale(b);
            }
            double limStart = 0.0;
            double limStop  = 0.0;
            if (readDoubleAttr(axisEle, QStringLiteral("limstart"), &limStart)
                && readDoubleAttr(axisEle, QStringLiteral("limstop"), &limStop)) {
                axis.setLimits(limStart, limStop);
            }
            bool fontOk      = false;
            QFont labelFont  = fontFromBase64(axisEle.attribute(QStringLiteral("labelfont")), &fontOk);
            if (fontOk) {
                axis.setLabelFont(labelFont);
            }
            QFont numberFont = fontFromBase64(axisEle.attribute(QStringLiteral("numberfont")), &fontOk);
            if (fontOk) {
                axis.setNumberFont(numberFont);
            }
            // 逐轴颜色在公共色之后应用（本函数晚于 load3DColorAttributes），不被公共色覆盖
            RGBA axisColor;
            if (axisEle.hasAttribute(QStringLiteral("labelcolor"))
                && rgbaFromString(axisEle.attribute(QStringLiteral("labelcolor")), &axisColor)) {
                axis.setLabelColor(axisColor);
            }
            if (axisEle.hasAttribute(QStringLiteral("numbercolor"))
                && rgbaFromString(axisEle.attribute(QStringLiteral("numbercolor")), &axisColor)) {
                axis.setNumberColor(axisColor);
            }
        }
        axisEle = axisEle.nextSiblingElement(QStringLiteral("axis"));
    }
}

/// 从 <chart3d> 节点恢复 3D 子图的视图/主题/坐标轴（不恢复 3D 图元数据）
void load3DChartElement(DAChart3DWidget* chart3d, const QDomElement& chart3dEle)
{
    if (!chart3d) {
        return;
    }
    Qwt3DPlot* plot = static_cast< Qwt3DPlot* >(chart3d);
    // 持久 id：旧工程没有该属性时保持当前值（加入 figure 时已按 c3d-<n> 生成）
    const QString chart3dId = chart3dEle.attribute(QStringLiteral("id"));
    if (!chart3dId.isEmpty()) {
        chart3d->setChart3DId(chart3dId);
    }
    // 显隐由调用方在子图加入 figure 之后恢复（加入流程会 show 子图，这里设置会被覆盖）；
    // 插件存档在已有子图上恢复时也不在这里动显隐，显隐由插件按瀑布/热图显示模式决定。
    const QDomElement viewEle = chart3dEle.firstChildElement(QStringLiteral("view"));
    // 应用顺序很重要：先应用主题（Qwt3DTheme::apply 会写背景色/坐标轴颜色等），
    // 再用 <view> 的运行期值覆盖回来，否则用户自定义的背景/轴颜色会被主题旧值覆盖。
    const QDomElement themeEle = chart3dEle.firstChildElement(QStringLiteral("theme"));
    if (!themeEle.isNull()) {
        Qwt3DTheme theme;
        if (themeFromBase64(themeEle.text(), &theme)) {
            plot->setTheme(theme);
        } else {
            qWarning() << "DAXmlHelper::loadElement(chart3d): invalid theme block, keep default theme";
        }
    }
    load3DViewElement(plot, viewEle);
    // 光照在主题之后应用（主题内含光照预设），与既有 QDataStream 路径语义一致
    load3DLightingElement(plot, viewEle);
    load3DAxesElement(chart3d, chart3dEle.firstChildElement(QStringLiteral("axes")));
}

/// 写成员的网格坐标属性（非网格成员不写），供读侧 setGridCell 使用
void writeGridCellAttributes(const DAFigureWidget* fig, QWidget* member, QDomElement& ele)
{
    if (!fig || !member || !fig->isGridLayoutEnabled()) {
        return;
    }
    QwtFigureGrid* grid = fig->grid();
    if (!grid) {
        return;
    }
    int row = -1;
    int col = -1;
    int rowSpan = 1;
    int colSpan = 1;
    if (!grid->gridPosition(member, &row, &col, &rowSpan, &colSpan)) {
        return;
    }
    ele.setAttribute(QStringLiteral("grid-row"), row);
    ele.setAttribute(QStringLiteral("grid-col"), col);
    ele.setAttribute(QStringLiteral("grid-rowspan"), rowSpan);
    ele.setAttribute(QStringLiteral("grid-colspan"), colSpan);
}

/// 读取成员网格坐标；无 grid-* 属性返回false
bool readGridCellAttributes(const QDomElement& ele, int* row, int* col, int* rowSpan, int* colSpan)
{
    if (!ele.hasAttribute(QStringLiteral("grid-row")) || !ele.hasAttribute(QStringLiteral("grid-col"))) {
        return false;
    }
    bool okRow = false;
    bool okCol = false;
    const int r = ele.attribute(QStringLiteral("grid-row")).toInt(&okRow);
    const int c = ele.attribute(QStringLiteral("grid-col")).toInt(&okCol);
    if (!okRow || !okCol) {
        return false;
    }
    if (row) {
        *row = r;
    }
    if (col) {
        *col = c;
    }
    if (rowSpan) {
        *rowSpan = ele.attribute(QStringLiteral("grid-rowspan"), QStringLiteral("1")).toInt();
    }
    if (colSpan) {
        *colSpan = ele.attribute(QStringLiteral("grid-colspan"), QStringLiteral("1")).toInt();
    }
    return true;
}

/// 读取归一化矩形（旧版/降级路径的 x/y/w/h）；缺失/非法时给默认矩形，避免生成 0 尺寸子图
QRectF readNormRect(const QDomElement& ele)
{
    QRectF pos;
    pos.setX(ele.attribute(QStringLiteral("x")).toDouble());
    pos.setY(ele.attribute(QStringLiteral("y")).toDouble());
    pos.setWidth(ele.attribute(QStringLiteral("w")).toDouble());
    pos.setHeight(ele.attribute(QStringLiteral("h")).toDouble());
    if (pos.width() <= 0.0 || pos.height() <= 0.0) {
        return QRectF(0.05, 0.05, 0.9, 0.9);
    }
    return pos;
}
}  // namespace

//==============================================================
// DAXmlHelperPrivate
//==============================================================
class DAXmlHelper::PrivateData
{
    DA_DECLARE_PUBLIC(DAXmlHelper)
public:
    PrivateData(DAXmlHelper* p);

public:
    // 保存工作流
    void saveWorkflow(DAPyWorkFlowEditWidget* wfe, QDomDocument& doc, QDomElement& workflowEle);
    bool loadWorkflow(DAPyWorkFlowEditWidget* wfe, const QDomElement& workflowEle);
    // 加载工作流视图（Python节点已就绪，仅创建图形项）
    bool loadWorkflowView(DAPyWorkFlowEditWidget* wfe, const QDomElement& workflowEle);
    bool loadNodesView(DAPyWorkFlowGraphicsScene* workFlowScene, const QDomElement& workflowEle);
    bool loadNodeLinksView(DAPyWorkFlowGraphicsScene* workFlowScene, const QDomElement& workflowEle);
    // copy type类型
    void saveWorkflowFromClipBoard(const QList< DAGraphicsItem* > its, QDomDocument& doc, QDomElement& workflowEle);
    bool loadWorkflowFromClipBoard(DAPyWorkFlowGraphicsScene* scene, const QDomElement& workflowEle, bool isCreateNewId = true);
    // 保存工作流的节点
    void saveNodes(const DAPyWorkFlowEditWidget* wfe, QDomDocument& doc, QDomElement& workflowEle);
    QDomElement makeNodesElement(const QList< DAPyNodeGraphicsItem* >& nodeItems, const QString& tagName, QDomDocument& doc);
    QDomElement makeNodeElement(DAPyNodeGraphicsItem* nodeItem, const QString& tagName, QDomDocument& doc);
    bool loadNodes(DAPyWorkFlowGraphicsScene* workFlowScene, const QDomElement& workflowEle);
    bool loadNodesClipBoard(DAPyWorkFlowGraphicsScene* scene, const QDomElement& workflowEle, QMap< QString, QString >* idMap);

    DAPyNodeGraphicsItem* loadNodeAndItem(const QDomElement& nodeEle, DAPyWorkFlowGraphicsScene* workFlowScene);
    // 这种是针对需要redo/undo的加载节点
    DAPyNodeGraphicsItem* loadNodeAndItemWithUndo(const QDomElement& nodeEle,
                                                  DAPyWorkFlowGraphicsScene* workFlowScene,
                                                  QMap< QString, QString >* idMap);
    // 保存输入输出
    void saveNodeInputOutput(const DAPyNode& node, QDomDocument& doc, QDomElement& nodeEle);
    bool loadNodeInPutOutputKey(const DAPyNode& node, const QDomElement& eleNode);
    bool loadNodeInPutOutputKey_v110(const DAPyNode& node, const QDomElement& eleNode);
    bool loadNodeInPutOutputKey_v130(const DAPyNode& node, const QDomElement& eleNode);
    // 保存item
    void saveNodeItem(DAPyNodeGraphicsItem* nodeItem, QDomDocument& doc, QDomElement& nodeEle);
    // 保存工厂相关信息（兼容旧版本）
    void saveFactoryInfo(const DAPyWorkFlowGraphicsScene* scene, QDomDocument& doc, QDomElement& workflowEle);
    bool loadFactoryInfo(DAPyWorkFlowGraphicsScene* scene, const QDomElement& workflowEle);
    // 保存链接
    void saveNodeLinks(DAPyWorkFlowGraphicsScene* scene, QDomDocument& doc, QDomElement& workflowEle);
    QDomElement makeNodeLinkElement(DAPyLinkGraphicsItem* link, const QString& tagName, QDomDocument& doc);
    bool loadNodeLinks(DAPyWorkFlowGraphicsScene* scene, const QDomElement& workflowEle);
    bool loadNodeLinksClipBoardCopy(DAPyWorkFlowGraphicsScene* scene,
                                    const QDomElement& workflowEle,
                                    const QMap< QString, QString >* idMap);
    // 保存特殊的item，主要为文本
    void saveCommonItems(const DAPyWorkFlowGraphicsScene* scene, QDomDocument& doc, QDomElement& workflowEle);
    QDomElement makeCommonItemsElement(const QList< QGraphicsItem* >& items, const QString& tagName, QDomDocument& doc);
    bool loadCommonItems(DAPyWorkFlowGraphicsScene* scene, const QDomElement& workflowEle, bool isRedoUndo = false);
    // 保存一个item
    bool saveItem(const QGraphicsItem* i, QDomDocument& doc, QDomElement& parentElement);
    QGraphicsItem* loadItem(const QDomElement& itemElement);
    bool loadItem(QGraphicsItem* item, const QDomElement& itemElement);
    QDomElement findItemElement(const QDomElement& parentElement);
    // 保存和加载分组
    void saveItemGroup(const DAGraphicsItemGroup* itemGroup, QDomDocument& doc, QDomElement& parentElement);
    DAGraphicsItemGroup* loadItemGroup(DAPyWorkFlowGraphicsScene* scene, const QDomElement& groupElement);
    // SecenInfo
    void saveSecenInfo(DAPyWorkFlowGraphicsScene* scene, QDomDocument& doc, QDomElement& workflowEle);
    bool loadSecenInfo(DAPyWorkFlowGraphicsScene* scene, const QDomElement& workflowEle);
    // 保存属性
    void savePropertys(const QHash< QString, QVariant >& props, QDomDocument& doc, QDomElement& parentEle);
    bool loadPropertys(QHash< QString, QVariant >& props, const QDomElement& parentEle);
    // 清空处理列表
    void clearDealItemSet();
    void recordDealItem(QGraphicsItem* i);
    void recordDealItem(const QGraphicsItem* i);
    bool isItemHaveDeal(QGraphicsItem* i) const;
    bool isItemHaveDeal(const QGraphicsItem* i) const;

public:
    QSet< QGraphicsItem* > mHaveBeenDealNodeItem;  ///< 记录已经被处理过的item
    QVersionNumber mLoadedVersion;                 ///< 不同版本号有不同解析方式
    QMap< QString, QString > mPasteNodeIdMap;      ///< 记录粘贴时，旧id和新id的映射
};

DAXmlHelper::PrivateData::PrivateData(DAXmlHelper* p) : q_ptr(p)
{
}

void DAXmlHelper::PrivateData::saveWorkflow(DAPyWorkFlowEditWidget* wfe, QDomDocument& doc, QDomElement& workflowEle)
{
    DA_SLOW_LOG_SCOPE_MS("dagui.xml.saveWorkflow", 1000);
    // 保存工作流的扩展信息
    clearDealItemSet();  // 清空保存过的item的记录
    DAPyWorkFlowGraphicsScene* workFlowScene = wfe->getWorkFlowGraphicsScene();
    // 保存开始，设置场景没有就绪
    workFlowScene->setReady(false);
    // extern info由scene的serializer处理
    {
        DA_SLOW_LOG_SCOPE("dagui.xml.saveWorkflow.extern");
        QDomElement externEle = doc.createElement("extern");
        workflowEle.appendChild(externEle);
    }
    // 保存所有节点
    {
        DA_SLOW_LOG_SCOPE("dagui.xml.saveWorkflow.nodes");
        saveNodes(wfe, doc, workflowEle);
    }
    // 保存所有连接
    {
        DA_SLOW_LOG_SCOPE("dagui.xml.saveWorkflow.links");
        saveNodeLinks(workFlowScene, doc, workflowEle);
    }
    // 保存特殊的item。例如文本
    {
        DA_SLOW_LOG_SCOPE("dagui.xml.saveWorkflow.specialItems");
        saveCommonItems(workFlowScene, doc, workflowEle);
    }
    // 保存scene信息
    {
        DA_SLOW_LOG_SCOPE("dagui.xml.saveWorkflow.sceneInfo");
        saveSecenInfo(workFlowScene, doc, workflowEle);
    }
    // 保存完成，设置场景就绪
    workFlowScene->setReady(true);
}

/**
 * @brief 加载工作流相关信息
 * @param workflow
 * @param workflowEle
 * @return
 */
/**
 * @brief 加载工作流相关信息
 * @param wfe
 * @param workflowEle
 * @return
 */
bool DAXmlHelper::PrivateData::loadWorkflow(DAPyWorkFlowEditWidget* wfe, const QDomElement& workflowEle)
{
    DA_SLOW_LOG_SCOPE_MS("dagui.xml.loadWorkflow", 1000);
    DAPyWorkFlowGraphicsScene* workFlowScene = wfe->getWorkFlowGraphicsScene();
    // 加载开始，设置场景没有就绪
    workFlowScene->setReady(false);
    //
    clearDealItemSet();  // 清空保存过的item的记录
    // extern info由scene的serializer处理
    {
        DA_SLOW_LOG_SCOPE("dagui.xml.loadWorkflow.extern");
        QDomElement externEle = workflowEle.firstChildElement("extern");
        Q_UNUSED(externEle);
    }
    // 从文件加载
    {
        DA_SLOW_LOG_SCOPE("dagui.xml.loadWorkflow.nodes");
        if (!loadNodes(workFlowScene, workflowEle)) {
            daCritical << QObject::tr("error occurred while loading nodes");  // cn:加载节点时发生错误
        }
    }
    {
        DA_SLOW_LOG_SCOPE("dagui.xml.loadWorkflow.links");
        if (!loadNodeLinks(workFlowScene, workflowEle)) {
            daCritical << QObject::tr("error occurred while loading node links");  // cn:加载节点连线时发生错误
        }
    }
    // false代表不进行回退操作
    {
        DA_SLOW_LOG_SCOPE("dagui.xml.loadWorkflow.specialItems");
        if (!loadCommonItems(workFlowScene, workflowEle, false)) {
            daCritical << QObject::tr("error occurred while loading special items");  // cn:加载特殊图元时发生错误
        }
    }
    {
        DA_SLOW_LOG_SCOPE("dagui.xml.loadWorkflow.sceneInfo");
        if (!loadSecenInfo(workFlowScene, workflowEle)) {
            daCritical << QObject::tr("error occurred while loading scene info");  // cn:加载场景信息时发生错误
        }
    }

    // 加载完成，设置场景就绪
    workFlowScene->setReady(true);
    return true;
}

/**
 * @brief 加载工作流视图数据（Python节点已就绪，仅创建图形项）
 *
 * 此方法用于新的持久化流程：Python工作流数据（节点拓扑、参数值、连接关系）
 * 已由loadedWorkflowData阶段通过serializer.fromXml()反序列化并通过
 * manager->setWorkflow()注入。此方法仅负责：
 * 1. 清空现有C++图元（保留Python数据）
 * 2. 遍历XML中的<node>元素，通过node_id在已有Python workflow中查找节点代理，
 *    调用scene->wrapPyNode()创建图形项并恢复位置/大小等视觉属性
 * 3. 遍历XML中的<link>元素，通过findNodeItemById查找图形项，
 *    调用scene->wrapPyNodeLink()创建连线（不触发Python同步）
 * 4. 重建mLinkConnectionIdMap（确保后续UI删除能同步Python）
 * 5. 加载通用图元和场景信息
 *
 * @param wfe 工作流编辑窗口
 * @param workflowEle workflow XML元素
 * @return 加载成功返回true
 */
bool DAXmlHelper::PrivateData::loadWorkflowView(DAPyWorkFlowEditWidget* wfe, const QDomElement& workflowEle)
{
    DAPyWorkFlowGraphicsScene* workFlowScene = wfe->getWorkFlowGraphicsScene();
    workFlowScene->setReady(false);
    clearDealItemSet();

    // 清空现有C++图元（保留Python workflow数据）
    DAPyGILGuard gilGuard;  // GIL保护：后续所有操作都会间接调用Python
    workFlowScene->clearSceneItems();

    // 加载节点：通过node_id在已有Python workflow中查找 → wrapPyNode → addItem → loadItem
    if (!loadNodesView(workFlowScene, workflowEle)) {
        daCritical << QObject::tr("loadNodesView: error occurred");  // cn:加载节点视图时发生错误
    }

    // 加载连线：通过findNodeItemById查找 → wrapPyNodeLink → loadItem
    if (!loadNodeLinksView(workFlowScene, workflowEle)) {
        daCritical << QObject::tr("loadNodeLinksView: error occurred");  // cn:加载连线视图时发生错误
    }

    // 重建mLinkConnectionIdMap
    workFlowScene->rebuildLinkConnectionIdMap();

    // 加载通用图元（文本、矩形等）
    if (!loadCommonItems(workFlowScene, workflowEle, false)) {
        daCritical << QObject::tr("loadCommonItems: error occurred");  // cn:加载通用图元时发生错误
    }

    // 加载场景信息
    if (!loadSecenInfo(workFlowScene, workflowEle)) {
        daCritical << QObject::tr("loadSceneInfo: error occurred");  // cn:加载场景信息时发生错误
    }

    workFlowScene->setReady(true);
    return true;
}

/**
 * @brief 加载节点视图（Python节点已就绪）
 *
 * 遍历XML中的<node>元素，通过node_id调用workflow.getNodeById()获取已有Python代理，
 * 然后调用scene->wrapPyNode()创建图形项。
 *
 * @param workFlowScene 工作流场景
 * @param workflowEle workflow XML元素
 * @return 加载成功返回true
 */
bool DAXmlHelper::PrivateData::loadNodesView(DAPyWorkFlowGraphicsScene* workFlowScene, const QDomElement& workflowEle)
{
    DAPyWorkFlowManager* mgr = workFlowScene->getManager();
    if (!mgr || !mgr->isWorkflowValid()) {
        daWarning << QObject::tr("loadNodesView: manager or workflow is not valid");  // cn:加载节点视图：管理器或工作流无效
        return false;
    }
    DAPyWorkFlow wf = mgr->getWorkflow();

    QDomElement nodesEle   = workflowEle.firstChildElement("nodes");
    QDomNodeList nodesList = nodesEle.childNodes();

    for (int i = 0; i < nodesList.size(); ++i) {
        QDomElement nodeEle = nodesList.at(i).toElement();
        if (nodeEle.tagName() != "node") {
            continue;
        }

        QString nodeId = nodeEle.attribute("id");
        if (nodeId.isEmpty()) {
            daWarning << QObject::tr("loadNodesView: node element missing id attribute");  // cn:加载节点视图：节点元素缺少id属性
            continue;
        }

        // 在已有Python workflow中查找节点
        DAPyNode proxy = wf.getNodeById(nodeId);
        if (proxy.isNone()) {
            daWarning << QObject::tr("loadNodesView: node_id=%1 not found in Python workflow").arg(nodeId);  // cn:加载节点视图：在Python工作流中未找到node_id=%1
            continue;
        }

        // 包装为图形项（不经过工厂，不注册到Python）
        DAPyNodeGraphicsItem* item = workFlowScene->wrapPyNode(proxy, QPointF(0, 0));
        if (!item) {
            daWarning << QObject::tr("loadNodesView: wrapPyNode failed for node_id=%1").arg(nodeId);  // cn:加载节点视图：为node_id=%1包装节点失败
            continue;
        }

        // 添加到场景
        workFlowScene->addItem(item);
        item->updateLinkPoints();

        // 加载图元可视化属性（位置、大小等）
        QDomElement itemEle = nodeEle.firstChildElement("item");
        if (!itemEle.isNull()) {
            loadItem(item, itemEle);
        }
    }
    return true;
}

/**
 * @brief 加载连线视图（Python连接已就绪）
 *
 * 遍历XML中的<link>元素，通过findNodeItemById查找源/目标图形项，
 * 调用scene->wrapPyNodeLink()创建连线（不触发Python同步）。
 *
 * @param workFlowScene 工作流场景
 * @param workflowEle workflow XML元素
 * @return 加载成功返回true
 */
bool DAXmlHelper::PrivateData::loadNodeLinksView(DAPyWorkFlowGraphicsScene* workFlowScene, const QDomElement& workflowEle)
{
    QDomElement linksEle = workflowEle.firstChildElement("links");
    QDomNodeList list    = linksEle.childNodes();

    for (int i = 0; i < list.size(); ++i) {
        QDomElement linkEle = list.at(i).toElement();
        if (linkEle.tagName() != "link") {
            continue;
        }

        QDomElement fromEle = linkEle.firstChildElement("from");
        QDomElement toEle   = linkEle.firstChildElement("to");
        if (fromEle.isNull() || toEle.isNull()) {
            continue;
        }

        // 直接使用字符串 id，不转换为数字
        QString fromId                 = fromEle.attribute("id");
        QString fromKey                = fromEle.attribute("name");
        DAPyNodeGraphicsItem* fromItem = workFlowScene->findNodeItemById(fromId);

        QString toId                 = toEle.attribute("id");
        QString toKey                = toEle.attribute("name");
        DAPyNodeGraphicsItem* toItem = workFlowScene->findNodeItemById(toId);

        if (!fromItem || !toItem) {
            daWarning << QObject::tr("loadNodeLinksView: cannot find nodes for link (from=%1, to=%2)")
                             .arg(fromId, toId);  // cn:加载连线视图：无法找到连线对应的节点(from=%1, to=%2)
            continue;
        }

        // wrap连线（不触发Python同步）
        DAPyLinkGraphicsItem* linkItem = workFlowScene->wrapPyNodeLink(fromItem, fromKey, toItem, toKey);
        if (!linkItem) {
            daWarning << QObject::tr("loadNodeLinksView: wrapPyNodeLink failed");  // cn:加载连线视图：包装连线失败
            continue;
        }

        // 加载连线可视化属性
        if (mLoadedVersion.majorVersion() == 1 && mLoadedVersion.minorVersion() <= 3) {
            // v1.3及以下：link元素直接包含链接信息
            if (!loadItem(linkItem, linkEle)) {
                daWarning << QObject::tr("link item failed to load from xml");  // cn:连线图元从xml加载失败
            }
        } else {
            // v1.4+：link元素包含item子元素
            QDomElement itemEle = findItemElement(linkEle);
            if (!loadItem(linkItem, itemEle)) {
                daWarning << QObject::tr("link item failed to load from xml");  // cn:连线图元从xml加载失败
            }
        }
        linkItem->updateBoundingRect();
    }
    return true;
}

void DAXmlHelper::PrivateData::saveWorkflowFromClipBoard(const QList< DAGraphicsItem* > its,
                                                         QDomDocument& doc,
                                                         QDomElement& workflowEle)
{
    //! 1. 对图元节点进行分类
    QList< DAPyNodeGraphicsItem* > nodeItems;
    QList< DAPyLinkGraphicsItem* > linkItems;
    QList< QGraphicsItem* > otherItems;  // 分组等其它的items
    for (DAGraphicsItem* i : its) {
        if (DAPyNodeGraphicsItem* ni = dynamic_cast< DAPyNodeGraphicsItem* >(i)) {
            nodeItems.append(ni);
        } else if (DAPyLinkGraphicsItem* li = dynamic_cast< DAPyLinkGraphicsItem* >(i)) {
            linkItems.append(li);
        } else {
            otherItems.append(i);
        }
    }
    //! 2.把涉及到的链接保存，有些情况，选中的链接不完全，
    //! 例如只选中了入口节点或者只选中了出口节点，这种链接是不能要的，不进行复制
    QSet< DAPyNodeGraphicsItem* > nodeItemsSet(nodeItems.begin(), nodeItems.end());
    for (auto i = linkItems.begin(); i != linkItems.end();) {
        if (nodeItemsSet.contains((*i)->getFromNode()) && nodeItemsSet.contains((*i)->getToNode())) {
            // 完整链接，要保留
            ++i;
        } else {
            i = linkItems.erase(i);
        }
    }
    //! 3.先把记忆清空
    clearDealItemSet();  // 清空保存过的item的记录
                         //! 把工作流的总体范围保存
    QRectF sceneRange = DAPyWorkFlowEditWidget::calcAllItemsSceneRange(DAPyWorkFlowEditWidget::cast(its));
    workflowEle.setAttribute("sc-x", sceneRange.x());
    workflowEle.setAttribute("sc-y", sceneRange.y());
    workflowEle.setAttribute("sc-w", sceneRange.width());
    workflowEle.setAttribute("sc-h", sceneRange.height());
    //! 4.先保存节点
    QDomElement nodesEle = makeNodesElement(nodeItems, QStringLiteral("nodes"), doc);
    workflowEle.appendChild(nodesEle);
    //! 5.保存链接
    QDomElement linksEle = doc.createElement(QStringLiteral("links"));
    for (auto li : std::as_const(linkItems)) {
        QDomElement linkEle = makeNodeLinkElement(li, QStringLiteral("link"), doc);
        linksEle.appendChild(linkEle);
    }
    workflowEle.appendChild(linksEle);
    //! 6.保存其它
    QDomElement itemsElement = makeCommonItemsElement(otherItems, QStringLiteral("items"), doc);
    workflowEle.appendChild(itemsElement);
}

/**
 * @brief 加载剪切板的内容
 * @param wfe
 * @param workflowEle
 * @param isCreateNewId 是否创建新id，对于复制(copy),这个值应该为true，
 * 因为复制过程原来的元素还在，对于剪切(cut)，这个值应该为false,因为剪切原来的节点已经删除，
 * 需要加载回原来的节点内容
 * @return
 */
bool DAXmlHelper::PrivateData::loadWorkflowFromClipBoard(DAPyWorkFlowGraphicsScene* scene,
                                                         const QDomElement& workflowEle,
                                                         bool isCreateNewId)
{
    clearDealItemSet();  // 清空保存过的item的记录
    // 加载开始，设置场景没有就绪
    scene->setReady(false);
    scene->getUndoStack()->beginMacro(QObject::tr("Load Nodes"));  // cn:加载节点
    QMap< QString, QString > idMap;
    if (!loadNodesClipBoard(scene, workflowEle, &idMap)) {
        daCritical << QObject::tr("error occurred while loading nodes");  // cn:加载节点时发生错误
    }
    if (!loadNodeLinksClipBoardCopy(scene, workflowEle, &idMap)) {
        daCritical << QObject::tr("error occurred while loading node links");  // cn:加载节点连线时发生错误
    }
    // 加载其它
    // 第三个参数为true代表可以回退
    if (!loadCommonItems(scene, workflowEle, true)) {
        daCritical << QObject::tr("error occurred while loading items");  // cn:加载图元时发生错误
    }
    scene->getUndoStack()->endMacro();
    scene->setReady(true);
    return true;
}

/**
 * @brief 保存工厂相关的扩展信息
 *
 * 在新的DAPyWorkFlow系统中，工厂信息由DAPyNodeFactory管理，
 * 不再需要保存每个工厂的扩展信息。此函数保留为兼容旧版本文件格式。
 *
 * @param scene 工作流场景
 * @param doc
 * @param workflowEle
 */
void DAXmlHelper::PrivateData::saveFactoryInfo(const DAPyWorkFlowGraphicsScene* scene, QDomDocument& doc, QDomElement& workflowEle)
{
    // 在新系统中，DAPyNodeFactory不保存per-factory extern info
    // 保留空的factorys元素以兼容旧版本文件格式
    QDomElement factorysEle = doc.createElement("factorys");
    workflowEle.appendChild(factorysEle);
}

/**
 * @brief 加载工厂相关的扩展信息
 *
 * 在新的DAPyWorkFlow系统中，工厂信息由DAPyNodeFactory管理，
 * 此函数仅解析旧版本的factory信息，不做实际操作。
 *
 * @param scene 工作流场景
 * @param workflowEle
 * @return
 */
bool DAXmlHelper::PrivateData::loadFactoryInfo(DAPyWorkFlowGraphicsScene* scene, const QDomElement& workflowEle)
{
    // 在新系统中，DAPyNodeFactory不需要从xml加载per-factory extern info
    // 旧版本的factory信息会被跳过
    QDomElement factorysEle = workflowEle.firstChildElement("factorys");
    if (!factorysEle.isNull()) {
        // 旧版本文件有factory信息，跳过处理但记录日志
        QDomNodeList factoryEleList = factorysEle.childNodes();
        if (factoryEleList.size() > 0) {
            qDebug() << QString("Skipping legacy factory info (%1 entries)").arg(factoryEleList.size());  // cn:跳过旧版工厂信息(%1条)
        }
    }
    return true;
}

/**
 * @brief 保存节点信息
 * @param wfe
 * @param doc
 * @param workflowEle
 */
void DAXmlHelper::PrivateData::saveNodes(const DAPyWorkFlowEditWidget* wfe, QDomDocument& doc, QDomElement& workflowEle)
{
    DAPyWorkFlowGraphicsScene* scene         = wfe->getWorkFlowGraphicsScene();
    QList< DAPyNodeGraphicsItem* > nodeItems = scene->getPyNodeItems();
    QDomElement nodesEle                     = makeNodesElement(nodeItems, QStringLiteral("nodes"), doc);
    workflowEle.appendChild(nodesEle);
}

/**
 * @brief 创建nodes节点
 *
 * @note 此函数会调用makeNodeElement(含saveItem,会把nodeitem写入mHaveBeenDealNodeItem中)
 * @param nodeItems 节点图形项列表
 * @param tagName
 * @param doc
 * @return
 */
QDomElement DAXmlHelper::PrivateData::makeNodesElement(const QList< DAPyNodeGraphicsItem* >& nodeItems,
                                                       const QString& tagName,
                                                       QDomDocument& doc)
{
    QDomElement nodesEle = doc.createElement(tagName);
    for (DAPyNodeGraphicsItem* nodeItem : nodeItems) {
        QDomElement nodeEle = makeNodeElement(nodeItem, QStringLiteral("node"), doc);
        nodesEle.appendChild(nodeEle);
    }
    return nodesEle;
}

/**
 * @brief 创建node节点
 *
 * @note 此函数会调用saveItem,会把linkitem写入mHaveBeenDealNodeItem中
 * @param nodeItem 节点图形项
 * @param tagName
 * @param doc
 * @return
 */
QDomElement DAXmlHelper::PrivateData::makeNodeElement(DAPyNodeGraphicsItem* nodeItem, const QString& tagName, QDomDocument& doc)
{
    QDomElement nodeEle   = doc.createElement(tagName);
    const DAPyNode& proxy = nodeItem->getProxy();
    if (!proxy.isNone()) {
        nodeEle.setAttribute("id", proxy.getNodeId());
        nodeEle.setAttribute("name", proxy.getNodeName());
        nodeEle.setAttribute("qualified_name", proxy.getQualifiedName());
        // 保存节点input和output的key和propertys
        saveNodeInputOutput(proxy, doc, nodeEle);
    }
    // 添加节点Item信息
    saveNodeItem(nodeItem, doc, nodeEle);
    return nodeEle;
}

/**
 * @brief 加载节点
 * @param workFlowScene
 * @param workflowEle
 * @return
 */
bool DAXmlHelper::PrivateData::loadNodes(DAPyWorkFlowGraphicsScene* workFlowScene, const QDomElement& workflowEle)
{
    QDomElement nodesEle   = workflowEle.firstChildElement("nodes");
    QDomNodeList nodeslist = nodesEle.childNodes();

    for (int i = 0; i < nodeslist.size(); ++i) {
        QDomElement nodeEle = nodeslist.at(i).toElement();
        if (nodeEle.tagName() != "node") {
            qDebug() << "nodeEle.tagName()=" << nodeEle.tagName() << ",skip and continue";
            continue;
        }
        loadNodeAndItem(nodeEle, workFlowScene);
    }
    return true;
}

/**
 * @brief 加载剪切板的节点
 * @param scene
 * @param workflowEle
 * @param idMap
 * @return
 */
bool DAXmlHelper::PrivateData::loadNodesClipBoard(DAPyWorkFlowGraphicsScene* scene,
                                                  const QDomElement& workflowEle,
                                                  QMap< QString, QString >* idMap)
{
    QDomElement nodesEle = workflowEle.firstChildElement("nodes");
    //! 加载原来的scene区域
    QRectF sceneRange;
    sceneRange.setX(workflowEle.attribute("sc-x").toDouble());
    sceneRange.setY(workflowEle.attribute("sc-y").toDouble());
    sceneRange.setWidth(workflowEle.attribute("sc-w").toDouble());
    sceneRange.setHeight(workflowEle.attribute("sc-h").toDouble());
    //! 计算sceneRange和currentViewsceneRect的中心偏移
    QDomNodeList nodeslist = nodesEle.childNodes();

    for (int i = 0; i < nodeslist.size(); ++i) {
        QDomElement nodeEle = nodeslist.at(i).toElement();
        if (nodeEle.tagName() != "node") {
            qDebug() << "nodeEle.tagName()=" << nodeEle.tagName() << ",skip and continue";
            continue;
        }
        loadNodeAndItemWithUndo(nodeEle, scene, idMap);
    }
    return true;
}

/**
 * @brief 加载节点并创建图形项
 *
 * 通过DAPyNodeMetaData构建节点元数据，调用场景的createPyNode创建节点图形项，
 * 然后加载节点属性和输入输出信息。
 *
 * @param nodeEle XML节点元素
 * @param workFlowScene 工作流场景
 * @return 创建的DAPyNodeGraphicsItem指针
 */
DAPyNodeGraphicsItem* DAXmlHelper::PrivateData::loadNodeAndItem(const QDomElement& nodeEle,
                                                                DAPyWorkFlowGraphicsScene* workFlowScene)
{
    QString id = nodeEle.attribute("id");
    if (id.isEmpty()) {
        daWarning << QObject::tr("node missing id attribute, will skip this node");  // cn:节点缺少id属性，将跳过此节点
        return nullptr;
    }
    QString name          = nodeEle.attribute("name");
    QString qualifiedName = nodeEle.attribute("qualified_name");
    if (qualifiedName.isEmpty()) {
        qualifiedName = nodeEle.attribute("prototype");  // backward compat: 旧版本使用prototype属性
    }
    if (qualifiedName.isEmpty()) {
        qualifiedName = nodeEle.attribute("protoType");  // backward compat: DAXmlHelper旧格式使用protoType属性
    }

    // 构建节点元数据，用于createPyNode
    DAPyNodeMetaData metaData;
    metaData.name          = name;
    metaData.qualifiedName = qualifiedName;

    // 通过场景创建节点图形项
    DAPyNodeGraphicsItem* item = workFlowScene->createPyNode(metaData, QPointF(0, 0));
    if (!item) {
        daWarning << QObject::tr("Unable to create node by prototype=%1,name=%2").arg(qualifiedName, name);  // cn:无法通过原型=%1创建节点，名称=%2
        return nullptr;
    }

    const DAPyNode& proxy = item->getProxy();
    if (proxy.isNone()) {
        daWarning << QObject::tr("Node item has no proxy, prototype=%1,name=%2").arg(qualifiedName, name);  // cn:节点图元没有代理，原型=%1，名称=%2
        workFlowScene->removePyNodeItem(item);
        return nullptr;
    }

    // 设置节点id和名称（通过 Python 对象属性直接设置）
    DAPyGILGuard gilGuard;
    try {
        proxy.object().attr("node_id") = id.toStdString();
        proxy.object().attr("name")    = name.toStdString();
    } catch (const std::exception& e) {
        qWarning() << "DAXmlHelper: failed to set node id/name via Python object:" << e.what();
    }

    // 加载节点的输入输出
    loadNodeInPutOutputKey(proxy, nodeEle);

    // 添加到场景
    workFlowScene->addItem(item);

    // 更新连接点
    item->updateLinkPoints();

    // 加载item的图形信息
    QDomElement itemEle = nodeEle.firstChildElement("item");
    if (!itemEle.isNull()) {
        loadItem(item, itemEle);
    }
    return item;
}

/**
 * @brief 加载节点，此过程是可以回退的
 *
 * 通过DAPyNodeMetaData构建节点元数据，调用场景的createPyNode_创建节点图形项（undo版本），
 * 然后加载节点属性和输入输出信息。
 *
 * @note 此过程加载的节点将赋予新的id，并且把旧id和新id的关系保存入idMap中
 * @param nodeEle XML节点元素
 * @param workFlowScene 工作流场景
 * @param idMap 旧id和新id的映射表
 * @return 创建的DAPyNodeGraphicsItem指针
 */
DAPyNodeGraphicsItem* DAXmlHelper::PrivateData::loadNodeAndItemWithUndo(const QDomElement& nodeEle,
                                                                        DAPyWorkFlowGraphicsScene* workFlowScene,
                                                                        QMap< QString, QString >* idMap)
{
    QString id = nodeEle.attribute("id");
    if (id.isEmpty()) {
        daWarning << QObject::tr("node missing id attribute, will skip this node");  // cn:节点缺少id属性，将跳过此节点
        return nullptr;
    }
    QString name          = nodeEle.attribute("name");
    QString qualifiedName = nodeEle.attribute("qualified_name");
    if (qualifiedName.isEmpty()) {
        qualifiedName = nodeEle.attribute("prototype");  // backward compat: 旧版本使用prototype属性
    }
    if (qualifiedName.isEmpty()) {
        qualifiedName = nodeEle.attribute("protoType");  // backward compat: DAXmlHelper旧格式使用protoType属性
    }

    // 构建节点元数据
    DAPyNodeMetaData metaData;
    metaData.name          = name;
    metaData.qualifiedName = qualifiedName;

    // 通过场景创建节点图形项（带undo/redo）
    DAPyNodeGraphicsItem* item = workFlowScene->createPyNode_(metaData, QPointF(0, 0));
    if (!item) {
        daWarning << QObject::tr("Unable to create node by prototype=%1,name=%2").arg(qualifiedName, name);  // cn:无法通过原型=%1创建节点，名称=%2
        return nullptr;
    }

    const DAPyNode& proxy = item->getProxy();
    if (proxy.isNone()) {
        daWarning << QObject::tr("Node item has no proxy, prototype=%1,name=%2").arg(qualifiedName, name);  // cn:节点图元没有代理，原型=%1，名称=%2
        return nullptr;
    }

    if (!idMap) {
        // idMap为空，使用原来的id（通过 Python 对象属性直接设置）
        DAPyGILGuard gilGuard;
        try {
            proxy.object().attr("node_id") = id.toStdString();
        } catch (const std::exception& e) {
            qWarning() << "DAXmlHelper: failed to set node_id via Python object:" << e.what();
        }
    }
    // 设置名称（通过 Python 对象属性直接设置）
    {
        DAPyGILGuard gilGuard;
        try {
            proxy.object().attr("name") = name.toStdString();
        } catch (const std::exception& e) {
            qWarning() << "DAXmlHelper: failed to set name via Python object:" << e.what();
        }
    }

    // 加载节点的输入输出
    loadNodeInPutOutputKey(proxy, nodeEle);

    // 更新连接点
    item->updateLinkPoints();

    // 加载item的图形信息
    QDomElement itemEle = nodeEle.firstChildElement("item");
    if (!itemEle.isNull()) {
        loadItem(item, itemEle);
    }

    if (idMap) {
        // 记录旧id到新id的映射
        (*idMap)[ id ] = proxy.getNodeId();
    }
    return item;
}
/**
 * @brief 保存节点的输入输出信息
 * @param node DAPyNode引用
 * @param doc
 * @param nodeEle
 */
void DAXmlHelper::PrivateData::saveNodeInputOutput(const DAPyNode& node, QDomDocument& doc, QDomElement& nodeEle)
{
    QDomElement inputsEle      = doc.createElement("inputs");
    QList< QString > inputKeys = node.getInputKeys();
    for (const auto& key : std::as_const(inputKeys)) {
        // 添加input
        QDomElement inputEle = doc.createElement("li");
        inputEle.setAttribute("name", key);
        inputsEle.appendChild(inputEle);
    }

    QDomElement outputsEle      = doc.createElement("outputs");
    QList< QString > outputKeys = node.getOutputKeys();
    for (const auto& key : std::as_const(outputKeys)) {
        // 添加output
        QDomElement outputEle = doc.createElement("li");
        outputEle.setAttribute("name", key);
        outputsEle.appendChild(outputEle);
    }
    nodeEle.appendChild(inputsEle);
    nodeEle.appendChild(outputsEle);
}

/**
 * @brief 加载节点的输入输出key
 * @param node DAPyNode引用
 * @param eleNode
 * @return
 */
bool DAXmlHelper::PrivateData::loadNodeInPutOutputKey(const DAPyNode& node, const QDomElement& eleNode)
{
    if (mLoadedVersion.majorVersion() == 1 && mLoadedVersion.minorVersion() < 3) {
        return loadNodeInPutOutputKey_v110(node, eleNode);
    } else if (mLoadedVersion.majorVersion() >= 1 && mLoadedVersion.minorVersion() > 3) {
        return loadNodeInPutOutputKey_v130(node, eleNode);
    }
    return true;
}

/**
 * @brief v1.1.0版本输入输出key加载
 * @param node DAPyNode引用
 * @param eleNode
 * @return
 */
bool DAXmlHelper::PrivateData::loadNodeInPutOutputKey_v110(const DAPyNode& node, const QDomElement& eleNode)
{
    // v1.1.0以下解析方法 - 旧格式使用<input>/<output>标签
    // 在新系统中，节点的输入输出key由Python描述符决定，加载过程仅记录信息用于调试
    QDomElement e = eleNode.firstChildElement("inputs");
    if (!e.isNull()) {
        QDomNodeList ks = e.childNodes();
        for (int i = 0; i < ks.size(); ++i) {
            QDomElement inputEle = ks.at(i).toElement();
            if (!inputEle.isNull() && inputEle.tagName() != "input") {
                continue;
            }
            QDomElement nameEle = inputEle.firstChildElement("name");
            if (nameEle.isNull()) {
                daWarning << QObject::tr("node(prototype=%1,name=%2) %3 tag is missing child tag <name>")
                                 .arg(node.getQualifiedName(),
                                      node.getNodeName(),
                                      ks.at(i).nodeName());  // cn:节点(原型=%1,名称=%2)的%3标签缺少子标签<name>
                continue;
            }
            // 输入key由Python描述符决定，不需要手动addInputKey
        }
    }

    e = eleNode.firstChildElement("outputs");
    if (!e.isNull()) {
        QDomNodeList ks = e.childNodes();
        for (int i = 0; i < ks.size(); ++i) {
            QDomElement outputEle = ks.at(i).toElement();
            if (!outputEle.isNull() && outputEle.tagName() != "output") {
                continue;
            }
            QDomElement nameEle = outputEle.firstChildElement("name");
            if (nameEle.isNull()) {
                daWarning << QObject::tr("node(prototype=%1,name=%2) %3 tag is missing child tag <name>")
                                 .arg(node.getQualifiedName(),
                                      node.getNodeName(),
                                      ks.at(i).nodeName());  // cn:节点(原型=%1,名称=%2)的%3标签缺少子标签<name>
                continue;
            }
            // 输出key由Python描述符决定，不需要手动addOutputKey
        }
    }
    return true;
}

/**
 * @brief v1.3.0版本输入输出key加载
 * @param node DAPyNode引用
 * @param eleNode
 * @return
 */
bool DAXmlHelper::PrivateData::loadNodeInPutOutputKey_v130(const DAPyNode& node, const QDomElement& eleNode)
{
    // v1.3.0解析方法 - 新格式使用<li name="key">标签
    // 在新系统中，节点的输入输出key由Python描述符决定，加载过程仅记录信息用于调试
    QDomElement e = eleNode.firstChildElement("inputs");
    if (!e.isNull()) {
        QDomNodeList ks = e.childNodes();
        for (int i = 0; i < ks.size(); ++i) {
            QDomElement inputEle = ks.at(i).toElement();
            if (!inputEle.isNull() && inputEle.tagName() != "li") {
                continue;
            }
            // 输入key由Python描述符决定，不需要手动addInputKey
        }
    }

    e = eleNode.firstChildElement("outputs");
    if (!e.isNull()) {
        QDomNodeList ks = e.childNodes();
        for (int i = 0; i < ks.size(); ++i) {
            QDomElement outputEle = ks.at(i).toElement();
            if (!outputEle.isNull() && outputEle.tagName() != "li") {
                continue;
            }
            // 输出key由Python描述符决定，不需要手动addOutputKey
        }
    }
    return true;
}

/**
 * @brief 保存节点图形项信息
 * @param nodeItem 节点图形项
 * @param doc
 * @param nodeEle
 */
void DAXmlHelper::PrivateData::saveNodeItem(DAPyNodeGraphicsItem* nodeItem, QDomDocument& doc, QDomElement& nodeEle)
{
    saveItem(nodeItem, doc, nodeEle);
}

/**
 * @brief 保存节点连接线信息
 * @param scene 工作流场景
 * @param doc
 * @param workflowEle
 */
void DAXmlHelper::PrivateData::saveNodeLinks(DAPyWorkFlowGraphicsScene* scene, QDomDocument& doc, QDomElement& workflowEle)
{
    QList< DAPyLinkGraphicsItem* > linkItems = scene->getPyNodeLinkItems();
    QDomElement nodeLinkEle                  = doc.createElement("links");

    for (auto link : std::as_const(linkItems)) {
        QDomElement linkEle = makeNodeLinkElement(link, QStringLiteral("link"), doc);
        nodeLinkEle.appendChild(linkEle);
    }

    workflowEle.appendChild(nodeLinkEle);
}

/**
 * @brief 创建一个链接节点元素
 *
 * @note 此函数会调用saveItem,会把linkitem写入mHaveBeenDealNodeItem中
 * @param link DAPyLinkGraphicsItem指针
 * @param tagName
 * @param doc
 * @return
 */
QDomElement DAXmlHelper::PrivateData::makeNodeLinkElement(DAPyLinkGraphicsItem* link, const QString& tagName, QDomDocument& doc)
{
    QDomElement linkEle = doc.createElement(tagName);
    QDomElement fromEle = doc.createElement("from");
    QDomElement toEle   = doc.createElement("to");

    DAPyNodeGraphicsItem* fromNode = link->getFromNode();
    DAPyNodeGraphicsItem* toNode   = link->getToNode();

    if (fromNode && fromNode->getProxy()) {
        fromEle.setAttribute("id", fromNode->getProxy().getNodeId());
    }
    fromEle.setAttribute("name", link->getFromOutputName());
    if (toNode && toNode->getProxy()) {
        toEle.setAttribute("id", toNode->getProxy().getNodeId());
    }
    toEle.setAttribute("name", link->getToInputName());

    linkEle.appendChild(fromEle);
    linkEle.appendChild(toEle);
    if (!saveItem(link, doc, linkEle)) {
        daWarning << QObject::tr("link item failed to save to xml");  // cn:链接线保存到xml失败
    }
    return linkEle;
}

/**
 * @brief 加载节点连接线信息
 * @param scene 工作流场景
 * @param workflowEle
 * @return
 */
bool DAXmlHelper::PrivateData::loadNodeLinks(DAPyWorkFlowGraphicsScene* scene, const QDomElement& workflowEle)
{
    QDomElement linksEle = workflowEle.firstChildElement("links");
    QDomNodeList list    = linksEle.childNodes();
    for (int i = 0; i < list.size(); ++i) {
        QDomElement linkEle = list.at(i).toElement();
        if (linkEle.tagName() != "link") {
            continue;
        }
        QDomElement fromEle = linkEle.firstChildElement("from");
        QDomElement toEle   = linkEle.firstChildElement("to");
        if (fromEle.isNull() || toEle.isNull()) {
            continue;
        }
        QString fromId  = fromEle.attribute("id");
        QString fromKey = fromEle.attribute("name");

        // 通过id在场景中查找节点图形项
        DAPyNodeGraphicsItem* fromItem = scene->findNodeItemById(fromId);
        if (fromId.isEmpty() || nullptr == fromItem) {
            daWarning << QObject::tr("link info: cannot find node in scene, id = %1")
                             .arg(fromId);  // cn:连线信息：无法在场景中找到节点，id = %1
            continue;
        }

        QString toId                 = toEle.attribute("id");
        QString toKey                = toEle.attribute("name");
        DAPyNodeGraphicsItem* toItem = scene->findNodeItemById(toId);
        if (toId.isEmpty() || nullptr == toItem) {
            daWarning << QObject::tr("link info: cannot find node in scene, id = %1").arg(toId);  // cn:连线信息：无法在场景中找到节点，id = %1
            continue;
        }

        // 通过场景创建连接线
        DAPyLinkGraphicsItem* linkitem = scene->addPyNodeLink(fromItem, fromKey, toItem, toKey);
        if (nullptr == linkitem) {
            daWarning << QObject::tr("Unable to link to node %3's link point %4 through link point %2 of node %1")  // cn:节点%1无法通过连接点%2链接到节点%3的连接点%4
                             .arg(fromItem->getNodeName(), fromKey, toItem->getNodeName(), toKey);
            continue;
        }
        if (mLoadedVersion.majorVersion() == 1 && mLoadedVersion.minorVersion() <= 3) {
            // v1.3.0版本 - link元素直接包含链接信息
            if (!loadItem(linkitem, linkEle)) {
                daWarning << QObject::tr("link item failed to load from xml");  // cn:连线图元从xml加载失败
            }
        } else {
            // v1.4.0版本 - link元素包含item子元素
            QDomElement itemEle = findItemElement(linkEle);
            if (!loadItem(linkitem, itemEle)) {
                daWarning << QObject::tr("link item failed to load from xml");  // cn:连线图元从xml加载失败
            }
        }
        linkitem->updateBoundingRect();
    }
    return true;
}

/**
 * @brief 加载剪切板中的节点连接线
 * @param scene 工作流场景
 * @param workflowEle
 * @param idMap 旧id到新id的映射表（QMap<QString,QString>）
 * @return
 */
bool DAXmlHelper::PrivateData::loadNodeLinksClipBoardCopy(DAPyWorkFlowGraphicsScene* scene,
                                                          const QDomElement& workflowEle,
                                                          const QMap< QString, QString >* idMap)
{
    QDomElement linksEle = workflowEle.firstChildElement("links");
    QDomNodeList list    = linksEle.childNodes();
    for (int i = 0; i < list.size(); ++i) {
        QDomElement linkEle = list.at(i).toElement();
        if (linkEle.tagName() != "link") {
            continue;
        }
        QDomElement fromEle = linkEle.firstChildElement("from");
        QDomElement toEle   = linkEle.firstChildElement("to");
        if (fromEle.isNull() || toEle.isNull()) {
            continue;
        }
        QString fromOrigId = fromEle.attribute("id");
        QString fromKey    = fromEle.attribute("name");

        // 通过id映射查找实际的节点图形项
        QString fromRealIdStr;
        if (idMap) {
            fromRealIdStr = idMap->value(fromOrigId, "");
            if (fromRealIdStr.isEmpty()) {
                daWarning << QObject::tr(
                                 "During the pasting process, the mapping corresponding to ID(%1) cannot be found")
                                 .arg(fromOrigId);  // cn:粘贴过程中，找不到ID(%1)对应的映射
                continue;
            }
        } else {
            fromRealIdStr = fromOrigId;
        }
        DAPyNodeGraphicsItem* fromItem = scene->findNodeItemById(fromRealIdStr);
        if (nullptr == fromItem) {
            daWarning << QObject::tr("link info: cannot find node in scene, id = %1")
                             .arg(fromOrigId);  // cn:连线信息：无法在场景中找到节点，id = %1
            continue;
        }

        QString toOrigId = toEle.attribute("id");
        QString toKey    = toEle.attribute("name");
        QString toRealIdStr;
        if (idMap) {
            toRealIdStr = idMap->value(toOrigId, "");
            if (toRealIdStr.isEmpty()) {
                daWarning << QObject::tr(
                                 "During the pasting process, the mapping corresponding to ID(%1) cannot be found")
                                 .arg(toOrigId);  // cn:粘贴过程中，找不到ID(%1)对应的映射
                continue;
            }
        } else {
            toRealIdStr = toOrigId;
        }
        DAPyNodeGraphicsItem* toItem = scene->findNodeItemById(toRealIdStr);
        if (nullptr == toItem) {
            daWarning << QObject::tr("link info: cannot find node in scene, id = %1")
                             .arg(toOrigId);  // cn:连线信息：无法在场景中找到节点，id = %1
            continue;
        }

        // 通过场景创建连接线（带undo/redo）
        DAPyLinkGraphicsItem* linkitem = scene->addPyNodeLink_(fromItem, fromKey, toItem, toKey);
        if (nullptr == linkitem) {
            daWarning << QObject::tr("Unable to link to node %3's link point %4 through link point %2 of node %1")  // cn:节点%1无法通过连接点%2链接到节点%3的连接点%4
                             .arg(fromItem->getNodeName(), fromKey, toItem->getNodeName(), toKey);
            continue;
        }
        if (mLoadedVersion.majorVersion() == 1 && mLoadedVersion.minorVersion() <= 3) {
            // v1.3.0版本
            if (!loadItem(linkitem, linkEle)) {
                daWarning << QObject::tr("link item failed to load from xml");  // cn:连线图元从xml加载失败
            }
        } else {
            // v1.4.0版本
            QDomElement itemEle = findItemElement(linkEle);
            if (!loadItem(linkitem, itemEle)) {
                daWarning << QObject::tr("link item failed to load from xml");  // cn:连线图元从xml加载失败
            }
        }
        linkitem->updateBoundingRect();
    }
    return true;
}
/**
 * @brief 保存特殊的item
 * @param scene
 * @param doc
 * @param workflowEle
 */
void DAXmlHelper::PrivateData::saveCommonItems(const DAPyWorkFlowGraphicsScene* scene, QDomDocument& doc, QDomElement& workflowEle)
{
    // 保存文本
    QList< QGraphicsItem* > items = scene->topItems();
    DAGraphicsPixmapItem* bkItem  = scene->getBackgroundPixmapItem();
    items.removeAll(bkItem);
    QDomElement itemsElement = makeCommonItemsElement(items, QStringLiteral("items"), doc);
    workflowEle.appendChild(itemsElement);
}

/**
 * @brief 创建通用图元节点
 *
 * @note 注意，这个必须传入的是非节点图元
 * @param items 非节点图元
 * @param tagName
 * @param doc
 * @return
 */
QDomElement DAXmlHelper::PrivateData::makeCommonItemsElement(const QList< QGraphicsItem* >& items,
                                                             const QString& tagName,
                                                             QDomDocument& doc)
{
    QDomElement itemsElement = doc.createElement(tagName);
    // 背景不作为items保存
    for (const QGraphicsItem* i : std::as_const(items)) {
        if (isItemHaveDeal(i)) {
            // 已经保存过的不进行保存
            continue;
        }
        saveItem(i, doc, itemsElement);
    }
    return itemsElement;
}
/**
 * @brief 加载特殊的item
 * @param scene
 * @param workflowEle
 * @param isRedoUndo 是否回退
 * @return
 */
bool DAXmlHelper::PrivateData::loadCommonItems(DAPyWorkFlowGraphicsScene* scene, const QDomElement& workflowEle, bool isRedoUndo)
{
    QDomElement itemsElement = workflowEle.firstChildElement(QStringLiteral("items"));
    QDomNodeList childNodes  = itemsElement.childNodes();
    for (int i = 0; i < childNodes.size(); ++i) {
        QDomElement itemEle = childNodes.at(i).toElement();
        if (itemEle.tagName() == QStringLiteral("item")) {
            QGraphicsItem* item = loadItem(itemEle);
            if (item) {
                if (isRedoUndo) {
                    scene->addItem_(item);
                } else {
                    scene->addItem(item);
                }
            }
        }
    }
    for (int i = 0; i < childNodes.size(); ++i) {
        QDomElement itemEle = childNodes.at(i).toElement();
        if (itemEle.tagName() == QStringLiteral("group")) {
            QGraphicsItem* item = loadItemGroup(scene, itemEle);
            if (item) {
                if (isRedoUndo) {
                    scene->addItem_(item);
                } else {
                    scene->addItem(item);
                }
            }
        }
    }
    return true;
}

/**
   @brief 保存DAGraphicsItem
   @param i
   @param doc
   @param itemsElement
 */
bool DAXmlHelper::PrivateData::saveItem(const QGraphicsItem* i, QDomDocument& doc, QDomElement& parentElement)
{
    if (const DAGraphicsItemGroup* gi = dynamic_cast< const DAGraphicsItemGroup* >(i)) {
        saveItemGroup(gi, doc, parentElement);
    } else {
        auto itemEle = DAXmlHelper::makeElement(i, QStringLiteral("item"), &doc);
        if (itemEle.isNull()) {
            qDebug() << QString("Unable to generate graphics item element during the saving");  // cn:保存过程中，无法生成图元元素
            return false;
        }
        parentElement.appendChild(itemEle);
        recordDealItem(i);
    }
    return true;
}

/**
   @brief 加载da item
   @param itemElement
   @return
 */
QGraphicsItem* DAXmlHelper::PrivateData::loadItem(const QDomElement& itemElement)
{
    QGraphicsItem* item = DAXmlHelper::loadItemElement(&itemElement, mLoadedVersion);
    if (!item) {
        return nullptr;
    }
    return item;
}

bool DAXmlHelper::PrivateData::loadItem(QGraphicsItem* item, const QDomElement& itemElement)
{
    if (!DAXmlHelper::loadElement(item, &itemElement, mLoadedVersion)) {
        daWarning << QObject::tr("Unable to load item information from <%1>").arg(itemElement.tagName());  // cn:无法通过<%1>加载元件信息
        return false;
    }
    recordDealItem(item);
    return true;
}

/**
 * @brief 查找item标签
 * @param parentElement
 * @return
 */
QDomElement DAXmlHelper::PrivateData::findItemElement(const QDomElement& parentElement)
{
    return parentElement.firstChildElement("item");
}
/**
   @brief 保存分组信息

   这个分组是放到最后保存，前面已经把item保存了，分组里面可能还会有item还需要保存
   @param scene
   @param doc
   @param workflowEle
 */
void DAXmlHelper::PrivateData::saveItemGroup(const DAGraphicsItemGroup* itemGroup, QDomDocument& doc, QDomElement& parentElement)
{
    qDebug() << "saveItemGroup";
    const QList< QGraphicsItem* > childItems = itemGroup->childItems();
    // 先保存实体信息
    for (auto i : childItems) {
        qDebug() << "group:" << i->type();
        // 保证子分组先保存
        // 如果保存过就不保存
        if (isItemHaveDeal(i)) {
            continue;
        }
        saveItem(i, doc, parentElement);
    }
    // 再记录分组信息
    QDomElement gEle = DAXmlHelper::makeElement(itemGroup, "group", &doc);
    parentElement.appendChild(gEle);
}

DAGraphicsItemGroup* DAXmlHelper::PrivateData::loadItemGroup(DAPyWorkFlowGraphicsScene* scene, const QDomElement& groupElement)
{
    std::unique_ptr< DAGraphicsItemGroup > group = std::make_unique< DAGraphicsItemGroup >();
    if (!DAXmlHelper::loadElement(scene, group.get(), &groupElement)) {
        return nullptr;
    }
    scene->addItem(group.get());
    return group.release();
}

void DAXmlHelper::PrivateData::saveSecenInfo(DAPyWorkFlowGraphicsScene* scene, QDomDocument& doc, QDomElement& workflowEle)
{
    QDomElement sceneEle = doc.createElement("scene");
    QRectF sceneRect     = scene->sceneRect();
    sceneEle.setAttribute("x", sceneRect.x());
    sceneEle.setAttribute("y", sceneRect.y());
    sceneEle.setAttribute("width", sceneRect.width());
    sceneEle.setAttribute("height", sceneRect.height());
    // 保存背景图
    auto item = scene->getBackgroundPixmapItem();
    if (item) {
        QDomElement imageEle = doc.createElement("background");
        item->saveToXml(&doc, &imageEle, DAXmlHelper::getCurrentVersionNumber());
        sceneEle.appendChild(imageEle);
    }

    workflowEle.appendChild(sceneEle);
}

bool DAXmlHelper::PrivateData::loadSecenInfo(DAPyWorkFlowGraphicsScene* scene, const QDomElement& workflowEle)
{
    QDomElement sceneEle = workflowEle.firstChildElement("scene");
    if (sceneEle.isNull()) {
        return false;
    }
    // 暂时不对scene的尺寸做限制
    //    qreal x      = attributeToDouble(sceneEle, "x");
    //    qreal y      = attributeToDouble(sceneEle, "y");
    //    qreal width  = attributeToDouble(sceneEle, "width");
    //    qreal height = attributeToDouble(sceneEle, "height");
    //    scene->setSceneRect(x, y, width, height);

    QDomElement imageEle = sceneEle.firstChildElement("background");
    if (!imageEle.isNull()) {
        std::unique_ptr< DAGraphicsPixmapItem > item = std::make_unique< DAGraphicsPixmapItem >();
        if (item->loadFromXml(&imageEle, mLoadedVersion)) {
            scene->setBackgroundPixmapItem(item.release());
        }
    }
    return true;
}

void DAXmlHelper::PrivateData::savePropertys(const QHash< QString, QVariant >& props, QDomDocument& doc, QDomElement& parentEle)
{
    QDomElement propertysEle = doc.createElement("props");
    for (auto i = props.begin(); i != props.end(); ++i) {
        QVariant v = i.value();
        if (!v.isValid()) {
            continue;
        }
        QDomElement keyEle = doc.createElement("key");
        keyEle.appendChild(doc.createTextNode(i.key()));
        QDomElement valueEle    = DAXmlHelper::createVariantValueElement(doc, "value", v);
        QDomElement propertyEle = doc.createElement("prop");
        propertyEle.appendChild(keyEle);
        propertyEle.appendChild(valueEle);
        propertysEle.appendChild(propertyEle);
    }
    parentEle.appendChild(propertysEle);
}

bool DAXmlHelper::PrivateData::loadPropertys(QHash< QString, QVariant >& props, const QDomElement& parentEle)
{
    QDomElement propertysEle = parentEle.firstChildElement("props");
    if (propertysEle.isNull()) {
        return false;
    }
    QDomNodeList propertyslist = propertysEle.childNodes();
    for (int i = 0; i < propertyslist.size(); ++i) {
        QDomElement propertyEle = propertyslist.at(i).toElement();
        if (propertyEle.tagName() != "prop") {
            continue;
        }
        QDomElement nameEle = propertyEle.firstChildElement("key");
        if (nameEle.isNull()) {
            continue;
        }
        QDomElement variantEle = propertyEle.firstChildElement("value");
        if (variantEle.isNull()) {
            continue;
        }
        QVariant v              = DAXmlHelper::loadVariantValueElement(variantEle, QVariant());
        props[ nameEle.text() ] = v;
    }
    return true;
}

void DAXmlHelper::PrivateData::clearDealItemSet()
{
    mHaveBeenDealNodeItem.clear();
}

void DAXmlHelper::PrivateData::recordDealItem(QGraphicsItem* i)
{
    mHaveBeenDealNodeItem.insert(i);
}

void DAXmlHelper::PrivateData::recordDealItem(const QGraphicsItem* i)
{
    mHaveBeenDealNodeItem.insert(const_cast< QGraphicsItem* >(i));
}

bool DAXmlHelper::PrivateData::isItemHaveDeal(QGraphicsItem* i) const
{
    return mHaveBeenDealNodeItem.contains(i);
}

bool DAXmlHelper::PrivateData::isItemHaveDeal(const QGraphicsItem* i) const
{
    return mHaveBeenDealNodeItem.contains(const_cast< QGraphicsItem* >(i));
}

//==============================================================
// DAXmlHelper
//==============================================================
DAXmlHelper::DAXmlHelper() : DA_PIMPL_CONSTRUCT
{
}

DAXmlHelper::~DAXmlHelper()
{
}

void DAXmlHelper::setLoadedVersionNumber(const QVersionNumber& v)
{
    d_ptr->mLoadedVersion = v;
}

QVersionNumber DAXmlHelper::getLoaderVersionNumber() const
{
    return d_ptr->mLoadedVersion;
}

QVersionNumber DAXmlHelper::getCurrentVersionNumber()
{
    static QVersionNumber s_version(1, 4, 0);
    return s_version;
}

QDomElement DAXmlHelper::makeElement(DAPyWorkFlowEditWidget* wfe, const QString& tagName, QDomDocument* doc)
{
    QDomElement workflowEle = doc->createElement(tagName);
    d_ptr->saveWorkflow(wfe, *doc, workflowEle);
    return workflowEle;
}

bool DAXmlHelper::loadElement(DAPyWorkFlowEditWidget* wfe, const QDomElement* ele)
{
    return d_ptr->loadWorkflow(wfe, *ele);
}

/**
 * @brief 加载工作流视图数据（Python节点已就绪，仅创建图形项）
 *
 * 用于新的持久化流程。调用时Python工作流数据已通过
 * serializer.fromXml() + manager->setWorkflow()注入，
 * 此方法仅创建C++图形项和恢复布局。
 *
 * @param wfe 工作流编辑窗口
 * @param ele workflow XML元素指针
 * @return 加载成功返回true
 */
bool DAXmlHelper::loadWorkflowView(DAPyWorkFlowEditWidget* wfe, const QDomElement* ele)
{
    return d_ptr->loadWorkflowView(wfe, *ele);
}

QDomElement DAXmlHelper::makeElement(DAPyWorkFlowOperateWidget* wfo, const QString& tagName, QDomDocument* doc)
{
    QDomElement workflowsElement = doc->createElement(tagName);
    int wfcount                  = wfo->count();
    for (int i = 0; i < wfcount; ++i) {
        DAPyWorkFlowEditWidget* wfe = wfo->getWorkFlowWidget(i);
        QDomElement workflowEle     = makeElement(wfe, "workflow", doc);
        QString name                = wfo->getWorkFlowWidgetName(i);
        workflowEle.setAttribute("name", name);
        // 工作流持久 id：供反序列化时 appendWorkflow(name, id) 恢复，并作为 dock objectName 供 restoreState 匹配布局
        workflowEle.setAttribute("id", wfe->getWorkFlowId());
        workflowsElement.appendChild(workflowEle);
    }
    int currentIndex = wfo->getCurrentWorkflowIndex();
    workflowsElement.setAttribute("currentIndex", currentIndex);
    workflowsElement.setAttribute("ver", getCurrentVersionNumber().toString());
    // 嵌套停靠区布局：顶层 ads::CDockManager::saveState 不捕获嵌套管理器，需单独保存
    // base64 编码避免二进制内容破坏 XML 文本
    QByteArray layoutState = wfo->saveWorkFlowLayout();
    if (!layoutState.isEmpty()) {
        QDomElement layoutEle = doc->createElement(QStringLiteral("workflow-layout"));
        QDomText layoutText   = doc->createTextNode(QString::fromLatin1(layoutState.toBase64()));
        layoutEle.appendChild(layoutText);
        workflowsElement.appendChild(layoutEle);
    }
    return workflowsElement;
}

/**
 * @brief 从xml中加载DAPyWorkFlowOperateWidget
 *
 * @note 此重载为旧路径使用，DAAppProject 现行工程加载采用两阶段方式（loadedWorkflowData 创建
 *       tab + 注入 Python 数据，appendWorkflowView 仅加载视图），不经过此函数。保留用于
 *       appendWorkflowInProject 的导入/兼容场景，并已对齐 id 与 <workflow-layout> 恢复逻辑。
 * @param wfo
 * @param ele
 * @return
 */
bool DAXmlHelper::loadElement(DAPyWorkFlowOperateWidget* wfo, const QDomElement* workflowsEle)
{
    Q_CHECK_PTR(wfo);
    bool isok = true;
    // 先获取当前的窗口名字，避免重名
    QSet< QString > names    = qlist_to_qset(wfo->getAllWorkflowNames());
    QDomNodeList wfListNodes = workflowsEle->childNodes();
    QString verString        = workflowsEle->attribute("ver");
    if (!verString.isEmpty()) {
        QVersionNumber ver = QVersionNumber::fromString(verString);
        if (!ver.isNull()) {
            setLoadedVersionNumber(ver);
        }
    } else {
        // 说明是较低版本，设置为v1.1
        setLoadedVersionNumber(QVersionNumber(1, 1, 0));
    }
    daInfo << QObject::tr("current workflow file version:").arg(getLoaderVersionNumber().toString());  // cn:当前工作流文件版本:
    // 收集嵌套停靠区布局节点，延迟到所有工作流创建完成后恢复
    QByteArray workflowLayout;
    for (int i = 0; i < wfListNodes.size(); ++i) {
        QDomElement workflowEle = wfListNodes.at(i).toElement();
        if (workflowEle.isNull()) {
            continue;
        }
        // 嵌套停靠区布局节点，延迟到所有工作流创建完成后恢复
        if (workflowEle.tagName() == QLatin1String("workflow-layout")) {
            workflowLayout = QByteArray::fromBase64(workflowEle.text().toLatin1());
            continue;
        }
        if (workflowEle.tagName() != QLatin1String("workflow")) {
            continue;
        }
        QString name = workflowEle.attribute("name");
        // 生成一个唯一名字
        name = DA::makeUniqueString(names, name);
        names.insert(name);
        // id 用于恢复工作流持久 id 与 dock objectName，供 restoreState 按 objectName 匹配布局
        QString id = workflowEle.attribute("id");
        // 建立工作流窗口
        DAPyWorkFlowEditWidget* wfe = wfo->appendWorkflow(name, id);
        isok &= loadElement(wfe, &workflowEle);
    }
    // 所有工作流创建完毕后恢复停靠布局（按 objectName=id 匹配；无布局时保持默认标签顺序）
    if (!workflowLayout.isEmpty()) {
        wfo->restoreWorkFlowLayout(workflowLayout);
    }
    return isok;
}

/**
 * @brief 创建剪切板描述xml
 * @param its
 * @param doc
 * @return
 */
QDomElement DAXmlHelper::makeClipBoardElement(const QList< DAGraphicsItem* > its,
                                              const QString& tagName,
                                              QDomDocument* doc,
                                              bool isCopyType)
{
    QDomElement rootEle = doc->createElement(tagName);
    if (isCopyType) {
        rootEle.setAttribute("type", "copy");  // copy 和 cut之分
    } else {
        rootEle.setAttribute("type", "cut");  // copy 和 cut之分
    }
    QDomElement workflowEle = doc->createElement(QStringLiteral("workflow"));
    d_ptr->saveWorkflowFromClipBoard(its, *doc, workflowEle);
    rootEle.appendChild(workflowEle);
    return rootEle;
}

bool DAXmlHelper::loadClipBoardElement(const QDomElement* clipBoardElement, DAPyWorkFlowGraphicsScene* sc)
{
    setLoadedVersionNumber(getCurrentVersionNumber());
    //! 先识别类型
    QString typestr = clipBoardElement->attribute("type");
    if (typestr.isEmpty()) {
        qDebug() << QString("An exception occurred during the process of processing pasted content XML, with the "
                                "root node missing the type attribute");  // cn:在处理粘贴内容xml过程出现异常，根节点缺失type属性
        return false;
    }
    QDomElement workflowEle = clipBoardElement->firstChildElement("workflow");
    //! 首先找到workflow节点
    if (workflowEle.isNull()) {
        daWarning << QObject::tr(
            "An exception occurred during the process of parsing and pasting content, missing workflow tag");  // cn:解析粘贴内容过程出现异常,缺失workflow标签
        return false;
    }
    if (typestr == "copy") {
        d_ptr->loadWorkflowFromClipBoard(sc, workflowEle, true);
    } else if (typestr == "cut") {
        d_ptr->loadWorkflowFromClipBoard(sc, workflowEle, false);
    }
    return true;
}

QDomElement DAXmlHelper::makeElement(const DAGraphicsItem* item, const QString& tagName, QDomDocument* doc)
{
    QDomElement ele = doc->createElement(tagName);
    ele.setAttribute("className", item->metaObject()->className());
    ele.setAttribute("tid", item->type());
    item->saveToXml(doc, &ele, getCurrentVersionNumber());
    return ele;
}

bool DAXmlHelper::loadElement(DAGraphicsItem* item, const QDomElement* tag, const QVersionNumber& v)
{
    return item->loadFromXml(tag, v);
}

/**
 * @brief 加载item
 *
 * 这是一个工厂函数，返回的指针如果不使用需要销毁
 * @param itemEle
 * @param v
 * @return
 */
QGraphicsItem* DAXmlHelper::loadItemElement(const QDomElement* itemEle, const QVersionNumber& v)
{
    QString className = itemEle->attribute("className");
    if (className.isEmpty()) {
        return nullptr;
    }
    std::unique_ptr< QGraphicsItem > item(DAGraphicsItemFactory::createItem(className));
    if (nullptr == item) {
        daWarning << QObject::tr("Cannot create item by class name:%1, maybe unregistered to DAGraphicsItemFactory")
                         .arg(className);  // cn:无法通过类名:%1创建元件,类名没有注册到DAGraphicsItemFactory
        return nullptr;
    }
    if (!loadElement(item.get(), itemEle, v)) {
        return nullptr;
    }
    return item.release();
}

/**
 * @brief DAGraphicsItemGroup的通用保存
 *
 * @note DAGraphicsItemGroup并不会把子item的信息保存，仅仅记录子item的id
 * @param item
 * @param tagName
 * @param doc
 * @return
 */
QDomElement DAXmlHelper::makeElement(const DAGraphicsItemGroup* itemGroup, const QString& tagName, QDomDocument* doc)
{
    QDomElement gEle = doc->createElement(tagName);
    gEle.setAttribute("id", static_cast< qulonglong >(itemGroup->getItemID()));
    const QList< QGraphicsItem* > childItems = itemGroup->childItems();
    if (!childItems.empty()) {
        QDomElement ciEle = doc->createElement("childs");
        for (auto i : childItems) {
            if (DAGraphicsItem* daItem = DAGraphicsItem::cast(i)) {
                QDomElement liEle = doc->createElement("li");
                liEle.appendChild(doc->createTextNode(QString::number(daItem->getItemID())));
                ciEle.appendChild(liEle);
            } else if (DAGraphicsStandardTextItem* si = dynamic_cast< DAGraphicsStandardTextItem* >(i)) {
                QDomElement liEle = doc->createElement("li");
                liEle.appendChild(doc->createTextNode(QString::number(si->getItemID())));
                ciEle.appendChild(liEle);
            } else if (DAGraphicsItemGroup* gi = dynamic_cast< DAGraphicsItemGroup* >(i)) {
                QDomElement liEle = doc->createElement("li");
                liEle.appendChild(doc->createTextNode(QString::number(gi->getItemID())));
                ciEle.appendChild(liEle);
            }
        }
        gEle.appendChild(ciEle);
    }
    return gEle;
}
/**
 * @brief 加载分组，一般分组要最后加载
 * @param scene 场景，主要用于搜索item，注意此函数不会把group加入场景中
 * @param group
 * @param groupElement
 * @param v
 * @return
 */
bool DAXmlHelper::loadElement(DAGraphicsScene* scene,
                              DAGraphicsItemGroup* group,
                              const QDomElement* groupElement,
                              const QVersionNumber& v)
{
    Q_UNUSED(v);
    qulonglong id;
    if (!getStringULongLongValue(groupElement->attribute("id"), id)) {
        return false;
    }
    group->setItemID(id);
    // 先查看是否有group
    auto cgEle    = groupElement->firstChildElement("childs");
    auto cgChilds = cgEle.childNodes();
    for (int i = 0; i < cgChilds.size(); ++i) {
        auto liEle = cgChilds.at(i).toElement();
        if (liEle.isNull()) {
            continue;
        }
        id                  = liEle.text().toULongLong();
        QGraphicsItem* item = scene->findItemByID(id);
        if (item) {
            group->addToGroup(item);
        }
    }
    return true;
}

QDomElement DAXmlHelper::makeElement(const QGraphicsItem* item, const QString& tagName, QDomDocument* doc)
{
    if (const DAGraphicsItem* daItem = dynamic_cast< const DAGraphicsItem* >(item)) {
        return makeElement(daItem, tagName, doc);
    } else if (const DAGraphicsStandardTextItem* si = dynamic_cast< const DAGraphicsStandardTextItem* >(item)) {
        QDomElement itemElement = doc->createElement(tagName);
        itemElement.setAttribute("className", "DA::DAGraphicsStandardTextItem");
        itemElement.setAttribute("tid", item->type());
        si->saveToXml(doc, &itemElement, DAXmlHelper::getCurrentVersionNumber());
        return itemElement;
    } else if (const DAGraphicsItemGroup* gi = dynamic_cast< const DAGraphicsItemGroup* >(item)) {
        return makeElement(gi, tagName, doc);
    }
    return QDomElement();
}

/**
 * @brief 加载
 * @param item
 * @param tag
 * @param v
 * @return
 */
bool DAXmlHelper::loadElement(QGraphicsItem* item, const QDomElement* tag, const QVersionNumber& v)
{
    DAXMLFileInterface* xml = dynamic_cast< DAXMLFileInterface* >(item);
    if (xml) {
        if (!xml->loadFromXml(tag, v)) {
            return false;
        }
    }
    return true;
}

/**
 * @brief 获取所有处理过的item
 * @return
 */
QList< QGraphicsItem* > DAXmlHelper::getAllDealItems() const
{
    QList< QGraphicsItem* > res(d_ptr->mHaveBeenDealNodeItem.begin(), d_ptr->mHaveBeenDealNodeItem.end());
    return res;
}

/**
 * @brief DAColorTheme
 * @param ct
 * @param tagName
 * @param doc
 * @return
 */
QDomElement DAXmlHelper::makeElement(const DAColorTheme* ct, const QString& tagName, QDomDocument* doc)
{
    QDomElement ele = doc->createElement(tagName);
    ele.setAttribute("style", enumToString(ct->getColorThemeStyle()));
    if (ct->getColorThemeStyle() == DAColorTheme::Style_UserDefine) {
        const int size = ct->size();
        for (int i = 0; i < size; ++i) {
            QDomElement eleColor = doc->createElement("li");
            eleColor.appendChild(doc->createTextNode(ct->at(i).name()));
            ele.appendChild(eleColor);
        }
    }
    return ele;
}

bool DAXmlHelper::loadElement(DAColorTheme* ct, const QDomElement* tag, const QVersionNumber& v)
{
    Q_UNUSED(v);
    QString styleStr                    = tag->attribute("style");
    DAColorTheme::ColorThemeStyle style = stringToEnum(styleStr, DAColorTheme::Style_Archambault);
    ct->setColorThemeStyle(style);
    DAColorTheme::ColorList clrVec;
    if (style == DAColorTheme::Style_UserDefine) {
        auto childNodes = tag->childNodes();
        for (int i = 0; i < childNodes.size(); ++i) {
            QDomElement eleColor = childNodes.at(i).toElement();
            QColor c(eleColor.text());
            if (c.isValid()) {
                clrVec.push_back(c);
            }
        }
        ct->setUserDefineColorList(clrVec, DAColorTheme::Style_UserDefine);
    }
    return true;
}

/**
 * @brief DAChartOperateWidget的序列化
 * @param chartOpt
 * @param tagName
 * @param doc
 * @return
 */
QDomElement DAXmlHelper::makeElement(DAChartOperateWidget* chartOpt,
                                     const QString& tagName,
                                     QDomDocument* doc,
                                     DAChartItemsManager* itemsMgr)
{
    int figCnt                = chartOpt->getFigureCount();
    QDomElement chartsElement = doc->createElement(tagName);
    for (int i = 0; i < figCnt; ++i) {
        DAFigureWidget* fig = chartOpt->getFigure(i);
        if (!fig) {
            daCritical << QObject::tr("unknown exception: get null figure widget at %1").arg(i);  // cn:未知异常：在第%1个位置获取到空的figure窗口
            continue;
        }
        QDomElement figEle = makeElement(fig, QStringLiteral("figure"), doc, itemsMgr);
        figEle.setAttribute(QStringLiteral("figure-name"), chartOpt->getFigureName(i));
        chartsElement.appendChild(figEle);
    }
    // 嵌套停靠区布局：顶层 ads::CDockManager::saveState 不捕获嵌套管理器，需单独保存
    // base64 编码避免二进制内容破坏 XML 文本
    QByteArray layoutState = chartOpt->saveChartLayout();
    if (!layoutState.isEmpty()) {
        QDomElement layoutEle = doc->createElement(QStringLiteral("chart-layout"));
        QDomText layoutText   = doc->createTextNode(QString::fromLatin1(layoutState.toBase64()));
        layoutEle.appendChild(layoutText);
        chartsElement.appendChild(layoutEle);
    }
    return chartsElement;
}

bool DAXmlHelper::loadElement(DAChartOperateWidget* chartOpt,
                              const QDomElement* tag,
                              const DAChartItemsManager* itemsMgr,
                              const QVersionNumber& v,
                              const DAChart3DItemsManager* items3dMgr)
{
    Q_UNUSED(v);
    QByteArray chartLayout;
    auto childs = tag->childNodes();
    for (int i = 0; i < childs.size(); ++i) {
        QDomElement figEle = childs.at(i).toElement();
        if (figEle.isNull()) {
            continue;
        }
        // 嵌套停靠区布局节点，延迟到所有 figure 创建完成后恢复
        if (figEle.tagName() == QLatin1String("chart-layout")) {
            chartLayout = QByteArray::fromBase64(figEle.text().toLatin1());
            continue;
        }
        // 仅处理 figure 节点（兼容性：跳过未知子节点）
        if (figEle.tagName() != QLatin1String("figure")) {
            continue;
        }
        // id 用于恢复 figure 持久 id 与 dock objectName，供 restoreState 按 objectName 匹配布局
        QString figId   = figEle.attribute(QStringLiteral("id"));
        QString figName = figEle.attribute(QStringLiteral("figure-name"));
        DAFigureWidget* fig = chartOpt->createFigure(figName, figId);
        if (!loadElement(fig, &figEle, itemsMgr, QVersionNumber(), items3dMgr)) {
            // 加载失败，删除窗口
            qDebug() << "load figure error";
            chartOpt->removeFigure(fig, true);
            continue;
        }
        // 名称已在 createFigure 传入，这里保持与原流程一致
        chartOpt->setFigureName(fig, figName);
    }
    // 所有 figure 创建完毕后恢复停靠布局（按 objectName=figureId 匹配；无布局时保持默认标签顺序）
    if (!chartLayout.isEmpty()) {
        chartOpt->restoreChartLayout(chartLayout);
    }
    return true;
}

/**
 * @brief DAFigureWidget的序列化
 * @param fig
 * @param tagName
 * @param doc
 * @return
 */
QDomElement
DAXmlHelper::makeElement(const DAFigureWidget* fig, const QString& tagName, QDomDocument* doc, DAChartItemsManager* itemsMgr)
{
    QwtFigure* qwtFig = fig->figure();
    if (!qwtFig) {
        return QDomElement();
    }
    QDomElement eleFig = doc->createElement(tagName);
    eleFig.setAttribute(QStringLiteral("id"), fig->getFigureId());
    eleFig.setAttribute(QStringLiteral("pickgroup"), fig->isDataPickerGroupEnabled());
    // background
    QDomElement eleBKBrush = DAXMLFileInterface::makeElement(fig->getBackgroundColor(), QStringLiteral("background"), doc);
    eleFig.appendChild(eleBKBrush);
    // colortheme
    const DAColorTheme cth  = fig->getColorTheme();
    QDomElement eleClrTheme = makeElement(&cth, QStringLiteral("colortheme"), doc);
    eleFig.appendChild(eleClrTheme);
    // 保留式网格布局：网格 spec（行列数 + 轨道比例）
    saveGridElement(fig, doc, eleFig);
    // 记录chart
    QDomElement chartsEle                = doc->createElement(QStringLiteral("charts"));
    const QList< DAChartWidget* > charts = fig->getCharts();
    for (DAChartWidget* chart : charts) {
        QDomElement chartEle = makeElement(chart, QStringLiteral("chart"), doc, itemsMgr);

        QRectF pos = fig->axesNormRect(chart);
        chartEle.setAttribute(QStringLiteral("x"), pos.x());
        chartEle.setAttribute(QStringLiteral("y"), pos.y());
        chartEle.setAttribute(QStringLiteral("w"), pos.width());
        chartEle.setAttribute(QStringLiteral("h"), pos.height());
        // 网格成员同时记录网格坐标（读侧优先按网格坐标登记）
        writeGridCellAttributes(fig, chart, chartEle);

        chartsEle.appendChild(chartEle);
    }
    eleFig.appendChild(chartsEle);
    // 记录3D子图（一期只存存在性/布局/视图/坐标轴/主题，不存3D图元数据）
    const QList< DAChart3DWidget* > charts3d = fig->get3DCharts();
    for (DAChart3DWidget* chart3d : charts3d) {
        if (!chart3d) {
            continue;
        }
        QDomElement chart3dEle = make3DChartElement(chart3d, doc);
        // 位置：仍写 x/y/w/h，供旧版本/降级路径读取
        const QRectF pos = fig->widgetNormRect(chart3d);
        chart3dEle.setAttribute(QStringLiteral("x"), pos.x());
        chart3dEle.setAttribute(QStringLiteral("y"), pos.y());
        chart3dEle.setAttribute(QStringLiteral("w"), pos.width());
        chart3dEle.setAttribute(QStringLiteral("h"), pos.height());
        writeGridCellAttributes(fig, chart3d, chart3dEle);
        eleFig.appendChild(chart3dEle);
    }
    // 记录绑定关系
    const QList< DAChartAxisRangeBinder* > axisRangeBinders = fig->getBindAxisRangeInfos();
    if (axisRangeBinders.size() > 0) {
        QDomElement axisRangeBindersEle = doc->createElement(QStringLiteral("axisRangeBinders"));
        for (DAChartAxisRangeBinder* b : axisRangeBinders) {
            QDomElement axisRangeBinderEle = makeElement(b, QStringLiteral("bind"), doc);
            axisRangeBindersEle.appendChild(axisRangeBinderEle);
        }
        eleFig.appendChild(axisRangeBindersEle);
    }
    // 记录轴对齐
    const int alimentCnt = qwtFig->axisAligmentCount();
    if (alimentCnt > 0) {
        QDomElement axisAlimentEle = doc->createElement(QStringLiteral("axisAliment"));
        for (int i = 0; i < alimentCnt; ++i) {
            QPair< QList< QwtPlot* >, int > alimentInfo = qwtFig->axisAligmentInfo(i);
            if (alimentInfo.first.size() <= 0) {
                continue;
            }
            QDomElement alimentInfoEle = doc->createElement(QStringLiteral("ali"));
            alimentInfoEle.setAttribute("axisid", alimentInfo.second);
            for (QwtPlot* p : std::as_const(alimentInfo.first)) {
                QDomElement plotEle = doc->createElement(QStringLiteral("p"));
                plotEle.setAttribute("id", p->plotId());
                alimentInfoEle.appendChild(plotEle);
            }
            axisAlimentEle.appendChild(alimentInfoEle);
        }
        eleFig.appendChild(axisAlimentEle);
    }
    return eleFig;
}

bool DAXmlHelper::loadElement(DAFigureWidget* fig,
                              const QDomElement* tag,
                              const DAChartItemsManager* itemsMgr,
                              const QVersionNumber& v,
                              const DAChart3DItemsManager* items3dMgr)
{
    Q_UNUSED(v);
    QwtFigure* qwtFig = fig->figure();
    if (!qwtFig) {
        return false;
    }
    QString id = tag->attribute(QStringLiteral("id"));
    if (!id.isEmpty()) {
        fig->setFigureId(id);
    }
    bool isPickGroupEnabled = tag->attribute(QStringLiteral("pickgroup")).toInt();

    auto eleBKBrush = tag->firstChildElement(QStringLiteral("background"));
    // background
    QBrush brush;
    if (DAXMLFileInterface::loadElement(brush, &eleBKBrush)) {
        fig->setBackgroundColor(brush);
    }
    // colortheme
    auto eleClrTheme = tag->firstChildElement(QStringLiteral("colortheme"));
    DAColorTheme cth;
    if (loadElement(&cth, &eleClrTheme)) {
        fig->setColorTheme(cth);
    }
    // 保留式网格布局：必须先启用网格，后面才能按网格坐标登记成员
    const bool gridEnabled = loadGridElement(fig, tag->firstChildElement(QStringLiteral("grid")));
    // chart
    QDomElement chartsEle = tag->firstChildElement(QStringLiteral("charts"));
    auto chartListEle     = chartsEle.childNodes();
    for (int i = 0; i < chartListEle.size(); ++i) {
        QDomElement chartEle = chartListEle.at(i).toElement();
        if (chartEle.isNull()) {
            continue;
        }
        if (chartEle.tagName() != QStringLiteral("chart")) {
            continue;
        }

        std::unique_ptr< DAChartWidget > chart(fig->getChartFactory()->createChart());

        // 获取位置（网格模式仍是按网格换算出来的归一化矩形，作为降级路径）
        const QRectF pos = readNormRect(chartEle);
        if (!loadElement(chart.get(), &chartEle, itemsMgr)) {
            continue;
        }
        // 网格模式：优先按网格坐标登记；登记失败（旧/坏数据）回退自由布局
        bool added = false;
        int row = 0;
        int col = 0;
        int rowSpan = 1;
        int colSpan = 1;
        if (gridEnabled && readGridCellAttributes(chartEle, &row, &col, &rowSpan, &colSpan)) {
            added = fig->setGridCell(chart.get(), row, col, rowSpan, colSpan);
            if (!added) {
                qWarning() << "DAXmlHelper::loadElement(figure): grid cell" << row << col << rowSpan << colSpan
                           << "rejected, fall back to free layout";
            }
        }
        if (!added) {
            fig->addChart(chart.get(), pos);
        }
        chart.release();
    }
    // 3D 子图（旧工程无 <chart3d> 时行为不变）
    auto figChildNodes = tag->childNodes();
    for (int i = 0; i < figChildNodes.size(); ++i) {
        QDomElement chart3dEle = figChildNodes.at(i).toElement();
        if (chart3dEle.isNull() || chart3dEle.tagName() != QStringLiteral("chart3d")) {
            continue;
        }
        std::unique_ptr< DAChart3DWidget > chart3d(new DAChart3DWidget());
        load3DChartElement(chart3d.get(), chart3dEle);
        const QRectF pos = readNormRect(chart3dEle);
        bool added       = false;
        int row          = 0;
        int col          = 0;
        int rowSpan      = 1;
        int colSpan      = 1;
        if (gridEnabled && readGridCellAttributes(chart3dEle, &row, &col, &rowSpan, &colSpan)) {
            added = fig->setGridCell(chart3d.get(), row, col, rowSpan, colSpan);
            if (!added) {
                qWarning() << "DAXmlHelper::loadElement(figure): 3D grid cell" << row << col << rowSpan << colSpan
                           << "rejected, fall back to free layout";
            }
        }
        if (!added) {
            fig->add3DChart(chart3d.get(), pos);
        }
        // 显隐必须放在加入 figure 之后：add3DChart/setGridCell 内部都会 show 子图。
        // 旧工程没有 visible 属性时按可见处理（与既有行为一致）。
        bool restoreVisible = true;
        if (chart3dEle.hasAttribute(QStringLiteral("visible"))) {
            restoreVisible = (chart3dEle.attribute(QStringLiteral("visible")).toInt() != 0);
        }
        chart3d->setVisible(restoreVisible);
        // 3D 图元：按 <items><item key> 从 chart3d-data 读回的池子里取回并挂回本 3D 子图。
        // 顺序要求：chart3d 元素 → 3D 子图（已加入 figure）→ attach 图元；旧工程/<chart3d>
        // 没有 <items> 或池子为空时什么也不做（不报错）。
        if (items3dMgr) {
            const QDomElement items3dEle = chart3dEle.firstChildElement(QStringLiteral("items"));
            for (QDomElement item3dEle = items3dEle.firstChildElement(QStringLiteral("item")); !item3dEle.isNull();
                 item3dEle             = item3dEle.nextSiblingElement(QStringLiteral("item"))) {
                const QString key = item3dEle.attribute(QStringLiteral("key"));
                if (key.isEmpty()) {
                    continue;
                }
                Qwt3DPlotItem* plot3DItem = items3dMgr->keyToItem(key);
                if (!plot3DItem) {
                    qWarning() << "DAXmlHelper::loadElement(figure): 3D plot item key" << key
                               << "not found in chart3d-data, skipped";
                    continue;
                }
                // 一个 3D 图元只能挂在一个 3D 子图上：已被别的子图消费时跳过（坏索引/重复 key 兜底）
                if (plot3DItem->plot() != nullptr && plot3DItem->plot() != chart3d.get()) {
                    qWarning() << "DAXmlHelper::loadElement(figure): 3D plot item key" << key
                               << "already attached to another 3D chart, skipped";
                    continue;
                }
                plot3DItem->attach(chart3d.get());
            }
        }
        chart3d.release();
    }
    // 恢复绑定关系
    QDomElement axisRangeBindersEle = tag->firstChildElement(QStringLiteral("axisRangeBinders"));
    auto axisRangeBindersNodes      = axisRangeBindersEle.childNodes();
    for (int i = 0; i < axisRangeBindersNodes.size(); ++i) {
        QDomElement axisRangeEle = axisRangeBindersNodes.at(i).toElement();
        if (axisRangeEle.isNull()) {
            continue;
        }
        loadChartAxisRangeElement(fig, &axisRangeEle, v);
    }
    // 设置对齐信息
    QDomElement axisAlimentEle = tag->firstChildElement(QStringLiteral("axisAliment"));
    if (!axisAlimentEle.isNull()) {
        // 对齐信息
        auto alimentInfoNodes = axisAlimentEle.childNodes();
        for (int i = 0; i < alimentInfoNodes.size(); ++i) {
            QDomElement alimentInfoEle = alimentInfoNodes.at(i).toElement();
            if (alimentInfoEle.isNull()) {
                continue;
            }
            int axisid = alimentInfoEle.attribute("axisid", "4").toInt();
            QList< QwtPlot* > plots;
            if (!QwtAxis::isValid(axisid)) {
                continue;
            }
            auto plotNodes = alimentInfoEle.childNodes();
            for (int j = 0; j < plotNodes.size(); ++j) {
                QDomElement plotEle = plotNodes.at(j).toElement();
                if (plotEle.isNull()) {
                    continue;
                }
                QString id    = plotEle.attribute(QStringLiteral("id"));
                QwtPlot* plot = fig->findPlotById(id);
                if (plot) {
                    plots.push_back(plot);
                }
            }
            if (plots.size() > 0) {
                qwtFig->addAxisAlignment(plots, axisid);
            }
        }
    }
    // 属性在chartitem加载完成后设置
    fig->setDataPickerGroupEnabled(isPickGroupEnabled);
    return true;
}

/**
 * @brief DAChartWidget
 * @param chart
 * @param tagName
 * @param doc
 * @param itemsMgr 这是一个输出变量，会把chart里的item记录到DAChartItemsManager中，xml中只记录key
 * @return
 */
QDomElement DAXmlHelper::makeElement(const DAChartWidget* chart,
                                     const QString& tagName,
                                     QDomDocument* doc,
                                     DAChartItemsManager* itemsMgr)
{
    QDomElement chartEle = doc->createElement(tagName);
    // 记录id
    chartEle.setAttribute(QStringLiteral("id"), chart->plotId());
    //!====================
    //!  property
    //!====================
    QDomElement propertyEle = doc->createElement(QStringLiteral("property"));
    propertyEle.setAttribute(QStringLiteral("ypicker"), chart->isYValuePickingEnabled());
    propertyEle.setAttribute(QStringLiteral("xypicker"), chart->isXYValuePickingEnabled());
    chartEle.appendChild(propertyEle);

    //!====================
    //!  DataPicker detail state
    //!====================
    QwtPlotSeriesDataPicker* picker = chart->getDataPicker();
    if (picker) {
        QDomElement pickerEle = doc->createElement(QStringLiteral("picker"));
        pickerEle.setAttribute(QStringLiteral("showx"), picker->isEnableShowXValue());
        pickerEle.setAttribute(QStringLiteral("textplacement"), static_cast< int >(picker->textArea()));
        pickerEle.setAttribute(QStringLiteral("interpolation"), static_cast< int >(picker->interpolationMode()));
        pickerEle.setAttribute(QStringLiteral("nearestsearchsize"), picker->nearestSearchWindowSize());
        pickerEle.setAttribute(QStringLiteral("drawfeaturepoint"), picker->isEnableDrawFeaturePoint());
        pickerEle.setAttribute(QStringLiteral("featurepointsize"), picker->drawFeaturePointSize());
        pickerEle.setAttribute(QStringLiteral("textalignment"), static_cast< int >(picker->textAlignment()));
        pickerEle.setAttribute(QStringLiteral("textoffsetx"), picker->textTrackerOffset().x());
        pickerEle.setAttribute(QStringLiteral("textoffsety"), picker->textTrackerOffset().y());
        pickerEle.setAttribute(QStringLiteral("autocolumntext"), picker->isTextColumnLayoutEnabled());
        pickerEle.setAttribute(QStringLiteral("maxtextcolumns"), picker->maxTextColumns());
        QDomElement brushEle = DAXMLFileInterface::makeElement(picker->textBackgroundBrush(), QStringLiteral("textBrush"), doc);
        pickerEle.appendChild(brushEle);
        chartEle.appendChild(pickerEle);
    }

    //!====================
    //! title
    //!====================
    // 标题是否在画布上显示（0 表示仅保留标题文本作为绘图名称）
    chartEle.setAttribute(QStringLiteral("titleVisible"), chart->isTitleVisible() ? 1 : 0);
    QwtText title = chart->title();
    if (!title.isNull() && !title.isEmpty()) {
        QDomElement titleEle = makeElement(&title, QStringLiteral("title"), doc);
        chartEle.appendChild(titleEle);
    }

    //!====================
    //!  Footer
    //!====================
    QwtText footer = chart->footer();
    if (!footer.isNull() && !footer.isEmpty()) {
        QDomElement footerEle = makeElement(&footer, QStringLiteral("footer"), doc);
        chartEle.appendChild(footerEle);
    }

    //!====================
    //! canvasBackground
    //!====================
    QDomElement canvasBackgroundEle =
        DAXMLFileInterface::makeElement(chart->canvasBackground(), QStringLiteral("canvasBackground"), doc);
    chartEle.appendChild(canvasBackgroundEle);

    //!====================
    //! axis
    //!====================
    // QwtAxis::YLeft
    QDomElement axisEle = makeQwtPlotAxisElement(chart, QwtAxis::YLeft, QStringLiteral("axis"), doc);
    chartEle.appendChild(axisEle);
    // QwtAxis::YRight
    axisEle = makeQwtPlotAxisElement(chart, QwtAxis::YRight, QStringLiteral("axis"), doc);
    chartEle.appendChild(axisEle);
    // QwtAxis::XBottom
    axisEle = makeQwtPlotAxisElement(chart, QwtAxis::XBottom, QStringLiteral("axis"), doc);
    chartEle.appendChild(axisEle);
    // QwtAxis::XTop
    axisEle = makeQwtPlotAxisElement(chart, QwtAxis::XTop, QStringLiteral("axis"), doc);
    chartEle.appendChild(axisEle);

    //!====================
    //! plot item
    //! 注意，这里仅仅保存plotitem的指针和映射关系，真实的保存将在线程中
    //! transient 图元是派生数据（分析结果等），不记录 key：加载后由占用方重建
    //!====================
    QDomElement itemsEle        = doc->createElement(QStringLiteral("items"));
    const QwtPlotItemList items = chart->itemList();
    for (QwtPlotItem* item : items) {
        if (chart->isItemTransient(item)) {
            continue;
        }
        QString key         = itemsMgr->recordItem(item);
        QDomElement itemEle = doc->createElement(QStringLiteral("item"));
        itemEle.setAttribute("key", key);
        itemsEle.appendChild(itemEle);
    }
    chartEle.appendChild(itemsEle);

    return chartEle;
}

bool DAXmlHelper::loadElement(DAChartWidget* chart,
                              const QDomElement* tag,
                              const DAChartItemsManager* itemsMgr,
                              const QVersionNumber& v)
{
    Q_UNUSED(v);
    QString id = tag->attribute(QStringLiteral("id"), QString());
    if (!id.isEmpty()) {
        chart->setPlotId(id);
    }
    // property
    QDomElement propertyEle = tag->firstChildElement(QStringLiteral("property"));
    if (!propertyEle.isNull()) {
        bool isYPicker  = propertyEle.attribute(QStringLiteral("ypicker")).toInt();
        bool isXYPicker = propertyEle.attribute(QStringLiteral("xypicker")).toInt();
        if (isYPicker) {
            chart->enableYValuePicking(true);
        }
        if (isXYPicker) {
            chart->enableXYValuePicking(true);
        }
    }
    // DataPicker detail state
    QDomElement pickerDetailEle = tag->firstChildElement(QStringLiteral("picker"));
    if (!pickerDetailEle.isNull()) {
        QwtPlotSeriesDataPicker* picker = chart->getDataPicker();
        if (picker) {
            picker->setEnableShowXValue(pickerDetailEle.attribute(QStringLiteral("showx")).toInt());
            picker->setTextArea(static_cast< QwtPlotSeriesDataPicker::TextPlacement >(pickerDetailEle.attribute(QStringLiteral("textplacement"), "1").toInt()));
            picker->setInterpolationMode(static_cast< QwtPlotSeriesDataPicker::InterpolationMode >(pickerDetailEle.attribute(QStringLiteral("interpolation"), "0").toInt()));
            picker->setNearestSearchWindowSize(pickerDetailEle.attribute(QStringLiteral("nearestsearchsize"), "5").toInt());
            picker->setEnableDrawFeaturePoint(pickerDetailEle.attribute(QStringLiteral("drawfeaturepoint"), "1").toInt());
            picker->setDrawFeaturePointSize(pickerDetailEle.attribute(QStringLiteral("featurepointsize"), "8").toInt());
            picker->setTextAlignment(static_cast< Qt::Alignment >(pickerDetailEle.attribute(QStringLiteral("textalignment"), QString::number(static_cast< int >(Qt::AlignLeft | Qt::AlignTop))).toInt()));
            int offsetX = pickerDetailEle.attribute(QStringLiteral("textoffsetx"), "10").toInt();
            int offsetY = pickerDetailEle.attribute(QStringLiteral("textoffsety"), "10").toInt();
            picker->setTextTrackerOffset(QPoint(offsetX, offsetY));
            picker->setTextColumnLayoutEnabled(
                pickerDetailEle.attribute(QStringLiteral("autocolumntext"), "1").toInt());
            picker->setMaxTextColumns(pickerDetailEle.attribute(QStringLiteral("maxtextcolumns"), "4").toInt());
            QDomElement brushEle = pickerDetailEle.firstChildElement(QStringLiteral("textBrush"));
            if (!brushEle.isNull()) {
                QBrush brush;
                if (DAXMLFileInterface::loadElement(brush, &brushEle)) {
                    picker->setTextBackgroundBrush(brush);
                }
            }
        }
    }
    // title
    QDomElement titleEle = tag->firstChildElement(QStringLiteral("title"));
    if (!titleEle.isNull()) {
        QwtText title;
        loadElement(&title, &titleEle);
        if (!title.isNull() && !title.isEmpty()) {
            chart->setTitle(title);
        }
    }
    // 标题显示开关：旧工程没有该属性时保持默认（显示）
    bool titleVisible = true;
    if (readBoolAttr(*tag, QStringLiteral("titleVisible"), &titleVisible)) {
        chart->setTitleVisible(titleVisible);
    }
    // footer
    QDomElement footerEle = tag->firstChildElement(QStringLiteral("footer"));
    if (!footerEle.isNull()) {
        QwtText footer;
        loadElement(&footer, &footerEle);
        if (!footer.isNull() && !footer.isEmpty()) {
            chart->setFooter(footer);
        }
    }
    // canvasBackground
    QDomElement canvasBackgroundEle = tag->firstChildElement(QStringLiteral("canvasBackground"));
    if (!canvasBackgroundEle.isNull()) {
        QBrush brush;
        if (DAXMLFileInterface::loadElement(brush, &canvasBackgroundEle)) {
            chart->setCanvasBackground(brush);
        }
    }
    // axis
    QDomElement axisEle = tag->firstChildElement(QStringLiteral("axis"));
    while (!axisEle.isNull()) {
        loadQwtPlotAxisElement(chart, &axisEle);
        axisEle = axisEle.nextSiblingElement(QStringLiteral("axis"));
    }
    // item
    bool oldreplot = chart->autoReplot();
    chart->setAutoReplot(false);
    QDomElement itemsEle         = tag->firstChildElement(QStringLiteral("items"));
    QDomNodeList itemsChildNodes = itemsEle.childNodes();
    for (int i = 0; i < itemsChildNodes.size(); ++i) {
        QDomElement itemEle = itemsChildNodes.at(i).toElement();
        if (itemEle.isNull()) {
            continue;
        }
        QString key = itemEle.attribute(QStringLiteral("key"));
        if (key.isEmpty()) {
            continue;
        }
        QwtPlotItem* plotitem = itemsMgr->keyToItem(key);
        if (!plotitem) {
            qDebug() << QString("plot item key %1 not found in itemsMgr").arg(key);
            continue;
        }
        plotitem->attach(chart);
        qDebug() << QString("plotitem(%1) attach chart(%2)").arg(plotitem->title().text()).arg(chart->title().text());
        if (plotitem->rtti() == QwtPlotItem::Rtti_PlotCurve) {
            QwtPlotCurve* cur = static_cast< QwtPlotCurve* >(plotitem);
            qDebug() << "plotitem isVisible=" << plotitem->isVisible() << ",cur size=" << cur->dataSize();
        }
    }
    chart->autoRefresh();
    chart->setAutoReplot(oldreplot);
    return true;
}

/**
 * @brief 从 <chart3d> 节点恢复 3D 子图（应用在已存在的 3D 子图上）
 *
 * 只恢复视图/主题/坐标轴，不恢复 3D 图元数据（由图元所属业务层重算重建）。
 * 供插件存档（信号分析等）把 figure XML 恢复到已有子图上时复用，避免插件重写 3D XML 解析。
 * @param chart3d 目标 3D 子图
 * @param tag <chart3d> 元素
 * @return chart3d/tag 非空返回 true（缺省属性保持当前值）
 */
bool DAXmlHelper::loadElement(DAChart3DWidget* chart3d, const QDomElement* tag)
{
    if (!chart3d || !tag) {
        qWarning() << "DAXmlHelper::loadElement(chart3d): null chart3d or element";
        return false;
    }
    load3DChartElement(chart3d, *tag);
    return true;
}

QDomElement DAXmlHelper::makeElement(const DAChartAxisRangeBinder* axisBinder, const QString& tagName, QDomDocument* doc)
{
    if (!axisBinder->isValid()) {
        // 异常
        return QDomElement();
    }
    QDomElement binderEle = doc->createElement(tagName);
    binderEle.setAttribute(QStringLiteral("source"), axisBinder->getSourcePlot()->plotId());
    binderEle.setAttribute(QStringLiteral("sourceAxis"), axisBinder->getSourceAxis());
    binderEle.setAttribute(QStringLiteral("follower"), axisBinder->getFollowerPlot()->plotId());
    binderEle.setAttribute(QStringLiteral("followerAxis"), axisBinder->getFollowerAxis());
    return binderEle;
}

bool DAXmlHelper::loadChartAxisRangeElement(DAFigureWidget* fig, const QDomElement* tag, const QVersionNumber& v)
{
    Q_UNUSED(v);
    QString sourcePlotId   = tag->attribute(QStringLiteral("source"));
    int sourceAxisId       = tag->attribute(QStringLiteral("sourceAxis"), "4").toInt();  // 4是无效
    QString followerPlotId = tag->attribute(QStringLiteral("follower"));
    int followerAxisId     = tag->attribute(QStringLiteral("followerAxis"), "4").toInt();
    // 找到QwtPlot
    QwtPlot* sourcePlot   = fig->findPlotById(sourcePlotId);
    QwtPlot* followerPlot = fig->findPlotById(followerPlotId);
    return fig->bindAxisRange(sourcePlot, sourceAxisId, followerPlot, followerAxisId);
}

QDomElement
DAXmlHelper::makeQwtPlotAxisElement(const DAChartWidget* chart, int axisID, const QString& tagName, QDomDocument* doc)
{
    QDomElement axisEle = doc->createElement(tagName);
    axisEle.setAttribute(QStringLiteral("axisID"), axisID);
    axisEle.setAttribute(QStringLiteral("axisType"), enumToString(static_cast< QwtAxis::Position >(axisID)));
    axisEle.setAttribute(QStringLiteral("visible"), chart->isAxisVisible(axisID));
    axisEle.setAttribute(QStringLiteral("autoScale"), chart->axisAutoScale(axisID));
    axisEle.setAttribute(QStringLiteral("maxMinor"), chart->axisMaxMajor(axisID));
    axisEle.setAttribute(QStringLiteral("maxMajor"), chart->axisMaxMajor(axisID));
    axisEle.setAttribute(QStringLiteral("stepSize"), chart->axisStepSize(axisID));
    QwtInterval axisInterval = chart->axisInterval(axisID);
    axisEle.setAttribute(QStringLiteral("min"), axisInterval.minValue());
    axisEle.setAttribute(QStringLiteral("max"), axisInterval.maxValue());
    // 刻度线方向：inside=朝内(从 canvas 边缘向绘图区绘制)，缺省朝外
    if (chart->axisTickDirection(axisID) == QwtPlot::TickInside) {
        axisEle.setAttribute(QStringLiteral("tickDirection"), QStringLiteral("inside"));
    }

    //!====================
    //! font
    //!====================
    QFont f             = chart->axisFont(axisID);
    QDomElement fontEle = DAXMLFileInterface::makeElement(f, QStringLiteral("font"), doc);
    axisEle.appendChild(fontEle);

    //!====================
    //! title
    //!====================
    QwtText title = chart->axisTitle(axisID);
    if (!title.isNull() && !title.isEmpty()) {
        QDomElement titleEle = makeElement(&title, QStringLiteral("title"), doc);
        axisEle.appendChild(titleEle);
    }
    //!====================
    //! scaleWidget
    //!====================
    const QwtScaleWidget* scale = chart->axisWidget(axisID);
    QDomElement scaleWidgetEle  = makeElement(scale, "scaleWidget", doc);
    axisEle.appendChild(scaleWidgetEle);

    //!====================
    //! scaleDraw 这里主要处理日期时间轴和对数时间轴
    //!====================
    QDomElement scaleDrawEle      = doc->createElement(QStringLiteral("scaleDraw"));
    const QwtScaleDraw* scaleDraw = chart->axisScaleDraw(axisID);
    // 判断是否是时间坐标轴
    // QwtDateScaleEngine	生成刻度的位置和间隔 决定“刻度在哪里显示”
    // QwtDateScaleDraw	格式化刻度标签	决定“刻度如何显示为日期文本”
    if (const QwtDateScaleDraw* dateScaleDraw = dynamic_cast< const QwtDateScaleDraw* >(scaleDraw)) {
        // 时间坐标轴
        scaleDrawEle.setAttribute(QStringLiteral("type"), QStringLiteral("datetime"));
        QDomElement datescaleDrawEle = doc->createElement("datescale");
        datescaleDrawEle.setAttribute(QStringLiteral("timeSpec"), enumToString(dateScaleDraw->timeSpec()));
        datescaleDrawEle.setAttribute(QStringLiteral("utcOffset"), dateScaleDraw->utcOffset());
        datescaleDrawEle.setAttribute(QStringLiteral("week0Type"), enumToString(dateScaleDraw->week0Type()));
        // 保存时间坐标轴的其它设置
        QDomElement dateformatEle = doc->createElement(QStringLiteral("dateformat"));
        dateformatEle.appendChild(DAXMLFileInterface::makeElement(
            dateScaleDraw->dateFormat(QwtDate::Millisecond), QStringLiteral("msec"), doc));
        dateformatEle.appendChild(
            DAXMLFileInterface::makeElement(dateScaleDraw->dateFormat(QwtDate::Second), QStringLiteral("sec"), doc));
        dateformatEle.appendChild(
            DAXMLFileInterface::makeElement(dateScaleDraw->dateFormat(QwtDate::Minute), QStringLiteral("min"), doc));
        dateformatEle.appendChild(
            DAXMLFileInterface::makeElement(dateScaleDraw->dateFormat(QwtDate::Hour), QStringLiteral("hour"), doc));
        dateformatEle.appendChild(
            DAXMLFileInterface::makeElement(dateScaleDraw->dateFormat(QwtDate::Day), QStringLiteral("day"), doc));
        dateformatEle.appendChild(
            DAXMLFileInterface::makeElement(dateScaleDraw->dateFormat(QwtDate::Week), QStringLiteral("week"), doc));
        dateformatEle.appendChild(
            DAXMLFileInterface::makeElement(dateScaleDraw->dateFormat(QwtDate::Month), QStringLiteral("month"), doc));
        dateformatEle.appendChild(
            DAXMLFileInterface::makeElement(dateScaleDraw->dateFormat(QwtDate::Year), QStringLiteral("year"), doc));
        datescaleDrawEle.appendChild(dateformatEle);
        // 把date独有的添加
        scaleDrawEle.appendChild(datescaleDrawEle);
    } else if (const QwtTextScaleDraw* textScaleDraw = dynamic_cast< const QwtTextScaleDraw* >(scaleDraw)) {
        // 字符串类别坐标轴：保存 value->label 映射，刻度位置即映射的 keys
        scaleDrawEle.setAttribute(QStringLiteral("type"), QStringLiteral("category"));
        QDomElement categoryScaleEle = doc->createElement(QStringLiteral("categoryscale"));
        const QMap< double, QString > labelMap = textScaleDraw->labelMap();
        for (auto it = labelMap.constBegin(); it != labelMap.constEnd(); ++it) {
            QDomElement labelEle = doc->createElement(QStringLiteral("label"));
            labelEle.setAttribute(QStringLiteral("pos"), it.key());
            labelEle.setAttribute(QStringLiteral("text"), it.value());
            categoryScaleEle.appendChild(labelEle);
        }
        scaleDrawEle.appendChild(categoryScaleEle);
    } else {
        scaleDrawEle.setAttribute(QStringLiteral("type"), QStringLiteral("normal"));
    }
    // 普通坐标轴的属性
    scaleDrawEle.setAttribute(QStringLiteral("alignment"), enumToString(scaleDraw->alignment()));
    scaleDrawEle.setAttribute(QStringLiteral("labelAlignment"),
                              static_cast< int >(scaleDraw->labelAlignment()));  // 这里的对其是复合对其，无法转换为字符串
    scaleDrawEle.setAttribute(QStringLiteral("labelRotation"), scaleDraw->labelRotation());
    axisEle.appendChild(scaleDrawEle);
    //!====================
    //! QwtScaleEngine 这里主要处理日期时间刻度和对数刻度
    //!====================
    QDomElement scaleEngineEle        = doc->createElement(QStringLiteral("scaleEngine"));
    const QwtScaleEngine* scaleEngine = chart->axisScaleEngine(axisID);
    if (const QwtLinearScaleEngine* lineEngine = dynamic_cast< const QwtLinearScaleEngine* >(scaleEngine)) {
        // 说明是普通坐标
        scaleEngineEle.setAttribute(QStringLiteral("type"), QStringLiteral("line"));
    } else if (const QwtLogScaleEngine* logEngine = dynamic_cast< const QwtLogScaleEngine* >(scaleEngine)) {
        // 说明是对数坐标
        scaleEngineEle.setAttribute(QStringLiteral("type"), QStringLiteral("log"));
    } else if (const QwtDateScaleEngine* dateEngine = dynamic_cast< const QwtDateScaleEngine* >(scaleEngine)) {
        // 说明是对数坐标
        scaleEngineEle.setAttribute(QStringLiteral("type"), QStringLiteral("date"));
    }
    axisEle.appendChild(scaleEngineEle);
    return axisEle;
}

bool DAXmlHelper::loadQwtPlotAxisElement(DAChartWidget* chart, const QDomElement* qwtplotTag, const QVersionNumber& v)
{
    Q_UNUSED(v);
    QwtAxisId axisID = qwtplotTag->attribute(QStringLiteral("axisID")).toInt();
    //! 注意
    //! 这里的加载顺序稍微调整
    //! 1、线把scaleDraw加载，也就是先设置日期轴还是普通轴，在开始配置文本参数，否则会丢失

    //!====================
    //! scaleDraw 这里主要处理日期时间轴和对数时间轴
    //!====================
    // 判断是否是时间坐标轴
    // QwtDateScaleEngine	生成刻度的位置和间隔 决定“刻度在哪里显示”
    // QwtDateScaleDraw	格式化刻度标签	决定“刻度如何显示为日期文本”
    QDomElement scaleDrawEle = qwtplotTag->firstChildElement(QStringLiteral("scaleDraw"));
    if (!scaleDrawEle.isNull()) {
        QwtScaleDraw* scaleDraw         = chart->axisScaleDraw(axisID);
        QwtDateScaleDraw* dateScaleDraw = dynamic_cast< QwtDateScaleDraw* >(scaleDraw);
        if (scaleDrawEle.attribute(QStringLiteral("type")).toLower() == QStringLiteral("datetime")) {
            // 说明是时间坐标系
            if (!dateScaleDraw) {
                // 说明需要新建一个datescaleDraw
                dateScaleDraw = new QwtDateScaleDraw();
                chart->setAxisScaleDraw(axisID, dateScaleDraw);
                // 更新scaleDraw
                scaleDraw = dateScaleDraw;
            }
            QDomElement datescaleDrawEle = scaleDrawEle.firstChildElement(QStringLiteral("datescale"));
            if (!datescaleDrawEle.isNull()) {
                dateScaleDraw->setTimeSpec(
                    stringToEnum(datescaleDrawEle.attribute(QStringLiteral("timeSpec")), Qt::LocalTime));
                dateScaleDraw->setUtcOffset(datescaleDrawEle.attribute(QStringLiteral("utcOffset")).toInt());
                dateScaleDraw->setWeek0Type(
                    stringToEnum(datescaleDrawEle.attribute(QStringLiteral("week0Type")), QwtDate::FirstThursday));
                // 设置dateformat
                QDomElement dateformatEle = datescaleDrawEle.firstChildElement(QStringLiteral("dateformat"));
                if (!dateformatEle.isNull()) {
                    auto safeSetDateformat = [ &dateformatEle, dateScaleDraw ](const QString& tagName) {
                        QString fm = dateformatEle.firstChildElement(tagName).text();
                        if (!fm.isEmpty()) {
                            dateScaleDraw->setDateFormat(QwtDate::Millisecond, fm);
                        }
                    };
                    safeSetDateformat(QStringLiteral("msec"));
                    safeSetDateformat(QStringLiteral("sec"));
                    safeSetDateformat(QStringLiteral("min"));
                    safeSetDateformat(QStringLiteral("hour"));
                    safeSetDateformat(QStringLiteral("day"));
                    safeSetDateformat(QStringLiteral("week"));
                    safeSetDateformat(QStringLiteral("month"));
                    safeSetDateformat(QStringLiteral("year"));
                }
            }
        } else if (scaleDrawEle.attribute(QStringLiteral("type")).toLower() == QStringLiteral("category")) {
            // 字符串类别坐标轴：还原 value->label 映射
            auto* textScaleDraw = dynamic_cast< QwtTextScaleDraw* >(scaleDraw);
            if (!textScaleDraw) {
                textScaleDraw = new QwtTextScaleDraw();
                chart->setAxisScaleDraw(axisID, textScaleDraw);
                scaleDraw = textScaleDraw;
            }
            QMap< double, QString > labelMap;
            QDomElement categoryScaleEle = scaleDrawEle.firstChildElement(QStringLiteral("categoryscale"));
            if (!categoryScaleEle.isNull()) {
                QDomElement labelEle = categoryScaleEle.firstChildElement(QStringLiteral("label"));
                while (!labelEle.isNull()) {
                    bool ok = false;
                    double pos = labelEle.attribute(QStringLiteral("pos")).toDouble(&ok);
                    if (ok) {
                        labelMap.insert(pos, labelEle.attribute(QStringLiteral("text")));
                    }
                    labelEle = labelEle.nextSiblingElement(QStringLiteral("label"));
                }
            }
            textScaleDraw->setLabelMap(labelMap);
        } else {
            // 进入这里说明坐标轴非datetime
            //  说明没有scaleDraw
            if (!scaleDraw) {
                scaleDraw = new QwtScaleDraw();
                chart->setAxisScaleDraw(axisID, scaleDraw);
            }
            // 说明是普通坐标，但原来是时间坐标
            if (dateScaleDraw) {
                // 正常不会进入这里
                //  说明需要新建一个QwtScaleDraw,还原为普通坐标
                scaleDraw = new QwtScaleDraw();
                chart->setAxisScaleDraw(axisID, scaleDraw);
            }
        }
        // QwtScaleDraw的属性设置
        scaleDraw->setAlignment(stringToEnum(scaleDrawEle.attribute(QStringLiteral("alignment")), QwtScaleDraw::BottomScale));
        scaleDraw->setLabelAlignment(
            static_cast< Qt::Alignment >(scaleDrawEle.attribute(QStringLiteral("labelAlignment")).toInt()));
        scaleDraw->setLabelRotation(scaleDrawEle.attribute(QStringLiteral("labelRotation")).toDouble());
    }
    //!====================
    //! QwtScaleEngine 这里主要处理日期时间刻度和对数刻度
    //!====================
    QDomElement scaleEngineEle = qwtplotTag->firstChildElement(QStringLiteral("scaleEngine"));
    if (!scaleEngineEle.isNull()) {
        QwtScaleEngine* scaleEngine = chart->axisScaleEngine(axisID);
        QString scaleEngineType     = scaleEngineEle.attribute(QStringLiteral("type")).toLower();

        if (scaleEngineType == QStringLiteral("line")) {
            if (!scaleEngine || dynamic_cast< QwtLinearScaleEngine* >(scaleEngine) == nullptr
                // || dynamic_cast< QwtDateScaleEngine* >(scaleEngine)
            ) {  // QwtDateScaleEngine是为了确保如果原来如果是QwtDateScaleEngine，把它变回QwtLinearScaleEngine，但实际不会出现这种情况，省略
                scaleEngine = new QwtLinearScaleEngine();
                chart->setAxisScaleEngine(axisID, scaleEngine);
            }
        } else if (scaleEngineType == QStringLiteral("date")) {
            if (!scaleEngine || dynamic_cast< QwtDateScaleEngine* >(scaleEngine) == nullptr) {
                scaleEngine = new QwtDateScaleEngine();
                chart->setAxisScaleEngine(axisID, scaleEngine);
            }
        } else if (scaleEngineType == QStringLiteral("log")) {
            if (!scaleEngine || dynamic_cast< QwtLogScaleEngine* >(scaleEngine) == nullptr) {
                scaleEngine = new QwtLogScaleEngine();
                chart->setAxisScaleEngine(axisID, scaleEngine);
            }
        }
    }
    //!====================
    //! 通用设置
    //!====================

    chart->setAxisVisible(axisID, qwtplotTag->attribute(QStringLiteral("visible")).toInt());
    chart->setAxisAutoScale(axisID, qwtplotTag->attribute(QStringLiteral("autoScale")).toInt());
    chart->setAxisMaxMinor(axisID, qwtplotTag->attribute(QStringLiteral("maxMinor")).toInt());
    chart->setAxisMaxMajor(axisID, qwtplotTag->attribute(QStringLiteral("maxMajor")).toInt());
    bool isok0 = false, isok1 = false, isok2 = false;
    double stepSize = qwtplotTag->attribute(QStringLiteral("stepSize")).toDouble(&isok0);
    double minValue = qwtplotTag->attribute(QStringLiteral("min")).toDouble(&isok1);
    double maxValue = qwtplotTag->attribute(QStringLiteral("max")).toDouble(&isok2);
    if (isok0 && isok1 && isok2) {
        chart->setAxisScale(axisID, minValue, maxValue, stepSize);
    }
    // 字符串类别坐标轴：setAxisScale 会用引擎重算刻度，需用显式 scaleDiv 覆盖，
    // 主刻度取 QwtTextScaleDraw 的 labelMap keys，bounds 用轴保存的 min/max
    if (auto* textScaleDraw = dynamic_cast< QwtTextScaleDraw* >(chart->axisScaleDraw(axisID))) {
        QList< double > majorTicks = textScaleDraw->labelMap().keys();
        if (!majorTicks.isEmpty()) {
            QwtScaleDiv div(minValue, maxValue, QList< double >(), QList< double >(), majorTicks);
            chart->setAxisAutoScale(axisID, false);
            chart->setAxisScaleDiv(axisID, div);
        }
    }
    // font
    QDomElement fontEle = qwtplotTag->firstChildElement(QStringLiteral("font"));
    if (!fontEle.isNull()) {
        QFont f = chart->axisFont(axisID);
        if (DAXMLFileInterface::loadElement(f, &fontEle)) {
            chart->setAxisFont(axisID, f);
        }
    }
    // title
    QDomElement titleEle = qwtplotTag->firstChildElement(QStringLiteral("title"));
    if (!titleEle.isNull()) {
        QwtText title = chart->axisTitle(axisID);
        if (loadElement(&title, &titleEle)) {
            chart->setAxisTitle(axisID, title);
        }
    }
    //!====================
    //! scaleWidget
    //!====================
    QDomElement scaleWidgetEle = qwtplotTag->firstChildElement(QStringLiteral("scaleWidget"));
    if (!scaleWidgetEle.isNull()) {
        QwtScaleWidget* scaleWidget = chart->axisWidget(axisID);
        loadElement(scaleWidget, &scaleWidgetEle);
    }
    // 刻度线方向：在 scaleDraw/scaleWidget 均就位后恢复，
    // setAxisTickDirection 内部会同步 scaleDraw 的 Ticks 组件开关
    if (qwtplotTag->attribute(QStringLiteral("tickDirection")).toLower() == QStringLiteral("inside")) {
        chart->setAxisTickDirection(axisID, QwtPlot::TickInside);
    }
    return true;
}

/**
 * @brief QwtPlotLayout
 * @param value
 * @param tagName
 * @param doc
 * @return
 */
QDomElement DAXmlHelper::makeElement(const QwtPlotLayout* value, const QString& tagName, QDomDocument* doc)
{
    QDomElement rootEle = doc->createElement(tagName);
    // setCanvasMargin
    QDomElement canvasMarginEle = doc->createElement(QStringLiteral("margin"));
    canvasMarginEle.setAttribute(QStringLiteral("YLeft"), value->canvasMargin(QwtAxis::YLeft));
    canvasMarginEle.setAttribute(QStringLiteral("YRight"), value->canvasMargin(QwtAxis::YRight));
    canvasMarginEle.setAttribute(QStringLiteral("XBottom"), value->canvasMargin(QwtAxis::XBottom));
    canvasMarginEle.setAttribute(QStringLiteral("XTop"), value->canvasMargin(QwtAxis::XTop));
    rootEle.appendChild(canvasMarginEle);

    // alignCanvasToScale
    QDomElement alignCanvasToScaleEle = doc->createElement(QStringLiteral("alignToScale"));
    alignCanvasToScaleEle.setAttribute(QStringLiteral("YLeft"), value->alignCanvasToScale(QwtAxis::YLeft));
    alignCanvasToScaleEle.setAttribute(QStringLiteral("YRight"), value->alignCanvasToScale(QwtAxis::YRight));
    alignCanvasToScaleEle.setAttribute(QStringLiteral("XBottom"), value->alignCanvasToScale(QwtAxis::XBottom));
    alignCanvasToScaleEle.setAttribute(QStringLiteral("XTop"), value->alignCanvasToScale(QwtAxis::XTop));
    rootEle.appendChild(alignCanvasToScaleEle);

    // 其它属性
    rootEle.setAttribute(QStringLiteral("spacing"), value->spacing());
    rootEle.setAttribute(QStringLiteral("legendRatio"), value->legendRatio());
    rootEle.setAttribute(QStringLiteral("legendPosition"), enumToString(value->legendPosition()));
    return rootEle;
}

bool DAXmlHelper::loadElement(QwtPlotLayout* value, const QDomElement* tag, const QVersionNumber& version)
{
    QDomElement canvasMarginEle = tag->firstChildElement(QStringLiteral("margin"));
    if (!canvasMarginEle.isNull()) {
        value->setCanvasMargin(canvasMarginEle.attribute("YLeft").toInt(), QwtAxis::YLeft);
        value->setCanvasMargin(canvasMarginEle.attribute("YRight").toInt(), QwtAxis::YRight);
        value->setCanvasMargin(canvasMarginEle.attribute("XBottom").toInt(), QwtAxis::XBottom);
        value->setCanvasMargin(canvasMarginEle.attribute("XTop").toInt(), QwtAxis::XTop);
    }

    QDomElement alignCanvasToScaleEle = tag->firstChildElement(QStringLiteral("alignToScale"));
    if (!alignCanvasToScaleEle.isNull()) {
        value->setAlignCanvasToScale(QwtAxis::YLeft, alignCanvasToScaleEle.attribute("YLeft").toInt());
        value->setAlignCanvasToScale(QwtAxis::YRight, alignCanvasToScaleEle.attribute("YRight").toInt());
        value->setAlignCanvasToScale(QwtAxis::XBottom, alignCanvasToScaleEle.attribute("XBottom").toInt());
        value->setAlignCanvasToScale(QwtAxis::XTop, alignCanvasToScaleEle.attribute("XTop").toInt());
    }

    // 其它属性
    value->setSpacing(tag->attribute("spacing").toInt());
    value->setLegendRatio(tag->attribute("legendRatio").toDouble());
    value->setLegendPosition(stringToEnum(tag->attribute("legendPosition"), QwtPlot::RightLegend));
    return true;
}

namespace {
// QwtScaleWidget 色标条 XML 子节点格式版本。
// 兼容闸门用「节点存在性 + 可选子节点」：旧工程的 <scaleWidget> 节点没有 <colorBar> 子节点，
// 加载时保持 QwtScaleWidget 默认的无效区间，即旧行为（不绘制色标条）。
constexpr int gcScaleWidgetColorBarXmlVersion = 1;

QString qwtColorToString(const QColor& c)
{
    return c.name(QColor::HexArgb);  // 带 alpha，Qt5/Qt6 通用
}

QColor qwtColorFromString(const QString& s)
{
    QColor c;
    DA::compat::setNamedColor(c, s);
    return c;
}

/**
 * @brief 色图多态序列化为 XML 节点
 *
 * 与 DAChartSerialize.cpp 的 spectroColorMapOut/In 对应：先写类型，再写该类型字段。
 * 未知色图类型写 type="none"（读回方保持默认色图，工程仍可打开）。
 */
QDomElement makeColorMapElement(const QwtColorMap* cmap, const QString& tagName, QDomDocument* doc)
{
    QDomElement ele = doc->createElement(tagName);
    if (nullptr == cmap) {
        ele.setAttribute(QStringLiteral("type"), QStringLiteral("none"));
        return ele;
    }
    ele.setAttribute(QStringLiteral("format"), static_cast< int >(cmap->format()));
    if (const QwtLinearColorMap* m = dynamic_cast< const QwtLinearColorMap* >(cmap)) {
        ele.setAttribute(QStringLiteral("type"), QStringLiteral("linear"));
        ele.setAttribute(QStringLiteral("mode"), static_cast< int >(m->mode()));
        const QVector< double > positions = m->stopPos();
        const QVector< QColor > colors     = m->stopColors();
        const int cnt                      = qMin(positions.size(), colors.size());
        for (int i = 0; i < cnt; ++i) {
            QDomElement stopEle = doc->createElement(QStringLiteral("stop"));
            stopEle.setAttribute(QStringLiteral("pos"), positions[ i ]);
            stopEle.setAttribute(QStringLiteral("color"), qwtColorToString(colors[ i ]));
            ele.appendChild(stopEle);
        }
    } else if (const QwtAlphaColorMap* m = dynamic_cast< const QwtAlphaColorMap* >(cmap)) {
        ele.setAttribute(QStringLiteral("type"), QStringLiteral("alpha"));
        ele.setAttribute(QStringLiteral("color"), qwtColorToString(m->color()));
        ele.setAttribute(QStringLiteral("alpha1"), m->alpha1());
        ele.setAttribute(QStringLiteral("alpha2"), m->alpha2());
    } else if (const QwtHueColorMap* m = dynamic_cast< const QwtHueColorMap* >(cmap)) {
        ele.setAttribute(QStringLiteral("type"), QStringLiteral("hue"));
        ele.setAttribute(QStringLiteral("hue1"), m->hue1());
        ele.setAttribute(QStringLiteral("hue2"), m->hue2());
        ele.setAttribute(QStringLiteral("saturation"), m->saturation());
        ele.setAttribute(QStringLiteral("value"), m->value());
        ele.setAttribute(QStringLiteral("alpha"), m->alpha());
    } else if (const QwtSaturationValueColorMap* m = dynamic_cast< const QwtSaturationValueColorMap* >(cmap)) {
        ele.setAttribute(QStringLiteral("type"), QStringLiteral("saturationvalue"));
        ele.setAttribute(QStringLiteral("hue"), m->hue());
        ele.setAttribute(QStringLiteral("saturation1"), m->saturation1());
        ele.setAttribute(QStringLiteral("saturation2"), m->saturation2());
        ele.setAttribute(QStringLiteral("value1"), m->value1());
        ele.setAttribute(QStringLiteral("value2"), m->value2());
        ele.setAttribute(QStringLiteral("alpha"), m->alpha());
    } else {
        qWarning() << "DAXmlHelper: unknown QwtColorMap type, fallback to none";
        ele.setAttribute(QStringLiteral("type"), QStringLiteral("none"));
    }
    return ele;
}

/**
 * @brief 色图多态反序列化：按 XML 类型标签新建色图对象
 * @return 新建的色图（调用方接管所有权）；none/未知类型返回 nullptr
 */
QwtColorMap* loadColorMapElement(const QDomElement& ele)
{
    if (ele.isNull()) {
        return nullptr;
    }
    const QString type = ele.attribute(QStringLiteral("type")).toLower();
    QwtColorMap* cmap  = nullptr;
    if (type == QStringLiteral("linear")) {
        auto* m = new QwtLinearColorMap();
        // 逐个覆盖默认停止点（默认包含 0.0/1.0，序列化时这两个点始终存在）
        QDomElement stopEle = ele.firstChildElement(QStringLiteral("stop"));
        while (!stopEle.isNull()) {
            bool ok = false;
            const double pos = stopEle.attribute(QStringLiteral("pos")).toDouble(&ok);
            if (ok) {
                m->addColorStop(pos, qwtColorFromString(stopEle.attribute(QStringLiteral("color"))));
            }
            stopEle = stopEle.nextSiblingElement(QStringLiteral("stop"));
        }
        m->setMode(static_cast< QwtLinearColorMap::Mode >(
            ele.attribute(QStringLiteral("mode"), QString::number(QwtLinearColorMap::ScaledColors)).toInt()));
        cmap = m;
    } else if (type == QStringLiteral("alpha")) {
        auto* m = new QwtAlphaColorMap(qwtColorFromString(ele.attribute(QStringLiteral("color"))));
        m->setAlphaInterval(ele.attribute(QStringLiteral("alpha1"), QStringLiteral("0")).toInt(),
                            ele.attribute(QStringLiteral("alpha2"), QStringLiteral("255")).toInt());
        cmap = m;
    } else if (type == QStringLiteral("hue")) {
        auto* m = new QwtHueColorMap();
        m->setHueInterval(ele.attribute(QStringLiteral("hue1"), QStringLiteral("0")).toInt(),
                          ele.attribute(QStringLiteral("hue2"), QStringLiteral("359")).toInt());
        m->setSaturation(ele.attribute(QStringLiteral("saturation"), QStringLiteral("255")).toInt());
        m->setValue(ele.attribute(QStringLiteral("value"), QStringLiteral("255")).toInt());
        m->setAlpha(ele.attribute(QStringLiteral("alpha"), QStringLiteral("255")).toInt());
        cmap = m;
    } else if (type == QStringLiteral("saturationvalue")) {
        auto* m = new QwtSaturationValueColorMap();
        m->setHue(ele.attribute(QStringLiteral("hue"), QStringLiteral("0")).toInt());
        m->setSaturationInterval(ele.attribute(QStringLiteral("saturation1"), QStringLiteral("0")).toInt(),
                                 ele.attribute(QStringLiteral("saturation2"), QStringLiteral("255")).toInt());
        m->setValueInterval(ele.attribute(QStringLiteral("value1"), QStringLiteral("0")).toInt(),
                            ele.attribute(QStringLiteral("value2"), QStringLiteral("255")).toInt());
        m->setAlpha(ele.attribute(QStringLiteral("alpha"), QStringLiteral("255")).toInt());
        cmap = m;
    }
    if (cmap) {
        cmap->setFormat(static_cast< QwtColorMap::Format >(
            ele.attribute(QStringLiteral("format"), QString::number(QwtColorMap::RGB)).toInt()));
    }
    return cmap;
}
}  // namespace

QDomElement DAXmlHelper::makeElement(const QwtScaleWidget* value, const QString& tagName, QDomDocument* doc)
{
    int dist1, dist2;
    value->getBorderDistHint(dist1, dist2);
    QDomElement scaleWidgetEle = doc->createElement("scaleWidget");
    scaleWidgetEle.setAttribute("dist1", dist1);
    scaleWidgetEle.setAttribute("dist2", dist2);
    scaleWidgetEle.setAttribute("margin", value->margin());
    scaleWidgetEle.setAttribute("spacing", value->spacing());
    scaleWidgetEle.setAttribute("colorBarEnabled", static_cast< int >(value->isColorBarEnabled()));
    scaleWidgetEle.setAttribute("colorBarWidth", value->colorBarWidth());
    // 刻度标签前缀/后缀（只作用于刻度下界标签）。旧工程没有这两个属性，读回保持为空。
    scaleWidgetEle.setAttribute(QStringLiteral("labelPrefix"), value->prefix());
    scaleWidgetEle.setAttribute(QStringLiteral("labelSuffix"), value->suffix());
    // 色标条区间与色带：仅在区间有效时落盘（QwtScaleWidget 只有 setColorMap(interval, cmap) 一个
    // 设置入口，区间无效时即使有 enabled 也不会绘制）。旧工程没有 <colorBar> 节点即为兼容闸门。
    const QwtInterval colorBarInterval = value->colorBarInterval();
    if (colorBarInterval.isValid()) {
        QDomElement colorBarEle = doc->createElement(QStringLiteral("colorBar"));
        colorBarEle.setAttribute(QStringLiteral("ver"), gcScaleWidgetColorBarXmlVersion);
        colorBarEle.setAttribute(QStringLiteral("min"), colorBarInterval.minValue());
        colorBarEle.setAttribute(QStringLiteral("max"), colorBarInterval.maxValue());
        colorBarEle.appendChild(makeColorMapElement(value->colorMap(), QStringLiteral("colorMap"), doc));
        scaleWidgetEle.appendChild(colorBarEle);
    }
    return scaleWidgetEle;
}

bool DAXmlHelper::loadElement(QwtScaleWidget* value, const QDomElement* tag, const QVersionNumber& version)
{
    Q_UNUSED(version);
    int dist1, dist2;
    dist1 = tag->attribute("dist1").toInt();
    dist2 = tag->attribute("dist2").toInt();
    value->setBorderDist(dist1, dist2);
    value->setMargin(tag->attribute("margin").toInt());
    value->setSpacing(tag->attribute("spacing").toInt());
    value->setColorBarEnabled(static_cast< bool >(tag->attribute("colorBarEnabled").toInt()));
    value->setColorBarWidth(tag->attribute("colorBarWidth").toInt());
    // 刻度标签前缀/后缀：旧工程缺少这两个属性时 attribute() 返回空串，读回即为默认空值
    value->setPrefix(tag->attribute(QStringLiteral("labelPrefix")));
    value->setSuffix(tag->attribute(QStringLiteral("labelSuffix")));
    // 色标条区间/色带：旧工程无 <colorBar> 子节点 → 保持默认（区间无效、不绘制），与原行为一致
    const QDomElement colorBarEle = tag->firstChildElement(QStringLiteral("colorBar"));
    if (!colorBarEle.isNull()) {
        const int colorBarVer = colorBarEle.attribute(QStringLiteral("ver"), QStringLiteral("0")).toInt();
        // 未知的更高格式版本：忽略，避免按旧规则解析坏数据（保持不绘制）
        if (colorBarVer >= 1 && colorBarVer <= gcScaleWidgetColorBarXmlVersion) {
            bool okMin = false;
            bool okMax = false;
            const double minValue = colorBarEle.attribute(QStringLiteral("min")).toDouble(&okMin);
            const double maxValue = colorBarEle.attribute(QStringLiteral("max")).toDouble(&okMax);
            if (okMin && okMax && minValue < maxValue) {
                QwtColorMap* cmap = loadColorMapElement(colorBarEle.firstChildElement(QStringLiteral("colorMap")));
                if (nullptr == cmap) {
                    // 色带节点缺失/未知类型：用默认线性色图兜底，至少恢复区间与绘制
                    cmap = new QwtLinearColorMap();
                }
                // setColorMap 接管 cmap 所有权，并同时回填区间（区间无效时色标条不绘制）
                value->setColorMap(QwtInterval(minValue, maxValue), cmap);
            }
        }
    }
    return true;
}

/**
 * @brief QwtText
 * @param value
 * @param tagName
 * @param doc
 * @return
 */
QDomElement DAXmlHelper::makeElement(const QwtText* value, const QString& tagName, QDomDocument* doc)
{
    QDomElement rootEle = doc->createElement(tagName);
    // text
    QDomElement textEle = doc->createElement(QStringLiteral("text"));
    textEle.setAttribute(QStringLiteral("format"), enumToString(value->format()));
    textEle.appendChild(doc->createTextNode(value->text()));
    rootEle.appendChild(textEle);
    // font
    QDomElement fontEle = DAXMLFileInterface::makeElement(value->font(), QStringLiteral("font"), doc);
    rootEle.appendChild(fontEle);
    // color
    QDomElement colorEle = DAXMLFileInterface::makeElement(value->color(), QStringLiteral("color"), doc);
    rootEle.appendChild(colorEle);
    // borderPen
    QDomElement borderPenEle = DAXMLFileInterface::makeElement(value->borderPen(), QStringLiteral("borderPen"), doc);
    rootEle.appendChild(borderPenEle);
    // backgroundBrush
    QDomElement backgroundBrushEle =
        DAXMLFileInterface::makeElement(value->backgroundBrush(), QStringLiteral("backgroundBrush"), doc);
    rootEle.appendChild(backgroundBrushEle);
    // backgroundBrush

    return rootEle;
}

bool DAXmlHelper::loadElement(QwtText* value, const QDomElement* tag, const QVersionNumber& version)
{
    // text
    QDomElement textEle = tag->firstChildElement(QStringLiteral("text"));
    if (!textEle.isNull()) {
        QwtText::TextFormat fm = stringToEnum(textEle.attribute(QStringLiteral("format")), QwtText::AutoText);
        value->setText(textEle.text(), fm);
    }
    // font
    QDomElement fontEle = tag->firstChildElement(QStringLiteral("font"));
    if (!fontEle.isNull()) {
        QFont v;
        if (DAXMLFileInterface::loadElement(v, &fontEle)) {
            value->setFont(v);
        }
    }
    // color
    QDomElement colorEle = tag->firstChildElement(QStringLiteral("color"));
    if (!colorEle.isNull()) {
        QColor v;
        if (DAXMLFileInterface::loadElement(v, &colorEle)) {
            value->setColor(v);
        }
    }
    // borderPen
    QDomElement borderPenEle = tag->firstChildElement(QStringLiteral("borderPen"));
    if (!borderPenEle.isNull()) {
        QPen v;
        if (DAXMLFileInterface::loadElement(v, &borderPenEle)) {
            value->setBorderPen(v);
        }
    }
    // backgroundBrush
    QDomElement backgroundBrushEle = tag->firstChildElement(QStringLiteral("backgroundBrush"));
    if (!backgroundBrushEle.isNull()) {
        QBrush v;
        if (DAXMLFileInterface::loadElement(v, &backgroundBrushEle)) {
            value->setBackgroundBrush(v);
        }
    }
    return true;
}

/**
 * @brief 创建 QwtPlotItems
 * @param value
 * @param tagName
 * @param doc
 * @return
 */
QDomElement
DAXmlHelper::makeElement(unsigned int plotitemID, const QwtPlotItem* value, const QString& tagName, QDomDocument* doc)
{
    QDomElement rootEle = doc->createElement(tagName);
    rootEle.setAttribute(QStringLiteral("rtti"), value->rtti());
    rootEle.setAttribute(QStringLiteral("isVisible"), value->isVisible());
    rootEle.setAttribute(QStringLiteral("xAxis"), value->xAxis());
    rootEle.setAttribute(QStringLiteral("yAxis"), value->yAxis());
    rootEle.setAttribute(QStringLiteral("legendIcon-width"), value->legendIconSize().width());
    rootEle.setAttribute(QStringLiteral("legendIcon-height"), value->legendIconSize().height());
    rootEle.setAttribute(QStringLiteral("z"), value->z());
    rootEle.setAttribute(QStringLiteral("renderThreadCount"), value->renderThreadCount());
    // ItemAttribute
    QDomElement itemAttributeEle = doc->createElement(QStringLiteral("itemAttribute"));
    itemAttributeEle.setAttribute(QStringLiteral("legend"), value->testItemAttribute(QwtPlotItem::Legend));
    itemAttributeEle.setAttribute(QStringLiteral("autoScale"), value->testItemAttribute(QwtPlotItem::AutoScale));
    itemAttributeEle.setAttribute(QStringLiteral("margins"), value->testItemAttribute(QwtPlotItem::Margins));
    rootEle.appendChild(itemAttributeEle);
    // ItemInterest
    QDomElement itemInterestEle = doc->createElement(QStringLiteral("itemInterest"));
    itemInterestEle.setAttribute(QStringLiteral("scaleInterest"), value->testItemInterest(QwtPlotItem::ScaleInterest));
    itemInterestEle.setAttribute(QStringLiteral("legendInterest"), value->testItemInterest(QwtPlotItem::LegendInterest));
    rootEle.appendChild(itemInterestEle);
    // title
    QDomElement titleEle = makeElement(&(value->title()), QStringLiteral("title"), doc);
    rootEle.appendChild(titleEle);
    // qwt的实例内容在线程中存储

    return rootEle;
}

/**
 * @brief 生成一个qvariant element
 * @param doc
 * @param v
 * @return
 */
QDomElement DAXmlHelper::createVariantValueElement(QDomDocument& doc, const QString& tagName, const QVariant& var)
{
    return DAXMLFileInterface::makeElement(var, tagName, &doc);
}

QVariant DAXmlHelper::loadVariantValueElement(const QDomElement& item, const QVariant& defaultVal)
{
    QVariant res;
    if (DAXMLFileInterface::loadElement(res, &item)) {
        return res;
    }
    return defaultVal;
}

/**
 * @brief 带警告的attribute转double
 * @param item
 * @param att
 * @return
 */
qreal DAXmlHelper::attributeToDouble(const QDomElement& item, const QString& att)
{
    bool isok = false;
    qreal r   = item.attribute(att).toDouble(&isok);
    if (!isok) {
        daWarning << QObject::tr("The attribute %1=%2 under the tag %3 cannot be converted to double")
                         .arg(att, item.attribute(att), item.tagName());  // cn:标签%3下的属性%1=%2无法转换为double
    }
    return r;
}

}
