#include "DAPyDataFrame.h"
#include <vector>
#include <map>
#include <QHash>
#include "../numpy/DAPyModuleNumpy.h"
#include "DAPyModulePandas.h"
#include "DAPybind11QtCaster.hpp"
#include <pybind11/eval.h>
//===================================================
// using DA namespace -- 禁止在头文件using！！
//===================================================

using namespace DA;

//===================================================
// DAPyDataFrame
//===================================================

/**
 * @brief 构造一个空的pandas.DataFrame对象
 */
DAPyDataFrame::DAPyDataFrame() : DAPyObjectWrapper()
{
    try {
        auto pandas = DAPyModule("pandas");
        object()    = pandas.attr("DataFrame")();
    } catch (const std::exception& e) {
        qCritical() << "can not import pandas,or can not create pandas.Dataframe(),because:" << e.what();
    }
}

/**
 * @brief 拷贝构造
 * @param df 另一个DAPyDataFrame
 */
DAPyDataFrame::DAPyDataFrame(const DAPyDataFrame& df) : DAPyObjectWrapper(df)
{
    checkObjectValid();
}

/**
 * @brief 构造，从DAPyObjectWrapper构造
 * @param df DAPyObjectWrapper对象
 */
DAPyDataFrame::DAPyDataFrame(const DAPyObjectWrapper& df) : DAPyObjectWrapper(df)
{
    checkObjectValid();
}

/**
 * @brief 移动构造
 * @param df 右值DAPyDataFrame
 */
DAPyDataFrame::DAPyDataFrame(DAPyDataFrame&& df) : DAPyObjectWrapper(std::move(df))
{
    checkObjectValid();
}

/**
 * @brief 构造，从pybind11::object构造
 * @param obj pybind11对象
 */
DAPyDataFrame::DAPyDataFrame(const pybind11::object& obj) : DAPyObjectWrapper(obj)
{
    checkObjectValid();
}

/**
 * @brief 构造，从pybind11::object右值构造
 * @param obj pybind11对象右值
 */
DAPyDataFrame::DAPyDataFrame(pybind11::object&& obj) : DAPyObjectWrapper(std::move(obj))
{
    checkObjectValid();
}

/**
 * @brief 析构
 */
DAPyDataFrame::~DAPyDataFrame()
{
}

/**
 * @brief 通过列名获取Series
 * @param n 列名
 * @return 对应列的DAPySeries
 */
DAPySeries DAPyDataFrame::operator[](const QString& n) const
{
    try {
        pybind11::object obj = object()[ pybind11::cast(n) ];
        return DAPySeries(obj);
    } catch (const std::exception& e) {
        qCritical().noquote() << e.what();
    }
    return DAPySeries();
}

/**
 * @brief 通过列索引获取Series
 * @param n 列索引
 * @return 对应列的DAPySeries
 */
DAPySeries DAPyDataFrame::operator[](std::size_t n) const
{
    try {
        auto headers = columns();
        if (n >= static_cast< std::size_t >(headers.size())) {
            return DAPySeries();
        }
        QString name = headers[ static_cast< int >(n) ];
        return operator[](name);
    } catch (const std::exception& e) {
        qCritical().noquote() << e.what();
    }
    return DAPySeries();
}

/**
 * @brief 赋值操作符
 * @param obj pybind11对象
 * @return 返回自身的引用
 */
DAPyDataFrame& DAPyDataFrame::operator=(const pybind11::object& obj)
{
    object() = obj;
    checkObjectValid();
    return *this;
}

/**
 * @brief 重写小于操作，用于std::map容器，注意，这个小于仅仅比较指针的大小，没有任何意义
 * @param other
 * @return
 */
bool DAPyDataFrame::operator<(const DAPyDataFrame& other) const
{
    return this->object().ptr() < other.object().ptr();
}

/**
 * @brief 移动赋值操作符
 * @param obj pybind11对象右值
 * @return 返回自身的引用
 */
DAPyDataFrame& DAPyDataFrame::operator=(pybind11::object&& obj)
{
    object() = std::move(obj);
    checkObjectValid();
    return *this;
}

