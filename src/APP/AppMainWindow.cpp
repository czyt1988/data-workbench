#include "AppMainWindow.h"
// Qt 相关
#include <QMessageBox>
#include <QDir>
#include <QDomDocument>
#include <QDomElement>
#include <QDebug>
#include <QVector>
#include <QDataStream>
#include <QCloseEvent>
#include <QFile>
#include <QBuffer>
#include <QSplashScreen>
#include <QApplication>
#include <QTimer>
//
#include <SARibbonWidgets/SARibbonBar.h>
// 插件相关
#include "DAAppPluginManager.h"
#include "DAAbstractPlugin.h"
#include "DAAbstractNodePlugin.h"
#include "DAAgentInterface.h"
// 界面相关
#include "DAAppController.h"
#include "DAAppCore.h"
#include "DAAppUI.h"
#include "DAAppDockingArea.h"
// ADS：关闭时清理浮动停靠窗口需要遍历 floatingWidgets()
#include "DockManager.h"
#include "FloatingDockContainer.h"
#include "Ribbon/DAAppRibbonArea.h"
#include "DAAppWorkFlowOperateWidget.h"
#include "DAAppProject.h"
// 对话框

// 节点相关
#include "DAPyNodeFactory.h"

//
#include "DAGraphicsItemFactory.h"
#include "Workflow/DAPyWorkFlowNodeListWidget.h"
#include "Workflow/DAPyWorkFlowOperateWidget.h"
//
#include "DAAppSettingDialog.h"
#include "SettingPages/DAAppConfig.h"
#include "DAAppProjectActionPolicy.h"
#include "DAAppWindowStateSerializer.h"
#include "DAAppLayoutManager.h"
#include "DALogCategory.h"
#include "DAShortcutManager.h"
#include "DAAppShortcutSetup.h"
#include "DAAppConfigApplier.h"
// Qt-Advanced-Docking-System
#include "DockManager.h"

