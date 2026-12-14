#include "DARibbonAreaInterface.h"
#include <QAction>
#include <QDebug>
#include "DAUiObjectNames.h"
#include <SARibbonWidgets/SARibbonMainWindow.h>
#include <SARibbonWidgets/SARibbonCategory.h>
#include <SARibbonWidgets/SARibbonBar.h>
#include <SARibbonWidgets/SARibbonPanel.h>
#include <SARibbonWidgets/SARibbonContextCategory.h>
#include <SARibbonWidgets/SARibbonGallery.h>
#include <SARibbonWidgets/SARibbonGalleryGroup.h>
namespace DA
{
namespace
{
/**
 * @brief 在工具箱 gallery 里按标题查找已有分组（找不到返回nullptr）
 * @note 分组都挂在 gallery 的弹出视口上，视口随首个分组创建而建立
 */
SARibbonGalleryGroup* daFindToolboxGroup(SARibbonGallery* gallery, const QString& title)
{
    if (nullptr == gallery) {
        return nullptr;
    }
    SARibbonGalleryViewport* viewport = gallery->getPopupViewPort();
    if (nullptr == viewport) {
        return nullptr;
    }
    const QList< SARibbonGalleryGroup* > groups = viewport->galleryGroupList();
    for (SARibbonGalleryGroup* g : groups) {
        if (g && g->groupTitle() == title) {
            return g;
        }
    }
    return nullptr;
}
}  // namespace

class DARibbonAreaInterface::PrivateData
{
    DA_DECLARE_PUBLIC(DARibbonAreaInterface)
public:
    PrivateData(DARibbonAreaInterface* p);

public:
    DAUIInterface* mUiInterface { nullptr };  // 不调用父类的parent，这样是为了不进行qobject_cast，加快效率
};

//===================================================
// DAAppRibbonAreaInterfacePrivate
//===================================================
DARibbonAreaInterface::PrivateData::PrivateData(DARibbonAreaInterface* p) : q_ptr(p)
{
}

/**
 * @brief 构造函数，必须在主窗口之后构造
 * @note 此接口的生命周期跟随SARibbonMainWindow，DAAppRibbonAreaInterface将作为SARibbonMainWindow的子对象
 * @param mainwindow
 */
DARibbonAreaInterface::DARibbonAreaInterface(DAUIInterface* u) : DAUIExtendInterface(u), DA_PIMPL_CONSTRUCT
{
    d_ptr->mUiInterface = u;
}

DARibbonAreaInterface::~DARibbonAreaInterface()
{
}

/**
 * @brief 获取ribbonbar
 * @return
 */
SARibbonBar* DARibbonAreaInterface::ribbonBar() const
{
    return (d_ptr->mUiInterface->mainWindow()->ribbonBar());
}

/**
 * @brief 获取所有标签
 * @return
 */
QList< SARibbonCategory* > DARibbonAreaInterface::getCategories() const
{
    return (d_ptr->mUiInterface->mainWindow()->ribbonBar()->categoryPages());
}

/**
 * @brief 通过obj-name获取Category
 * @note 运行复杂度为O(n)，转发SARibbonBar::categoryByObjectName
 * @param objname
 * @return 如果没找到，会返回nullptr
 */
SARibbonCategory* DARibbonAreaInterface::getCategoryByObjectName(const QString& objname) const
{
    SARibbonCategory* c = ribbonBar()->categoryByObjectName(objname);
    if (nullptr == c) {
        qWarning() << "DARibbonAreaInterface::getCategoryByObjectName: no category named" << objname;
    }
    return c;
}

/**
 * @brief 通过obj-name获取pannel(O(n))
 * @note 遍历所有category，每层转发SARibbonCategory::panelByObjectName
 * @param objname
 * @return 如果没找到，会返回nullptr
 */
SARibbonPanel* DARibbonAreaInterface::getPanelByObjectName(const QString& objname) const
{
    QList< SARibbonCategory* > categorys = getCategories();
    for (SARibbonCategory* category : std::as_const(categorys)) {
        if (category) {
            if (SARibbonPanel* pannel = category->panelByObjectName(objname)) {
                return pannel;
            }
        }
    }
    qWarning() << "DARibbonAreaInterface::getPanelByObjectName: no panel named" << objname;
    return nullptr;
}

/**
 * @brief 通过obj-name隐藏固定标签
 * @param objname
 * @return 找不到对应标签返回false
 */
bool DARibbonAreaInterface::hideCategory(const QString& objname)
{
    SARibbonCategory* c = ribbonBar()->categoryByObjectName(objname);
    if (nullptr == c) {
        qWarning() << "DARibbonAreaInterface::hideCategory: no category named" << objname;
        return false;
    }
    ribbonBar()->hideCategory(c);
    return true;
}

/**
 * @brief 通过obj-name显示被隐藏的标签
 * @param objname
 * @return 找不到对应标签返回false
 */
bool DARibbonAreaInterface::showCategory(const QString& objname)
{
    SARibbonCategory* c = ribbonBar()->categoryByObjectName(objname);
    if (nullptr == c) {
        qWarning() << "DARibbonAreaInterface::showCategory: no category named" << objname;
        return false;
    }
    ribbonBar()->showCategory(c);
    return true;
}

/**
 * @brief 通过obj-name隐藏上下文标签
 * @param objname 上下文标签的objectname，如da-ribbon-contextcategory-workflow
 * @return 找不到对应上下文标签返回false
 */
bool DARibbonAreaInterface::hideContextCategory(const QString& objname)
{
    QList< SARibbonContextCategory* > ctxs = ribbonBar()->contextCategoryList();
    for (SARibbonContextCategory* ctx : std::as_const(ctxs)) {
        if (ctx && ctx->objectName() == objname) {
            ribbonBar()->hideContextCategory(ctx);
            return true;
        }
    }
    qWarning() << "DARibbonAreaInterface::hideContextCategory: no context category named" << objname;
    return false;
}

/**
 * @brief 通过obj-name显示上下文标签
 * @param objname 上下文标签的objectname，如da-ribbon-contextcategory-workflow
 * @return 找不到对应上下文标签返回false
 */
bool DARibbonAreaInterface::showContextCategory(const QString& objname)
{
    QList< SARibbonContextCategory* > ctxs = ribbonBar()->contextCategoryList();
    for (SARibbonContextCategory* ctx : std::as_const(ctxs)) {
        if (ctx && ctx->objectName() == objname) {
            ribbonBar()->showContextCategory(ctx);
            return true;
        }
    }
    qWarning() << "DARibbonAreaInterface::showContextCategory: no context category named" << objname;
    return false;
}

/**
 * @brief 通过obj-name隐藏pannel
 * @param objname
 * @return 找不到对应pannel返回false
 */
bool DARibbonAreaInterface::hidePanel(const QString& objname)
{
    SARibbonPanel* p = getPanelByObjectName(objname);
    if (nullptr == p) {
        return false;
    }
    p->setVisible(false);
    return true;
}

/**
 * @brief 通过obj-name显示pannel
 * @param objname
 * @return 找不到对应pannel返回false
 */
bool DARibbonAreaInterface::showPanel(const QString& objname)
{
    SARibbonPanel* p = getPanelByObjectName(objname);
    if (nullptr == p) {
        return false;
    }
    p->setVisible(true);
    return true;
}

/**
 * @brief 获取开始标签页的工具箱 gallery
 *
 * 直接按 objectName 逐层查找（不走 getPanelByObjectName，避免工具箱未构建时打出告警）。
 * @return 工具箱 gallery；主程序未构建工具箱时返回 nullptr
 */
SARibbonGallery* DARibbonAreaInterface::getToolboxGallery() const
{
    SARibbonBar* ribbon = ribbonBar();
    if (nullptr == ribbon) {
        return nullptr;
    }
    SARibbonCategory* startCategory = ribbon->categoryByObjectName(QString::fromUtf8(UiNames::Ribbon::StartCategory));
    if (nullptr == startCategory) {
        return nullptr;
    }
    SARibbonPanel* toolboxPanel =
        startCategory->panelByObjectName(QString::fromUtf8(UiNames::Ribbon::StartToolboxPanel));
    if (nullptr == toolboxPanel) {
        return nullptr;
    }
    return toolboxPanel->findChild< SARibbonGallery* >();
}

/**
 * @brief 往工具箱 gallery 的指定分组追加一个动作
 *
 * 插件按业务给分组起名（如「数据分析」），同名的动作归入同一组；分组不存在时自动创建，
 * 并统一使用「图标 + 自动换行文字」样式，保证各插件注入的工具外观一致。
 * @param groupTitle 分组标题，空串归入默认分组
 * @param action 待加入的动作（所有权归调用方）
 * @return 动作所属的分组；工具箱不可用或动作为空时返回 nullptr
 */
SARibbonGalleryGroup* DARibbonAreaInterface::addToolboxAction(const QString& groupTitle, QAction* action)
{
    if (nullptr == action) {
        return nullptr;
    }
    SARibbonGallery* gallery = getToolboxGallery();
    if (nullptr == gallery) {
        qWarning() << "DARibbonAreaInterface::addToolboxAction: toolbox gallery is unavailable";
        return nullptr;
    }
    const QString title = groupTitle.isEmpty() ? tr("Tools") : groupTitle;  // cn:工具
    SARibbonGalleryGroup* group = daFindToolboxGroup(gallery, title);
    if (nullptr == group) {
        group = gallery->addGalleryGroup();
        if (nullptr == group) {
            qWarning() << "DARibbonAreaInterface::addToolboxAction: create gallery group failed";
            return nullptr;
        }
        group->setGalleryGroupStyle(SARibbonGalleryGroup::IconWithWordWrapText);
        group->setGridMinimumWidth(80);
        group->setGroupTitle(title);
    }
    group->addActionItem(action);
    return group;
}

/**
 * @brief 从工具箱 gallery 摘掉一个动作
 *
 * 热卸载插件时必须在销毁动作之前调用，否则 gallery 的条目会留下悬空的动作指针。
 * 分组本身保留（归主程序所有），摘空后只是该组没有条目。
 * @param action 待摘除的动作
 * @return 至少命中一个条目返回 true
 */
bool DARibbonAreaInterface::removeToolboxAction(QAction* action)
{
    if (nullptr == action) {
        return false;
    }
    SARibbonGallery* gallery = getToolboxGallery();
    if (nullptr == gallery) {
        return false;
    }
    SARibbonGalleryViewport* viewport = gallery->getPopupViewPort();
    if (nullptr == viewport) {
        return false;
    }
    bool removed                                = false;
    const QList< SARibbonGalleryGroup* > groups = viewport->galleryGroupList();
    for (SARibbonGalleryGroup* g : groups) {
        if (g && g->removeActionItem(action)) {
            removed = true;
        }
    }
    return removed;
}

}  // namespace DA
