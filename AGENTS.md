# data-workbench 项目指南

## OVERVIEW

AI Agent 驱动的数据分析工作平台 — C++17/Qt 有向图工作流引擎 + 内嵌 Python (pandas/numpy) + 交互式图表。核心栈: Qt 5.14+/6, pybind11, SARibbon, qwt, Qt-Advanced-Docking-System。

**核心价值**：

- 工作流驱动自动化处理重复性数据
- GUI 封装 pandas 核心功能，无需编程即可操作
- 交互式图表编辑，生成论文级别矢量图
- 插件化架构，易于扩展自定义功能
- 集成agent，实现ai分析

## STRUCTURE

```
data-workbench/
├── .github/workflows/  # CI (release.yml, page.yml, sync-gitee.yml)
├── cmake/              # CMake 工具链 (daworkbench_utils.cmake, 3rdparty.cmake, plugin_utils.cmake)
├── docs/zh/            # 中文技术文档 (dev-guide/, use-guide/, build/)
├── plugins/            # 插件 (DataAnalysis, CrewAIAdapter, DAAgentTools, plugin-template)
├── src/
│   ├── 3rdparty/       # 第三方库 (qwt, SARibbon, qt-advanced-docking, DAWidgets 等)
│   ├── DAShared/       # 共享基础类型 (20 files)
│   ├── DAUtils/        # 工具类 (40 files)
│   ├── DAAxOfficeWrapper/ # Windows Office 封装 (10 files, 仅 Win)
│   ├── DAMessageHandler/  # 日志/消息 (9 files)
│   ├── DAPyBindQt/     # Python↔Qt 绑定层 (28 files)
│   ├── DAPyScripts/    # Python 脚本加载 (12 files)
│   ├── DAPyCommonWidgets/ # Python 通用 Widgets (13 files)
│   ├── DAPyWorkFlow/   # Python 工作流节点 (50 files)
│   ├── DAData/         # 数据管理/结构 (22 files)
│   ├── DAGraphicsView/ # 图形视图框架 (54 files)
│   ├── DAFigure/       # 图表/Figure 容器 (103 files)
│   ├── DAGui/          # GUI Widgets/面板/对话框 (最大模块，按领域分目录)
│   │   ├── Table/      # 表格域：页面入口 + Core/Controllers/Views/Models/Metadata/Ops/Chart/Commands/Dialogs
│   │   ├── Chart/      # 图表域：操作容器 + Setting/Setting3D/AddItem
│   │   ├── Workflow/   # 工作流编辑 + NodeSetting/ 节点参数表单
│   │   ├── DataManager/ # 数据管理面板（独立停靠窗口，服务表格与图表）
│   │   ├── Agent/      # AI 会话停靠
│   │   ├── Archive/    # 工程压缩包/XML 任务
│   │   └── Common/     # 通用 UI：Settings/ 属性面板、MarkdownView/、状态栏/日志视图等
│   ├── DAInterface/    # 核心接口定义 (28 files)
│   ├── DAPluginSupport/ # 插件框架 (10 files)
│   ├── APP/            # 应用主程序 (190 files)
│   │   ├── Dialog/     # 应用级对话框
│   │   ├── Icon/       # 图标资源
│   │   ├── PythonBinding/ # Python 绑定初始化
│   │   ├── Ribbon/     # Ribbon 区域（DAAppRibbonArea：协调者 + 按标签页拆分的实现）
│   │   └── SettingPages/  # 设置页面
│   ├── PyScripts/      # 内置 Python 脚本 (23 files)
│   ├── i18n/           # 国际化翻译
│   └── tst/            # 测试 (7 files)
├── CMakeLists.txt      # 顶层 CMake (项目名 DAWorkbench)
└── requirements.txt    # Python 依赖
```

### 模块构建依赖顺序

```
基础层: DAShared → DAUtils
       ├→ DAAxOfficeWrapper (Win only)
       └→ DAMessageHandler
Python层: DAUtils → DAPyBindQt → DAPyScripts → DAPyCommonWidgets → DAPyWorkFlow
功能层: DAData (→ DAUtils, DAPyBindQt, DAPyScripts)
       DAGraphicsView (→ DAUtils)
       DAFigure (→ DAUtils + Qwt)
界面层: DAGui (→ 所有上述模块 + SARibbon/ADS/qwt)
接口层: DAInterface (→ DAGui)
       DAPluginSupport (→ DAInterface + DAPyWorkFlow)
       DAAgent (→ DAInterface/DAData/DAPyBindQt/DAPyScripts；纯 agent 框架库 + 提示词库管理，不依赖 GUI 模块)
应用层: APP (→ DAPluginSupport)
```

---

## MODULE DEPENDENCY（模块依赖关系）

> ⚠️ **AI 开发必读**：在创建任何新类之前，**必须先判断它属于哪个模块**。将类放在错误的模块会导致模块间产生不必要的依赖、代码复用困难、项目架构混乱。
>
> 📖 **模块职责边界、依赖矩阵、典型放置指南详见** [docs/zh/dev-guide/architecture/module-dependency.md](docs/zh/dev-guide/architecture/module-dependency.md)

### 五层架构总览

```
┌─────────────────────────────────────────────────┐
│ Layer 5: 应用层    │ APP (可执行程序)            │
├─────────────────────────────────────────────────┤
│ Layer 4: 接口层    │ DAInterface, DAPluginSupport,│
│                    │ DAAgent                      │
├─────────────────────────────────────────────────┤
│ Layer 3: 界面层    │ DAGui                       │
├─────────────────────────────────────────────────┤
│ Layer 2: 功能层    │ DAData, DAFigure, DAPyWorkFlow,
│                    │ DAGraphicsView, DAPyScripts,
│                    │ DAPyCommonWidgets            │
├─────────────────────────────────────────────────┤
│ Layer 1: 基础层    │ DAShared, DAUtils,
│                    │ DAMessageHandler, DAPyBindQt │
└─────────────────────────────────────────────────┘
```

### 各模块职责边界

> 📖 **完整的职责边界表、依赖矩阵、典型放置指南详见** [docs/zh/dev-guide/architecture/module-dependency.md](docs/zh/dev-guide/architecture/module-dependency.md)

| 层 | 模块 |
|----|------|
| **L1 基础层** | DAShared（纯头文件）、DAUtils、DAMessageHandler、DAPyBindQt |
| **L2 功能层** | DAData、DAFigure、DAPyWorkFlow、DAGraphicsView、DAPyScripts、DAPyCommonWidgets |
| **L3 界面层** | DAGui（项目级 UI 框架：设置面板、属性面板、图表设置等） |
| **L4 接口层** | DAInterface、DAPluginSupport、DAAgent |
| **L5 应用层** | APP |

### 依赖方向规则（铁律）

1. **上层可以依赖下层，下层绝不能依赖上层。**（✅ DAGui → DAUtils；❌ DAUtils → DAGui）
2. **同层模块尽量减少直接依赖**，通过上层整合模块（DAGui）协调。
3. **APP层是顶层，用于桥接各个层数据和信号**，不要把过多逻辑在APP层实现而是下沉到各个库，抽象对应功能
4. **DAShared 是纯头文件库**，无需显式 CMake 链接。

### AI 开发检查清单

创建新类/文件时**必须**回答：

1. 这个类的功能是否在这个模块的职责范围内？（对照 [module-dependency.md](docs/zh/dev-guide/architecture/module-dependency.md) 的职责边界表）
2. 是否会引入违反依赖方向的依赖？（下层不能依赖上层）
3. 是否可以被其他不依赖当前模块的模块复用？→ 考虑下沉到更低层
4. 是否是通用工具/基础类型？→ DAShared（纯头文件）或 DAUtils
5. 是否涉及 Python 绑定且通用？→ DAPyBindQt（而非 DAPyWorkFlow）