/**
 * @brief 拷贝赋值操作符
 * @param obj 另一个DAPyDataFrame
 * @return 返回自身的引用
 */
DAPyDataFrame& DAPyDataFrame::operator=(const DAPyDataFrame& obj)
{
    if (this != &obj) {
        DAPyObjectWrapper::operator=(obj);  // 调用基类赋值
        checkObjectValid();
    }
    return *this;
}

/**
 * @brief 移动赋值操作符
 * @param obj 右值DAPyDataFrame
 * @return 返回自身的引用
 */
DAPyDataFrame& DAPyDataFrame::operator=(DAPyDataFrame&& obj)
{
    if (this != &obj) {
        DAPyObjectWrapper::operator=(std::move(obj));  // 调用基类赋值
        checkObjectValid();
    }
    return *this;
}

/**
 * @brief 赋值操作符，从DAPyObjectWrapper赋值
 * @param obj DAPyObjectWrapper对象
 * @return 返回自身的引用
 */
DAPyDataFrame& DAPyDataFrame::operator=(const DAPyObjectWrapper& obj)
{
    DAPyObjectWrapper::operator=(obj);
    checkObjectValid();
    return *this;
}

/**
 * @brief 移动赋值操作符，从DAPyObjectWrapper移动赋值
 * @param obj DAPyObjectWrapper对象右值
 * @return 返回自身的引用
 */
DAPyDataFrame& DAPyDataFrame::operator=(DAPyObjectWrapper&& obj)
{
    DAPyObjectWrapper::operator=(std::move(obj));
    checkObjectValid();
    return *this;
}
/**
 * @brief DataFrame.columns
 * @return
 */
QList< QString > DAPyDataFrame::columns() const
{
    QList< QString > res;
    try {
        pybind11::list obj_columns = attr("columns");
        res = DA::PY::fromPyList< QString >(obj_columns);
    } catch (const std::exception& e) {
        qCritical().noquote() << e.what();
    }
    return res;
}

/**
 * @brief 获取第n个列名
 * @param i
 * @return
 * @note 位置语义：走 Index.values（numpy 数组）下标。**不要**先把整条列索引隐式
 * 转成 pybind11::list——那会在每次取名时物化「列数个」Python 对象，单次开销随列数
 * 线性增长（297 列实测约 140us/次），宽表上被逐列循环调用会把 GUI 卡住。
 */
QString DAPyDataFrame::columnName(size_t i) const
{
    QString res;
    try {
        pybind11::object obj_columns = attr("columns");
        pybind11::object obj         = obj_columns.attr("values")[ pybind11::int_(i) ];
        res                          = obj.cast< QString >();
    } catch (const std::exception& e) {
        qCritical().noquote() << e.what();
    }
    return res;
}

/**
 * @brief 设置列名
 * @param i
 * @param name
 * @return
 */
bool DAPyDataFrame::columns(std::size_t i, const QString& name)
{
    try {
        pybind11::list obj_columns = attr("columns");
        const size_t s             = obj_columns.size();
        if (i >= s) {
            return false;
        }
        obj_columns[ i ] = pybind11::cast(name);
        // 注意：DAPyObjectWrapper::attr(const char*) 返回 object 值副本而非
        // attribute_accessor，"attr(\"columns\") = xxx" 只改副本指针、不 setattr；
        // 属性写入必须走基类成员 mObject（原生 pybind11 object，attr 返回 accessor）
        object().attr("columns") = obj_columns;
        return true;
    } catch (const std::exception& e) {
        qCritical().noquote() << e.what();
    }
    return false;
}

/**
 * @brief 设置阵列内容
 * @param cols
 * @return
 */
bool DAPyDataFrame::columns(const QList< QString >& cols)
{
    try {
        pybind11::list obj_columns = pybind11::cast(cols);
        // 同上：属性写入必须走 mObject.attr（accessor），wrapper 的 attr() 副本赋值无效
        object().attr("columns") = obj_columns;
        return true;
    } catch (const std::exception& e) {
        qCritical().noquote() << e.what();
    }
    return false;
}

