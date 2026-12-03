#ifndef DARIBBONAREAINTERFACE_H
#define DARIBBONAREAINTERFACE_H
#include "DAInterfaceAPI.h"
#include "DAGlobals.h"
#include "DAUIInterface.h"
#include "DAUIExtendInterface.h"
class SARibbonMainWindow;
class SARibbonBar;
class SARibbonCategory;
class SARibbonPanel;
class SARibbonGallery;
class SARibbonGalleryGroup;
class QAction;
namespace DA
{
class DACoreInterface;

/**
 * @brief 这个接口管理了AppRibbon区域的相关操作
 *
 * 通过这个接口能改变总体的显示
 * 在da中固定的标签有固定的objectname，契约统一定义在 @ref DAUiObjectNames.h（单一事实来源）
 * 插件获取标签可以通过objectname判断是否是对应的内容，如主页标签的objectname=da-ribbon-category-main
 * 插件可以通过获取到的SARibbonCategory*指针，的objectName函数进行判断哪个是主页标签
 */
class DAINTERFACE_API DARibbonAreaInterface : public DAUIExtendInterface
{
    Q_OBJECT
    DA_DECLARE_PRIVATE(DARibbonAreaInterface)
public:
    DARibbonAreaInterface(DAUIInterface* u);
    virtual ~DARibbonAreaInterface() override;

public:
    // 针对ribbon的操作
    SARibbonBar* ribbonBar() const;

    // 获取所有的标签
    QList< SARibbonCategory* > getCategories() const;

    // 通过obj-name获取Category(O(n))
    SARibbonCategory* getCategoryByObjectName(const QString& objname) const;

    // 通过obj-name获取pannel(O(n))
    SARibbonPanel* getPanelByObjectName(const QString& objname) const;

    // 通过obj-name隐藏固定标签，成功返回true，找不到对应标签返回false
    bool hideCategory(const QString& objname);

    // 通过obj-name显示被隐藏的标签，成功返回true，找不到对应标签返回false
    bool showCategory(const QString& objname);

    // 通过obj-name隐藏上下文标签，成功返回true，找不到对应标签返回false
    bool hideContextCategory(const QString& objname);

    // 通过obj-name显示上下文标签，成功返回true，找不到对应标签返回false
    bool showContextCategory(const QString& objname);

    // 通过obj-name隐藏pannel，成功返回true，找不到对应pannel返回false
    bool hidePanel(const QString& objname);

    // 通过obj-name显示pannel，成功返回true，找不到对应pannel返回false
    bool showPanel(const QString& objname);

    //===================================================
    // 工具箱（开始标签页的 gallery）
    //
    // 开始标签页有一个内嵌 gallery 的「工具箱」panel，主程序不在其中预置按钮，全部工具由
    // 插件通过下面的接口注入。gallery 支持分组：同一个分组标题下的动作归为一组，gallery
    // 内联显示当前分组，点右侧「更多」按组展开全部工具。
    //===================================================
    // 获取工具箱 gallery（未构建时返回 nullptr）
    SARibbonGallery* getToolboxGallery() const;

    // 往工具箱 gallery 的指定分组追加一个动作：分组不存在则自动创建
    // @param groupTitle 分组标题（插件自定义，如「数据分析」；空串归入默认分组）
    // @param action 要加入的动作，所有权仍归调用方（插件 finalize 前自行摘除并销毁）
    // @return 动作所属的分组；工具箱不可用或动作为空时返回 nullptr
    SARibbonGalleryGroup* addToolboxAction(const QString& groupTitle, QAction* action);

    // 从工具箱 gallery 摘掉一个动作（含其所在分组内的条目，分组仍保留）
    // @param action 待摘除的动作
    // @return 至少命中一个条目返回 true
    bool removeToolboxAction(QAction* action);
};
}  // namespace DA
#endif  // DARIBBONAREAINTERFACE_H