## WHERE TO LOOK

| Task | Location | Notes |
|------|----------|-------|
| 程序入口 / main() | `src/APP/main.cpp` | QApplication, Python 初始化, AppMainWindow |
| 主窗口 | `src/APP/AppMainWindow.h/.cpp` | 继承 SARibbonMainWindow, 管理 Docking/UI/Controller |
| 应用核心(单例) | `src/APP/DAAppCore.h/.cpp` | 初始化所有子系统 |
| 插件管理 | `src/APP/DAAppPluginManager.h/.cpp` | 加载/卸载插件 |
| 项目管理 | `src/APP/DAAppProject.h/.cpp` | 工程文件读写 |
| 数据处理接口 | `src/DAData/` | 数据容器, DataFrame 封装 |
| 工作流节点通用设置 | `src/DAGui/Workflow/NodeSetting/` | 基于 DAFormSpec/DAPropertyFormWidget 的统一表单参数面板, PIMPL |
| 图表创建/编辑 | `src/DAFigure/`, `src/DAGui/Chart/Setting/` | QwtFigure 容器 + 属性面板 |
| 图形视图交互 | `src/DAGraphicsView/` | QGraphicsView 子类, 节点/连线编辑 |
| Python 绑定 | `src/DAPyBindQt/` | pybind11 胶水代码 |
| pybind11↔Qt 类型转换 | `src/DAPyBindQt/DAPybind11QtCaster.hpp` | **重要**：QString/QVariant/QDateTime 等自动双向转换，详见`docs/zh/dev-guide/python-binding/dapybind11-qt-caster.md` |
| Python 工作流节点 | `src/DAPyWorkFlow/` | Python 脚本节点执行 |
| 内嵌 Python 的 GIL 约束（架构铁律） | [embedded-python-gil.md](docs/zh/dev-guide/python-binding/embedded-python-gil.md) | **主线程持 GIL**：后台 Python 长任务必须「守护线程 + QTimer 轮询 + 轮询让出 GIL + 任务去重」；新增 C++ 驱动 Python 的功能前必读 |
| 命令行参数 | `src/APP/main.cpp` → `initCommandLine()` | --version, --help, import-data, 工程文件 |
| UI 状态持久化 | `src/APP/AppMainWindow` | saveUIState/restoreUIState |
| 翻译/国际化 | `src/i18n/`, `src/APP/App_zh_CN.ts` | DATranslatorManeger |
| 崩溃转储 | `src/APP/DADumpCapture.h` | Windows dump 文件生成 |
| 日志系统 | `src/DAMessageHandler/` | DALogger + daInfo/daWarning/daCritical 便捷宏，详见 `docs/zh/dev-guide/general/logging.md` |
| 慢日志（性能埋点） | `src/DAMessageHandler/DASlowLog.h`（宏/作用域/计数器）+ `src/APP/DAApplication.h`（事件计时）+ `src/APP/DASlowLogWatchdog.h`（卡顿看门狗） | `DA_SLOW_LOG_*` 宏埋点写独立 `slow.log`（不进 UI 队列）；Debug 自动开启、Release 零残留；开关/阈值/格式详见 [logging.md](docs/zh/dev-guide/general/logging.md) § 慢日志 |
| PIMPL 宏定义 | `src/DAGlobals.h` | DA_DECLARE_PRIVATE, DA_D, DA_DC 等 |
| Qt5/Qt6 兼容宏 | `src/DAGlobals.h` | Qt5Qt6Compat_* 系列宏 |
| 通用 Widgets（L1） | `src/3rdparty/DAWidgets/` | 纯 Qt/Svg 通用控件：选择器、折叠、属性编辑器、文件路径、勾选/字符串列表、文本编辑器、撤销面板、遮罩基类 |
| Python 代码高亮/补全/编辑器 | `src/DAUtils/DAPythonSyntax` + `DAPythonHighlighter`（纯 Qt 词表与高亮）、`src/DAPyBindQt/DAPyPythonCompletion`（关键字/内置/`pd`/`np`/`DataFrame`/`Series` 成员，惰性 `dir()` 缓存）、`src/DAGui/Common/CodeEditor/DAPythonCodeEdit`（QPlainTextEdit + 高亮 + QCompleter 弹窗 + 上下文词注入） | 任何需要 Python 代码编辑的界面（计算列、工作流节点、Agent 代码框）都复用这三层：纯 Qt → Python 数据源 → 可复用编辑器；业务词（列名）经 `setExtraEntries` 注入，不污染通用控件 |
| 项目级 UI 框架（L2） | `src/DAGui/` | `DAFormSpec`/`DAPropertyFormWidget`、属性面板、设置框架、图表设置基类 |
| 枚举/字符串转换 | `src/DAShared/DAEnumStringUtils.hpp` | 通用枚举↔字符串映射宏，详见`docs/zh/dev-guide/general/da-enum-string-utils.md` |
| 插件开发参考 | `plugins/DataAnalysis/` | 最完整的插件示例 |
| Agent 工具/设置 | `plugins/DAAgentTools/`（21 内置工具）/ `src/APP/SettingPages/DAAgentSettingsWidget`（LLM 设置页） | 工具由 `DAAgentToolsPlugin` 注册；设置页经 `setAgentInterface` 持久化 `agent-config.json`（DAAgent 不依赖 DAGui） |
| Agent 权限层 | `src/DAAgent/DAAgentPermissionManager`（权限引擎：三模式 yolo/auto/manual × 五分级决策、路径规则、会话记忆）/ `src/APP/SettingPages/DAAgentPermissionSettingsWidget`（权限设置页）/ `src/PyScripts/DAWorkbench/agent/permission_judge.py`（代码内容判定：静态规则+判官） | 权限门在 `DAAgentBridge::executeTool` 前置执法（C++ 唯一执法点）；代码判定由 Python 在 `tool_call` 前完成、裁决附 `safety` 字段下发；配置经 `get/setPermissionConfig`（`agent-permissions.json` + `agent-config.json` permission 分组）；**默认模式为全自动（yolo）**，未配置即静默放行（硬 deny 仍全模式生效）；详见 `src/DAAgent/AGENTS.md` 铁律 T16 |
| Agent 提示词库 | `src/DAAgent/DAAgentManager`（提示词引擎，实现 `DAAgentPromptOps`）/ `src/DAAgent/DAAgentPromptOps`（CRUD 回调接口）/ `src/DAAgent/DAAgentPrompt`（提示词数据结构）/ `src/DAUtils/DAMarkdownHighlighter`（通用 Markdown 高亮器）/ `src/APP/Dialog/DAAgentManagerDialog`、`DAAgentEditorDialog`（管理/编辑 UI） | 平台核心能力：`DAAgentInterface` 的 `registerBuiltinAgent`/`runAgent`/`agentPromptOps` 三方法；提示词库类型与引擎均在 DAAgent 模块内，通用高亮器在 DAUtils，对话框在 APP/Dialog（参照 `DAAgentSettingsWidget` 的 L5→L4 依赖先例）；插件经 `registerBuiltinAgent` 注入领域提示词，UI 由 `DAAppRibbonArea::buildRibbonAgentCategory` 构建「AI分析」标签页 |
| 论文撰写 Agent | `plugins/DAPaperAgent/`（内置「论文撰写助手」agent + `search_literature`/`verify_doi` 文献工具） | `registerBuiltinAgent` 机制的参考实现：插件 initialize() 三连调用（提示词 qrc 内嵌 + 工具注册 + 系统提示词片段）；提示词为六阶段论文流程（数据理解→建模锁定→图表→文献大纲→写作→评审定稿，结果包锁定+ask_user 门禁）；开发指南见 `docs/zh/dev-guide/agent/register-builtin-agent-via-plugin.md` |
| 子 Agent | `src/DAAgent/DAAgentSubagentManager`（定义库：`<exe>/daAgent/subagents/*.md`，frontmatter + md 正文）/ `src/DAAgent/DAAgentSubagentDef`（定义数据结构）/ `src/PyScripts/DAWorkbench/agent/subagent_orchestrator.py`（Python 编排器：并发限流/超时/停止级联/进度上报）/ `src/APP/Dialog/DAAgentManagerDialog`（管理 UI「子 Agent」Tab）+ `DAAgentSubagentEditDialog`（结构化编辑器） | 主 AI 经 `dispatch_subagents` 工具委派子 agent 并行调研并汇总结论；插件经 `registerBuiltinSubagent` 注入领域子 agent；子 agent 调用经同一权限门执法（审批卡带「来自子 Agent」上下文，任务终态自动撤卡）；进度卡片渲染在 `src/DAGui/Agent/resources/chat.js` 的 `updateSubagentProgress`；协议/铁律详见 `src/DAAgent/AGENTS.md` § 五 + T17 |
| Agent 会话标签页 | `src/DAGui/Agent/DAAgentDockWidget`（宿主：嵌套 `ads::CDockManager` + 会话路由/生命周期，session-tabs）/ `src/DAGui/Agent/DAAgentSessionChatWidget`（单会话聊天视图：独立 QWebEngineView+WebChannel）/ `src/DAGui/Agent/DAAgentDockAreaTitleBar` + `DAAgentSessionComponentsFactory` + `DAAgentSessionDockWidgetTab`（标题栏「+/会话管理」按钮、标签右键菜单） | 每会话一个 dock 标签页（嵌套停靠模式，同 DAChartOperateWidget，不可逃逸区域/不可浮动）；接口事件信号（`agentToken` 等）首参 sessionId 对全部运行会话广播，宿主路由到对应视图（后台会话实时渲染）；用户交互遵循「交互即激活」；会话视图 attach 经 `DAAgentInterface::setSessionViewAttached` 触发模块重发挂起问题卡/审批卡；关闭运行中标签弹「后台继续/停止并关闭」三选；Ribbon「AI智能体」的「新建会话/会话管理」与标题栏按钮共用 `requestNewSession`/`requestShowSessionManager` 入口 |
| **图标 / UI 设计** | `src/DAGui/icon/`、`src/APP/Icon/` | **🔴 涉及界面或 SVG 图标设计必须先阅读** [DESIGN.md](DESIGN.md)：统一视觉设计规范（UI 配色映射、图标画布/语义色板/色彩组合规则、AI Checklist） |
| 富 Tooltip（资源包） | `src/DAGui/Common/ToolTip/`（含 `resources/tooltips/`）、`src/APP/DAAppToolTipCatalog.cpp` | HTML 模板 + WebP 动画槽 + `.ts` 文案；按 action objectName 放资源包，无 per-action 类；规范见 [rich-tooltip.md](docs/zh/dev-guide/ui/rich-tooltip.md) |
| Python 工作流节点开发 | `plugins/DASystemNodes/AGENTS.md` | @NodeDef 节点开发规范、**init**/paint() 等核心陷阱 |
| 插件模板 | `plugins/plugin-template/` | 新插件脚手架 |
| 文档源码 | `docs/zh/` | Doxygen Wiki 中文 |
| 测试体系（按套件跑） | `src/tst/`、`scripts/test.ps1` | **改完先跑对应套件**：`.\scripts\test.ps1 -Changed`（或 `-Suite table/chart/agent/core/data`）；bench 用例默认不跑；详见 [testing.md](docs/zh/dev-guide/general/testing.md) |

