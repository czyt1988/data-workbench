#include "DADataPyDataFrame.h"
#include "DAPyScripts.h"
#include "DAPyScriptsDataFrame.h"
#include <iterator>
#include <algorithm>
#include <QMetaType>
#include "numpy/DAPyDType.h"
// DAMessageHandler
#include "DALogCategory.h"
#include "DASlowLog.h"
//===================================================
// using DA namespace -- 禁止在头文件using！！
//===================================================

using namespace DA;

//===================================================
// DADataPyDataFrame
//===================================================

/**
 * @brief 构造函数
 * @param d dataframe
 */
DADataPyDataFrame::DADataPyDataFrame(const DAPyDataFrame& d) : DADataPyObject(d)
{
}

/**
 * @brief 析构函数
 */
DADataPyDataFrame::~DADataPyDataFrame()
{
}

/**
 * @brief 获取数据类型
 * @return 返回TypePythonDataFrame
 */
DAAbstractData::DataType DADataPyDataFrame::getDataType() const
{
    return TypePythonDataFrame;
}

/**
 * @brief 获取变量值
 * @param dim1 第一维索引（行）
 * @param dim2 第二维索引（列）
 * @return 对应位置的QVariant
 */
QVariant DADataPyDataFrame::toVariant(std::size_t dim1, std::size_t dim2) const
{
    DAPyDataFrame df(mPyObject.object());
    return df.iat(dim1, dim2);
}

/**
 * @brief 设置值
 * @param dim1 第一维索引（行）
 * @param dim2 第二维索引（列）
 * @param v 要设置的值
 * @return 设置成功返回true
 */
bool DADataPyDataFrame::setValue(std::size_t dim1, std::size_t dim2, const QVariant& v)
{
    try {
        DAPyDataFrame df(mPyObject.object());
        df.iat(dim1, dim2, v);
        return true;
    } catch (const std::exception& e) {
        qWarning() << QString("DADataPyDataFrame::setValue failed: %1").arg(e.what());
        return false;
    }
}

/**
 * @brief 获取表格数据源接口
 * @return 返回this
 */
DATableDataSource* DADataPyDataFrame::tableSource()
{
    return this;
}

/**
 * @brief 获取表格数据源接口（const版本）
 * @return 返回this
 */
const DATableDataSource* DADataPyDataFrame::tableSource() const
{
    return this;
}

/**
 * @brief 总行数
 * @return dataframe的行数
 */
std::size_t DADataPyDataFrame::tableRowCount() const
{
    return dataframe().shape().first;
}

/**
 * @brief 总列数
 * @return dataframe的列数
 */
std::size_t DADataPyDataFrame::tableColumnCount() const
{
    return dataframe().shape().second;
}

/**
 * @brief 列名
 * @param column 列号
 * @return 对应列名
 */
QString DADataPyDataFrame::tableColumnName(std::size_t column) const
{
    return dataframe().columnName(column);
}

/**
 * @brief 批量列名（一次 python 调用）
 *
 * 走 DAPyDataFrame::columns() 单次取整条列名表，替代「逐列 tableColumnName」：
 * 后者每次跨界调用都要触碰一次 pandas 列索引，累计开销与列数的平方同阶
 * （297 列、二层循环实测 6~20 秒 GUI 阻塞）。
 * @return 列序排列的列名表；python 异常时返回空表
 */
QList< QString > DADataPyDataFrame::tableColumnNames() const
{
    try {
        return dataframe().columns();
    } catch (const std::exception& e) {
        qWarning() << QStringLiteral("DADataPyDataFrame::tableColumnNames failed: %1").arg(e.what());
    }
    return QList< QString >();
}

/**
 * @brief 列类型（QMetaType类型id）
 * @param column 列号
 * @return 与QVariant caster转换语义对齐的类型id，无法确定返回QMetaType::UnknownType
 */
int DADataPyDataFrame::tableColumnType(std::size_t column) const
{
    try {
        DAPyDType dt = dataframe().dtypeObject(column);
        return dt.toMetaType();
    } catch (const std::exception& e) {
        qWarning() << QString("DADataPyDataFrame::tableColumnType failed for column %1: %2").arg(column).arg(e.what());
    }
    return QMetaType::UnknownType;
}

/**
 * @brief 批量取数据块
 *
 * 单次python调用取[startRow, startRow+rowCount)区间的整块数据，
 * 转换语义与逐cell的toVariant()一致，同时携带index作为行头
 * @param startRow 起始绝对行号
 * @param rowCount 期望行数，超出实际行数时自动截断
 * @return 数据块，startRow越界或python异常时返回无效块
 */
DATableDataBlock DADataPyDataFrame::fetchBlock(std::size_t startRow, std::size_t rowCount)
{
    DA_SLOW_LOG_SCOPE_DETAIL("dadata.pydataframe.fetchBlock", [startRow, rowCount]() {
        return QStringLiteral("start=%1 count=%2")
            .arg(static_cast< qulonglong >(startRow))
            .arg(static_cast< qulonglong >(rowCount));
    });
    try {
        DAPyDataFrame df                  = dataframe();
        std::pair< std::size_t, std::size_t > sp = df.shape();
        if (startRow >= sp.first) {
            return DATableDataBlock();
        }
        std::size_t n = std::min(rowCount, sp.first - startRow);
        DATableDataBlock block(startRow, sp.second);
        const QVariantList rows = df.rowsToVariantList(startRow, n);
        for (const QVariant& rowVar : rows) {
            block.appendRow(rowVar.value< QVariantList >());
        }
        block.setRowHeaders(df.indexToVariantList(startRow, n));
        return block;
    } catch (const std::exception& e) {
        qWarning() << QString("DADataPyDataFrame::fetchBlock failed at row %1: %2").arg(startRow).arg(e.what());
    }
    return DATableDataBlock();
}