/**
 * @brief DADataFrame::empty property DataFrame.empty
 * @return
 */
bool DAPyDataFrame::empty() const
{
    try {
        pybind11::bool_ obj = attr("empty");
        bool r              = obj.cast< bool >();
        return r;
    } catch (const std::exception& e) {
        qCritical().noquote() << e.what();
    }
    return true;
}

/**
 * @brief DADataFrame::shape property DataFrame.shape(row,column)
 * @return
 */
std::pair< std::size_t, std::size_t > DAPyDataFrame::shape() const
{
    try {
        pybind11::tuple obj = attr("shape");
        std::size_t row     = obj[ 0 ].cast< std::size_t >();
        std::size_t col     = obj[ 1 ].cast< std::size_t >();
        return std::make_pair(row, col);
    } catch (const std::exception& e) {
        qCritical().noquote() << e.what();
    }
    return std::make_pair(0, 0);
}

/**
 * @brief DADataFrame::size property DataFrame.size
 * @return  return the number of rows times number of columns if DataFrame.
 */
std::size_t DAPyDataFrame::size() const
{
    try {
        pybind11::int_ obj = attr("size");
        return obj.cast< std::size_t >();
    } catch (const std::exception& e) {
        qCritical().noquote() << e.what();
    }
    return 0;
}

/**
 * @brief DataFrame.iat Access a single value for a row/column pair by integer position.
 * @param r row
 * @param c column
 * @return 如果没有或超出范围，返回QVariant(),此函数不会做isNone判断
 */
QVariant DAPyDataFrame::iat(std::size_t r, std::size_t c) const
{
    try {
        pybind11::object obj_v = attr("iat")[ pybind11::make_tuple(r, c) ];
        return obj_v.cast< QVariant >();
    } catch (const std::exception& e) {
        qCritical().noquote() << e.what();
    }
    return QVariant();
}

/**
 * @brief DataFrame.iat Access a single value for a row/column pair by integer position.
 * @param r
 * @param c
 * @return
 */
pybind11::object DAPyDataFrame::iatObj(std::size_t r, std::size_t c) const
{
    try {
        return attr("iat")[ pybind11::make_tuple(r, c) ];
    } catch (const std::exception& e) {
        qCritical().noquote() << e.what();
    }
    return pybind11::none();
}

/**
 * @brief DataFrame.iat Access a single value for a row/column pair by integer position.
 * @param r row
 * @param c column
 * @param v 需要设置的参数值，由于类似于 pandas.iat[r,c] = v
 * @return 如果设置成功，返回true
 */
bool DAPyDataFrame::iat(std::size_t r, std::size_t c, const QVariant& v)
{
    try {
        attr("iat")[ pybind11::make_tuple(r, c) ] = DA::PY::toPyObject(v, dtypes(c));
        return true;
    } catch (const std::exception& e) {
        qCritical().noquote() << e.what();
    }
    return false;
}

bool DAPyDataFrame::iat(std::size_t r, std::size_t c, const QVariant& v, const pybind11::dtype& dt)
{
    try {
        attr("iat")[ pybind11::make_tuple(r, c) ] = DA::PY::toPyObject(v, dt);
        return true;
    } catch (const std::exception& e) {
        qCritical().noquote() << e.what();
    }
    return false;
}

bool DAPyDataFrame::iat(std::size_t r, std::size_t c, const pybind11::object& v)
{
    try {
        attr("iat")[ pybind11::make_tuple(r, c) ] = v;
        return true;
    } catch (const std::exception& e) {
        qCritical().noquote() << e.what();
    }
    return false;
}

/**
 * @brief 按行区间批量取数据块
 *
 * 等价于 tuple(zip(*[sub.iloc[:,k].to_numpy() for k in range(colCount)]))。
 * 注意不能用itertuples/values.tolist()：pandas 3.0会把numpy标量转成python原生类型
 * （bool会走caster的PyLong分支变成int、int64变成int），与逐cell的iat()类型不一致；
 * 按列to_numpy()后zip迭代产出numpy标量，经QVariant caster的handle_numpy_object
 * dtype分支转换，与iat()语义严格一致（datetime列为datetime64标量，与iat的Timestamp
 * 经caster同样落到QDateTime）
 * @param start 起始行号（绝对位置）
 * @param count 行数，超出实际行数时由python切片自动截断
 * @return 每个元素为一行的QVariantList，count为0或转换失败返回空列表
 */