## 日志输出规范

AI 编写代码时，日志宏的选择直接影响日志是否进入 UI 消息队列（用户可见），必须遵循以下分流规则。日志文件位置、读取方法、故障排查场景详见 [logging.md](docs/zh/dev-guide/general/logging.md) § 日志读取与故障排查。

### 日志宏与分流

- 业务代码用 `daDebug` / `daInfo` / `daWarning` / `daCritical` 宏（`src/DAMessageHandler/DALogCategory.h`），category = `da.user`，既写文件又进 UI 消息队列(**注意：使用da* 的日志是会在界面显示，必须国际化**)
- `qDebug` / `qInfo` / `qWarning` / `qCritical`（Qt 自身、第三方库）只写文件和控制台，不进 UI 队列
- 慢日志（性能计时）用 `DA_SLOW_LOG_*` 宏（`src/DAMessageHandler/DASlowLog.h`），内部经 `qCWarning(DA_SLOW)` 写独立 `slow.log`——**不是 `da*` 宏、不进界面消息队列、不需要国际化**（内容纯英文）；禁止用 `da*` 宏输出性能计时
- 第三方库日志（SARibbon、qwt、ADS、QtWebEngine 等）在文件里可见，排查时不要误认为是本项目代码——看 `[源文件:行号]` 字段，本项目代码文件路径在 `src/` 下

> 📖 何时用 `da*` vs `q*` 的判断标准详见 § 国际化（i18n）规范；日志系统 API、配置、故障排查详见 [docs/zh/dev-guide/general/logging.md](docs/zh/dev-guide/general/logging.md)
> 当用户报告运行异常、崩溃、行为不符合预期时，应主动读取程序运行日志分析根因，不要凭猜测下结论，详见上述文档。

## 内嵌 Python 与 GIL（架构级铁律）

DAWorkBench 把 CPython 作为**库**嵌入进程：解释器由 GUI 主线程初始化后**一直持有 GIL**（`src/DAPyBindQt/DAPyInterpreter.cpp` 用 `pybind11::scoped_interpreter`，pybind11 初始化结束**不调用** `PyEval_SaveThread`；`src/APP/main.cpp` 到 `app.exec()` 之间也没有释放）。因此 Python 后台线程不会「起了就并行跑」：它能推进多少，取决于 GUI 线程多久进一次 Python、每次让出 GIL 多久。

> 📖 **完整说明（新增相关功能前必读）**：[内嵌 Python 的 GIL 架构约束](docs/zh/dev-guide/python-binding/embedded-python-gil.md)——架构事实、症状判定、参数取值、排查案例与 review 检查清单。

**三条硬规则**：

1. **GUI 主线程不做长 Python**：单次 C++→Python 调用应短于约 100 ms；O(N) 的 pandas/numpy 计算和逐块/逐帧的 Python 循环一律放后台。
2. **后台 Python 长任务必须轮询驱动**：Python 守护线程 + `thread_status_manager` + C++ `QTimer` 轮询；**轮询槽在仍有任务时必须 `pybind11::gil_scoped_release` + `QThread::msleep(10 ms 级)` 让出 GIL**（参考 `plugins/DASignalAnalysis/Analysis/DASignalAnalysisWorker.cpp::poll()`：20 ms 轮询 / 12 ms 让出）。只查状态不让出 GIL 会让任务耗时 ≈ 工作块数 × 轮询周期（实测 900 万点信号频谱从 20 分钟降到数秒）。
3. **同一份 O(N) 任务按业务键去重**：视图 showEvent、连接完成、resize 防抖、多个入口会重复请求同一份分析；命中在跑任务的同键请求直接复用（参考 `DASignalAnalysisWorker::dedupeKey`）。

**判定指纹**：嵌入进程内某段 Python 计算耗时 ≈ 工作块数 × 轮询间隔，而同样计算在独立 Python 进程里只要几秒；或应用空闲时后台 Python 线程完全不动 → 优先怀疑 GIL 饥饿，按上述文档排查，不要先怀疑算法。