/**
 * @brief 按列取一段值（pandas 列切片快路径）
 *
 * 只把目标列转换到 Qt 侧，宽表上不再搬运整行宽的数据。
 * 取列必须用 DAPyDataFrame::columnAt（iloc[:, c] 语义）：DataFrame.iloc[整数]
 * 取的是「行」，一行的长度只等于列数，会让大表采样退化成几个点。
 * @param column 列号（从0开始）
 * @param startRow 起始绝对行号
 * @param rowCount 期望行数，超出实际行数时自动截断
 * @return 目标列的取值；越界或 python 异常时返回空列表
 */
QVariantList DADataPyDataFrame::fetchColumnRange(std::size_t column, std::size_t startRow, std::size_t rowCount)
{
    DA_SLOW_LOG_SCOPE_DETAIL("dadata.pydataframe.fetchColumnRange", [column, startRow, rowCount]() {
        return QStringLiteral("col=%1 start=%2 count=%3")
            .arg(static_cast< qulonglong >(column))
            .arg(static_cast< qulonglong >(startRow))
            .arg(static_cast< qulonglong >(rowCount));
    });
    QVariantList res;
    if (rowCount == 0) {
        return res;
    }
    try {
        DAPyDataFrame df                          = dataframe();
        std::pair< std::size_t, std::size_t > sp  = df.shape();
        if (startRow >= sp.first || column >= sp.second) {
            return res;
        }
        const std::size_t n = std::min(rowCount, sp.first - startRow);
        DAPySeries s        = df.columnAt(column);
        res                 = s.valuesToVariantList(startRow, n);
    } catch (const std::exception& e) {
        qWarning() << QString("DADataPyDataFrame::fetchColumnRange failed at row %1: %2")
                          .arg(static_cast< qulonglong >(startRow))
                          .arg(e.what());
        res.clear();
    }
    return res;
}

/**
 * @brief 源侧列统计（007 T1.7）
 *
 * 走 DAPyScriptsDataFrame::columnStatsRange（da_column_stats 区间路径，numpy
 * 一次算完）；越界列返回 nullopt（不静默裁剪——调用方给错请求 = 不支持）。
 * 本方法只读、不写 mPyObject；失败只 qWarning（开发诊断，英文）。
 * @param req 扫描请求（行区间 + 列序号 + 唯一值数阈值）
 * @return 统计结果列表；不支持/失败时 nullopt
 */
std::optional< DATableStatsResult > DADataPyDataFrame::computeColumnStats(const DATableScanRequest& req) const
{
    DA_SLOW_LOG_SCOPE_DETAIL("dadata.pydataframe.computeColumnStats", [&req]() {
        return QStringLiteral("cols=%1").arg(req.columns.size());
    });
    try {
        DAPyDataFrame df = dataframe();
        if (df.isNone()) {
            return std::nullopt;
        }
        const std::size_t colCount = df.shape().second;  // 越界判定用
        QList< int > cols;
        cols.reserve(static_cast< int >(req.columns.size()));
        for (std::size_t c : req.columns) {
            if (c >= colCount) {
                return std::nullopt;  // 越界列：不静默裁剪
            }
            cols.append(static_cast< int >(c));
        }
        DAPyScriptsDataFrame::SelectionStatsResult r
            = DAPyScripts::getDataFrame().columnStatsRange(df, cols, req.rowBegin, req.rowEnd, req.uniqueLimit);
        if (!r.ok) {
            return std::nullopt;
        }
        DATableStatsResult res;
        res.reserve(r.columns.size());
        for (const DAPyScriptsDataFrame::SelectionColumnStats& s : r.columns) {
            DATableColumnStats v;
            v.count       = s.count;
            v.nullCount   = s.nullCount;
            v.uniqueCount = s.uniqueCount ? *s.uniqueCount : kUniqueNotComputed;  // 翻译层只在这里做
            v.sum         = s.sum;
            v.mean        = s.mean;
            v.min         = s.min;
            v.max         = s.max;
            res.append(v);
        }
        return res;
    } catch (const std::exception& e) {
        qWarning() << QString("DADataPyDataFrame::computeColumnStats failed: %1").arg(e.what());
    }
    return std::nullopt;
}

/**
 * @brief 获取dataframe
 * @return DAPyDataFrame
 */
DAPyDataFrame DADataPyDataFrame::dataframe() const
{
    return DAPyDataFrame(mPyObject.object());
}

/**
 * @brief 获取列名列表
 * @return 列名列表
 */
QList< QString > DADataPyDataFrame::columns() const
{
    return DAPyDataFrame(mPyObject.object()).columns();
}

/**
 * @brief 尝试把df[name]转换为vector<double>
 * @param name
 * @return 如果获取失败，返回一个空的vector
 */
QVector< double > DADataPyDataFrame::getSeriesByVector(const QString& name) const
{
    QVector< double > res;
    try {
        DAPyDataFrame df = dataframe();
        DAPySeries ser   = df[ name ];
        if (ser.isNone()) {
            return res;
        }
        ser.castTo< double >(std::back_insert_iterator< QVector< double > >(res));
    } catch (const std::exception& e) {
        qWarning() << QString("getSeriesByVector failed for column '%1': %2").arg(name).arg(e.what());
        return QVector< double >();
    } catch (...) {
        qWarning() << QString("getSeriesByVector failed for column '%1': unknown exception").arg(name);
        return QVector< double >();
    }
    return res;
}