QVariantList DAPyDataFrame::rowsToVariantList(std::size_t start, std::size_t count) const
{
    QVariantList res;
    if (count == 0) {
        return res;
    }
    try {
        pybind11::object sub    = attr("iloc")[ pybind11::slice(start, start + count, 1) ];
        pybind11::tuple subShape = sub.attr("shape");
        std::size_t colCount     = subShape[ 1 ].cast< std::size_t >();
        pybind11::tuple colArrays = pybind11::tuple(colCount);
        for (std::size_t k = 0; k < colCount; ++k) {
            colArrays[ k ] = sub.attr("iloc")[ pybind11::make_tuple(pybind11::ellipsis(), k) ].attr("to_numpy")();
        }
        pybind11::object zipFn = pybind11::module::import("builtins").attr("zip");
        pybind11::tuple rows   = pybind11::tuple(zipFn(*colArrays));
        res.reserve(static_cast< int >(rows.size()));
        for (const auto& rowObj : rows) {
            // QList caster只接受python list，tuple行需先转list再cast（迭代产出handle，需借为object）
            pybind11::list rowList(pybind11::reinterpret_borrow< pybind11::object >(rowObj));
            // 必须显式包成QVariant：QList::append(const QList<T>&)重载会把行列表拼接展平
            res.append(QVariant(rowList.cast< QVariantList >()));
        }
    } catch (const std::exception& e) {
        qCritical().noquote() << e.what();
        res.clear();
    }
    return res;
}

/**
 * @brief 按行区间批量取index值
 *
 * 等价于 list(df.index[start:start+count])，单次python调用，
 * 元素经QVariant caster转换。刻意不用to_numpy()：Index迭代产出python原生标量，
 * 与逐元素Index[i]（DAPyIndex::value的取数路径）的语义严格一致
 * @param start 起始行号（绝对位置）
 * @param count 数量，超出时由python切片自动截断
 * @return index值的QVariantList，count为0或转换失败返回空列表
 */
QVariantList DAPyDataFrame::indexToVariantList(std::size_t start, std::size_t count) const
{
    QVariantList res;
    if (count == 0) {
        return res;
    }
    try {
        pybind11::object idx = attr("index")[ pybind11::slice(start, start + count, 1) ];
        pybind11::list lst(idx);
        res = lst.cast< QVariantList >();
    } catch (const std::exception& e) {
        qCritical().noquote() << e.what();
        res.clear();
    }
    return res;
}

DAPySeries DAPyDataFrame::iloc(std::size_t c) const
{
    try {
        pybind11::object obj_series = attr("iloc")[ pybind11::int_(c) ];
        return DAPySeries(obj_series);
    } catch (const std::exception& e) {
        qCritical().noquote() << e.what();
    }
    return DAPySeries();
}

/**
 * @brief 按列号取整列（位置索引）
 *
 * pandas 的 DataFrame.iloc[整数] 是取「行」，取列必须用 iloc[:, c]；
 * 按位置取列还能避开重名列（同名列用 operator[] 会返回 DataFrame 而不是 Series）。
 * @param c 列号（从0开始），越界时由 pandas 抛异常，这里返回无效 Series
 * @return 对应列的 DAPySeries
 */
DAPySeries DAPyDataFrame::columnAt(std::size_t c) const
{
    try {
        pybind11::object obj_series = attr("iloc")[ pybind11::make_tuple(pybind11::ellipsis(), pybind11::int_(c)) ];
        return DAPySeries(obj_series);
    } catch (const std::exception& e) {
        qCritical().noquote() << e.what();
    }
    return DAPySeries();
}

/**
 * @brief DADataFrame::loc
 * @param n
 * @return
 */