**未来根治方向**（需专项评审，当前不做）：`app.exec()` 前 `PyEval_SaveThread()` 释放 GIL，并为每个 C++→Python 入口补 `gil_scoped_acquire`；改造完成前一律按上面的「轮询驱动 + 轮询让出 GIL + 任务去重」口径实现，**不要假设后台线程会自己跑**。

## 文档导航

> 📖 **完整文档站点**：`mkdocs serve` 后访问 http://localhost:8000，或浏览 `docs/zh/`

| 类别 | 关键文档 | 说明 |
|------|---------|------|
| **开发指南** | [module-dependency.md](docs/zh/dev-guide/architecture/module-dependency.md) | 模块职责边界、依赖矩阵 |
| | [coding-standard.md](docs/zh/dev-guide/general/coding-standard.md) | 编码规范、命名约定、注释规范 |
| | [architecture.md](docs/zh/dev-guide/architecture/architecture.md) | 架构设计与模块划分 |
| | [developer-guide.md](docs/zh/dev-guide/developer-guide.md) | 开发者入门指引 |
| | [module-breakdown.md](docs/zh/dev-guide/architecture/module-breakdown.md) | 各模块业务逻辑详解 |
| | [table-data-source.md](docs/zh/dev-guide/architecture/table-data-source.md) | 表格数据源抽象层（惰性/数据库表接入、块级取数、引用式持久化） |
| | [table-metadata.md](docs/zh/dev-guide/architecture/table-metadata.md) | 表格元数据架构（注册表/元数据束/子存储、table-metadata.xml、五层绘制管线） |
| | [table-page.md](docs/zh/dev-guide/architecture/table-page.md) | **表格页架构（008 重构后）**：`DADataOperateOfDataFrameWidget` Facade + `src/DAGui/Table/Core/`（页面上下文/选区服务/编辑后效协调器）+ 十个特性控制器（`src/DAGui/Table/Controllers/`）的分层；三条硬规则、编辑后效策略表、新增表内功能的 3 步模板——**改表格页任何代码前必读** |
| | [table-quick-plot.md](docs/zh/dev-guide/architecture/table-quick-plot.md) | 表内快速绘图（`src/DAGui/Table/Chart/`：请求/规格/规划器/采样/唯一图元编排器；`src/DAGui/Table/Views/`：表格子窗口容器——任意部件贴入表格变可移动/可缩放子窗口；转入绘图区的撤销宏） |
| | [i18n.md](docs/zh/dev-guide/general/i18n.md) / [python-i18n.md](docs/zh/dev-guide/general/python-i18n.md) | 国际化规范 |
| | [workflow-overview.md](docs/zh/dev-guide/workflow/workflow-overview.md) | 工作流系统架构 |
| | [workflow-python-node-dev.md](docs/zh/dev-guide/workflow/workflow-python-node-dev.md) | Python 节点开发 |
| | [dapybind11-qt-caster.md](docs/zh/dev-guide/python-binding/dapybind11-qt-caster.md) | pybind11↔Qt 类型转换 |
| | [embedded-python-gil.md](docs/zh/dev-guide/python-binding/embedded-python-gil.md) | **内嵌 Python 的 GIL 架构约束**：主线程持 GIL 的事实、症状判定、轮询让出 GIL 的强制约定与检查清单 |
| | [chart-dock-nesting.md](docs/zh/dev-guide/graphics/chart-dock-nesting.md) | 绘图窗口 ADS 嵌套停靠区、FocusHighlighting 焦点陷阱 |
| | [logging.md](docs/zh/dev-guide/general/logging.md) | 日志系统、故障排查 |
| | [testing.md](docs/zh/dev-guide/general/testing.md) | 测试体系：套件分组、`test.ps1` 按改动/按领域跑、bench 约定、Python 退出崩溃模板 |
| | [creating-setting-panel.md](docs/zh/dev-guide/ui/creating-setting-panel.md) | 创建设置面板 |
| | [DESIGN.md](DESIGN.md) | 统一视觉设计规范：UI 设计 + 图标设计 + 色系（界面/图标设计必读） |
| **构建** | [build-instructions.md](docs/zh/build/build-instructions.md) | 完整构建指南 |
| | [build-options.md](docs/zh/build/build-options.md) | CMake 构建选项参考 |
| | [common-build-errors.md](docs/zh/build/common-build-errors.md) | 常见构建错误 |
| **使用指南** | [use-guide/index.md](docs/zh/use-guide/index.md) | 用户指南入口（按功能分八个部分） |
| | [workflow/basics.md](docs/zh/use-guide/workflow/basics.md) | 工作流使用（入门） |
| | [workflow/nodes-system.md](docs/zh/use-guide/workflow/nodes-system.md) / [nodes-analysis.md](docs/zh/use-guide/workflow/nodes-analysis.md) | 节点参数手册 |
| | [data/import.md](docs/zh/use-guide/data/import.md) | 数据导入与管理 |
| | [chart/create.md](docs/zh/use-guide/chart/create.md) | 绘图入口 |
| | [agent/model-config.md](docs/zh/use-guide/agent/model-config.md) | 智能体配置入口 |
| | [reference/settings.md](docs/zh/use-guide/reference/settings.md) | 设置项与默认值 |
| | [config-files.md](docs/zh/dev-guide/general/config-files.md) | 配置文件位置与内容 |
| **顶层** | [overview.md](docs/zh/index.md) | 项目概览 |
| | [plugin-development.md](docs/zh/plugin/plugin-development.md) | 插件开发总览 |
| | [api-reference.md](docs/zh/reference/api-reference.md) / [overview.md](docs/zh/reference/api-reference/overview.md) | API 参考 |


## CONVENTIONS

> 📖 **详细编码规范见** [docs/zh/dev-guide/general/coding-standard.md](docs/zh/dev-guide/general/coding-standard.md)

### 代码规范

- 严格保持与现有代码一致（命名规范、缩进、头文件组织等）
- 代码文件、类名统一`DA`开头，并放入`DA`命名空间
- 遵循 Qt 开发最佳实践（使用 `Q_PROPERTY`、`Q_SIGNALS`、`Q_SLOT` 等宏，禁止使用 `slot`、`signal` 等小写命名的宏）
- 工具类使用信号和槽进行事件通讯，属性使用 `Q_PROPERTY` 暴露
- 继承QObject的类，不要忘记加上Q_OBJECT宏
- ❌ 禁止头文件中使用`using namespace`
- ❌ **严禁在线程中直接操作 GUI 控件**，必须通过 **信号槽** 或 `QMetaObject::invokeMethod()` 切回主线程执行
- ❌ **禁止**对非 const Qt 容器直接使用范围迭代（`for(T& v : container)` 或 `for(const T& v : container)` 都会触发 COW 深拷贝）。必须用 `const` 声明容器或 `std::as_const()` 包裹。
- 项目使用PIMPL模式，PIMPL相关宏定义在`src/DAGlobals.h`中,主要有如下宏需要使用：
  - `DA_DECLARE_PRIVATE`:在`MyClass`中定义
  - `DA_DECLARE_PUBLIC`:在`MyClass::PrivateData`中声明
  - `DA_PIMPL_CONSTRUCT`:在`MyClass::在MyClass`构造函数中初始化
  - `DA_D`:在`MyClass::fun()`中获取`MyClass::PrivateData`的指针
  - `DA_DC`:在`MyClass::fun() const`中获取`MyClass::PrivateData`的const指针
- 所有类、文件名统一 `DA` 前缀，放入 `DA` 命名空间

### Qt相关规范