namespace DA
{

//===================================================
// AppMainWindow
//===================================================
AppMainWindow::AppMainWindow(DAAppConfig* config, QWidget* parent)
    : SARibbonMainWindow(parent), mConfig(config)
{
    Q_CHECK_PTR(mConfig);
    // 查找活动的启动画面并更新消息的辅助函数
    auto updateSplash = [](const QString& msg) {
        const QWidgetList widgets = QApplication::topLevelWidgets();
        for (QWidget* w : widgets) {
            QSplashScreen* sp = qobject_cast< QSplashScreen* >(w);
            if (sp && sp->isVisible()) {
                sp->showMessage(msg, Qt::AlignBottom | Qt::AlignHCenter, Qt::white);
                QApplication::processEvents();
                return;
            }
        }
    };

    // 标签可高亮
    ads::CDockManager::setConfigFlag(ads::CDockManager::FocusHighlighting, true);
    // 让dock可以最小化到一个标签
    ads::CDockManager::setAutoHideConfigFlags({ ads::CDockManager::DefaultAutoHideConfig });
    // 建立ribbonArea，此函数的构造函数会生成界面
    QIcon icon(QStringLiteral(":/app/bright/Icon/icon.svg"));
    setWindowIcon(icon);
    updateSplash(tr("Initializing core interface..."));  // cn:正在初始化核心接口...
    DAAppCore& core = DAAppCore::getInstance();
    // 创建界面
    updateSplash(tr("Creating user interface..."));  // cn:正在创建用户界面...
    core.createUi(this);
    mCore     = &core;
    mUI       = qobject_cast< DAAppUI* >(core.getUiInterface());
    mDockArea = mUI->getAppDockingArea();
    // 创建controller
    mController = new DAAppController(this);
    (*mController)
        .setAppMainWindow(this)                       // app
        .setAppCore(&core)                            // core
        .setAppActions(mUI->getAppActions())          // action
        .setAppCommand(mUI->getAppCmd())              // cmd
        .setAppDataManager(core.getAppDatas())        // data
        .setAppDockingArea(mUI->getAppDockingArea())  // dock
        .setAppRibbonArea(mUI->getAppRibbonArea())    // ribbon
        ;
    mController->setConfig(mConfig);
    mController->initialize();
    ribbonBar()->setContentsMargins(3, 0, 3, 0);
    // 快照前先应用 CompactTwoRow 样式（无状态文件时的实际样式），
    // 保证「恢复默认布局」还原的就是首次启动的观感（R11 二选一方案：样式提前）
    ribbonBar()->setRibbonStyle(SARibbonBar::RibbonStyleCompactTwoRow);
    // 抓取默认布局快照：dock 已建好、未加载用户状态、早于插件加载
    mDefaultUIStateSnapshot = saveUIState();
    // 布局方案管理器（预置 Default=启动快照 / Focus Analysis=隐藏侧栏；自定义读磁盘）
    mLayoutManager = new DAAppLayoutManager(this, this);
    mLayoutManager->initialize(mDefaultUIStateSnapshot);
    // 界面状态的加载要在init之前，因为inti的插件会改变界面，如果在之后就永远改变不了界面了
    bool hasUIStateFile = isHaveStateSettingFile();
    if (hasUIStateFile) {
        restoreUIState();
        daInfo.noquote() << tr("Restore UI state");  // cn:加载界面状态信息
    }
    // 首次调用此函数会加载插件，可放置在main函数中调用
    updateSplash(tr("Loading plugins..."));  // cn:正在加载插件...
    init();
    updateSplash(tr("Preparing interface..."));  // cn:正在准备界面...
    retranslateUi();
    setContentsMargins(3, 0, 3, 1);
    if (!hasUIStateFile) {
        showMaximized();
    }
}

AppMainWindow::~AppMainWindow()
{
    // 顺序要求：先卸载插件，再销毁 dockManager。
    // 插件的 finalize() 会操作自己创建的停靠窗口（CDockWidget，例如信号分析插件的
    // 「Peaks」与页面窗口）：这些 dock 都在 dockManager 的子对象树里，dockManager 一旦
    // 销毁就会连带销毁它们，插件里保存的裸指针随即悬空。历史实现把 dockManager 的
    // deleteLater() 放在 closeEvent 里，Qt 会在 app.exec() 返回前处理该 DeferredDelete，
    // 导致这里的 unloadAllPlugins() 访问已销毁的 CDockWidget（关闭程序时崩溃）。
    if (mPluginMgr) {
        mPluginMgr->unloadAllPlugins();
    }
    // 插件全部卸载后再销毁 dockManager，确保其子对象树里已没有插件仍在使用的对象。
    // 此处事件循环已经结束，deleteLater() 不会被处理，必须直接 delete。
    if (mDockArea) {
        if (ads::CDockManager* dockManager = mDockArea->dockManager()) {
            delete dockManager;
        }
    }
}

void AppMainWindow::retranslateUi()
{
    // [*]为改变标记占位符
    mController->updateWindowTitle();
    mUI->retranslateUi();
    // 遍历已加载插件，触发插件自身的重译（插件重写 DAAbstractPlugin::retranslate）
    if (mPluginMgr) {
        const QList< DAPluginOption > opts = mPluginMgr->getPluginOptions();
        for (const DAPluginOption& o : opts) {
            if (DAAbstractPlugin* p = o.plugin()) {
                p->retranslate();
            }
        }
    }
}

void AppMainWindow::changeEvent(QEvent* e)
{
    QWidget::changeEvent(e);
    switch (e->type()) {
    case QEvent::LanguageChange:
        qDebug() << QString("LanguageChange");  // cn:语言变更
        retranslateUi();
        break;

    default:
        break;
    }
}

/**
 * @brief 程序关闭事件
 * @param event
 */
void AppMainWindow::closeEvent(QCloseEvent* e)
{
    // 停止 agent 子进程，确保在 Python 解释器关闭前 agent 已干净退出
    if (mCore && mCore->getAgentInterface()) {
        mCore->getAgentInterface()->shutdown();
    }
    // 退出时持久化应用配置（保证非设置对话框触发的改动也能保存）
    if (mConfig) {
        mConfig->save();
    }
    DAAppCloseAction closeAction = DAAppCloseAction::CloseDirectly;
    if (mController->isDirty()) {
        // 是否保存
        auto btn    = QMessageBox::question(this,
                                            tr("Question"),                          // cn:疑问
                                            tr("Do you need to save the project?"),  // cn:是否需要保存工程？
                                            QMessageBox::StandardButton::Save | QMessageBox::StandardButton::Discard
                                                | QMessageBox::StandardButton::Cancel,
                                            QMessageBox::StandardButton::Save);
        closeAction = resolveAppCloseAction(true, toAppSavePromptChoice(btn));
    }
    if (DAAppCloseAction::CancelClosing == closeAction) {
        e->ignore();
        return;
    }
    if (DAAppCloseAction::SaveThenClose == closeAction) {
        if (!mController->save()) {
            e->ignore();
            return;
        }
    }
    QString uistateFile = getUIStateSettingFilePath();
    if (mIsSaveUIStateOnClose) {
        QFile file(uistateFile);
        if (file.open(QIODevice::WriteOnly | QIODevice::Truncate)) {
            QDataStream st(&file);
            st << saveUIState();
            qDebug() << QString("Successfully saved UI state to %1").arg(uistateFile);  // cn:成功保存界面状态到%1
        } else {
            qDebug() << QString("Cannot open %1, because: %2").arg(uistateFile, file.errorString());  // cn:无法打开%1，原因：%2
        }
    } else {
        // 不保存要删除
        if (QFile::exists(uistateFile)) {
            if (!QFile::remove(uistateFile)) {
                qDebug() << QString("Cannot remove %1").arg(uistateFile);  // cn:无法删除%1
            }
        }
    }
    // 关闭所有浮动停靠窗口：它们是 dockManager 的独立顶层窗口，会阻止 QApplication 的
    // lastWindowClosed -> quit（主窗口关闭后应用不退出，表现为卡在退出阶段）。
    // 这里用 hide() 而不是 close()：close() 会把容器里的 dock 都置为「已关闭」，
    // 改变插件 finalize() 读到的窗口显隐状态（例如信号分析的 peakDockVisible 偏好）。
    // 注意：dockManager 本体的销毁不在这里做——它必须等 ~AppMainWindow 里插件全部
    // unloadAllPlugins() 之后再销毁（顺序原因见析构函数注释）。
    if (mDockArea) {
        if (ads::CDockManager* dockManager = mDockArea->dockManager()) {
            const QList< ads::CFloatingDockContainer* > floatings = dockManager->floatingWidgets();
            for (ads::CFloatingDockContainer* floating : floatings) {
                if (floating) {
                    floating->hide();
                }
            }
        }
    }
    SARibbonMainWindow::closeEvent(e);
}

void AppMainWindow::init()
{
    // 初始化图元工厂
    DAGraphicsItemFactory::initialization();
    // 先初始化插件
    initPlugins();
    // 初始化工作流的节点
    initWorkflowNodes();
    // 应用所有配置（配置对象由 main() 创建并已加载）
    applyAllAppSettings(*mConfig, mCore);
    // 分节变更后立即热应用（设置页写回、控制器写回都会触发）
    connect(mConfig, &DAAppConfig::sectionChanged, this, [this](DAAppConfig::Section section) {
        applyAppSettings(*mConfig, mCore, section);
    });
    // 快捷键：注册主界面与工作流编辑器的命令，加载用户自定义（shortcuts.json）并立即应用
    DAShortcutManager* shortcutMgr = mCore->getShortcutManager();
    if (shortcutMgr) {
        const int cmdCount = setupAppShortcutCommands(shortcutMgr,
                                                      mCore->getAppUi()->getAppActions(),
                                                      mDockArea ? mDockArea->getWorkFlowOperateWidget() : nullptr);
        shortcutMgr->load();
        shortcutMgr->applyAll();
        qDebug() << "shortcut commands registered:" << cmdCount;
    }
    // 给project接口设置插件管理器
    mCore->getAppProject()->setPluginMgr(mPluginMgr);
    // 插件加载后推送模型选择 + 预启动 agent——此处所有插件工具已注册，
    // prestartAgent 的 init 消息将携带完整工具列表。仍用 singleShot(0) 延迟到
    // 事件循环，确保 Dock 已就绪接收信号（此前 DAAppController::initialize() 中
    // 的 singleShot(0) 会被 updateSplash 的 processEvents() 提前触发，导致
    // init 消息在 initPlugins 之前发出、工具列表为空）。
    QTimer::singleShot(0, this, [this]() {
        mController->postPluginInit();
    });
}

void AppMainWindow::initPlugins()
{
    mPluginMgr      = new DAAppPluginManager(this);
    DAAppCore& core = DAAppCore::getInstance();
    mPluginMgr->loadAllPlugins(&core);
    // 加载完成后，把DAAppPluginManager赋值给DAAppWorkFlowOperateWidget
    DAAppWorkFlowOperateWidget* appWFO = qobject_cast< DAAppWorkFlowOperateWidget* >(mDockArea->getWorkFlowOperateWidget());
    if (appWFO) {
        appWFO->setPluginManager(mPluginMgr);
    }
    // 插件热插拔后节点元数据变化，重建节点工具箱列表（收藏保留）
    connect(mPluginMgr, &DAAppPluginManager::nodeMetaDatasChanged, this, [this]() {
        if (mDockArea) {
            mDockArea->getWorkflowNodeListWidget()->updateItems(mPluginMgr->getAllNodeMetaDatas());
        }
    });
}

void AppMainWindow::initWorkflowNodes()
{
    // 提取所有的元数据
    QList< DAPyNodeMetaData > nodeMetaDatas = mPluginMgr->getAllNodeMetaDatas();
    // 把数据写入toolbox
    mDockArea->getWorkflowNodeListWidget()->addItems(nodeMetaDatas);
    // 此时才创建第一个workflow，这个workflow创建时，插件已经加载好
    mDockArea->getWorkFlowOperateWidget()->appendWorkflow(tr("Untitled"));  // cn:未命名

    // 执行一些必要的回调
    QList< DAAbstractNodePlugin* > nodeplugins = mPluginMgr->getNodePlugins();
    for (DAAbstractNodePlugin* plugin : std::as_const(nodeplugins)) {
        plugin->afterLoadedNodes();
    }
}

void AppMainWindow::onWorkflowFinished(bool success)
{
    if (success) {
        QMessageBox::information(this, tr("Information"), tr("Topology execution completed"));  // cn:信息,cn:拓扑执行完成
    } else {
        QMessageBox::critical(this, tr("Information"), tr("Topology execution failed"));  // cn:信息,cn:拓扑执行失败
    }
}

void AppMainWindow::onConfigNeedSave()
{
    mConfig->save();
}

bool AppMainWindow::isSaveUIStateOnClose() const
{
    return mIsSaveUIStateOnClose;
}

void AppMainWindow::setSaveUIStateOnClose(bool v)
{
    mIsSaveUIStateOnClose = v;
}

QString AppMainWindow::getUIStateSettingFilePath()
{
    return QDir::toNativeSeparators(QString("%1/.dawork-ui-state").arg(DAAbstractSettingPage::getConfigFileSavePath()));
}

/**
 * @brief 判断是否存在状态设置文件
 * @return
 */
bool AppMainWindow::isHaveStateSettingFile()
{
    return QFileInfo::exists(getUIStateSettingFilePath());
}

/**
 * @brief 把保存的窗口状态保存文件删除
 * @return 成功删除了文件返回true，如果文件不存在，也返回true
 */
bool AppMainWindow::removeStateSettingFile()
{
    QString path = getUIStateSettingFilePath();
    QFile f(path);
    if (!f.exists()) {
        return true;
    }
    return f.remove();
}

/**
 * @brief 打开已有工程
 *
 * @param 工程路径
 * @return 成功打开返回true，否则返回false
 */
bool AppMainWindow::openProject(const QString& projectFilePath)
{
    return mController->openProjectFile(projectFilePath);
}

/**
 * @brief 针对import-data命令
 * @param filePath
 * @param args
 * @return
 */
bool AppMainWindow::importData(const QString& filePath, const QVariantMap& args)
{
    return mController->importData(filePath, args);
}

/**
 * @brief 返回插件管理器
 * @return
 */
DAAppPluginManager* AppMainWindow::getPluginManager() const
{
    return mPluginMgr;
}

DAAppConfig* AppMainWindow::getAppConfig() const
{
    return mConfig;
}

/**
 * @brief 显示设置对话框
 *
 * 每次打开都重新构建对话框并遍历当前已加载插件追加设置页：
 * 设置页由插件提供，而插件在本进程内可能被停用（DLL 被卸载）或启用；若缓存对话框，
 * 已卸载插件的设置页对象会继续被对话框持有，绘制/析构时会跳进已卸载的代码段而崩溃。
 * 对话框在 exec() 返回后立即销毁，插件页的生命周期因此不会长于提供它的插件。
 */
void AppMainWindow::showSettingDialog()
{
    DAAppSettingDialog dlg(this);
    connect(&dlg, &DAAppSettingDialog::needSave, this, &AppMainWindow::onConfigNeedSave);
    dlg.buildUI(getAppConfig(), mCore);

    const QList< DAAbstractPlugin* > plugins = mPluginMgr->getAllPlugins();
    for (DAAbstractPlugin* p : std::as_const(plugins)) {
        DAAbstractSettingPage* page = p->createSettingPage();
        if (page) {
            dlg.settingWidget()->addPage(page);
        }
    }
    dlg.exec();
}

/**
 * @brief 保存所有状态
 *
 * 包含了QMainWindow::saveGeometry,QMainWindow::saveState,ads::CDockManager::saveState
 * @return
 */
QByteArray AppMainWindow::saveUIState() const
{
    DAAppWindowStateSnapshot snapshot;
    snapshot.geometry        = saveGeometry();
    snapshot.mainWindowState = saveState();
    if (mDockArea) {
        snapshot.dockingState = mDockArea->dockManager()->saveState();
    }
    return serializeAppWindowState(snapshot);
}

/**
 * @brief 恢复状态
 * @param v
 * @return
 */
bool AppMainWindow::restoreUIState(const QByteArray& v)
{
    DAAppWindowStateSnapshot snapshot;
    if (!deserializeAppWindowState(v, &snapshot)) {
        daCritical << tr("failed to restore UI state");  // cn:恢复界面状态过程中出错
        return false;
    }
    if (!snapshot.geometry.isEmpty()) {
        restoreGeometry(snapshot.geometry);
    }
    if (!snapshot.mainWindowState.isEmpty()) {
        restoreState(snapshot.mainWindowState);
    }
    if (!snapshot.dockingState.isEmpty() && mDockArea) {
        mDockArea->dockManager()->restoreState(snapshot.dockingState);
    }
    return true;
}

bool AppMainWindow::restoreUIState()
{
    QString uistateFile = getUIStateSettingFilePath();
    QFile file(uistateFile);
    if (!file.open(QIODevice::ReadOnly)) {
        daCritical << tr("cannot read UI state file %1: %2").arg(uistateFile, file.errorString());  // cn:无法读取界面状态文件%1，原因：%2
        return false;
    }
    QByteArray res;
    QDataStream st(&file);
    st >> res;
    return restoreUIState(res);
}

void AppMainWindow::resetUIState()
{
    // 删除保存的窗口状态文件，下次启动将使用构造时的默认布局
    if (isHaveStateSettingFile()) {
        removeStateSettingFile();
    }
    // 重置当前窗口几何到默认尺寸
    showNormal();
    resize(1024, 768);
    daInfo << tr("UI state has been reset, the default layout will be applied on next launch");  // cn:界面状态已重置，默认布局将在下次启动时应用
}

/**
 * @brief 运行时恢复默认布局
 *
 * 使用构造时抓取的快照立即还原（与 resetUIState 的重启式重置并存不冲突：
 * 一个管运行时快照恢复、一个管删除持久化状态），仅重置顶层 dock，
 * 不触碰图表区嵌套布局（saveChartLayout/restoreChartLayout 随工程文件管理）
 */
void AppMainWindow::restoreDefaultLayout()
{
    if (mDefaultUIStateSnapshot.isEmpty()) {
        daWarning << tr("Default layout snapshot is not ready");  // cn:默认布局快照尚未就绪
        return;
    }
    if (!restoreUIState(mDefaultUIStateSnapshot)) {
        return;
    }
    showMaximized();
    daInfo << tr("Default layout restored");  // cn:已恢复默认布局
}

/**
 * @brief 设置自动保存定时器
 * @param minutes 间隔分钟数，<=0 表示禁用
 */
void AppMainWindow::setupAutosaveTimer(int minutes)
{
    if (minutes <= 0) {
        if (mAutosaveTimer) {
            mAutosaveTimer->stop();
        }
        return;
    }
    if (!mAutosaveTimer) {
        mAutosaveTimer = new QTimer(this);
        connect(mAutosaveTimer, &QTimer::timeout, this, &AppMainWindow::onAutosaveTimeout);
    }
    mAutosaveTimer->start(minutes * 60 * 1000);
}

/**
 * @brief 自动保存定时触发
 */
void AppMainWindow::onAutosaveTimeout()
{
    if (mController && mController->isDirty()) {
        if (mController->save()) {
            daInfo << tr("Project auto-saved");  // cn:工程已自动保存
        }
    }
}

}  // end DA namespace