DAPySeries DAPyDataFrame::loc(const QString& n) const
{
    try {
        pybind11::object obj = attr("loc")[ pybind11::cast(n) ];
        return DAPySeries(obj);
    } catch (const std::exception& e) {
        qCritical().noquote() << e.what();
    }
    return DAPySeries();
}

/**
 * @brief DataFrame.drop(index=index,axis=axis,inplace=True)
 * @param index
 * @param axis
 * @return
 */
bool DAPyDataFrame::drop(std::size_t index, int axis)
{
    try {
        pybind11::object obj_drop = attr("drop");
        using namespace pybind11::literals;
        obj_drop("index"_a = pybind11::int_(index), "axis"_a = pybind11::int_(axis), "inplace"_a = pybind11::bool_(true));
        return true;
    } catch (const std::exception& e) {
        dealException(e);
    }
    return false;
}

/**
 * @brief DAPyDataFrame::index
 * @return
 */
DAPyIndex DAPyDataFrame::index() const
{
    try {
        return DAPyIndex(attr("index"));
    } catch (const std::exception& e) {
        qCritical().noquote() << e.what();
    }
    return DAPyIndex();
}

/**
 * @brief 获取某一列对应的dtype,等同于pandas.DataFrame.dtypes[c]
 * @param c
 * @return
 * @note 注意，此函数会抛出异常
 */
pybind11::dtype DAPyDataFrame::dtypes(std::size_t c) const
{
    pybind11::object dtype_obj = attr("dtypes").attr("iloc")[ pybind11::int_(c) ];
    pybind11::module np        = pybind11::module::import("numpy");
    if (pybind11::isinstance(dtype_obj, np.attr("dtype"))) {
        return dtype_obj.cast< pybind11::dtype >();
    }
    return np.attr("dtype")("O");
}

/**
 * @brief 获取某一列对应的 dtype 对象，支持 numpy dtype 和 pandas 扩展类型
 * @param c 列索引
 * @return DAPyDType 对象
 */
DAPyDType DAPyDataFrame::dtypeObject(std::size_t c) const
{
    try {
        pybind11::object dtype_obj = attr("dtypes").attr("iloc")[ pybind11::int_(c) ];
        return DAPyDType::fromObject(dtype_obj);
    } catch (const std::exception& e) {
        qCritical().noquote() << e.what();
    }
    return DAPyDType();
}

/**
 * @brief pandas.DataFrame.describe
 * @return
 */
DAPyDataFrame DAPyDataFrame::describe() const
{
    try {
        return attr("describe")();
    } catch (const std::exception& e) {
        qCritical().noquote() << e.what();
    }
    return DAPyDataFrame();
}

/**
 * @brief pandas.DataFrame.head(n)
 * @param n 返回的行数，默认5
 * @return 新的 DataFrame，包含前 n 行
 */
DAPyDataFrame DAPyDataFrame::head(int n) const
{
    try {
        return DAPyDataFrame(attr("head")(n));
    } catch (const std::exception& e) {
        qCritical().noquote() << e.what();
    }
    return DAPyDataFrame();
}

/**
 * @brief pandas.DataFrame.query(expr)
 * @param expr pandas query 表达式，如 "col > 100"
 * @return 满足条件的行组成的新 DataFrame
 */
DAPyDataFrame DAPyDataFrame::query(const QString& expr) const
{
    try {
        // pandas 的 DataFrame.query/eval 内部用 sys._getframe(level) 取调用者
        // 栈帧来解析 @local_var 引用；从 C++ 绑定裸调 df.query 时，query 的
        // 调用者不在 Python 栈中，_getframe 会抛 "call stack is not deep enough"。
        // 用一个 Python lambda 包一层调用，使 df.query 的调用者变成该 lambda 帧，
        // 问题从根上消除（与 DAPyScriptsDataFrame::queryDatas 调 da_query_datas 思路一致）。
        auto wrapper = pybind11::eval("(lambda df, expr: df.query(expr))");
        return DAPyDataFrame(wrapper(object(), expr.toStdString()));
    } catch (const std::exception& e) {
        qCritical().noquote() << e.what();
    }
    return DAPyDataFrame();
}