- 代码需兼容 Qt5 和 Qt6，差异处理使用宏判断（`Qt5Qt6Compat_*` 系列宏定义在 `src/DAGlobals.h`）：

    ```cpp
    #if QT_VERSION < QT_VERSION_CHECK(6, 0, 0)
    // Qt5 方法
    #else
    // Qt6 方法
    #endif
    ```

- Qt6 不再通过 `QDataStream` 隐式包含 `<QIODevice>`。如编译报 `QIODevice` 不完整类型，手动添加 `#include <QIODevice>`。
- Qt 信号槽中传递自定义类指针（如 `DAPyNodeGraphicsItem*`），若头文件仅有前向声明，`connect` 会导致不完整类型错误。**解决方案**：在 .cpp 文件中 `#include` 完整头文件，而非仅依赖前向声明

### 通用基础控件下沉 DAWidgets（通用控件优先原则）

`src/3rdparty/DAWidgets` 是本项目自维护的通用窗口控件库（允许改动的子模块，与 SARibbon/qwt 同级）。开发中发现**缺少具备通用性/复用性的基础控件**时（例：通用列/条目选择控件、渐变色阶预览条、带色块的取色按钮等），**先在 DAWidgets 里实现，再由顶层项目引用**，不要在 DAGui 等业务模块里造一次性控件：

- **下沉判据**：控件不含业务语义（只认文本/标识/颜色等通用数据结构），且能想到第二个复用场景（列选择、字段选择、条目挑选等）→ 下沉 DAWidgets；强绑定业务数据的控件留在业务模块。
- **改动流程**（第三方库是预编译产物，只能串行）：在**主工作树**的 DAWidgets 子模块里改代码并提交 → DAWidgets 独立构建测试全绿 + demo 冒烟 → 主工作树重编 3rdparty 并 `cmake --install`（工作树里**禁止 install**，会踩共享 `bin_*`）→ 任务工作树同步子模块提交 → 顶层引用新控件并随任务提交子模块指针。测试与示例命令见 [src/3rdparty/DAWidgets/AGENTS.md](src/3rdparty/DAWidgets/AGENTS.md)。
- **翻译**：DAWidgets 新控件的界面文本用 `tr()`（英文源 + `//cn:` 注释）；顶层 `CMakeLists.txt` 的 `DA_LUPDATE_SOURCE_DIRS` 已包含 `src/3rdparty/DAWidgets/src`，纳入统一 lupdate/翻译流。

#### 新控件四问（全过才进 DAWidgets）

1. **依赖问**：是否只依赖 Qt / Svg / DAWidgets？
2. **复用问**：是否能想到第二个、与当前业务无关的复用场景？
3. **语义问**：是否只认文本、标识、颜色、枚举等通用数据？
4. **稳定问**：API 是否能稳定下来、是否能写 QtTest？

四问全过 → DAWidgets（L1）；1/2 过、3 不过 → DAGui（L2）局部控件；只在单模块内 → 留在该模块。

#### Widget-first 契约

- 内容默认做成 `QWidget`；需要模态时用 10 行 `QDialog` 壳：标题 + 内容 + `QDialogButtonBox` + `accept/reject`。
- **内容 Widget 不拥有 OK/Cancel/Close**；按钮、Esc、模态、定位、尺寸归壳。否则嵌入时会被对话框语义污染。
- 只有同一内容确实同时有"嵌入"和"弹窗"两种使用时，才拆成两个类；不为假想场景拆。
- 通用对话框容器暂不做：出现 3 个逐行相同的壳再抽，且放在 DAWidgets。

#### 列表控件按三形态选型

| 形态 | 数据契约 | 代表场景 | 控件 |
|---|---|---|---|
| 从候选里挑 | `DAItemEntry`（text + data 标识），可搜索、可多选、可排序 | 合并列、分组键、列可见性、子 Agent 工具白名单 | `DAItemListEditWidget`（+`setReorderEnabled`）/ `DACheckListWidget` |
| 纯字符串列表 | `QStringList`，可自由输入、可编辑、可排序 | 表单 list 字段、模块搜索路径 | `DAStringListEditWidget` |
| 对象列表 | 列表只是业务对象数组的索引，Add 打开复合编辑器 | 验证规则、Agent 提示词、布局管理 | 保留手写 `QListWidget` + 按钮 |

**不要**把三种形态塞进一个控件；布尔开关会变成互斥语义，最后比手写更难维护。

#### 消息框规则

- **字段校验不得用模态 `QMessageBox`**：优先内联状态（状态标签 + 提交按钮置灰）；不能用内联的才弹窗，且标题用功能名或统一的 `Warning`/`Information`，禁止把整句错误当标题。
- **破坏性确认默认安全**：`QMessageBox::question` 的破坏性操作必须显式传 `No`/`Cancel` 作为默认按钮。
- **保存提示用语义按钮**：保存/放弃/取消场景用 `Save | Discard | Cancel`，不要用 `Yes/No/Cancel` 表达三种含义。

### 视觉设计规范（UI 与图标）

> 📖 **详细规范见** [DESIGN.md](DESIGN.md)（仓库根目录，与本文同级）

**强制规则**：**凡涉及界面设计或 SVG 图标设计（新增、替换、修改 `src/DAGui/icon/`、`src/APP/Icon/` 或插件 `icon/` 下的任意 `.svg`），必须先阅读 [DESIGN.md](DESIGN.md)**，并按其中 §6 的 Checklist 逐项核对。

[DESIGN.md](DESIGN.md) 是项目视觉表现的唯一权威规范，覆盖：设计定位与原则；官方色板（唯一权威源 `docs/assets/PIC/palette.svg`）与遗留色黑名单；UI 配色映射与控件风格；图标画布规格、色彩组合规则、命名与 SVG 结构；现有图标资源清单；AI 工作流、自检 Checklist 与禁止事项。文档站的对应入口页为 `docs/zh/dev-guide/general/icon-ui-design-guide.md`（仅做指引，正文在 DESIGN.md）。

## 国际化（i18n）规范

> 📖 **详细规范见** [docs/zh/dev-guide/general/i18n.md](docs/zh/dev-guide/general/i18n.md) | Python 详见 [docs/zh/dev-guide/general/python-i18n.md](docs/zh/dev-guide/general/python-i18n.md)

**核心原则**：所有显示到用户界面的字符串必须使用**英文源文本 + 行内中文注释**模式（`tr("English") //cn:中文` / `_("English") # cn:中文`），翻译通过 `.ts`/`.po` 文件提供。源码中**禁止**直接写中文作为 UI 显示文本。

**关键约束**：

- **开发诊断日志不翻译**：`qInfo`/`qWarning`/`qCritical`/`qDebug`/`logger.*`/`print` 只写日志文件不进 UI 队列，保持纯英文
- **DA 界面消息必须翻译**：`daInfo`/`daWarning`/`daCritical`（`src/DAMessageHandler/DALogCategory.h`，category=`da.user`）既写日志文件又进 UI 消息队列（用户可见），**必须**用 `tr("English")  //cn:中文` 翻译
- **选宏判断标准**：写给用户看的操作反馈（成功/失败提示、可理解错误、状态栏消息）用 `da*` + `tr()`；写给开发者排查的技术诊断（`ClassName::method:` 前缀、异常 `what()` 转储、内部状态）用 `q*` 保持英文。开发诊断信息**禁止**用 `da*`（会污染 UI 消息队列），详见 [i18n.md](docs/zh/dev-guide/general/i18n.md) § da* 与 q* 宏的选择
- **`@NodeDef(name=...)` 不翻译**：`name` 参与 `qualified_name` 序列化，翻译会破坏已存工程
- **Python 包 `setup_i18n()` 必须在 `__init__.py` 顶部、节点模块导入之前调用**

## 注释与文档规范

> 📖 **详细规范见** [docs/zh/dev-guide/general/coding-standard.md](docs/zh/dev-guide/general/coding-standard.md) 的"注释规范"章节

**核心原则**：函数的 Doxygen 注释写在 `.cpp` 文件中，头文件只保留单行中文简要注释（`//`）。头文件仅可写类/信号/枚举的注释，**禁止**在头文件中写入类成员函数的 Doxygen 块注释（hpp文件除外，头文件的模板函数除外）。

Doxygen 注释使用中文

## 插件系统

插件位于 `plugins` 目录下。涉及插件开发时请阅读：

- [插件项目创建](./docs/zh/plugin/plugin-development.md)
- [插件与接口](./docs/zh/plugin/plugin-system.md)
- [插件模块 DAPluginSupport](./docs/zh/plugin/plugin-module.md)
- [插件开发创建 UI](./docs/zh/plugin/plugin-dev-create-ui.md)
- 参考现有插件结构（如 `plugins/DataAnalysis/`），确保与主程序接口兼容

## 分支与并行开发（多工作树）

> **🔴 强制规则：任务一律在 `.worktree/` 下的工作分支上进行，不在主工作树的分支上直接开发/提交。**

本机经常有多个 Agent 会话并行开发本项目。多个任务挤在同一个工作区里，切分支、暂存区、未提交改动会互相污染，所以每个任务开一个独立的 git 工作树，任务完成后合并回集成分支 `dev`。

### 分支模型

- `dev` 是唯一集成分支，一切工作的终点；`master` 只用于对外发布，不在其上开发。
- 功能用 `feat/<域>-<主题>`，修复用 `fix/<主题>`；合并回 `dev` 后删除工作分支。
- 主工作树里可能已经有用户自己的在途改动（例如 `src/DAConfigs.h`、`src/DAGui/Chart/*.cpp`）——不要动它们，也不要替用户提交或回滚。

### 开工作树

```bash
bash scripts/worktree-add.sh feat/chart-xyz       # 从最新 dev 切出（分支已存在则直接检出）
bash scripts/worktree-add.sh fix/table-crash dev  # 指定基线分支
bash scripts/worktree-add.sh --list               # 列出工作树
bash scripts/worktree-add.sh --remove feat-chart-xyz   # 删除工作树（保留分支）
```

工作树落在 `<仓库根>/.worktree/<分支名把 / 换成 ->`（已 gitignore）。**不要用裸 `git worktree add`**，`scripts/worktree-add.sh` 额外做了三件在本项目里缺一不可的事：

1. **子模块离线初始化**：新工作树里裸跑 `git submodule update --init` 不会复用主工作树已有的检出，git 会按 `.gitmodules` 的 URL（本项目全部在 gitee）重新 clone，**内网必然失败**。脚本用 `git -c submodule.<名>.url=<本地已有检出> -c protocol.file.allow=always submodule update --init` 从本地克隆（对象硬链接，秒级完成、不联网、不写任何 git config），并逐层递归 SARibbon → qwindowkit → qmsetup → syscmdline 整条嵌套链。
2. **复用预编译的第三方库**：把主工作树的 `bin_<Config>_qt<版本>_<编译器>_<架构>` 以目录联接（junction/软链接）挂进工作树，第三方库不用重编也不用重新下载。由此产生两条纪律：
   - **不要在工作树里执行 `cmake --install`**：安装目录是共享的 `bin_*`，写入会踩到其它并行会话（日常构建、测试都不需要 install，不需要就别装）。
   - 要改 SARibbon/qwt/DAWidgets 并重编第三方库时，在主工作树做完并 install——这是唯一必须串行的步骤。
3. **预配置构建目录**：沿用主工作树 `build/CMakeCache.txt` 的生成器 / Qt 路径 / `DA_ENABLE_TESTING` 等选项预配置 `build/`，保证两边配置一致（测试目标只有 `DA_ENABLE_TESTING=ON` 才会编译）。

### 在工作树里干活

- 构建、测试与主工作树完全一致：`.\scripts\build.ps1 -Target <模块>`、`.\scripts\build.ps1 -Target <模块> -Test`。按领域只跑相关测试用 `.\scripts\test.ps1 -Suite <core|data|table|chart|agent>` 或 `-Changed`（详见 [testing.md](docs/zh/dev-guide/general/testing.md)）；`-Test` 等价于"构建后跑全量套件（不含 bench）"，`-Target` 只作用于构建阶段。
- 新工作树第一次构建是**全量**（没有可复用的构建目录），只构建需要的模块目标（`-Target`）比 `-Full` 快得多。
- 未合并的构建目录、`bin_*` 联接、子模块检出都是工作树私有的，删除工作树不影响主工作树。
- 新工作树里 `git status` 会固定显示一些「噪声」文件（创建时脚本会实测列出来），**不要提交、也不要 checkout 掉**：
  - 仓库里少数提交成 CRLF、而 `.gitattributes` 要求 `eol=lf` 的文件（如 `src/i18n/backup-da_zh_CN.ts`、`plugins/DataAnalysis/PyScripts/DADataAnalysisGui/update-i18n.sh`）——新检出必然与索引不一致，`git checkout` 也修不好；根治办法是单独开任务 `git add --renormalize <文件>` 后提交；
  - `src/DAConfigs.h`——配置期由 `DAConfigs.h.in` 无条件重新生成到源码树（含编译日期），见 `src/CMakeLists.txt`。
- **不要手工 `rm -rf` 工作树目录**：目录联接也是目录，递归删除会跟着清空主工作树的 `bin_*`。删工作树一律用 `--remove`（它先拆联接再删目录）。

### 合并回 `dev`

- 动手前先把 `dev` 的最新改动合进工作分支，收尾前再合一次——让冲突提前暴露，而不是攒到合并那一刻。
- 合并前以**实时状态**为准（`git -C <工作树> branch --show-current`、`git -C <工作树> status --porcelain`），不要相信之前的快照：并行会话可能在你任务中途切走分支、产生在途改动。
- 合并路径按实时状态选：
  1. `dev` 检出在某个工作树且该树干净 → `git -C <该工作树> merge <工作分支>`；
  2. 该树有在途改动或已切走 → **不要动它**（在那里切分支/检出会毁掉对方的在途改动）；只要 `dev` 此刻没被检出，就用临时工作树合并：
     `git worktree add .worktree/_merge-dev dev && git -C .worktree/_merge-dev merge --ff-only <工作分支>`，完成后 `bash scripts/worktree-add.sh --remove _merge-dev`；
  3. `dev` 被占且无法走上述路径 → 与用户协调，不要抢别人正在用的工作树。
- 合并后重跑构建 + 测试全绿再收尾；然后 `git branch -d <工作分支>`、`bash scripts/worktree-add.sh --remove <名字>`。
- **「任务完成」包含「已合并回 `dev` 并清理工作树」**，不要把冲突、分叉或"没合并回 dev"的状态留给下一个任务。

## Git 提交规范

**每完成一个完整任务就提交一次，不要只改不提交**；提交信息用 **Conventional Commits**，描述用中文。