/**
 * @brief pandas.DataFrame.isnull()
 * @return 与原 DataFrame 形状相同的布尔 DataFrame，True 表示缺失值
 */
DAPyDataFrame DAPyDataFrame::isNull() const
{
    try {
        return DAPyDataFrame(attr("isnull")());
    } catch (const std::exception& e) {
        qCritical().noquote() << e.what();
    }
    return DAPyDataFrame();
}

/**
 * @brief 转换为csv
 * @param path
 * @param args
 */
bool DAPyDataFrame::to_csv(const QString& path, const QVariantHash& args) const noexcept
{
    try {
        pybind11::object obj_to_csv = attr("to_csv");
        pybind11::dict dictargs     = pybind11::cast(args);
        obj_to_csv(pybind11::cast(path), **dictargs);
    } catch (const std::exception& e) {
        qCritical().noquote() << e.what();
        return false;
    }
    return true;
}

/**
 * @brief 转换为excel
 * @param path
 * @param args
 */
bool DAPyDataFrame::to_excel(const QString& path, const QVariantHash& args) const noexcept
{
    try {
        pybind11::object obj_to_excel = attr("to_excel");
        pybind11::dict dictargs       = pybind11::cast(args);
        obj_to_excel(pybind11::cast(path), **dictargs);
    } catch (const std::exception& e) {
        qCritical().noquote() << e.what();
        return false;
    }
    return true;
}

/**
 * @brief 转换为pickle
 * @param path
 * @param args
 */
bool DAPyDataFrame::to_pickle(const QString& path, const QVariantHash& args) const noexcept
{
    try {
        pybind11::object obj_to_pickle = attr("to_pickle");
        pybind11::dict dictargs        = pybind11::cast(args);
        obj_to_pickle(pybind11::cast(path), **dictargs);
    } catch (const std::exception& e) {
        qCritical().noquote() << e.what();
        return false;
    }
    return true;
}

/**
 * @brief 转换为parquet
 * @param path
 * @param args
 */
bool DAPyDataFrame::to_parquet(const QString& path, const QVariantHash& args) const noexcept
{
    try {
        pybind11::object obj_to_parquet = attr("to_parquet");
        pybind11::dict dictargs         = pybind11::cast(args);
        obj_to_parquet(pybind11::cast(path), **dictargs);
    } catch (const std::exception& e) {
        qCritical().noquote() << e.what();
        return false;
    }
    return true;
}

/**
 * @brief 设置索引
 * @param colName
 * @param isDrop
 * @return
 */
bool DAPyDataFrame::setIndex(const QString& colName, bool isDrop) noexcept
{
    try {
        pybind11::object obj_set_index = attr("set_index");
        obj_set_index(colName.toStdString(), pybind11::arg("inplace") = true, pybind11::arg("drop") = isDrop);
    } catch (const std::exception& e) {
        qCritical().noquote() << e.what();
        return false;
    }
    return true;
}

/**
 * @brief 检查对象是否为有效的DataFrame，无效则置为None
 */
void DAPyDataFrame::checkObjectValid()
{
    if (!isDataFrame(object())) {
        object() = pybind11::none();
    }
}

/**
 * @brief 打印为字符串
 * @param maxrow
 * @return
 */