- 类型取自 `feat` / `fix` / `docs` / `style` / `refactor` / `perf` / `test` / `build` / `ci` / `chore` / `revert`，格式 `type(scope): 中文描述`（`(scope)` 可省略）。
- **只提交本次任务相关的文件，不要用 `git add -A`**——工作树里固定存在生成物/换行符噪声（见上节），且主工作树可能有其它会话的在途改动。
- 提交尽量原子化：每个提交尽量能独立构建、测试、审查和回滚，避免把一个大任务全部攒到最后一次性提交；这样也能缩小合并冲突的范围。
- 版本遵循 **SemVer**，版本号在顶层 `CMakeLists.txt` 的 `DA_VERSION_MAJOR` / `DA_VERSION_MINOR` / `DA_VERSION_PATCH`。
- **发版前必须先完成根目录 `changelog.md` 的更新**；每个任务都要判断是否产生了用户可见的功能变化，有就及时补进「未发布」小节（更新日志面向用户，只写功能变化，不写实现细节），避免发版前集中补记。
- 合并回 `dev`、删除工作树与分支是「任务完成」的一部分（见上节）。
- **除非用户明确要求，不要执行 `git push`**。本仓库配了多个远端：`origin`（gitee，`dev` 的跟踪远端）、`github`、`ali`；需要推时默认推当前分支的跟踪远端，不要顺手推其它远端。

## COMMANDS

> **🔴 强制规则：构建前必须先阅读 root `build.md`**
>
> 不要凭记忆或假设执行构建命令。`build.md` 包含完整的构建流程、常见问题排查和 Agent 快速参考。
> 如果构建失败，**首先检查 `build.md` 中的"常见构建问题"章节**，不要自行猜测原因。

### 日常构建（Agent 直接执行）

> **前提**：第三方库已编译安装（项目根目录下 `bin_*` 安装目录已存在）。第三方库仅需首次构建或 submodule 更新时编译，日常开发无需重复。

#### Windows（使用脚本，推荐）

`scripts/build.ps1` 自动探测 Qt/VS 路径，**Agent 在 Windows 上应优先使用此脚本**。

```powershell
.\scripts\build.ps1 -Target DAPyWorkFlow       # 编译指定模块
.\scripts\build.ps1 -Target DAPyWorkFlow -Test  # 编译并运行测试
.\scripts\build.ps1 -Full                        # 完整构建
.\scripts\build.ps1 -Clean                       # 清理重新配置+编译
```

> **🔴 Windows 禁止使用 Ninja 生成器**：必须使用 Visual Studio 生成器。PowerShell 中 MSVC 环境无法正确注入，Ninja 会导致 `fatal error C1083: 无法打开包括文件: "type_traits"` 等错误。
>
> 如果 `build/` 目录已存在且是用 Ninja 配置的，必须使用 `.\scripts\build.ps1 -Clean` 清理后重新配置。

#### Linux / WSL

```bash
cmake -S . -B build-linux -G Ninja -DCMAKE_BUILD_TYPE=Release
cmake --build build-linux --parallel
```

### 首次构建：编译第三方库

仅首次构建或第三方库 submodule 有更新时需要执行。产物安装到 `bin_<BuildType>_qt<QtVersion>_<Compiler>_<Arch>/`。

```powershell
# Windows
cmake -S src/3rdparty -B build-3rdparty -G "Visual Studio 16 2019" -A x64 -DCMAKE_PREFIX_PATH="C:/Qt/6.7.3/msvc2019_64"
cmake --build build-3rdparty --config Release --parallel
cmake --install build-3rdparty --config Release
```

```bash
# Linux / WSL
cmake -S src/3rdparty -B build-linux-3rdparty -G Ninja -DCMAKE_BUILD_TYPE=Release
cmake --build build-linux-3rdparty --parallel
cmake --install build-linux-3rdparty
```

### 运行测试

#### Windows

```powershell
# 按套件跑（推荐）：只构建并运行相关领域，-Changed 按 git 改动自动挑
.\scripts\test.ps1 -Suite table
.\scripts\test.ps1 -Changed
.\scripts\test.ps1 -All          # 全量（不含 bench）；加 -Bench 才跑性能/基准用例
.\scripts\test.ps1 -List         # 查看套件与测试清单

# 构建后跑全量套件（-Target 只影响构建阶段，不影响测试选择）
.\scripts\build.ps1 -Target DAPyWorkFlow -Test

# 手动（Qt Test 在 Windows 上 stdout 不可见，必须用 -o）
.\build\bin\Release\<测试模块>.exe -o test_result.txt
Get-Content test_result.txt
```

#### Linux / WSL

```bash
./build-linux/src/tst/<测试模块>/<测试模块> -o test_result.txt
cat test_result.txt
```

| 注意事项 | Windows | Linux |
|----------|---------|-------|
| 测试 exe 路径 | VS: `build\src\tst\<模块>\<Config>\` | Ninja: `build-linux/src/tst/<模块>/` |
| 输出捕获 | **必须**用 `-o file.txt` | 可直接 stdout 或 `-o file.txt` |
| 退出码 | `$LASTEXITCODE` | `$?` 或 `echo $?` |

### 生成器选择

| 平台 | 推荐生成器 | 说明 |
|------|-----------|------|
| **Windows** | Visual Studio | 自动检测 MSVC，无需手动初始化环境 |
| **Windows** | Ninja ⚠️ | **必须**在 Developer Command Prompt 中运行 |
| **Linux / WSL** | Ninja ✅ 推荐 | 编译速度快，无需特殊环境设置 |

## 跨平台构建注意 (Linux / WSL)

项目原本在 Windows 下开发，Linux/WSL 构建需注意以下差异：

### Windows-only 代码需 `if(WIN32)` 保护

以下模块/链接选项仅在 Windows 有效，必须在 `if(WIN32)` 内：

- `Qt6::AxContainer` — MSVC ActiveX 容器，Linux 无此模块
- `DAWorkbench::DAAxOfficeWrapper` — Office 封装库，仅 Win
- `/SUBSYSTEM:WINDOWS`、`/SUBSYSTEM:CONSOLE` — MSVC 链接器选项，Linux GCC 不识别

### Linux uint64_t ≠ unsigned long long

Linux GCC 下 `uint64_t` 是 `unsigned long`，MSVC 下是 `unsigned long long`。调用 `QDomElement::setAttribute(ulonglong)` 或 `QVariant` 相关函数时会产生重载歧义。

- **解决方案**：使用 `qulonglong`（Qt 类型，跨平台统一为 `unsigned long long`）或 `static_cast<qulonglong>()` 显式转换

## ANTI-PATTERNS (THIS PROJECT)

- QwtPlotItem相关的类不继承QObject，不要使用Qt的信号槽机制，继承 Qwt 非 QObject 类时**不能使用 Q_OBJECT 宏**
- 禁止使用 `slot`、`signal` 小写命名的宏，统一使用 `Q_SLOTS`、`Q_SIGNALS`
- 禁止在头文件中写入类成员函数的 Doxygen 块注释（仅限类的注释、信号注释、枚举注释）
- **设置类窗口**统一使用 `src/DAGui/Workflow/NodeSetting/` 中基于 `DAPropertyFormWidget` 的通用参数面板
- **禁止在错误的模块创建类** — 创建新类前必须对照 § MODULE DEPENDENCY 确定它属于哪个模块（典型反面：通用工具放进 DAPyWorkFlow）
- **禁止对非 const Qt 容器直接使用范围迭代** — `for(T& v : container)` 和 `for(const T& v : container)` 对非 const 容器都会触发 COW 深拷贝。必须用 `const` 声明容器或 `std::as_const()` 包裹（详见 § Qt 容器范围迭代）
- **禁止在 `.cpp` 中使用 Qt↔Python 类型转换而未 `#include "DAPybind11QtCaster.hpp"`** — pybind11 的 `type_caster` 是 **per-translation-unit** 生效的，仅 include `DAPybind11InQt.h` 不够。每个 `.cpp` 文件只要出现以下任意调用形式，就必须在该文件顶部 include `src/DAPyBindQt/DAPybind11QtCaster.hpp`：
  - `attr(...)(QString)` / `attr(...)(QVariant)` / `attr(...)(QDateTime)` 等 — 把 Qt 类型作为参数传给 Python 可调用对象
  - `pybind11::cast(QString)` / `pybind11::cast<QVariant>(...)` — 显式 cast Qt 类型
  - `.cast<QString>()` / `.cast<QVariant>()` — 从 Python 对象 cast 到 Qt 类型
  - 涉及的 Qt 类型包括：`QString`、`QByteArray`、`QDate`、`QTime`、`QDateTime`、`QList<T>`、`QVector<T>`(Qt5)、`QSet<T>`、`QHash<K,V>`、`QMap<K,V>`、`QVariant`

  遗漏 include **不会编译报错**（头文件间接可见时能编译通过），但运行时会抛 `Unable to convert call argument 'N' of type 'QString' to Python object`，且异常被 `dealException` 吞掉后表现为后续业务逻辑静默失败（如节点查找 KeyError、数据丢失等），极难排查。详见 `docs/zh/dev-guide/python-binding/dapybind11-qt-caster.md` 与 `src/DAPyWorkFlow/AGENTS.md` § 类型转换铁律
- **禁止在 GUI 主线程执行 O(N) 的 Python 计算，或让轮询槽只查状态、不让出 GIL** — 内嵌解释器由 GUI 线程初始化后一直持有 GIL，后台 Python 线程只能在主线程让出 GIL 的窗口里推进；只轮询不让出会让任务耗时 ≈ 工作块数 × 轮询周期（实测 900 万点信号频谱从数秒拖到 20 分钟）。必须 `pybind11::gil_scoped_release` + `QThread::msleep(10 ms 级)`，详见 [embedded-python-gil.md](docs/zh/dev-guide/python-binding/embedded-python-gil.md)
- **禁止对同一份 O(N) Python 分析重复提交** — 视图 showEvent、连接完成、resize 防抖、多个入口都会重复请求同一份分析；必须按业务键（类型 + 对象 + 参数版本 + 请求尺寸/区段）去重（参考 `DASignalAnalysisWorker::dedupeKey`），否则同一份计算会被跑多遍、出图成倍变慢
- **禁止假设「起了 Python 后台线程就会并行跑」** — 在嵌入式 Python 里后台线程的推进由轮询窗口决定，性能评估与排查必须按 [GIL 架构约束](docs/zh/dev-guide/python-binding/embedded-python-gil.md) 的判定方法（耗时 ≈ 工作块数 × 轮询间隔即为 GIL 饥饿指纹）
- **禁止在源码中直接写中文作为 UI 显示文本** — 必须用 `tr("English") //cn:中文`（C++）或 `_("English") # cn:中文`（Python）模式。源文本统一英文，翻译放 `.ts`/`.po` 文件。详见 § 国际化（i18n）规范
- **禁止翻译 `@NodeDef(name=...)`** — `name` 参与 `qualified_name` 序列化（如 `DASystemNodes.Delay`），翻译会破坏已存工程的节点匹配。`category`/`description` 可翻译
- **禁止翻译开发诊断日志** — `qInfo`/`qWarning`/`qCritical`/`qDebug`/`logger.*`/`print` 只写日志文件不进 UI 队列，保持纯英文便于跨语言检索
- **禁止用 `da*` 宏输出开发诊断信息** — `daInfo`/`daWarning`/`daCritical` 会进 UI 消息队列（用户可见）且必须翻译；带 `ClassName::method:` 前缀的技术诊断、异常 `what()` 转储等开发诊断应改用 `q*` 宏保持英文。详见 § 国际化规范
- **禁止在 Python 节点包中遗漏 `setup_i18n()` 调用** — 必须在包 `__init__.py` 顶部、节点模块导入之前调用 `setup_i18n()`，否则 `_()` 未定义会导致节点注册失败
- **禁止在 `docs/` 里使用 MkDocs Material / pymdownx 专有 Markdown 语法** — `!!!` 提示框、`=== "标签"` 标签页、`:material-xxx:` 图标只在 MkDocs 站点上渲染，粘到 GitHub、CSDN 等平台会原样显示成文字。提示框改用「引用块 + 加粗 emoji 标签」（`> **⚠️ 标题**`，正文逐行带 `>` 前缀），多选一的并列内容改用加粗小标题。站点侧由 `docs/css/extra.css` 把这些引用块渲染回提示框外观。写法与 emoji 对照表见 [docs/doc-writing-guide.md](docs/doc-writing-guide.md) § Markdown 语法约定


## 相关文件

| 文件 | 说明 |
|------|------|
| [README.md](README.md) | 项目简介和第三方库说明 |
| [docs/doc-writing-guide.md](docs/doc-writing-guide.md) | 文档撰写规范手册，涉及文档撰写时阅读 |
| [DESIGN.md](DESIGN.md) | 统一视觉设计规范（UI 设计 + 图标设计 + 色系），涉及界面或 SVG 图标设计时阅读 |
| [docs/zh/index.md](docs/zh/index.md) | 中文文档入口 |

## NOTES

- Python 解释器路径通过 `DAPyInterpreter::getPythonInterpreterPath()` 自动检测
- 第三方库 (SARibbon, qwt, Qt-Advanced-Docking-System 等) 需先通过 `src/3rdparty/CMakeLists.txt` 编译安装
- `src/3rdparty/qwt/` 是 Qwt 7.x 维护分支, 有自己的 AGENTS.md
- CI 只有一条构建流水线 `.github/workflows/release.yml`：tag `v*.*.*` 出草稿 Release；`master` push 跑全量构建+打包自检（不发版）；PR 默认只跑翻译校验，需要全量时给 PR 打 `ci-run` 标签
- 草稿 Release 发布（publish）后会由 `.github/workflows/sync-gitee.yml` 自动同步到 Gitee：缺 tag 则推 tag、建/更新 Gitee 发行版（说明追加同步标记）、同步附件（>90MB 的便携包自动 7z 分卷上传，Gitee 单附件上限 100MB），并只保留最近 3 个 Gitee 发行版（旧版先删附件再删发行版以释放 1GB 配额）。依赖仓库 secrets `GITEE_USERNAME` / `GITEE_TOKEN`；`release` 事件用的是默认分支上的工作流定义，所以该工作流需先合入 `master` 才会自动触发，也可以 `workflow_dispatch` 指定 tag 手动补同步
- 崩溃转储 (.dmp) 生成在 `dumps/` 目录，由 `DADumpCapture` 管理
- 翻译文件通过 CMake option `DA_ENABLE_AUTO_TRANSLATE` 自动生成
- 构建请优先阅读 root `build.md`（包含 PowerShell 专用说明），或直接使用 `scripts/build.ps1`
- `src/DAGui/Workflow/NodeSetting/` 为工作流节点通用设置面板模块，遵循 ChartSetting 的三层架构 (基类→面板→具体面板 + 单例工厂 + QStackedWidget 调度器)
- 如果你首次编译或者首次使用`git worktree`命令,你需要先拉取第三方库：`git submodule update --init --recursive`
- 第三方库有如下几个库也是我维护，你在此项目中是可用改动的：`src\3rdparty\SARibbon`、`src\3rdparty\qwt`、`src\3rdparty\DAWidgets`,除了这三个库，其它第三方库禁止改动其代码
- 在涉及界面的开发时，需要思考这个界面的控件是否可以放到`src\3rdparty\DAWidgets`作为通用模块，可以在其他模块复用，是否能想到第二个、与当前业务无关的复用场景？只有一个使用点的控件不进，API 是否能稳定下来、是否能写 QtTest？一次性业务弹窗不进。只依赖 Qt / DAWidgets？只要 include 了项目内其它模块，就不能进 DAWidgets。如果适合，则可放到DAWidgets；