QString DAPyDataFrame::toString(std::size_t maxrow) const
{
    if (isNone()) {
        return QString();
    }
    std::pair< std::size_t, std::size_t > sh = shape();

    std::size_t printRowCnt = sh.first + 3;
    QList< QList< QString > > strlist;  // std::vector<列字符>
    QList< QString > headers = columns();
    for (int c = 0; c < sh.second; ++c) {
        // 先获取名字和类型名称
        strlist.push_back({ "----", headers[ c ], "----" });
    }
    if (sh.first > maxrow) {
        // 说明需要截断
        int showrowCnt = (int)maxrow / 2;
        for (int c = 0; c < sh.second; ++c) {
            // 头部内容推入：一次 Python 调用获取整列
            pybind11::tuple head_idx = pybind11::make_tuple(
                pybind11::slice(0, showrowCnt, 1), c);
            pybind11::object head_col = attr("iloc")[ head_idx ];
            pybind11::list head_vals  = head_col.attr("tolist")();
            for (auto item : head_vals) {
                strlist[ c ].push_back(item.cast< QVariant >().toString());
            }
            strlist[ c ].push_back("...");
            // 尾部内容推入：一次 Python 调用获取整列
            pybind11::tuple tail_idx = pybind11::make_tuple(
                pybind11::slice((int)sh.first - showrowCnt, (int)sh.first, 1), c);
            pybind11::object tail_col = attr("iloc")[ tail_idx ];
            pybind11::list tail_vals  = tail_col.attr("tolist")();
            for (auto item : tail_vals) {
                strlist[ c ].push_back(item.cast< QVariant >().toString());
            }
        }
    } else {
        // 全部推入：按列批量获取
        for (int c = 0; c < sh.second; ++c) {
            pybind11::tuple idx = pybind11::make_tuple(
                pybind11::slice(0, (int)sh.first, 1), c);
            pybind11::object col      = attr("iloc")[ idx ];
            pybind11::list vals       = col.attr("tolist")();
            for (auto item : vals) {
                strlist[ c ].push_back(item.cast< QVariant >().toString());
            }
        }
    }
    // 确定字符串最大长度，并对字符串的长度进行匹配
    for (int ci = 0; ci < strlist.size(); ++ci) {
        QList< QString >& vecColStr = strlist[ ci ];
        int s = 0;
        for (int si = 0; si < vecColStr.size(); ++si) {
            if (vecColStr[ si ].size() > s) {
                s = vecColStr[ si ].size();
            }
        }
        for (int i = 0; i < vecColStr.size(); ++i) {
            if (0 == i || 3 == i) {
                vecColStr[ i ].fill('-', s);
            }
            vecColStr[ i ] = vecColStr[ i ].leftJustified(s);
        }
        printRowCnt = vecColStr.size();
    }
    // 拼接为完整的字符串
    QString res;
    for (int r = 0; r < printRowCnt; ++r) {
        // 逐行打印
        res += "| ";
        for (const QList< QString >& vecColStr : std::as_const(strlist)) {
            res += vecColStr[ r ] + " | ";
        }
        res += "\n";
    }
    return res;
}

/**
 * @brief 判断对象是否为pandas.DataFrame实例
 * @param obj 要判断的对象
 * @return 如果是DataFrame返回true
 */
bool DAPyDataFrame::isDataFrame(const pybind11::object& obj)
{
    return DAPyModulePandas::getInstance().isInstanceDataFrame(obj);
}

/**
 * @brief 从csv文件读取数据
 * @param path csv文件路径
 * @param args 读取参数
 * @param why 失败原因输出
 * @return 读取成功返回true
 */
bool DAPyDataFrame::read_csv(const QString& path, const QVariantHash args, QString* why)
{
    DAPyDataFrame df = DAPyModulePandas::getInstance().read_csv(path, args);
    if (!df.isNone()) {
        *this = std::move(df);
        return true;
    } else {
        if (why) {
            *why = DAPyModulePandas::getInstance().getLastErrorString();
        }
    }
    return false;
}

/**
 * @brief 通过此操作符可直接进行true/false的判断
 * @code
 *  DADataFrame df = DAPandas::getInstance().read_csv(
 *               QStringLiteral("F:/work/[07]数据挖掘/挖掘结果汇总/不同气候带不同月份发生时间.csv"));
 *   if (!df) {
 *       qDebug().noquote() << DAPandas::getInstance().getLastErrorString();
 *   }
 * @endcode
 */
// DAPyDataFrame::operator bool() const
//{
//    return !isNone();
//}

/**
 * @brief QDebug输出流操作符
 * @param dbg QDebug对象
 * @param df DAPyDataFrame对象
 * @return 返回QDebug对象
 */
QDebug operator<<(QDebug dbg, const DAPyDataFrame& df)
{
    QDebugStateSaver saver(dbg);
    dbg.noquote() << df.toString();
    return (dbg);
}
