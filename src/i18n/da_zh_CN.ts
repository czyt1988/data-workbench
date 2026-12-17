<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE TS>
<TS version="2.1" language="zh_CN">
<context>
    <name>AppMainWindow</name>
    <message>
        <location filename="../APP/AppMainWindow.ui" line="+14"/>
        <source>DA-Workflow</source>
        <translation>DA-Workflow</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>Open</source>
        <translation>打开</translation>
    </message>
    <message>
        <location line="+9"/>
        <source>save</source>
        <translation>保存</translation>
    </message>
    <message>
        <location line="+9"/>
        <source>saveAs</source>
        <translation>另存为</translation>
    </message>
    <message>
        <location line="+9"/>
        <source>redo</source>
        <translation>重做</translation>
    </message>
    <message>
        <location line="+9"/>
        <source>undo</source>
        <translation>撤销</translation>
    </message>
    <message>
        <location line="+9"/>
        <source>plugin</source>
        <translation>插件</translation>
    </message>
    <message>
        <location line="+9"/>
        <source>Show Work Flow Area</source>
        <translation>工作流区域</translation>
    </message>
    <message>
        <location line="+9"/>
        <source>Show Chart Area</source>
        <translation>绘图区域</translation>
    </message>
    <message>
        <location line="+9"/>
        <source>Show Table Area</source>
        <translation>表格区域</translation>
    </message>
    <message>
        <location line="+9"/>
        <source>Show Infomation Window</source>
        <translation>信息窗口</translation>
    </message>
</context>
<context>
    <name>DA::AppMainWindow</name>
    <message>
        <location filename="../APP/AppMainWindow.cpp" line="+86"/>
        <source>Initializing core interface...</source>
        <translation>正在初始化核心接口...</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Creating user interface...</source>
        <translation>正在创建用户界面...</translation>
    </message>
    <message>
        <location line="+31"/>
        <source>Restore UI state</source>
        <translation>加载界面状态信息</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Loading plugins...</source>
        <translation>正在加载插件...</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Preparing interface...</source>
        <translation>正在准备界面...</translation>
    </message>
    <message>
        <location line="+76"/>
        <source>Question</source>
        <translation>疑问</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Do you need to save the project?</source>
        <translation>是否保存工程？</translation>
    </message>
    <message>
        <location line="+114"/>
        <source>Untitled</source>
        <translation>未命名</translation>
    </message>
    <message>
        <location line="+12"/>
        <source>Topology execution completed</source>
        <translation>拓扑执行完成</translation>
    </message>
    <message>
        <location line="+0"/>
        <location line="+2"/>
        <source>Information</source>
        <translation>信息</translation>
    </message>
    <message>
        <location line="+0"/>
        <source>Topology execution failed</source>
        <translation>拓扑执行失败</translation>
    </message>
    <message>
        <location line="+133"/>
        <source>failed to restore UI state</source>
        <translation>恢复界面状态过程中出错</translation>
    </message>
    <message>
        <location line="+20"/>
        <source>cannot read UI state file %1: %2</source>
        <translation>无法读取界面状态文件%1，原因：%2</translation>
    </message>
    <message>
        <location line="+18"/>
        <source>UI state has been reset, the default layout will be applied on next launch</source>
        <translation>界面状态已重置，默认布局将在下次启动时应用</translation>
    </message>
    <message>
        <location line="+13"/>
        <source>Default layout snapshot is not ready</source>
        <translation>默认布局快照尚未就绪</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>Default layout restored</source>
        <translation>已恢复默认布局</translation>
    </message>
    <message>
        <location line="+29"/>
        <source>Project auto-saved</source>
        <translation>工程已自动保存</translation>
    </message>
</context>
<context>
    <name>DA::DAActionsInterface</name>
    <message>
        <location filename="../DAInterface/DAActionsInterface.cpp" line="+119"/>
        <source>DAActionsInterface::recordAction received a null action</source>
        <translation>DAActionsInterface::recordAction 收到空 action</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>DAActionsInterface::recordAction(QAction objname=%1) received a duplicate object name, the previous record will be overwritten</source>
        <translation>DAActionsInterface::recordAction(QAction objname=%1) 收到重复的对象名，之前的记录将被覆盖</translation>
    </message>
</context>
<context>
    <name>DA::DAAgentBridge</name>
    <message>
        <location filename="../DAAgent/DAAgentBridge.cpp" line="+198"/>
        <source>Agent process startup timed out</source>
        <translation>Agent 进程启动超时</translation>
    </message>
    <message>
        <location line="+49"/>
        <source>Agent subprocess not ready within %1 ms, initialization may have failed, check logs</source>
        <translation>Agent 子进程启动后 %1 毫秒内未就绪，初始化可能失败，请查看日志排查</translation>
    </message>
    <message>
        <location line="+213"/>
        <location line="+1062"/>
        <source>Message not sent: agent subprocess is not running</source>
        <translation>消息未发送：agent 子进程未运行</translation>
    </message>
    <message>
        <location line="-1020"/>
        <source>Answer not sent: agent subprocess is not running</source>
        <translation>回答未发送：agent 子进程未运行</translation>
    </message>
    <message>
        <location line="+877"/>
        <source>Agent process crashed (exit code %1), recovering... (%2/%3)</source>
        <translation>Agent 进程异常退出（代码 %1），正在恢复... (%2/%3)</translation>
    </message>
    <message>
        <location line="+24"/>
        <source>Agent process crashed repeatedly (%1 times), please restart the application</source>
        <translation>Agent 进程多次异常退出（%1 次），请重启程序</translation>
    </message>
    <message>
        <location line="+48"/>
        <source>Agent response timeout (no activity for %1 minutes)</source>
        <translation>Agent 响应超时（%1 分钟无活动）</translation>
    </message>
</context>
<context>
    <name>DA::DAAgentDockAreaTitleBar</name>
    <message>
        <location filename="../DAGui/Agent/DAAgentDockAreaTitleBar.cpp" line="+27"/>
        <source>New Session</source>
        <translation>新建会话</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>Session Manager</source>
        <translation>会话管理</translation>
    </message>
</context>
<context>
    <name>DA::DAAgentDockWidget</name>
    <message>
        <location filename="../DAGui/Agent/DAAgentDockWidget.cpp" line="+302"/>
        <source>No agent session is open</source>
        <translation>没有打开的 Agent 会话</translation>
    </message>
    <message>
        <location line="+3"/>
        <location line="+193"/>
        <location line="+5"/>
        <source>New Session</source>
        <translation>新建会话</translation>
    </message>
    <message>
        <location line="-117"/>
        <source>Rename Session</source>
        <translation>重命名会话</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Session name:</source>
        <translation>会话名称：</translation>
    </message>
    <message>
        <location line="+20"/>
        <source>Delete Session</source>
        <translation>删除会话</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Delete session &quot;%1&quot;? Its chat history will be removed.</source>
        <translation>删除会话“%1”？其聊天记录将被移除。</translation>
    </message>
    <message>
        <location line="+302"/>
        <source>Session &quot;%1&quot; is waiting for your input. What do you want to do?</source>
        <translation>会话“%1”正在等待你的输入。要如何处理？</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Session &quot;%1&quot; is still running. What do you want to do?</source>
        <translation>会话“%1”仍在运行中。要如何处理？</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Close Session</source>
        <translation>关闭会话</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Keep Running in Background</source>
        <translation>后台继续运行</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Stop Session and Close</source>
        <translation>停止会话并关闭</translation>
    </message>
</context>
<context>
    <name>DA::DAAgentEditorDialog</name>
    <message>
        <location filename="../APP/Dialog/DAAgentEditorDialog.cpp" line="+27"/>
        <source>New Agent</source>
        <translation>新增 Agent</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Edit Agent</source>
        <translation>编辑 Agent</translation>
    </message>
    <message>
        <location line="+12"/>
        <source>Title:</source>
        <translation>标题：</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Enter agent title</source>
        <translation>请输入 Agent 标题</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Prompt content:</source>
        <translation>提示词内容：</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>Write prompt content here (Markdown supported)</source>
        <translation>在此编写提示词内容（支持 Markdown）</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>Save</source>
        <translation>保存</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Cancel</source>
        <translation>取消</translation>
    </message>
    <message>
        <location line="+24"/>
        <location line="+8"/>
        <source>Tip</source>
        <translation>提示</translation>
    </message>
    <message>
        <location line="-7"/>
        <source>Title cannot be empty</source>
        <translation>标题不能为空</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>An agent named &quot;%1&quot; already exists, please choose another title</source>
        <translation>已存在同名 Agent「%1」，请更换标题</translation>
    </message>
</context>
<context>
    <name>DA::DAAgentManagerDialog</name>
    <message>
        <location filename="../APP/Dialog/DAAgentManagerDialog.cpp" line="+25"/>
        <source>Agent Manager</source>
        <translation>Agent 管理</translation>
    </message>
    <message>
        <location line="+29"/>
        <location line="+46"/>
        <source>Add</source>
        <translation>添加</translation>
    </message>
    <message>
        <location line="-45"/>
        <location line="+46"/>
        <source>Edit</source>
        <translation>编辑</translation>
    </message>
    <message>
        <location line="-45"/>
        <location line="+46"/>
        <source>Delete</source>
        <translation>删除</translation>
    </message>
    <message>
        <location line="-40"/>
        <source>Prompt Library</source>
        <translation>提示词库</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>Close</source>
        <translation>关闭</translation>
    </message>
    <message>
        <location line="+23"/>
        <source>Subagent definitions available for dispatch. Edit to change tools or instructions.</source>
        <translation>可派发的子 Agent 定义，编辑可调整工具白名单与提示词。</translation>
    </message>
    <message>
        <location line="+15"/>
        <source>Subagents</source>
        <translation>子 Agent</translation>
    </message>
    <message>
        <location line="+70"/>
        <location line="+40"/>
        <location line="+28"/>
        <location line="+81"/>
        <location line="+45"/>
        <location line="+29"/>
        <source>Tip</source>
        <translation>提示</translation>
    </message>
    <message>
        <location line="-222"/>
        <location line="+40"/>
        <location line="+109"/>
        <location line="+45"/>
        <source>Save failed</source>
        <translation>保存失败</translation>
    </message>
    <message>
        <location line="-138"/>
        <location line="+155"/>
        <source>Confirm Delete</source>
        <translation>确认删除</translation>
    </message>
    <message>
        <location line="-154"/>
        <source>Are you sure to delete agent &quot;%1&quot;?</source>
        <translation>确定删除 Agent「%1」吗？</translation>
    </message>
    <message>
        <location line="+11"/>
        <location line="+155"/>
        <source>Delete failed</source>
        <translation>删除失败</translation>
    </message>
    <message>
        <location line="-11"/>
        <source>Are you sure to delete subagent &quot;%1&quot;?</source>
        <translation>确定删除子 Agent「%1」吗？</translation>
    </message>
</context>
<context>
    <name>DA::DAAgentModule</name>
    <message>
        <location filename="../DAAgent/DAAgentModule.cpp" line="+2652"/>
        <source>The agent ended this turn after %1 tool calls, but its last message looks like an unfinished plan (e.g. announcing a next step without executing it). Send a message such as &quot;continue&quot; to let it finish.</source>
        <translation>Agent 在执行 %1 轮工具调用后结束了本轮，但最后的回复疑似未完成的计划（如宣称下一步却未执行）。可发送“继续”等消息让它完成剩余工作。</translation>
    </message>
    <message>
        <location line="-2266"/>
        <source>Agent system prompt file is empty, fallback to built-in default: %1</source>
        <translation>Agent 系统提示词文件为空，回退到内置默认提示词：%1</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Failed to read Agent system prompt file, fallback to built-in default: %1</source>
        <translation>读取 Agent 系统提示词文件失败，回退到内置默认提示词：%1</translation>
    </message>
    <message>
        <location line="+351"/>
        <source>LLM is not configured, cannot start agent. Please configure LLM in settings first.</source>
        <translation>LLM 未配置，无法启动 Agent，请先在设置中配置 LLM。</translation>
    </message>
    <message>
        <location line="+2"/>
        <location line="+1383"/>
        <source>LLM is not configured. Please configure LLM in settings first.</source>
        <translation>LLM 未配置，请先在设置中配置 LLM。</translation>
    </message>
    <message>
        <location line="-1372"/>
        <source>Cannot find Python interpreter path, please configure it in settings</source>
        <translation>无法找到 Python 解释器路径，请在设置页配置 Python 解释器</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Cannot find agent_runner.py path: %1</source>
        <translation>无法找到 agent_runner.py 路径: %1</translation>
    </message>
    <message>
        <location line="+1366"/>
        <source>LLM is not configured, skip agent analysis. Please configure LLM in settings first.</source>
        <translation>LLM 未配置，跳过 Agent 分析，请先在设置中配置 LLM。</translation>
    </message>
</context>
<context>
    <name>DA::DAAgentPermissionSettingsWidget</name>
    <message>
        <location filename="../APP/SettingPages/DAAgentPermissionSettingsWidget.cpp" line="+116"/>
        <source>Default Permission Mode</source>
        <translation>默认权限模式</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Auto (rules + judge)</source>
        <translation>自动（规则+判官）</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Manual (ask every write/code)</source>
        <translation>手动（写入/代码每次询问）</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Full Auto (yolo)</source>
        <translation>全自动（yolo）</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Mode:</source>
        <translation>模式：</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Approval</source>
        <translation>审批</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Max wait for user approval on file writes / code execution</source>
        <translation>文件写入/代码执行等待用户批准的最长时间</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Approval timeout:</source>
        <translation>审批超时：</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>In manual mode, also ask before in-app chart edits</source>
        <translation>手动模式下，应用内图表修改也需询问</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Code Judge (optional)</source>
        <translation>代码判官（可选）</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Leave empty to disable the judge</source>
        <translation>留空则不启用判官</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Judge model:</source>
        <translation>判官模型：</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Judge timeout:</source>
        <translation>判官超时：</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>When the judge model is not configured, Auto mode still asks for approval on every code execution (even if no dangerous pattern matches). Configuring a judge enables automatic allow/deny for gray-area code, and code matching no pattern is then allowed silently.</source>
        <translation>未配置判官模型时，自动模式对代码执行仍会逐次询问（即使未命中任何危险模式）；配置判官后可对灰区代码自动放行/拒绝，未命中模式的代码将静默放行。</translation>
    </message>
    <message>
        <location line="+9"/>
        <source>File Path Rules</source>
        <translation>文件路径规则</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Evaluated in order, first match wins; file writes matching no rule ask for approval. Variables: ${workspace}, ${project}, ${data}, ${exe}, ${home}. Global deny rows (tool = *, action = deny) are hard safety rules and cannot be edited or removed.</source>
        <translation>按顺序求值、首条命中生效；未命中规则的写入将征求确认。可用变量：${workspace}、${project}、${data}、${exe}、${home}。全局拒绝行（工具 = *、动作 = deny）为硬性安全规则，不可编辑或删除。</translation>
    </message>
    <message>
        <location line="+7"/>
        <location line="+60"/>
        <source>Tool</source>
        <translation>工具</translation>
    </message>
    <message>
        <location line="-59"/>
        <source>Scope (glob)</source>
        <translation>范围（glob）</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Action</source>
        <translation>动作</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>Add Rule</source>
        <translation>新增规则</translation>
    </message>
    <message>
        <location line="+1"/>
        <location line="+59"/>
        <source>Remove Selected</source>
        <translation>删除选中</translation>
    </message>
    <message>
        <location line="-51"/>
        <source>Code Danger Patterns (Auto mode)</source>
        <translation>代码危险模式（自动模式）</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>One regular expression per line; invalid expressions are skipped. Deny patterns reject code outright; Escalate patterns are referred to the judge model. Note: this judging layer is an advisory defense, not a security boundary — static patterns can be bypassed by obfuscation (e.g. indirect attribute access, importing a malicious module from a clean entry script, rewriting the script after judging). For strict scenarios use Manual mode.</source>
        <translation>每行一条正则表达式；非法表达式将被跳过。拒绝（deny）模式直接拒绝代码；升级（escalate）模式交由判官模型裁决。注意：判定层是咨询性防线而非安全边界——静态模式可被混淆绕过（如间接属性访问、经干净入口脚本导入恶意模块、判定后改写脚本等）。严格场景请使用手动（manual）模式。</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>Deny patterns (matched =&gt; reject):</source>
        <translation>拒绝模式（命中即拒绝）：</translation>
    </message>
    <message>
        <location line="+2"/>
        <location line="+5"/>
        <source>One regex per line</source>
        <translation>每行一条正则</translation>
    </message>
    <message>
        <location line="-2"/>
        <source>Escalate patterns (matched =&gt; consult judge):</source>
        <translation>升级模式（命中交判官裁决）：</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>Tool Tier Overrides</source>
        <translation>工具分级覆盖</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Explicitly assign a risk tier to a tool (typically plugin tools). Unlisted unknown plugin tools default to the &quot;unknown&quot; tier, which asks for approval in Auto/Manual modes; e.g. map a known-reversible chart plugin tool to inapp_mutate to let it pass silently.</source>
        <translation>为工具显式指定风险分级（通常用于插件工具）。未列出的未知插件工具默认归入 &quot;unknown&quot; 分级，在自动/手动模式下会征求确认；例如可把已知可逆的图表类插件工具归入 inapp_mutate 使其静默放行。</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>Tier</source>
        <translation>分级</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>Add Override</source>
        <translation>新增覆盖</translation>
    </message>
    <message>
        <location line="+115"/>
        <source>Hard safety rule: cannot be edited or removed</source>
        <translation>硬性安全规则：不可编辑或删除</translation>
    </message>
    <message>
        <location filename="../APP/SettingPages/DAAgentPermissionSettingsWidget.h" line="+35"/>
        <source>Agent Permission Settings</source>
        <translation>Agent 权限设置</translation>
    </message>
</context>
<context>
    <name>DA::DAAgentSessionChatWidget</name>
    <message>
        <location filename="../DAGui/Agent/DAAgentSessionChatWidget.cpp" line="+405"/>
        <source>Send</source>
        <translation>发送</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Stop</source>
        <translation>终止</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Ready</source>
        <translation>就绪</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Agent starting...</source>
        <translation>Agent 启动中...</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Agent thinking...</source>
        <translation>Agent 思考中...</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Stopping...</source>
        <translation>终止中...</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Type a message...</source>
        <translation>输入消息...</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>tokens: -</source>
        <translation>Token: -</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>input: %1</source>
        <translation>输入：%1</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>output: %1</source>
        <translation>输出：%1</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>total: %1</source>
        <translation>总计：%1</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>window: %1</source>
        <translation>窗口：%1</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>source: %1</source>
        <translation>来源：%1</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>unknown</source>
        <translation>未知</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>No model</source>
        <translation>无模型</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Select LLM model</source>
        <translation>选择 LLM 模型</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Providers</source>
        <translation>供应商</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Back</source>
        <translation>返回</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Details</source>
        <translation>详细信息</translation>
    </message>
    <message>
        <location line="-138"/>
        <location line="+139"/>
        <source>Copy</source>
        <translation>复制</translation>
    </message>
    <message>
        <location line="-130"/>
        <source>Paste</source>
        <translation>粘贴</translation>
    </message>
    <message>
        <location line="+9"/>
        <source>Select All</source>
        <translation>全选</translation>
    </message>
    <message>
        <location line="+122"/>
        <source>Copied</source>
        <translation>已复制</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>[truncated]</source>
        <translation>[已截断]</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Permission mode</source>
        <translation>权限模式</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Full Auto</source>
        <translation>全自动</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Auto</source>
        <translation>自动</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Ask Every Time</source>
        <translation>每次询问</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Run everything without asking (system directories still blocked)</source>
        <translation>全部直接执行不再询问（系统目录仍拦截）</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Reads and chart edits pass; file writes and code execution judged by rules</source>
        <translation>读取与图表编辑放行；文件写入与代码执行按规则判定</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>File writes and code execution need approval every time</source>
        <translation>文件写入与代码执行每次都需批准</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Switch to Full Auto mode? Code execution and file writes will no longer ask for confirmation.</source>
        <translation>切换到全自动模式？代码执行与文件写入将不再请求确认。</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Switch</source>
        <translation>切换</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Cancel</source>
        <translation>取消</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>needs your approval</source>
        <translation>需要你的批准</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Approve</source>
        <translation>批准</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Deny</source>
        <translation>拒绝</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Approve &amp;&amp; remember for this session</source>
        <translation>批准并本会话记住</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Approved</source>
        <translation>已批准</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Denied</source>
        <translation>已拒绝</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Approved (remembered for this session)</source>
        <translation>已批准（本会话已记住）</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>%1 more lines</source>
        <translation>还有 %1 行</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>From subagent: %1</source>
        <translation>来自子 Agent：%1</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>result truncated</source>
        <translation>结果已截断</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Answer not sent, please retry</source>
        <translation>回答未发送，请重试</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Submit</source>
        <translation>提交</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Type your own answer...</source>
        <translation>输入自定义回答...</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>%1 session(s) from the previous project are still running in the background</source>
        <translation>%1 个上一工程的会话仍在后台运行</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Click to view and stop these sessions</source>
        <translation>点击查看并停止这些会话</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>%1 subagent task(s)</source>
        <translation>%1 个子 Agent 任务</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>%1/%2 done</source>
        <translation>%1/%2 已完成</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>completed</source>
        <translation>已完成</translation>
    </message>
    <message>
        <location line="+579"/>
        <source>Failed after repeated retries: rate limited</source>
        <translation>多次重试后仍失败：服务限流</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Failed after repeated retries: network error</source>
        <translation>多次重试后仍失败：网络错误</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Failed after repeated retries: server error</source>
        <translation>多次重试后仍失败：服务器错误</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Request was rejected by the LLM service, see details for the original error</source>
        <translation>请求被 LLM 服务拒绝，原始错误见详情</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>Agent response timeout</source>
        <translation>Agent 响应超时</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Agent process crashed, recovering...</source>
        <translation>Agent 进程异常退出，正在恢复...</translation>
    </message>
    <message>
        <location line="-620"/>
        <location line="+17"/>
        <source>queued</source>
        <translation>排队中</translation>
    </message>
    <message>
        <location line="-16"/>
        <location line="+17"/>
        <source>running</source>
        <translation>运行中</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>done</source>
        <translation>完成</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>failed</source>
        <translation>失败</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>timeout</source>
        <translation>超时</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>stopped</source>
        <translation>已停止</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Load earlier messages</source>
        <translation>加载更早消息</translation>
    </message>
    <message>
        <location line="+36"/>
        <source>The permission mode is Full Auto from last session. Code execution and file writes will run without asking. Keep Full Auto mode?</source>
        <translation>上次会话留在全自动权限模式。代码执行与文件写入将不再询问直接执行。是否保持全自动模式？</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Keep Full Auto</source>
        <translation>保持全自动</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Switch to Auto</source>
        <translation>切换为自动</translation>
    </message>
    <message>
        <location line="+508"/>
        <source>tokens: ~%1 / %2</source>
        <translation>Token: ~%1 / %2</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>tokens: %1 / %2</source>
        <translation>Token: %1 / %2</translation>
    </message>
    <message>
        <location line="+13"/>
        <source>API quota exhausted, please check account balance or change API key</source>
        <translation>API 配额已耗尽，请检查账户余额或更换 API Key</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>API key invalid or expired, please check settings</source>
        <translation>API Key 无效或已过期，请在设置中检查配置</translation>
    </message>
    <message>
        <location line="+20"/>
        <source>Context window exceeded and compaction failed</source>
        <translation>上下文窗口超限且压缩失败</translation>
    </message>
    <message>
        <location line="+15"/>
        <source>Agent process crashed repeatedly, unable to recover</source>
        <translation>Agent 进程多次崩溃，无法恢复</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Failed to switch model, keeping current model</source>
        <translation>模型切换失败，已保留当前模型</translation>
    </message>
    <message>
        <location line="+4"/>
        <location line="+4"/>
        <source>Agent request failed, see details for the original error</source>
        <translation>Agent 请求失败，原始错误见详情</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Agent error: %1</source>
        <translation>Agent 错误：%1</translation>
    </message>
</context>
<context>
    <name>DA::DAAgentSessionDockWidgetTab</name>
    <message>
        <location filename="../DAGui/Agent/DAAgentSessionDockWidgetTab.cpp" line="+47"/>
        <source>Rename Session</source>
        <translation>重命名会话</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Stop Session</source>
        <translation>停止会话</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Delete Session</source>
        <translation>删除会话</translation>
    </message>
</context>
<context>
    <name>DA::DAAgentSettingsWidget</name>
    <message>
        <location filename="../APP/SettingPages/DAAgentSettingsWidget.cpp" line="+152"/>
        <location line="+5"/>
        <source> s</source>
        <translation> 秒</translation>
    </message>
    <message>
        <location line="+35"/>
        <source> d</source>
        <translation> 天</translation>
    </message>
    <message>
        <location line="+7"/>
        <location line="+30"/>
        <source> times</source>
        <translation> 次</translation>
    </message>
    <message>
        <location line="-24"/>
        <location line="+6"/>
        <location line="+6"/>
        <location line="+6"/>
        <location line="+38"/>
        <source> sec</source>
        <translation> 秒</translation>
    </message>
    <message>
        <location line="-151"/>
        <source>Base URL</source>
        <translation>基础地址</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>API Key</source>
        <translation>API 密钥</translation>
    </message>
    <message>
        <location line="+126"/>
        <location line="+7"/>
        <location line="+23"/>
        <source>No limit</source>
        <translation>不限制</translation>
    </message>
    <message>
        <location line="-29"/>
        <source>Max graph reasoning steps per turn (each tool-call cycle consumes 3 steps). Check &apos;No limit&apos; to disable. Recommended: 150.</source>
        <translation>单回合图最大推理步数（每轮工具调用耗 3 步）。勾选&quot;不限制&quot;可关闭该上限。建议 150。</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>Unlimited reasoning steps per turn. Loop protection still applies: repeated identical tool calls are terminated automatically.</source>
        <translation>单回合推理步数不设上限。循环防护仍然生效：连续重复相同的工具调用会被自动终止。</translation>
    </message>
    <message>
        <location line="+23"/>
        <source>Max reasoning steps for each subagent task. Set to -1 for no limit. Recommended: 60.</source>
        <translation>单个子 Agent 任务的最大推理步数。设为 -1 表示不限制。建议 60。</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>Ready Timeout</source>
        <translation>就绪超时</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Stop Timeout</source>
        <translation>停止超时</translation>
    </message>
    <message>
        <location line="-202"/>
        <source>Add Provider</source>
        <translation>新增供应商</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Edit Provider</source>
        <translation>修改供应商</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Remove Provider</source>
        <translation>删除供应商</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>Configured LLM providers. Select to view details; edit via the buttons above.</source>
        <translation>已配置的 LLM 供应商，选中查看详情，通过上方按钮编辑</translation>
    </message>
    <message>
        <location line="+15"/>
        <source>Name</source>
        <translation>名称</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Models</source>
        <translation>模型</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Model Name</source>
        <translation>模型名</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Context Size</source>
        <translation>上下文大小</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Max Output Tokens</source>
        <translation>最大输出 Token 数</translation>
    </message>
    <message>
        <location line="+19"/>
        <source>Model Providers</source>
        <translation>模型供应商</translation>
    </message>
    <message>
        <location line="+17"/>
        <source>Waiting time (seconds) for the agent subprocess to become ready. Recommended: 60.</source>
        <translation>子进程就绪等待超时(秒)。建议 60。</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Waiting time (seconds) for the subprocess to exit on stop. Recommended: 5.</source>
        <translation>停止时等待子进程退出超时(秒)。建议 5。</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>Compaction trigger ratio of the context window (per active model). 0.85 = compact at 85%.</source>
        <translation>压缩触发比例(相对激活模型上下文窗口)。0.85=85% 时触发。</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Messages retained verbatim after compaction. Recommended: 10.</source>
        <translation>压缩后保留为原文的最近消息条数。建议 10。</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Tool output truncation threshold (chars). Recommended: 20000.</source>
        <translation>工具输出截断阈值(字符)。建议 20000。</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Preview length (chars) of truncated tool output. Recommended: 2000.</source>
        <translation>工具输出截断预览长度(字符)。建议 2000。</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Max free sessions retained. Recommended: 20.</source>
        <translation>保留的自由会话最大数量。建议 20。</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Free sessions older than this are deleted on startup. Recommended: 30.</source>
        <translation>早于此天数的自由会话启动时删除。建议 30。</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>Max automatic retries when the LLM service returns an error (rate limit, server error, bad request, network). 0 disables. Recommended: 5.</source>
        <translation>LLM 服务返回错误（限流、服务器错误、请求被拒、网络）时的自动重试次数。0 不重试。建议 5。</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Seconds to wait before the first retry. Recommended: 5.</source>
        <translation>首次重试前的等待秒数。建议 5。</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Extra seconds added to the wait after each failed retry (e.g. interval 5, increment 1 waits 5, 6, 7...). Recommended: 1.</source>
        <translation>每次重试失败后等待时间递增的秒数（如间隔 5、递增 1 则依次等待 5、6、7...秒）。建议 1。</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Timeout (seconds) for a single LLM request. Recommended: 120.</source>
        <translation>单次 LLM 请求超时(秒)。建议 120。</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Watchdog timeout: stop subprocess if no message within this period. Recommended: 240.</source>
        <translation>看门狗超时:此时间内无消息则停止子进程。建议 240。</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Max auto restarts after subprocess crash. 0 disables. Recommended: 3.</source>
        <translation>子进程崩溃后自动重启最大次数。0 不重启。建议 3。</translation>
    </message>
    <message>
        <location line="+32"/>
        <source>Wall-clock timeout (seconds) for each subagent task. Waiting for approval counts towards this limit. Recommended: 600.</source>
        <translation>单个子 Agent 任务的墙钟超时(秒)。等待用户批准也计入该时限。建议 600。</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>Prestart the agent subprocess on launch. Disable to save memory.</source>
        <translation>启动时预启动 agent 子进程。关闭可节省内存。</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Compaction Threshold</source>
        <translation>压缩阈值</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Max Recent Messages</source>
        <translation>保留最近消息数</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Tool Result Max Chars</source>
        <translation>工具结果截断阈值</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Tool Result Preview Chars</source>
        <translation>工具结果预览长度</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Max Sessions</source>
        <translation>最大会话数</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Session Retention Days</source>
        <translation>会话保留天数</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Max retries</source>
        <translation>最大重试次数</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Retry interval</source>
        <translation>重试间隔</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Retry interval increment</source>
        <translation>重试间隔递增</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Request timeout</source>
        <translation>请求超时</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Inactivity timeout</source>
        <translation>无活动超时</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Max process restarts</source>
        <translation>最大进程重启次数</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>Reasoning iteration limit</source>
        <translation>推理迭代上限</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Subagent Timeout</source>
        <translation>子 Agent 超时</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Subagent Reasoning Limit</source>
        <translation>子 Agent 推理上限</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Auto prestart on launch</source>
        <translation>启动时自动预热</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Agent Settings</source>
        <translation>Agent 设置</translation>
    </message>
    <message>
        <location line="+102"/>
        <source>(unnamed)</source>
        <translation>（未命名）</translation>
    </message>
    <message>
        <location line="+20"/>
        <source>not set</source>
        <translation>未设置</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>set (hidden)</source>
        <translation>已设置(隐藏)</translation>
    </message>
    <message>
        <location filename="../APP/SettingPages/DAAgentSettingsWidget.h" line="+39"/>
        <source>Agent LLM Settings</source>
        <translation>Agent LLM 设置</translation>
    </message>
</context>
<context>
    <name>DA::DAAgentSubagentEditDialog</name>
    <message>
        <location filename="../APP/Dialog/DAAgentSubagentEditDialog.cpp" line="+77"/>
        <source>Edit Subagent</source>
        <translation>编辑子 Agent</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>New Subagent</source>
        <translation>新增子 Agent</translation>
    </message>
    <message>
        <location line="+14"/>
        <source>snake_case name used by dispatch</source>
        <translation>snake_case 名称（派发时引用）</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Name:</source>
        <translation>名称：</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Short description shown to the main agent</source>
        <translation>展示给主 Agent 的简短描述</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Description:</source>
        <translation>描述：</translation>
    </message>
    <message>
        <location line="+11"/>
        <source>Allowed tools:</source>
        <translation>工具白名单：</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Only checked tools can be called by this subagent. Permission rules still apply on every call.</source>
        <translation>子 Agent 只能调用勾选的工具；每次调用仍受权限规则约束</translation>
    </message>
    <message>
        <location line="+12"/>
        <source>System prompt:</source>
        <translation>系统提示词：</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Write the subagent instructions here (Markdown supported). It should finish autonomously and end with a structured summary.</source>
        <translation>在此编写子 Agent 指引（支持 Markdown），应自主完成任务并输出结构化总结</translation>
    </message>
    <message>
        <location line="+14"/>
        <source>Save</source>
        <translation>保存</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Cancel</source>
        <translation>取消</translation>
    </message>
    <message>
        <location line="+20"/>
        <location line="+6"/>
        <source>Tip</source>
        <translation>提示</translation>
    </message>
    <message>
        <location line="-5"/>
        <source>Name cannot be empty</source>
        <translation>名称不能为空</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>A subagent named &quot;%1&quot; already exists, please choose another name</source>
        <translation>已存在同名子 Agent「%1」，请更换名称</translation>
    </message>
</context>
<context>
    <name>DA::DAAgentToolsPlugin</name>
    <message>
        <location filename="../../plugins/DAAgentTools/DAAgentToolsPlugin.h" line="+31"/>
        <source>Platform built-in agent tools</source>
        <translation>平台内置 agent 工具</translation>
    </message>
</context>
<context>
    <name>DA::DAAgentWebChannel</name>
    <message>
        <location filename="../DAGui/Agent/DAAgentWebChannel.cpp" line="+239"/>
        <source>Submit</source>
        <translation>提交</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Type your own answer...</source>
        <translation>输入自定义回答...</translation>
    </message>
</context>
<context>
    <name>DA::DAAppActions</name>
    <message>
        <location filename="../APP/DAAppActions.cpp" line="+494"/>
        <source>Open</source>
        <translation>打开</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Open file or project</source>
        <translation>打开文件或项目</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Save</source>
        <translation>保存</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Save file or project</source>
        <translation>保存文件或项目</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Save As</source>
        <translation>另存为</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Save file or project as</source>
        <translation>保存文件或项目为</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Append To Project</source>
        <translation>追加到工程</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Append file or project to current project</source>
        <translation>附加文件或项目到当前项目</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Manage Columns</source>
        <translation>列管理</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Manage column names, order, hidden and frozen states</source>
        <translation>管理列名、列顺序、隐藏与冻结状态</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Setting</source>
        <translation>设置</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Setting for the application</source>
        <translation>应用程序设置</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>About</source>
        <translation>关于</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>About the application</source>
        <translation>关于应用程序</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Add Data</source>
        <translation>添加数据</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Add data to the table</source>
        <translation>添加数据到表格</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Remove Data</source>
        <translation>移除数据</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Remove data from the table</source>
        <translation>从表格中移除数据</translation>
    </message>
    <message>
        <location line="+16"/>
        <source>Add Figure</source>
        <translation>添加绘图</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Add a figure to the workspace</source>
        <translation>添加绘图到工作区</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Resize Chart</source>
        <translation>绘图尺寸</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Resize the sub-chart</source>
        <translation>调整子图尺寸</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>New XY Axis</source>
        <translation>新建
坐标系</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Add a new XY axis to the figure</source>
        <translation>新建坐标系</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Add Curve</source>
        <translation>折线图</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Add a curve to the chart</source>
        <translation>添加折线图</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Add Scatter</source>
        <translation>散点图</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Add a scatter plot to the chart</source>
        <translation>添加散点图</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Add Error Bar</source>
        <translation>误差棒图</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Add an error bar to the chart</source>
        <translation>添加误差棒图</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Add Box Plot</source>
        <translation>箱线图</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Add a box plot to the chart</source>
        <translation>添加箱线图</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Add Bar</source>
        <translation>柱状图</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Add a bar chart to the chart</source>
        <translation>添加柱状图</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Add MultiBar</source>
        <translation>多重柱状图</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Add a multi-bar chart to the chart</source>
        <translation>添加多重柱状图</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Add Histogram</source>
        <translation>分布图</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Add a histogram to the chart</source>
        <translation>添加分布图</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Add Contour Map</source>
        <translation>等高线图</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Add a contour map to the chart</source>
        <translation>添加等高线图</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Add Cloud Map</source>
        <translation>云图</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Add a cloud map to the chart</source>
        <translation>添加云图</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Add Vector Field</source>
        <translation>向量场图</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Add a vector field to the chart</source>
        <translation>添加向量场图</translation>
    </message>
    <message>
        <location line="+28"/>
        <source>Apply All Charts</source>
        <translation>应用到
所有绘图</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>When this feature is selected, operations on the figure will apply to all plots, not just the currently selected one</source>
        <translation>此功能选中后，绘图面板上的操作将应用到所有绘图，而不仅仅是当前选中的绘图</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Enable Grid</source>
        <translation>网格</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Enable or disable grid in the chart</source>
        <translation>启用或禁用图表中的网格</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>X Grid</source>
        <translation>横向网格</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Enable or disable X grid in the chart</source>
        <translation>启用或禁用图表中的横向网格</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Y Grid</source>
        <translation>纵向网格</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Enable or disable Y grid in the chart</source>
        <translation>启用或禁用图表中的纵向网格</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Xmin Grid</source>
        <translation>横向密集网格</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Enable or disable Xmin grid in the chart</source>
        <translation>启用或禁用图表中的横向密集网格</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Ymin Grid</source>
        <translation>纵向密集网格</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Enable or disable Ymin grid in the chart</source>
        <translation>启用或禁用图表中的纵向密集网格</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Zoom</source>
        <translation>缩放</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Enable or disable zoom in the chart</source>
        <translation>启用或禁用图表中的缩放</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Zoom In</source>
        <translation>放大</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Zoom in on the chart</source>
        <translation>放大</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Zoom Out</source>
        <translation>缩小</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Zoom out of the chart</source>
        <translation>缩小</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Show All</source>
        <translation>显示全部</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Zoom to show all data in the chart</source>
        <translation>缩放以显示所有数据</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Pan</source>
        <translation>拖动</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Enable or disable pan in the chart</source>
        <translation>启用或禁用图表中的拖动</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>Cross</source>
        <translation>十字标记</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Enable or disable cross picker in the chart</source>
        <translation>启用或禁用图表中的十字标记</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Y Picker</source>
        <translation>y值拾取</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>At Canvas Left Top</source>
        <translation>在画布左上</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Set picker text at canvas left top corner</source>
        <translation>设置拾取文本在画布左上角</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>At Canvas Left Bottom</source>
        <translation>在画布左下</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Set picker text at canvas left bottom corner</source>
        <translation>设置拾取文本在画布左下角</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>At Canvas Right Top</source>
        <translation>在画布右上</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Set picker text at canvas right top corner</source>
        <translation>设置拾取文本在画布右上角</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Y Picker Show X Value</source>
        <translation>y拾取显示x值</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Enable or disable X value display for Y picker</source>
        <translation>启用或禁用y拾取显示x值</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>At Canvas Right Bottom</source>
        <translation>在画布右下</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Set picker text at canvas right bottom corner</source>
        <translation>设置拾取文本在画布右下角</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Follow Mouse</source>
        <translation>跟随鼠标</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Set picker text to follow mouse cursor</source>
        <translation>设置拾取文本跟随鼠标</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>XY Picker</source>
        <translation>点拾取</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Enable or disable XY picker in the chart</source>
        <translation>启用或禁用图表中的点拾取</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Link All Picker</source>
        <translation>联动拾取</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Enable or disable all picker linked</source>
        <translation>启用或禁用所有拾取联动</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Legend</source>
        <translation>图例</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Export Chart</source>
        <translation>导出当前子图</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Export the current sub-chart to an image file</source>
        <translation>把当前子图导出为图片文件</translation>
    </message>
    <message>
        <location line="+51"/>
        <source>To Numeric</source>
        <translation>转换为数值类型</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Cast to numeric type</source>
        <translation>转换为数值类型</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>To String</source>
        <translation>转换为字符串类型</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>To Datetime</source>
        <translation>转换为日期类型</translation>
    </message>
    <message>
        <location line="+14"/>
        <source>Show statistics of the selected columns in a dockable analysis window</source>
        <translation>在可停靠的统计窗口中分析选中列（支持多列对比/箱线图）</translation>
    </message>
    <message>
        <location line="+99"/>
        <source>Grouping</source>
        <translation>分组</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Ungroup</source>
        <translation>取消分组</translation>
    </message>
    <message>
        <location line="+48"/>
        <source>Show Information Window</source>
        <translation>信息窗口</translation>
    </message>
    <message>
        <location line="-222"/>
        <source>Enable or disable legend in the chart</source>
        <translation>启用或禁用图表中的图例</translation>
    </message>
    <message>
        <location line="-142"/>
        <source>New Project</source>
        <translation>新建工程</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Create a new empty project</source>
        <translation>创建新的空工程</translation>
    </message>
    <message>
        <location line="+9"/>
        <source>Open Markdown</source>
        <translation>打开 Markdown</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Open a Markdown file and display it in the central area</source>
        <translation>打开 Markdown 文件并在中央区显示</translation>
    </message>
    <message>
        <location line="+13"/>
        <source>Rename Data</source>
        <translation>重命名
数据</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Rename the selected dataset</source>
        <translation>重命名选中的数据集</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Export Data</source>
        <translation>导出数据</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Export the selected data to a file</source>
        <translation>导出选中的数据到文件</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Export CSV</source>
        <translation>导出 CSV</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Export the selected data to a CSV file</source>
        <translation>导出选中的数据为 CSV 文件</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Export Excel</source>
        <translation>导出 Excel</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Export the selected data to an Excel file</source>
        <translation>导出选中的数据为 Excel 文件</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Export Pickle</source>
        <translation>导出 Pickle</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Export the selected data to a pickle file</source>
        <translation>导出选中的数据为 Pickle 文件</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Export Parquet</source>
        <translation>导出 Parquet</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Export the selected data to a parquet file</source>
        <translation>导出选中的数据为 Parquet 文件</translation>
    </message>
    <message>
        <location line="+30"/>
        <source>Add Surface 3D</source>
        <translation>3D曲面图</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Add a 3D surface plot to the chart</source>
        <translation>添加3D曲面图</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Add Bar 3D</source>
        <translation>3D柱状图</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Add a 3D bar chart to the chart</source>
        <translation>添加3D柱状图</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Add Line 3D</source>
        <translation>3D线图</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Add a 3D line plot to the chart</source>
        <translation>添加3D线图</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Histplot</source>
        <translation>直方图</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Histogram with optional KDE overlay</source>
        <translation>直方图（可叠加核密度曲线）</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>KDE 1D</source>
        <translation>一维核密度</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>1D Kernel Density Estimation plot</source>
        <translation>一维核密度图</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>KDE 2D</source>
        <translation>二维核密度</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>2D Kernel Density Estimation plot</source>
        <translation>二维核密度图</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Boxplot</source>
        <translation>箱线图</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Box plot with statistics</source>
        <translation>统计箱线图</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Heatmap</source>
        <translation>热力图</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Heatmap matrix plot</source>
        <translation>热力图</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Scatter</source>
        <translation>散点图</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Scatter plot with grouping</source>
        <translation>统计散点图</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Barplot</source>
        <translation>柱状图</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Bar plot with aggregation</source>
        <translation>统计柱状图</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Regplot</source>
        <translation>回归图</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Regression plot with CI</source>
        <translation>回归图（含置信区间）</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>ECDF</source>
        <translation>经验累积分布</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Empirical Cumulative Distribution Function</source>
        <translation>经验累积分布图</translation>
    </message>
    <message>
        <location line="+26"/>
        <source>Disable X Zoom</source>
        <translation>禁止水平缩放</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Disable zoom on the X axis</source>
        <translation>禁止水平缩放，滚轮和放大/缩小按钮将仅作用于垂直方向</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Disable Y Zoom</source>
        <translation>禁止垂直缩放</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Disable zoom on the Y axis</source>
        <translation>禁止垂直缩放，滚轮和放大/缩小按钮将仅作用于水平方向</translation>
    </message>
    <message>
        <location line="+22"/>
        <source>Copy To Clipboard</source>
        <translation>复制到
剪贴板</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Copy the figure to the clipboard</source>
        <translation>将绘图复制到剪贴板</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Legend Top</source>
        <translation>图例在上</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Place the legend at the top of the chart</source>
        <translation>图例置于图表上方</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Legend Bottom</source>
        <translation>图例在下</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Place the legend at the bottom of the chart</source>
        <translation>图例置于图表下方</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Legend Left</source>
        <translation>图例在左</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Place the legend at the left of the chart</source>
        <translation>图例置于图表左侧</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Legend Right</source>
        <translation>图例在右</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Place the legend at the right of the chart</source>
        <translation>图例置于图表右侧</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Pointer</source>
        <translation>指针</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Select chart elements by clicking, drag to move, Delete to remove</source>
        <translation>点击选择绘图元素，拖动移动，Delete删除</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Add Rect</source>
        <translation>添加矩形</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Add a rectangle to the chart</source>
        <translation>添加矩形</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Add Ellipse</source>
        <translation>添加椭圆</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Add an ellipse to the chart</source>
        <translation>添加椭圆</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Add Polygon</source>
        <translation>添加多边形</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Add a polygon to the chart</source>
        <translation>添加多边形</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Add Cross Marker</source>
        <translation>添加十字</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Add a cross marker to the chart</source>
        <translation>添加十字标记</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Add H Line Marker</source>
        <translation>添加水平线</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Add an H line marker to the chart</source>
        <translation>添加水平线</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Add V Line Marker</source>
        <translation>添加垂直线</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Add a V line marker to the chart</source>
        <translation>添加垂直标记</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Add Arrow Marker</source>
        <translation>添加箭头</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Add an arrow marker to the chart</source>
        <translation>添加箭头标记</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Add Text</source>
        <translation>添加文本</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Add a text marker to the chart</source>
        <translation>添加文本标注</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Data Probe</source>
        <translation>数据探针</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Data probe: click to create probes on all charts, values are listed in the data link table</source>
        <translation>数据探针：点击在各子图上创建探针，数值汇总到数据联动表</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Data Picker Setting</source>
        <translation>数据拾取设置</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Configure data picker properties</source>
        <translation>配置数据拾取器属性</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Remove Row</source>
        <translation>删除行</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Remove a row from the table</source>
        <translation>从表中删除行</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Remove Column</source>
        <translation>删除列</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Remove a column from the table</source>
        <translation>从表中删除列</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Insert Row</source>
        <translation>插入行</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Insert a row into the table</source>
        <translation>插入行</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Insert Row(Above)</source>
        <translation>插入行(上)</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Insert a row above the current row</source>
        <translation>插入行(上)</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Insert Column</source>
        <translation>插入
列(右)</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Insert a column to the right of the current column</source>
        <translation>插入列(右)</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Insert Column(Left)</source>
        <translation>插入列(左)</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Insert a column to the left of the current column</source>
        <translation>插入列(左)</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Cast to string type</source>
        <translation>转换为字符串类型</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Cast to datetime type</source>
        <translation>转换为日期类型</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>To Index</source>
        <translation>转换为
索引</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Cast to index type</source>
        <translation>转换为索引类型</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Rename Column</source>
        <translation>重命名此列</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Rename the column under the cursor</source>
        <translation>重命名光标所在列</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Copy Column Name</source>
        <translation>复制列名</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Copy the column name to clipboard</source>
        <translation>复制列名到剪贴板</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Goto Max</source>
        <translation>跳转到最大值</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Scroll to the maximum value of this column</source>
        <translation>滚动到此列最大值处</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Goto Min</source>
        <translation>跳转到最小值</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Scroll to the minimum value of this column</source>
        <translation>滚动到此列最小值处</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Show Statistics</source>
        <translation>显示统计信息</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Quick Plot</source>
        <translation>快速绘图</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Plot the selected columns in a floating chart preview</source>
        <translation>把选中列画成浮窗图表预览</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Clear Selected Style</source>
        <translation>清除选中样式</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Clear styles in selected cells</source>
        <translation>清除选中单元格的样式</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Clear All Style</source>
        <translation>清除所有样式</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Clear all styles in current table</source>
        <translation>清除当前表格所有样式</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Format Cells...</source>
        <translation>设置单元格格式...</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Set number/date display format of the selected column</source>
        <translation>设置选中列的数值/日期显示格式</translation>
    </message>
    <message>
        <location line="+86"/>
        <source>New Workflow</source>
        <translation>新建
工作流</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Create a new workflow</source>
        <translation>创建新工作流</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Linkage Move</source>
        <translation>联动</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>When moving elements, other elements linked to this element follow the movement</source>
        <translation>允许移动图元时，其他和此图元链接起来的图元跟随移动</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Group selected elements</source>
        <translation>对选中的元素进行分组</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Ungroup selected elements</source>
        <translation>对选中的元素进行取消分组</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Draw Rect</source>
        <translation>绘制矩形</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Draw a rectangle on the workflow scene</source>
        <translation>在工作流场景中绘制矩形</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Draw Text</source>
        <translation>绘制文本</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Draw text on the workflow scene</source>
        <translation>在工作流场景中绘制文本</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Show Grid</source>
        <translation>显示网格</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Show grid on the workflow scene</source>
        <translation>在工作流场景中显示网格</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Lock View</source>
        <translation>锁定视图</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Lock the workflow view</source>
        <translation>锁定工作流视图</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Run Workflow</source>
        <translation>运行
工作流</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Run the workflow</source>
        <translation>运行工作流</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Terminate Workflow</source>
        <translation>停止
工作流</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Terminate the workflow</source>
        <translation>停止工作流</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Link</source>
        <translation>连线</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Enable or disable link between elements</source>
        <translation>启用或禁用元素之间连线</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Add Background</source>
        <translation>添加背景</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Add a background pixmap to the workflow scene</source>
        <translation>在工作流场景中添加背景图片</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Lock Background</source>
        <translation>锁定背景</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Lock the background pixmap in the workflow scene</source>
        <translation>锁定工作流场景中的背景图片</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Move With Background</source>
        <translation>元件随背景移动</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Enable or disable item move with background pixmap</source>
        <translation>启用或禁用元件随背景移动</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Export To Image</source>
        <translation>导出为图片</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Export the workflow scene to an image</source>
        <translation>导出工作流场景为图片</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Export To PNG</source>
        <translation>导出PNG</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Export the workflow scene to a PNG image</source>
        <translation>导出工作流场景为PNG图片</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Show Marker</source>
        <translation>显示标记</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Show marker on the workflow scene</source>
        <translation>在工作流场景中显示标记</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Show Workflow Area</source>
        <translation>工作流
操作视图</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Show the workflow area</source>
        <translation>显示工作流区域</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Show Workflow Manager</source>
        <translation>工作流
管理视图</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Show the workflow manager area</source>
        <translation>显示工作流管理区域</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Show Chart Area</source>
        <translation>绘图
操作视图</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Show the chart area</source>
        <translation>显示绘图区域</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Show Chart Manager</source>
        <translation>绘图
管理视图</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Show the chart manager area</source>
        <translation>显示绘图管理区域</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Show Table Area</source>
        <translation>数据
操作区域</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Show the data area</source>
        <translation>显示数据区域</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Show Data Manager</source>
        <translation>数据
管理视图</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Show the data manager area</source>
        <translation>显示数据管理区域</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Show the message log window</source>
        <translation>显示信息窗口</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Show Setting Window</source>
        <translation>设置窗口</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Show the setting window</source>
        <translation>显示设置窗口</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Show Left Side Bar</source>
        <translation>左侧边栏</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Show the left side bar</source>
        <translation>显示左侧边栏</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Show Right Side Bar</source>
        <translation>右侧边栏</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Show the right side bar</source>
        <translation>显示右侧边栏</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Show Agent Area</source>
        <translation>Agent 助手</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Show the agent assistant area</source>
        <translation>显示 Agent 助手区域</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Show Data Link Table</source>
        <translation>数据联动表</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Show the data link table (hidden by default, shown when data probes are used)</source>
        <translation>显示数据联动表（默认隐藏，使用数据探针后自动显示）</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Show Markdown Viewer</source>
        <translation>Markdown 查看器</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Show the markdown viewer (opens a file dialog if no file is open)</source>
        <translation>显示 Markdown 查看器（未打开文件时将弹出文件选择框）</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Plugin Config</source>
        <translation>插件设置</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Show the plugin manager</source>
        <translation>显示插件管理器</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Cut</source>
        <translation>剪切</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Cut the selection to the clipboard</source>
        <translation>剪切选中内容到剪贴板</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Copy</source>
        <translation>复制</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Copy the selection to the clipboard</source>
        <translation>复制选中内容到剪贴板</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Paste</source>
        <translation>粘贴</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Paste from the clipboard</source>
        <translation>从剪贴板粘贴</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Delete</source>
        <translation>删除</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Delete the selection</source>
        <translation>删除选中内容</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Select All</source>
        <translation>全选</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Select all content</source>
        <translation>全选内容</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Reset Layout</source>
        <translation>恢复
默认布局</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Restore the default window layout (confirmation required)</source>
        <translation>恢复默认窗口布局（需确认）</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Manage Layouts</source>
        <translation>布局管理</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Open the layout manager to save, apply or remove layout schemes</source>
        <translation>打开布局管理对话框，保存、应用或删除布局方案</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Redo</source>
        <translation>重做</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Redo the last action</source>
        <translation>重做</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Undo</source>
        <translation>撤销</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Undo the last action</source>
        <translation>撤销</translation>
    </message>
    <message>
        <location line="-184"/>
        <source>Find</source>
        <translation>查找</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Find cells matching the keyword (Ctrl+F)</source>
        <translation>查找匹配关键字的单元格（Ctrl+F）</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Replace</source>
        <translation>替换</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Find and replace cells (Ctrl+H)</source>
        <translation>查找并替换单元格（Ctrl+H）</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Conditional Formatting</source>
        <translation>条件格式</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Manage conditional formatting rules (cell rules / color scale / data bar) of the selected columns</source>
        <translation>管理选中列的条件格式规则（单元格规则/色阶/数据条）</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Borders</source>
        <translation>边框</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Apply or clear cell borders of the selected area</source>
        <translation>对选中区应用或清除单元格边框</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>New Computed Column...</source>
        <translation>新建计算列...</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Create a new column computed from a Python expression or code snippet of other columns</source>
        <translation>用 Python 表达式/代码段基于其他列创建新列</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Recompute All</source>
        <translation>全部重算</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Recompute all stale/invalid computed columns of the current table</source>
        <translation>重算当前表全部待重算/失效的计算列</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Split Column</source>
        <translation>分列</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Split the selected column into multiple columns by delimiter / regex / fixed widths</source>
        <translation>把选中列按分隔符/正则/固定宽度拆分为多列</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Merge Columns</source>
        <translation>合并列</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Merge the selected columns into one column in the given order</source>
        <translation>把选中的多列按给定顺序合并为一列</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Group By</source>
        <translation>分组聚合</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Aggregate rows by group keys into a new long-format result dataset</source>
        <translation>按分组键聚合为新数据集（长格式结果表）</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Transpose</source>
        <translation>转置</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Swap rows and columns into a new dataset (in-place optional)</source>
        <translation>行列互换产出新数据集（可选就地替换）</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Unpivot (Melt)</source>
        <translation>宽转长（melt）</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Unpivot wide columns into a long-format new dataset (in-place optional)</source>
        <translation>把宽表展开为长格式新数据集（可选就地替换）</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Fill</source>
        <translation>填充</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Fill the selection (down / up / ffill / bfill / series)</source>
        <translation>填充选区（向下/向上/ffill/bfill/序列）</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Fill Down</source>
        <translation>向下填充</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Fill the selection down with the value of the first row (Ctrl+D)</source>
        <translation>用选区首行值向下填充（Ctrl+D）</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Fill Up</source>
        <translation>向上填充</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Fill the selection up with the value of the last row</source>
        <translation>用选区末行值向上填充</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Fill Forward (ffill)</source>
        <translation>向下填充空值(ffill)</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Propagate the last valid value down within the selection</source>
        <translation>选区内向下传递最后一个非空值</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Fill Backward (bfill)</source>
        <translation>向上填充空值(bfill)</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Propagate the next valid value up within the selection</source>
        <translation>选区内向上传递下一个非空值</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Fill Series...</source>
        <translation>序列填充...</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Generate a linear or date series into the selected columns</source>
        <translation>对选中列生成数值等差或日期步进序列</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Validation Rules</source>
        <translation>校验规则</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Manage data validation rules (range / enum / not-empty / unique / regex) of the current table</source>
        <translation>管理当前表的数据校验规则（区间/枚举/非空/唯一/正则）</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Run Validation</source>
        <translation>执行校验</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Validate the table against enabled rules, highlight violations and show the report (read-only)</source>
        <translation>按启用规则校验全表，高亮违规并出报告（只读）</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Note</source>
        <translation>批注</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Insert or edit a note on the current cell</source>
        <translation>在当前单元格插入或编辑批注</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Insert Note</source>
        <translation>插入批注</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Insert a note on the current cell</source>
        <translation>在当前单元格插入批注</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Edit Note</source>
        <translation>编辑批注</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Edit the note of the current cell</source>
        <translation>编辑当前单元格的批注</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Delete Note</source>
        <translation>删除批注</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Delete the note of the current cell</source>
        <translation>删除当前单元格的批注</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Clear All Notes</source>
        <translation>清除本表批注</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Remove all notes of the current table (undoable)</source>
        <translation>清除本表全部批注（可撤销）</translation>
    </message>
    <message>
        <location line="+89"/>
        <source>Undo History</source>
        <translation>撤销历史</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Show the undo history panel (follows the active page, click an entry to undo/redo to it)</source>
        <translation>显示撤销历史面板（跟随当前激活页面，点击条目可回退/前进）</translation>
    </message>
    <message>
        <location line="-88"/>
        <source>Freeze Columns</source>
        <translation>冻结列</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Freeze columns so they stay visible while scrolling</source>
        <translation>冻结列，使其在滚动时保持可见</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Hide Column</source>
        <translation>隐藏列</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Hide the selected columns</source>
        <translation>隐藏选中的列</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Show All Columns</source>
        <translation>显示所有列</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Show all hidden columns</source>
        <translation>显示所有被隐藏的列</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Freeze First Column</source>
        <translation>冻结首列</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Freeze First N Columns...</source>
        <translation>冻结前 N 列…</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Unfreeze All Columns</source>
        <translation>取消全部冻结</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Go To...</source>
        <translation>定位...</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Jump to a row / index label / column</source>
        <translation>跳转到指定行、索引标签或列</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Sort</source>
        <translation>排序</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Sort the current column, or open the custom sort dialog for multiple conditions</source>
        <translation>对当前列排序，或打开自定义排序对话框按多个条件排序</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Sort Ascending</source>
        <translation>升序排序</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Sort all rows by the current column in ascending order</source>
        <translation>按当前列升序排列全部行</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Sort Descending</source>
        <translation>降序排序</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Sort all rows by the current column in descending order</source>
        <translation>按当前列降序排列全部行</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Custom Sort...</source>
        <translation>自定义排序...</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Sort by multiple columns with a chosen priority order</source>
        <translation>按多个列及指定优先级排序</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Clear Sort</source>
        <translation>清除排序</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Restore the original row order (sort by row index ascending, undoable)</source>
        <translation>恢复原始行顺序（按索引升序，可撤销）</translation>
    </message>
    <message>
        <location line="-117"/>
        <source>Clear Cells</source>
        <translation>清空单元格</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Set the selected cells to empty (nan)</source>
        <translation>把选中单元格置为空值</translation>
    </message>
    <message>
        <location line="+44"/>
        <source>Cell Size</source>
        <translation>单元格大小</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Adjust column width or row height (auto-fit / set value)</source>
        <translation>调整列宽或行高（自适应/设置数值）</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Wrap Text</source>
        <translation>自动换行</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Wrap the text of selected cells (raise row height manually if needed)</source>
        <translation>选中单元格文字自动换行（需要时用「单元格大小」手动调高行高）</translation>
    </message>
    <message>
        <location line="-3"/>
        <source>Row Height</source>
        <translation>行高</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Set the row height of the whole table, or switch between compact and normal height</source>
        <translation>设置整表行高，或在紧凑/普通行高之间切换</translation>
    </message>
</context>
<context>
    <name>DA::DAAppApplicationWidget</name>
    <message>
        <location filename="../APP/DAAppApplicationWidget.cpp" line="+492"/>
        <source>(untitled project)</source>
        <translation>(未命名工程)</translation>
    </message>
    <message>
        <location line="+16"/>
        <source>Information</source>
        <translation>提示</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>The file does not exist and has been removed from the recent list</source>
        <translation>文件不存在，已从最近列表中移除</translation>
    </message>
    <message>
        <location line="+57"/>
        <location line="+10"/>
        <source>Open Project</source>
        <translation>打开工程</translation>
    </message>
    <message>
        <location line="-9"/>
        <location line="+17"/>
        <source>New Project</source>
        <translation>新建工程</translation>
    </message>
    <message>
        <location line="-16"/>
        <location line="+21"/>
        <source>Import Data</source>
        <translation>导入数据</translation>
    </message>
    <message>
        <location line="-20"/>
        <location line="+26"/>
        <source>Save As</source>
        <translation>另存为</translation>
    </message>
    <message>
        <location line="-24"/>
        <source>Save Project</source>
        <translation>保存工程</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Setting</source>
        <translation>设置</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>About</source>
        <translation>关于</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Exit</source>
        <translation>退出</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Browse...</source>
        <translation>浏览…</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Recent Projects</source>
        <translation>最近打开的工程</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>No recent projects</source>
        <translation>暂无最近打开的工程</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Append To Project...</source>
        <translation>追加工程…</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Open Markdown...</source>
        <translation>打开 Markdown…</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Clear Recent List</source>
        <translation>清空最近列表</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Create a new empty untitled project. You will be asked to save the current project if it has unsaved changes.</source>
        <translation>创建一个新的空白未命名工程；当前工程有未保存的更改时会先提示保存。</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Create Empty Project</source>
        <translation>创建空白工程</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Import data files into the project (txt, csv, xls, xlsx, parquet, pickle; multiple files can be selected for batch import).</source>
        <translation>导入数据文件到工程（txt、csv、xls、xlsx、parquet、pickle，可多选批量导入）。</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Browse Files...</source>
        <translation>浏览文件导入…</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Choose Save Location...</source>
        <translation>选择保存位置…</translation>
    </message>
</context>
<context>
    <name>DA::DAAppChartActionHandler</name>
    <message>
        <location filename="../APP/Controller/DAAppChartActionHandler.cpp" line="+1387"/>
        <source>There is no figure to export</source>
        <translation>没有可导出的绘图窗口</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>There is no sub-chart to export</source>
        <translation>没有可导出的子图</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>PNG Image (*.png)</source>
        <translation>PNG 图片 (*.png)</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Export Chart</source>
        <translation>导出当前子图</translation>
    </message>
    <message>
        <location line="+17"/>
        <source>Chart exported to &quot;%1&quot;</source>
        <translation>子图已导出到“%1”</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Failed to export the chart to &quot;%1&quot;</source>
        <translation>导出子图到“%1”失败</translation>
    </message>
</context>
<context>
    <name>DA::DAAppConfig</name>
    <message>
        <location filename="../APP/SettingPages/DAAppConfig.cpp" line="+376"/>
        <source>Migrated configuration but failed to write &quot;%1&quot;</source>
        <translation>已迁移配置，但写入&quot;%1&quot;失败</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>Migrated configuration from &quot;%1&quot; to &quot;%2&quot;</source>
        <translation>已把配置从&quot;%1&quot;迁移为&quot;%2&quot;</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Migrated configuration but cannot rename &quot;%1&quot;</source>
        <translation>已迁移配置，但无法重命名&quot;%1&quot;</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Cannot load config file &quot;%1&quot;</source>
        <translation>无法加载配置文件&quot;%1&quot;</translation>
    </message>
    <message>
        <location line="+11"/>
        <location line="+38"/>
        <source>Cannot open config file &quot;%1&quot;: %2</source>
        <translation>无法打开配置文件&quot;%1&quot;，原因是%2</translation>
    </message>
    <message>
        <location line="-29"/>
        <location line="+303"/>
        <source>Cannot load config file &quot;%1&quot;: %2</source>
        <translation>无法加载配置文件&quot;%1&quot;，原因是%2</translation>
    </message>
    <message>
        <location line="-297"/>
        <source>Cannot load config file &quot;%1&quot;: root is not an object</source>
        <translation>无法加载配置文件&quot;%1&quot;：根节点不是对象</translation>
    </message>
    <message>
        <location line="+30"/>
        <source>Cannot write config file &quot;%1&quot;: %2</source>
        <translation>无法写入配置文件&quot;%1&quot;，原因是%2</translation>
    </message>
    <message>
        <location line="+208"/>
        <source>Config file &quot;%1&quot; has a newer version %2</source>
        <translation>配置文件&quot;%1&quot;的版本 %2 比当前程序新</translation>
    </message>
    <message>
        <location line="+65"/>
        <source>Config file (%1) is missing the &lt;configs&gt; tag</source>
        <translation>配置文件(%1)缺失&lt;configs&gt;标签</translation>
    </message>
    <message>
        <source>Ribbon theme %1 in the config file has been upgraded to %2</source>
        <translation>配置文件里的 Ribbon 主题 %1 已升级为 %2</translation>
    </message>
</context>
<context>
    <name>DA::DAAppController</name>
    <message>
        <location filename="../APP/Controller/DAAppControllerProject.cpp" line="+177"/>
        <source>Save Project</source>
        <translation>保存工程</translation>
    </message>
    <message>
        <location line="+19"/>
        <location filename="../APP/Controller/DAAppWorkflowActionHandler.cpp" line="+378"/>
        <source>Warning</source>
        <translation>警告</translation>
    </message>
    <message>
        <location line="+12"/>
        <source>Failed to save project! Path: %1</source>
        <translation>工程保存失败！路径为:%1</translation>
    </message>
    <message>
        <location line="+3"/>
        <location line="+221"/>
        <source>Project saved successfully, path: %1</source>
        <translation>工程保存成功，路径为:%1</translation>
    </message>
    <message>
        <location line="-155"/>
        <source>The current project has unsaved changes. Do you want to save before creating a new project?</source>
        <translation>当前工程有未保存的更改，是否在新建工程之前保存？</translation>
    </message>
    <message>
        <location line="+17"/>
        <source>New project created</source>
        <translation>已新建工程</translation>
    </message>
    <message>
        <location line="+165"/>
        <source>Project loaded successfully, path: %1</source>
        <translation>工程加载成功，路径为:%1</translation>
    </message>
    <message>
        <location filename="../APP/Controller/DAAppControllerPage.cpp" line="+224"/>
        <source>The chart area is not available</source>
        <translation>绘图区不可用</translation>
    </message>
    <message>
        <location line="+7"/>
        <location line="+8"/>
        <source>There is no current chart to append to</source>
        <translation>当前没有可追加的图表</translation>
    </message>
    <message>
        <location filename="../APP/Controller/DAAppWorkflowActionHandler.cpp" line="-30"/>
        <source>Image saved successfully to %1</source>
        <translation>图片保存成功：%1</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Failed to save image to %1</source>
        <translation>图片保存失败：%1</translation>
    </message>
    <message>
        <location filename="../APP/Controller/DAAppControllerView.cpp" line="+189"/>
        <source>Reset Layout</source>
        <translation>恢复默认布局</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>This will restore the default window layout. Continue?</source>
        <translation>将恢复默认窗口布局，是否继续？</translation>
    </message>
    <message>
        <location filename="../APP/Controller/DAAppDataActionHandler.cpp" line="+223"/>
        <source>Importing data files ...</source>
        <translation>正在导入数据文件...</translation>
    </message>
    <message>
        <location line="+1"/>
        <location line="+361"/>
        <location line="+104"/>
        <source>Cancel</source>
        <translation>取消</translation>
    </message>
    <message>
        <location line="-461"/>
        <source>Import Data</source>
        <translation>导入数据</translation>
    </message>
    <message>
        <location line="+11"/>
        <source>Importing (%1/%2): %3</source>
        <translation>正在导入（%1/%2）：%3</translation>
    </message>
    <message>
        <location line="+29"/>
        <source>Imported %1 file(s) successfully</source>
        <translation>成功导入 %1 个文件</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Import canceled, %1 of %2 file(s) imported</source>
        <translation>导入已取消，%2 个文件中已导入 %1 个</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>%1 of %2 file(s) failed to import:
%3</source>
        <translation>%2 个文件中有 %1 个导入失败：
%3</translation>
    </message>
    <message>
        <location line="+45"/>
        <source>Please select a dataset to rename</source>
        <translation>请先选中要重命名的数据集</translation>
    </message>
    <message>
        <location line="+59"/>
        <source>Please select a dataset to export</source>
        <translation>请先选中要导出的数据</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>CSV File</source>
        <translation>CSV 文件</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Excel File</source>
        <translation>Excel 文件</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Pickle File</source>
        <translation>Pickle 文件</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Parquet File</source>
        <translation>Parquet 文件</translation>
    </message>
    <message>
        <location line="+1"/>
        <location line="+264"/>
        <source>Markdown File</source>
        <translation>Markdown 文件</translation>
    </message>
    <message>
        <location line="-263"/>
        <location line="+264"/>
        <source>HTML File</source>
        <translation>HTML 文件</translation>
    </message>
    <message>
        <location line="-241"/>
        <location line="+252"/>
        <location line="+21"/>
        <source>Export Data</source>
        <translation>导出数据</translation>
    </message>
    <message>
        <location line="-231"/>
        <source>Cannot determine export format, please select a file suffix</source>
        <translation>无法确定导出格式，请选择带后缀的文件名</translation>
    </message>
    <message>
        <location line="+16"/>
        <location line="+241"/>
        <source>Data exported successfully, path: %1</source>
        <translation>数据导出成功，路径:%1</translation>
    </message>
    <message>
        <location line="-239"/>
        <location line="+235"/>
        <source>Data export failed, path: %1, reason: %2</source>
        <translation>数据导出失败，路径:%1，原因:%2</translation>
    </message>
    <message>
        <location line="-201"/>
        <location line="+225"/>
        <location line="+35"/>
        <source>No open dataframe table</source>
        <translation>当前没有打开的 dataframe 表格</translation>
    </message>
    <message>
        <location line="-247"/>
        <source>Please select a dataset first</source>
        <translation>请先选中数据集</translation>
    </message>
    <message>
        <location line="+46"/>
        <source>Copy Large Table</source>
        <translation>复制大表</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>The table contains %1 rows x %2 columns. Copying it to the clipboard may take a while and use significant memory. Continue?</source>
        <translation>表格共 %1 行 × %2 列，复制到剪贴板可能耗时较长并占用较多内存，是否继续？</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>Copying table ...</source>
        <translation>正在复制表格...</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Copy Table</source>
        <translation>复制表格</translation>
    </message>
    <message>
        <location line="+38"/>
        <source>Table copied to clipboard (%1 rows x %2 columns)</source>
        <translation>表格已复制到剪贴板（%1 行 × %2 列）</translation>
    </message>
    <message>
        <location line="+58"/>
        <source>Cannot open file for writing: %1</source>
        <translation>无法打开文件进行写入:%1</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Exporting table ...</source>
        <translation>正在导出表格...</translation>
    </message>
    <message>
        <location filename="../APP/Controller/DAAppControllerAgent.cpp" line="+190"/>
        <source>Unsupported link type: %1</source>
        <translation>不支持的链接类型：%1</translation>
    </message>
    <message>
        <location line="+96"/>
        <source>Invalid dataset link: &apos;%1&apos;</source>
        <translation>无效的数据集链接：&quot;%1&quot;</translation>
    </message>
    <message>
        <location line="+9"/>
        <source>Dataset &apos;%1&apos; not found, it may have been removed</source>
        <translation>未找到数据集&quot;%1&quot;，可能已被移除</translation>
    </message>
    <message>
        <location filename="../APP/Controller/DAAppChartActionHandler.cpp" line="-611"/>
        <source>Before creating a new coordinate, you need to create a figure</source>
        <translation>在创建一个坐标系之前，需要先创建一个绘图窗口</translation>
    </message>
    <message>
        <location filename="../APP/Controller/DAAppControllerCore.cpp" line="+575"/>
        <source>Please select the data operation window</source>
        <translation>请选中数据操作窗口</translation>
    </message>
    <message>
        <location filename="../APP/Controller/DAAppControllerProject.cpp" line="-280"/>
        <location line="+131"/>
        <location line="+73"/>
        <source>Project File</source>
        <translation>工程文件</translation>
    </message>
    <message>
        <location line="-186"/>
        <source>Whether to overwrite the file: %1</source>
        <translation>是否覆盖文件:%1</translation>
    </message>
    <message>
        <location line="+37"/>
        <location line="+20"/>
        <location line="+22"/>
        <source>Question</source>
        <translation>疑问</translation>
    </message>
    <message>
        <location line="-41"/>
        <source>The current project has unsaved changes. Do you want to save before opening another project?</source>
        <translation>当前工程有未保存的更改，是否在打开其他工程之前保存？</translation>
    </message>
    <message>
        <location line="+20"/>
        <source>Another project already exists. Do you want to replace it?</source>
        <translation>已存在其他工程，是否要替换？</translation>
    </message>
    <message>
        <location line="+102"/>
        <location line="+43"/>
        <source>Failed to load project file: %1</source>
        <translation>加载工程文件失败:%1</translation>
    </message>
    <message>
        <location filename="../APP/Controller/DAAppWorkflowActionHandler.cpp" line="-76"/>
        <source>Image files</source>
        <translation>图片文件</translation>
    </message>
    <message>
        <location filename="../APP/Controller/DAAppControllerProject.cpp" line="-65"/>
        <location filename="../APP/Controller/DAAppWorkflowActionHandler.cpp" line="+1"/>
        <source>Any files</source>
        <translation>任意文件</translation>
    </message>
    <message>
        <location line="-1"/>
        <source>Markdown files</source>
        <translation>Markdown 文件</translation>
    </message>
    <message>
        <location filename="../APP/Controller/DAAppWorkflowActionHandler.cpp" line="+97"/>
        <source>Received null project interface</source>
        <translation>获取到空工程接口</translation>
    </message>
    <message>
        <location filename="../APP/Controller/DAAppControllerCore.cpp" line="+567"/>
        <location filename="../APP/Controller/DAAppControllerPage.cpp" line="+254"/>
        <source>No cells selected to copy</source>
        <translation>没有选中可复制的单元格</translation>
    </message>
    <message>
        <location filename="../APP/Controller/DAAppTableActionHandler.cpp" line="+388"/>
        <source>No active table</source>
        <translation>无活动表格</translation>
    </message>
    <message>
        <location line="-91"/>
        <source>All Borders</source>
        <translation>全框线</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Outside Borders</source>
        <translation>外框线</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>No Border</source>
        <translation>无框线</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Top Border</source>
        <translation>上框线</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Bottom Border</source>
        <translation>下框线</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Left Border</source>
        <translation>左框线</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Right Border</source>
        <translation>右框线</translation>
    </message>
    <message>
        <location filename="../APP/Controller/DAAppDataActionHandler.cpp" line="-372"/>
        <source>Cannot rename a series, please select a dataset</source>
        <translation>无法重命名series，请选中数据集</translation>
    </message>
    <message>
        <location filename="../APP/Controller/DAAppControllerAgent.cpp" line="-49"/>
        <source>Figure &apos;%1&apos; not found, it may have been closed or renamed</source>
        <translation>未找到绘图&quot;%1&quot;，可能已关闭或被重命名</translation>
    </message>
    <message>
        <location filename="../APP/Controller/DAAppTableActionHandler.cpp" line="+232"/>
        <source>Rename Column</source>
        <translation>重命名此列</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>New column name:</source>
        <translation>新列名：</translation>
    </message>
    <message>
        <location line="+65"/>
        <source>Cannot find the maximum value in this column (empty, all-NaN, or incomparable types)</source>
        <translation>此列无法找到最大值（空列、全为NaN或类型不可比较）</translation>
    </message>
    <message>
        <location line="+11"/>
        <source>Column [%1] maximum value: %2, row: %3</source>
        <translation>列[%1] 最大值: %2, 第 %3 行</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Column [%1] maximum value at row %2</source>
        <translation>列[%1] 最大值位于第 %2 行</translation>
    </message>
    <message>
        <location line="+29"/>
        <source>Cannot find the minimum value in this column (empty, all-NaN, or incomparable types)</source>
        <translation>此列无法找到最小值（空列、全为NaN或类型不可比较）</translation>
    </message>
    <message>
        <location line="+11"/>
        <source>Column [%1] minimum value: %2, row: %3</source>
        <translation>列[%1] 最小值: %2, 第 %3 行</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Column [%1] minimum value at row %2</source>
        <translation>列[%1] 最小值位于第 %2 行</translation>
    </message>
    <message>
        <location line="+45"/>
        <source>Select the columns to plot first</source>
        <translation>请先选择要绘图的列</translation>
    </message>
    <message>
        <location line="+623"/>
        <source>Copy As</source>
        <translation>复制为</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Tab-separated Text</source>
        <translation>Tab 分隔文本</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Markdown Table</source>
        <translation>Markdown 表格</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>HTML Table (with styles)</source>
        <translation>HTML 表格（含样式）</translation>
    </message>
    <message>
        <location line="+11"/>
        <source>Export</source>
        <translation>导出</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>Markdown Document...</source>
        <translation>Markdown 文档...</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>HTML Document (with styles)...</source>
        <translation>HTML 文档（含样式）...</translation>
    </message>
    <message>
        <location filename="../APP/Controller/DAAppWorkflowActionHandler.cpp" line="+157"/>
        <source>New workflow name</source>
        <translation>新工作流名称</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>New workflow name:</source>
        <translation>新工作流名称</translation>
    </message>
    <message>
        <location filename="../APP/Controller/DAAppDataActionHandler.cpp" line="+428"/>
        <location line="+35"/>
        <location filename="../APP/Controller/DAAppTableActionHandler.cpp" line="-669"/>
        <location line="+938"/>
        <source>Please select a valid column</source>
        <translation>请选择正确的列</translation>
    </message>
    <message>
        <location filename="../APP/Controller/DAAppWorkflowActionHandler.cpp" line="-151"/>
        <source>Before running the workflow, you need to save the project</source>
        <translation>在运行工作流之前，需要先保存工程</translation>
    </message>
    <message>
        <location filename="../APP/Controller/DAAppTableActionHandler.cpp" line="-613"/>
        <source>Please select a column first</source>
        <translation>请先选择列</translation>
    </message>
    <message>
        <location line="+114"/>
        <location line="+17"/>
        <source>Please select a column to sort first</source>
        <translation>请先选择要排序的列</translation>
    </message>
    <message>
        <location line="-820"/>
        <source>AutoFit Column Width</source>
        <translation>列宽自适应</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Set Column Width...</source>
        <translation>设置列宽...</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>Set Row Height...</source>
        <translation>设置行高...</translation>
    </message>
    <message>
        <location line="+15"/>
        <source>Compact</source>
        <translation>紧凑</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>Normal</source>
        <translation>普通</translation>
    </message>
</context>
<context>
    <name>DA::DAAppDataManager</name>
    <message>
        <location filename="../APP/DAAppDataManager.cpp" line="+35"/>
        <source>Begin importing file: %1</source>
        <translation>开始导入文件:%1</translation>
    </message>
    <message>
        <location line="+13"/>
        <source>Python scripts not initialized, cannot import file: %1</source>
        <translation>Python脚本未初始化，无法导入文件:%1</translation>
    </message>
    <message>
        <location line="+22"/>
        <source>Only DataFrame data can be exported</source>
        <translation>仅支持导出 DataFrame 数据</translation>
    </message>
    <message>
        <location line="-24"/>
        <location line="+31"/>
        <source>Python scripts not initialized</source>
        <translation>Python 脚本未初始化</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Python scripts not initialized, cannot export file: %1</source>
        <translation>Python脚本未初始化，无法导出文件:%1</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Data is empty, cannot export</source>
        <translation>数据为空，无法导出</translation>
    </message>
    <message>
        <location line="+18"/>
        <source>Unsupported export format: %1</source>
        <translation>不支持的导出格式:%1</translation>
    </message>
</context>
<context>
    <name>DA::DAAppDockingArea</name>
    <message>
        <location filename="../APP/DAAppDockingArea.cpp" line="+82"/>
        <source>Workflow Node</source>
        <translation>节点</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Charts Manager</source>
        <translation>绘图管理</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Data Manager</source>
        <translation>数据管理</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Workflow Operate</source>
        <translation>工作流操作</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Chart Operate</source>
        <translation>绘图操作</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Data Operate</source>
        <translation>数据操作</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Setting</source>
        <translation>设置</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Log</source>
        <translation>消息</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Agent Assistant</source>
        <translation>Agent 助手</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Data Link Table</source>
        <translation>数据联动表</translation>
    </message>
    <message>
        <location line="+2"/>
        <location line="+628"/>
        <source>Statistics</source>
        <translation>统计信息</translation>
    </message>
    <message>
        <location line="-42"/>
        <source>Markdown Viewer</source>
        <translation>Markdown 查看器</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Failed to open markdown file: %1</source>
        <translation>打开 Markdown 文件失败:%1</translation>
    </message>
    <message>
        <location line="-595"/>
        <source>Undo History</source>
        <translation>撤销历史</translation>
    </message>
</context>
<context>
    <name>DA::DAAppLayoutManager</name>
    <message>
        <location filename="../APP/DAAppLayoutManager.cpp" line="+93"/>
        <source>Layout scheme &apos;%1&apos; not found</source>
        <translation>未找到布局方案&quot;%1&quot;</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Failed to restore layout scheme &apos;%1&apos;, it may be saved by an incompatible version</source>
        <translation>布局方案&quot;%1&quot;恢复失败，可能由不兼容的版本保存</translation>
    </message>
    <message>
        <location line="+14"/>
        <source>Preset layout schemes cannot be removed</source>
        <translation>预置布局方案不可删除</translation>
    </message>
</context>
<context>
    <name>DA::DAAppPluginManager</name>
    <message>
        <location filename="../APP/DAAppPluginManager.cpp" line="+154"/>
        <source>Plugin manager is not initialized</source>
        <translation>插件管理器未初始化</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Plugin %1 is already loaded</source>
        <translation>插件%1已加载</translation>
    </message>
    <message>
        <location line="+14"/>
        <source>Plugin file %1 is not found in the plugin directory</source>
        <translation>插件目录中未找到插件文件%1</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Failed to load plugin %1</source>
        <translation>加载插件%1失败</translation>
    </message>
    <message>
        <location line="+39"/>
        <location line="+6"/>
        <location line="+34"/>
        <source>Plugin %1 is not loaded</source>
        <translation>插件%1未加载</translation>
    </message>
    <message>
        <location line="-27"/>
        <source>Nodes of plugin %1 are in use by open workflows (%2), please close them first</source>
        <translation>插件%1的节点正被打开的工作流使用（%2），请先关闭这些工作流</translation>
    </message>
    <message>
        <location line="+24"/>
        <source>Plugin %1 refused to finalize, disabling cancelled</source>
        <translation>插件%1拒绝清理，禁用已取消</translation>
    </message>
    <message>
        <location line="+127"/>
        <source>Python interpreter not initialized, skip Python node discovery</source>
        <translation>Python解释器未初始化，跳过Python节点发现</translation>
    </message>
    <message>
        <location line="+29"/>
        <source>Python node discovery failed</source>
        <translation>Python节点发现失败</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Python node factory initialization failed: %1</source>
        <translation>Python节点工厂初始化失败:%1</translation>
    </message>
</context>
<context>
    <name>DA::DAAppProject</name>
    <message>
        <location filename="../APP/DAAppProject.cpp" line="+850"/>
        <source>Saving project</source>
        <translation>正在保存工程</translation>
    </message>
    <message>
        <location line="+35"/>
        <source>The file %1 is not a valid project file</source>
        <translation>文件%1不是正确的工程文件</translation>
    </message>
    <message>
        <location line="+25"/>
        <source>Loading project</source>
        <translation>正在加载工程</translation>
    </message>
    <message>
        <location line="+47"/>
        <source>Save Project</source>
        <translation>保存工程</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Project Files</source>
        <translation>工程文件</translation>
    </message>
    <message>
        <location line="-56"/>
        <source>Creating project snapshot</source>
        <translation>正在创建工程快照</translation>
    </message>
    <message>
        <location line="-9"/>
        <source>Loading project %1 cancelled by user</source>
        <translation>用户取消了工程%1的加载</translation>
    </message>
    <message>
        <location line="+11"/>
        <source>Failed to backup current project</source>
        <translation>无法备份当前工程</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Failed to back up the current project before loading %1</source>
        <translation>加载%1前备份当前工程失败</translation>
    </message>
    <message>
        <location line="+24"/>
        <source>Restoring previous project</source>
        <translation>正在恢复之前的工程</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Failed to load project, restored previous project</source>
        <translation>工程加载失败，已恢复之前的工程</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Failed to load project and failed to restore previous project</source>
        <translation>工程加载失败，且恢复之前的工程失败</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Failed to restore previous project from snapshot</source>
        <translation>从快照恢复之前的工程失败</translation>
    </message>
    <message>
        <location line="+39"/>
        <source>Failed to save project! Path: %1</source>
        <translation>工程保存失败！路径为:%1</translation>
    </message>
    <message>
        <location line="+199"/>
        <source>Load script workspace</source>
        <translation>加载脚本工作区</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Extract workspace/ to local cache directory</source>
        <translation>解压工程内脚本工作区到本地缓存目录</translation>
    </message>
    <message>
        <location line="+145"/>
        <source>Script Workspace Conflict</source>
        <translation>脚本工作区冲突</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>The local script workspace of this project differs from the version stored in the project file. Which version do you want to keep?</source>
        <translation>本工程的本地脚本工作区与工程文件内保存的版本不一致，请选择保留哪个版本</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Local workspace: %1</source>
        <translation>本地工作区：%1</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Keep Local</source>
        <translation>保留本地</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Overwrite With Project Version</source>
        <translation>用工程内版本覆盖</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Cancel</source>
        <translation>取消</translation>
    </message>
    <message>
        <location line="+32"/>
        <source>Save System Info</source>
        <translation>保存系统信息</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Save system information</source>
        <translation>保存系统信息</translation>
    </message>
    <message>
        <location line="+36"/>
        <source>Failed to serialize workflow &apos;%1&apos; to XML</source>
        <translation>序列化工作流&apos;%1&apos;到XML失败</translation>
    </message>
    <message>
        <location line="+16"/>
        <source>Save workflow data</source>
        <translation>保存工作流数据</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Save Python workflow logic data (nodes, parameters, connections)</source>
        <translation>保存Python工作流逻辑数据（节点、参数、连接关系）</translation>
    </message>
    <message>
        <location line="+13"/>
        <source>Save workflow information</source>
        <translation>保存工作流信息</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Save workflow information, including the hierarchical relationships and rendering effects of workflow graphics elements</source>
        <translation>保存工作流信息，包括工作流图元的层级关系渲染效果</translation>
    </message>
    <message>
        <location line="+61"/>
        <source>An exception occurred while serializing the dataframe named %1 to %2</source>
        <translation>把名称为%1的 DataFrame 序列化到%2时出现异常</translation>
    </message>
    <message>
        <location line="+51"/>
        <location line="+1"/>
        <source>Save 3D chart items information</source>
        <translation>保存三维绘图元素的基本信息</translation>
    </message>
    <message>
        <location line="+129"/>
        <source>Save data operate layout</source>
        <translation>保存数据操作布局</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Save opened data pages and dock layout</source>
        <translation>保存已打开数据页与停靠布局</translation>
    </message>
    <message>
        <location line="+31"/>
        <source>Save agent session</source>
        <translation>保存Agent会话</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Save agent chat session history</source>
        <translation>保存Agent聊天会话历史</translation>
    </message>
    <message>
        <location line="+18"/>
        <source>Save script workspace</source>
        <translation>保存脚本工作区</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Pack local script workspace into the project file</source>
        <translation>把本地脚本工作区打包进工程文件</translation>
    </message>
    <message>
        <location line="+81"/>
        <source>Loading workflow</source>
        <translation>正在加载工作流</translation>
    </message>
    <message>
        <location line="+66"/>
        <source>This project file was saved with an older version (%1). Saving it will upgrade to %2 and enable the script workspace feature</source>
        <translation>该工程文件由旧版本(%1)保存，保存后将升级到%2并启用脚本工作区功能</translation>
    </message>
    <message>
        <location line="+188"/>
        <source>No data factory registered for type &apos;%1&apos;, skipping data &apos;%2&apos; (plugin not loaded?)</source>
        <translation>类型&apos;%1&apos;没有注册数据工厂，跳过数据&apos;%2&apos;（插件未加载？）</translation>
    </message>
    <message>
        <location line="+9"/>
        <source>Failed to restore reference content of data &apos;%1&apos;</source>
        <translation>恢复数据&apos;%1&apos;的引用内容失败</translation>
    </message>
    <message>
        <location line="+116"/>
        <source>Table style for data &apos;%1&apos; has no matching data, skipped</source>
        <translation>数据&apos;%1&apos;的表格样式未找到匹配数据，已跳过</translation>
    </message>
    <message>
        <location line="+162"/>
        <source>Data operate page &apos;%1&apos; has no matching data, skipped</source>
        <translation>数据操作页&apos;%1&apos;未找到匹配数据，已跳过</translation>
    </message>
    <message>
        <location line="-831"/>
        <source>Save data information, including data names and data organization formats</source>
        <translation>保存数据信息，包括数据的名称数据的组织形式</translation>
    </message>
    <message>
        <location line="+18"/>
        <source>Save charts information</source>
        <translation>保存绘图的基本信息</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Save charts information, including chart name and chart organization formats</source>
        <translation>保存绘图信息，包括绘图的名称绘图的组织形式</translation>
    </message>
    <message>
        <location line="+3"/>
        <location line="+1"/>
        <source>Save chart items information</source>
        <translation>保存绘图元素的基本信息</translation>
    </message>
    <message>
        <location line="+83"/>
        <source>Save table metadata</source>
        <translation>保存表格元数据</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Save table metadata, including cell styles and view state</source>
        <translation>保存表格元数据（单元格样式与视图状态）</translation>
    </message>
    <message>
        <location line="+162"/>
        <source>Begin saving archive to %1</source>
        <translation>开始保存档案到%1</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Begin loading archive from %1</source>
        <translation>开始加载%1</translation>
    </message>
    <message>
        <location line="+19"/>
        <source>Loading data</source>
        <translation>正在加载数据</translation>
    </message>
    <message>
        <location line="+293"/>
        <source>Unable to serialize file %1 into a DataFrame</source>
        <translation>无法把文件%1序列化为DataFrame</translation>
    </message>
    <message>
        <location line="-274"/>
        <source>Project saved successfully</source>
        <translation>成功保存工程</translation>
    </message>
    <message>
        <location line="-967"/>
        <location line="+970"/>
        <source>Failed to save project</source>
        <translation>无法保存工程</translation>
    </message>
    <message>
        <location line="-980"/>
        <location line="+34"/>
        <source>The current project is busy</source>
        <translation>当前工程正繁忙</translation>
    </message>
    <message>
        <location line="+630"/>
        <source>Save data information</source>
        <translation>保存数据信息</translation>
    </message>
    <message>
        <location line="+337"/>
        <source>Project loaded successfully</source>
        <translation>成功加载工程</translation>
    </message>
    <message>
        <location line="-924"/>
        <location line="+928"/>
        <source>Failed to load project</source>
        <translation>无法加载工程</translation>
    </message>
    <message>
        <location line="-29"/>
        <source>Successfully saved archive: %1</source>
        <translation>成功保存工程:%1</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Failed to save archive: %1</source>
        <translation>无法保存工程:%1</translation>
    </message>
    <message>
        <location line="+20"/>
        <source>Successfully loaded archive: %1</source>
        <translation>成功加载工程:%1</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Failed to load archive: %1</source>
        <translation>无法加载工程:%1</translation>
    </message>
    <message>
        <location line="+55"/>
        <source>Failed to parse workflow-data.xml</source>
        <translation>解析 workflow-data.xml 失败</translation>
    </message>
    <message>
        <location line="+28"/>
        <source>Failed to create workflow tab: %1</source>
        <translation>创建工作流标签页失败:%1</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>Empty Python workflow data for tab: %1</source>
        <translation>工作流标签页%1的Python数据为空</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>Failed to deserialize Python workflow: %1</source>
        <translation>反序列化Python工作流失败:%1</translation>
    </message>
    <message>
        <location line="+68"/>
        <source>appendWorkflowView: tab &apos;%1&apos; not found, skipping view load</source>
        <translation>appendWorkflowView: 未找到标签页&apos;%1&apos;，跳过视图加载</translation>
    </message>
    <message>
        <location line="+18"/>
        <source>Missing data content</source>
        <translation>缺少数据内容</translation>
    </message>
    <message>
        <location line="+52"/>
        <source>Python script is not initialized</source>
        <translation>脚本没有初始化</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Unable to find the temporary file corresponding to %1</source>
        <translation>无法找到%1对应的临时文件</translation>
    </message>
</context>
<context>
    <name>DA::DAAppRibbonArea</name>
    <message>
        <location filename="../APP/Ribbon/DAAppRibbonArea.cpp" line="+171"/>
        <location line="+3"/>
        <source>File</source>
        <translation>文件</translation>
    </message>
    <message>
        <location line="-1"/>
        <source>Start</source>
        <translation>开始</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Config</source>
        <translation>配置</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Toolbox</source>
        <translation>工具箱</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Undo</source>
        <translation>撤销</translation>
    </message>
    <message>
        <location line="+31"/>
        <location filename="../APP/Ribbon/DAAppRibbonAreaWorkflow.cpp" line="+98"/>
        <source>Workflow</source>
        <translation>工作流</translation>
    </message>
    <message>
        <location line="-29"/>
        <source>Dataset</source>
        <translation>数据集</translation>
    </message>
    <message>
        <location line="-1"/>
        <source>Data</source>
        <translation>数据</translation>
    </message>
    <message>
        <location line="-2"/>
        <source>Create</source>
        <translation>创建</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Export Format</source>
        <translation>导出格式</translation>
    </message>
    <message>
        <location line="+2"/>
        <location line="+10"/>
        <location line="+11"/>
        <location line="+15"/>
        <location filename="../APP/Ribbon/DAAppRibbonAreaTable.cpp" line="+139"/>
        <location line="+124"/>
        <location filename="../APP/Ribbon/DAAppRibbonAreaWorkflow.cpp" line="+31"/>
        <source>View</source>
        <translation>视图</translation>
    </message>
    <message>
        <location line="-35"/>
        <source>Display</source>
        <translation>视图显示</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Layout</source>
        <translation>布局</translation>
    </message>
    <message>
        <location line="+2"/>
        <location filename="../APP/Ribbon/DAAppRibbonAreaTable.cpp" line="-213"/>
        <source>DataFrame</source>
        <translation>DataFrame</translation>
    </message>
    <message>
        <location line="+1"/>
        <location filename="../APP/Ribbon/DAAppRibbonAreaTable.cpp" line="+19"/>
        <source>Table Operations</source>
        <translation>表格操作</translation>
    </message>
    <message>
        <location line="+6"/>
        <location filename="../APP/Ribbon/DAAppRibbonAreaTable.cpp" line="+98"/>
        <source>Data Operations</source>
        <translation>数据操作</translation>
    </message>
    <message>
        <location line="-4"/>
        <location filename="../APP/Ribbon/DAAppRibbonAreaTable.cpp" line="-83"/>
        <source>Column</source>
        <translation>列</translation>
    </message>
    <message>
        <location line="+15"/>
        <location filename="../APP/Ribbon/DAAppRibbonAreaTable.cpp" line="+18"/>
        <source>Type</source>
        <translation>类型</translation>
    </message>
    <message>
        <location line="+1"/>
        <location filename="../APP/Ribbon/DAAppRibbonAreaTable.cpp" line="+12"/>
        <source>Format</source>
        <translation>格式</translation>
    </message>
    <message>
        <location line="-7"/>
        <location filename="../APP/Ribbon/DAAppRibbonAreaTable.cpp" line="+101"/>
        <source>Table Style</source>
        <translation>表格样式</translation>
    </message>
    <message>
        <location line="+1"/>
        <location filename="../APP/Ribbon/DAAppRibbonAreaTable.cpp" line="+27"/>
        <source>Fill</source>
        <translation>底色</translation>
    </message>
    <message>
        <location line="+1"/>
        <location filename="../APP/Ribbon/DAAppRibbonAreaTable.cpp" line="-21"/>
        <source>Font</source>
        <translation>字体</translation>
    </message>
    <message>
        <location filename="../APP/Ribbon/DAAppRibbonAreaTable.cpp" line="+8"/>
        <source>Alignment</source>
        <translation>对齐</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>Borders</source>
        <translation>边框</translation>
    </message>
    <message>
        <location filename="../APP/Ribbon/DAAppRibbonArea.cpp" line="+1"/>
        <location filename="../APP/Ribbon/DAAppRibbonAreaTable.cpp" line="+19"/>
        <source>Clear</source>
        <translation>清除</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>Fill Color</source>
        <translation>填充颜色</translation>
    </message>
    <message>
        <location line="+2"/>
        <location filename="../APP/Ribbon/DAAppRibbonAreaWorkflow.cpp" line="+53"/>
        <source>Workflow Edit</source>
        <translation>工作流编辑</translation>
    </message>
    <message>
        <location line="-37"/>
        <location line="+39"/>
        <location filename="../APP/Ribbon/DAAppRibbonAreaWorkflow.cpp" line="+4"/>
        <source>Clipboard</source>
        <translation>剪贴板</translation>
    </message>
    <message>
        <location line="+16"/>
        <location filename="../APP/Ribbon/DAAppRibbonAreaChart.cpp" line="+64"/>
        <source>Chart Style</source>
        <translation>图表样式</translation>
    </message>
    <message>
        <location line="+9"/>
        <location filename="../APP/Ribbon/DAAppRibbonAreaStats.cpp" line="+49"/>
        <source>Statistics</source>
        <translation>统计</translation>
    </message>
    <message>
        <location line="+1"/>
        <location filename="../APP/Ribbon/DAAppRibbonAreaStats.cpp" line="+2"/>
        <source>Statistics Operations</source>
        <translation>统计操作</translation>
    </message>
    <message>
        <location line="+1"/>
        <location filename="../APP/Ribbon/DAAppRibbonAreaStats.cpp" line="+4"/>
        <source>Statistics Parameters</source>
        <translation>统计参数</translation>
    </message>
    <message>
        <location line="+1"/>
        <location filename="../APP/Ribbon/DAAppRibbonAreaStats.cpp" line="+24"/>
        <source>Tests</source>
        <translation>检验</translation>
    </message>
    <message>
        <location line="+1"/>
        <location filename="../APP/Ribbon/DAAppRibbonAreaStats.cpp" line="+7"/>
        <source>Plots</source>
        <translation>绘图</translation>
    </message>
    <message>
        <location filename="../APP/Ribbon/DAAppRibbonAreaAgent.cpp" line="+45"/>
        <location line="+2"/>
        <source>AI Agent</source>
        <translation>AI智能体</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Agent Manager</source>
        <translation>Agent 管理</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Manage agents: add, edit, delete prompts</source>
        <translation>管理 agent：新增、修改、删除提示词</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>Run Agent</source>
        <translation>执行 Agent</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Run AI analysis with the selected agent prompt</source>
        <translation>使用当前选中的 agent 提示词执行 AI 分析</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>New Session</source>
        <translation>新建会话</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Open a new agent chat session</source>
        <translation>打开一个新的 Agent 会话标签页</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Session Manager</source>
        <translation>会话管理</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Manage agent sessions: switch, rename, delete</source>
        <translation>管理 Agent 会话：切换、重命名、删除</translation>
    </message>
    <message>
        <location line="+58"/>
        <source>Agent</source>
        <translation>Agent</translation>
    </message>
    <message>
        <location line="+60"/>
        <location line="+7"/>
        <source>Tip</source>
        <translation>提示</translation>
    </message>
    <message>
        <location line="-6"/>
        <source>Please select an agent in the gallery first</source>
        <translation>请先在 gallery 中选择一个 agent</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>Agent module is not ready</source>
        <translation>Agent 模块未就绪</translation>
    </message>
    <message>
        <location filename="../APP/Ribbon/DAAppRibbonArea.cpp" line="-28"/>
        <location filename="../APP/Ribbon/DAAppRibbonAreaWorkflow.cpp" line="+5"/>
        <source>Item</source>
        <translation>图元</translation>
    </message>
    <message>
        <location line="+1"/>
        <location filename="../APP/Ribbon/DAAppRibbonAreaWorkflow.cpp" line="+9"/>
        <source>Text</source>
        <translation>文本</translation>
    </message>
    <message>
        <location line="+1"/>
        <location filename="../APP/Ribbon/DAAppRibbonAreaWorkflow.cpp" line="+5"/>
        <source>Background</source>
        <translation>背景</translation>
    </message>
    <message>
        <location line="+5"/>
        <location filename="../APP/Ribbon/DAAppRibbonAreaWorkflow.cpp" line="+41"/>
        <source>Workflow Run</source>
        <translation>工作流运行</translation>
    </message>
    <message>
        <location line="+1"/>
        <location filename="../APP/Ribbon/DAAppRibbonAreaWorkflow.cpp" line="+3"/>
        <source>Run</source>
        <translation>运行</translation>
    </message>
    <message>
        <location line="+2"/>
        <location line="+213"/>
        <source>Figure</source>
        <translation>绘图</translation>
    </message>
    <message>
        <location line="-207"/>
        <source>Figure Setting</source>
        <translation>绘图设置</translation>
    </message>
    <message>
        <location line="-5"/>
        <source>Add Chart</source>
        <translation>添加绘图</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Chart</source>
        <translation>绘图</translation>
    </message>
    <message>
        <location line="+5"/>
        <location filename="../APP/Ribbon/DAAppRibbonAreaChart.cpp" line="+67"/>
        <source>Chart Edit</source>
        <translation>绘图编辑</translation>
    </message>
    <message>
        <location line="-2"/>
        <source>Chart Setting</source>
        <translation>绘图设置</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Figure Theme</source>
        <translation>主题</translation>
    </message>
    <message>
        <location line="+2"/>
        <location filename="../APP/Ribbon/DAAppRibbonAreaChart.cpp" line="+10"/>
        <source>Select Tool</source>
        <translation>选区工具</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Chart Assist Tool</source>
        <translation>图表辅助工具</translation>
    </message>
    <message>
        <location line="+10"/>
        <location line="+1"/>
        <source>View Marker</source>
        <translation>视图标记</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Export Image</source>
        <translation>导出为图片</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Export Workflow Graphics Scene To Image</source>
        <translation>把工作流的场景导出为图片</translation>
    </message>
    <message>
        <location line="-24"/>
        <location line="+236"/>
        <source>Stats Plot</source>
        <translation>统计绘图</translation>
    </message>
    <message>
        <location line="-245"/>
        <location filename="../APP/Ribbon/DAAppRibbonAreaWorkflow.cpp" line="-37"/>
        <source>Group</source>
        <translation>分组</translation>
    </message>
    <message>
        <location line="-5"/>
        <location filename="../APP/Ribbon/DAAppRibbonAreaWorkflow.cpp" line="-86"/>
        <source>Workflow View</source>
        <translation>工作流视图</translation>
    </message>
    <message>
        <location line="-33"/>
        <location line="+40"/>
        <location filename="../APP/Ribbon/DAAppRibbonAreaWorkflow.cpp" line="+38"/>
        <source>Export</source>
        <translation>导出</translation>
    </message>
    <message>
        <location filename="../APP/Ribbon/DAAppRibbonAreaChart.cpp" line="-94"/>
        <source>Chart Operate</source>
        <translation>绘图操作</translation>
    </message>
    <message>
        <location line="+62"/>
        <source>Theme</source>
        <translation>主题</translation>
    </message>
    <message>
        <location line="+38"/>
        <source>Assist Tools</source>
        <translation>辅助工具</translation>
    </message>
    <message>
        <location filename="../APP/Ribbon/DAAppRibbonArea.cpp" line="-28"/>
        <location filename="../APP/Ribbon/DAAppRibbonAreaTable.cpp" line="-133"/>
        <source>Edit</source>
        <translation>编辑</translation>
    </message>
    <message>
        <location line="+11"/>
        <location filename="../APP/Ribbon/DAAppRibbonAreaTable.cpp" line="+127"/>
        <source>Conditional</source>
        <translation>条件格式</translation>
    </message>
    <message>
        <location line="-7"/>
        <location filename="../APP/Ribbon/DAAppRibbonAreaTable.cpp" line="-69"/>
        <source>Computed Column</source>
        <translation>计算列</translation>
    </message>
    <message>
        <location line="+1"/>
        <location filename="../APP/Ribbon/DAAppRibbonAreaTable.cpp" line="+7"/>
        <source>Data Transform</source>
        <translation>数据变换</translation>
    </message>
    <message>
        <location line="-8"/>
        <location filename="../APP/Ribbon/DAAppRibbonAreaTable.cpp" line="-115"/>
        <source>Rows &amp; Columns</source>
        <translation>行与列</translation>
    </message>
    <message>
        <location line="+2"/>
        <location filename="../APP/Ribbon/DAAppRibbonAreaTable.cpp" line="+23"/>
        <source>Type &amp; Format</source>
        <translation>类型与格式</translation>
    </message>
    <message>
        <location line="+4"/>
        <location filename="../APP/Ribbon/DAAppRibbonAreaTable.cpp" line="+78"/>
        <source>Sort &amp; Filter</source>
        <translation>排序与筛选</translation>
    </message>
    <message>
        <location line="+3"/>
        <location filename="../APP/Ribbon/DAAppRibbonAreaTable.cpp" line="+25"/>
        <source>Data Validation</source>
        <translation>数据校验</translation>
    </message>
</context>
<context>
    <name>DA::DARibbonAreaInterface</name>
    <message>
        <location filename="../DAInterface/DARibbonAreaInterface.cpp" line="+1"/>
        <source>Tools</source>
        <translation>工具</translation>
    </message>
</context>
<context>
    <name>DA::DAAxObjectExcelWrapper</name>
    <message>
        <location filename="../DAAxOfficeWrapper/DAAxObjectExcelWrapper.cpp" line="+913"/>
        <location line="+32"/>
        <source>The local computer does not have Excel or WPS installed</source>
        <translation>当前计算机中没有安装 Excel 或 WPS</translation>
    </message>
    <message>
        <location line="-26"/>
        <source>cannot open Excel</source>
        <translation>无法打开Excel</translation>
    </message>
    <message>
        <location line="+43"/>
        <source>cannot get or create sheet</source>
        <translation>无法获取或创建工作表</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>failed to write table to sheet</source>
        <translation>写入表格数据到sheet失败</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>failed to save Excel file</source>
        <translation>保存Excel文件失败</translation>
    </message>
</context>
<context>
    <name>DA::DACacheWindowTableView</name>
    <message>
        <location filename="../DAGui/Table/Views/DACacheWindowTableView.cpp" line="+765"/>
        <source>Go To Row</source>
        <translation>定位到行</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Row number (1 - %1):</source>
        <translation>行号（1 - %1）：</translation>
    </message>
</context>
<context>
    <name>DA::DAChart3DAxisSettingPanel</name>
    <message>
        <location filename="../DAGui/Chart/Setting3D/DAChart3DAxisSettingPanel.cpp" line="+127"/>
        <source>Axis Selector</source>
        <translation>轴选择</translation>
    </message>
    <message>
        <location line="+15"/>
        <source>Axis</source>
        <translation>坐标轴</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Label</source>
        <translation>标签</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Label Text</source>
        <translation>标签文本</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Label Font</source>
        <translation>标签字体</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Label Color</source>
        <translation>标签颜色</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Numbers</source>
        <translation>数字</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Number Font</source>
        <translation>数字字体</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Number Color</source>
        <translation>数字颜色</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Range</source>
        <translation>范围</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Min Range</source>
        <translation>最小范围</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Max Range</source>
        <translation>最大范围</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Major Count</source>
        <translation>主刻度数</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Minor Count</source>
        <translation>次刻度数</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Appearance</source>
        <translation>外观</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Line Width</source>
        <translation>线宽</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Tick Position</source>
        <translation>刻度位置</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Bottom</source>
        <translation>底部</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Top</source>
        <translation>顶部</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Smooth Line</source>
        <translation>平滑线</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Grid</source>
        <translation>网格</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Major Grid</source>
        <translation>主网格线</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Minor Grid</source>
        <translation>次网格线</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Grid Color</source>
        <translation>网格颜色</translation>
    </message>
</context>
<context>
    <name>DA::DAChart3DBarSettingPanel</name>
    <message>
        <location filename="../DAGui/Chart/Setting3D/DAChart3DBarSettingPanel.cpp" line="+35"/>
        <source>General</source>
        <translation>通用</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Title</source>
        <translation>标题</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Style</source>
        <translation>样式</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Bar Style</source>
        <translation>柱样式</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Filled</source>
        <translation>填充</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Filled Mesh</source>
        <translation>填充网格</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Wireframe</source>
        <translation>线框</translation>
    </message>
    <message>
        <location line="+9"/>
        <source>Size</source>
        <translation>尺寸</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Bar Width</source>
        <translation>柱宽</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Bar Depth</source>
        <translation>柱深</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Baseline</source>
        <translation>基线</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Color</source>
        <translation>颜色</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>Colormap</source>
        <translation>色图</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Mesh Color</source>
        <translation>网格颜色</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Mesh Line Width</source>
        <translation>网格线宽</translation>
    </message>
</context>
<context>
    <name>DA::DAChart3DColorLegendSettingPanel</name>
    <message>
        <location filename="../DAGui/Chart/Setting3D/DAChart3DColorLegendSettingPanel.cpp" line="+69"/>
        <source>Display</source>
        <translation>视图显示</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Visible</source>
        <translation>可见</translation>
    </message>
    <message>
        <location line="+5"/>
        <location line="+2"/>
        <source>Position</source>
        <translation>位置</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Top Left</source>
        <translation>左上</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Top Center</source>
        <translation>上中</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Top Right</source>
        <translation>右上</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Left Center</source>
        <translation>左中</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Center</source>
        <translation>居中</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Right Center</source>
        <translation>右中</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Bottom Left</source>
        <translation>左下</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Bottom Center</source>
        <translation>下中</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Bottom Right</source>
        <translation>右下</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Custom</source>
        <translation>自定义</translation>
    </message>
    <message>
        <location line="+13"/>
        <source>Absolute X</source>
        <translation>绝对位置X</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Absolute Y</source>
        <translation>绝对位置Y</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Absolute Width</source>
        <translation>绝对宽度</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Absolute Height</source>
        <translation>绝对高度</translation>
    </message>
</context>
<context>
    <name>DA::DAChart3DCoordSysSettingPanel</name>
    <message>
        <location filename="../DAGui/Chart/Setting3D/DAChart3DCoordSysSettingPanel.cpp" line="+70"/>
        <location line="+2"/>
        <source>Style</source>
        <translation>样式</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>None</source>
        <translation>无</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Box</source>
        <translation>盒形</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Frame</source>
        <translation>框架</translation>
    </message>
    <message>
        <location line="+9"/>
        <source>Colors</source>
        <translation>颜色</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Axes Color</source>
        <translation>轴颜色</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Number Color</source>
        <translation>数字颜色</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Label Color</source>
        <translation>标签颜色</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Grid Lines Color</source>
        <translation>网格线颜色</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Interior Grid Color</source>
        <translation>内部网格颜色</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Fonts</source>
        <translation>字体</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Number Font</source>
        <translation>数字字体</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Label Font</source>
        <translation>标签字体</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>Ticks</source>
        <translation>刻度</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Tic Length</source>
        <translation>刻度长度</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Tic Length Scale</source>
        <translation>刻度缩放</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Auto Scale</source>
        <translation>自动缩放</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Auto Decoration</source>
        <translation>自动装饰</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Tick Position</source>
        <translation>刻度位置</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Bottom</source>
        <translation>底部</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Top</source>
        <translation>顶部</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>Interior Grid Width</source>
        <translation>内部网格线宽</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Interior Major Width</source>
        <translation>内部主网格线宽</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Interior Minor Width</source>
        <translation>内部次网格线宽</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Line</source>
        <translation>线</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Line Smooth</source>
        <translation>线平滑</translation>
    </message>
</context>
<context>
    <name>DA::DAChart3DGenericItemSettingPanel</name>
    <message>
        <location filename="../DAGui/Chart/Setting3D/DAChart3DGenericItemSettingPanel.cpp" line="+44"/>
        <source>Basic</source>
        <translation>基础</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Title</source>
        <translation>标题</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Visible</source>
        <translation>可见</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Z Value</source>
        <translation>Z值</translation>
    </message>
</context>
<context>
    <name>DA::DAChart3DLineSettingPanel</name>
    <message>
        <location filename="../DAGui/Chart/Setting3D/DAChart3DLineSettingPanel.cpp" line="+35"/>
        <source>General</source>
        <translation>通用</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Title</source>
        <translation>标题</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Line</source>
        <translation>线</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Line Style</source>
        <translation>线样式</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Lines</source>
        <translation>线条</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Tube</source>
        <translation>管状</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Dots</source>
        <translation>点</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Line Width</source>
        <translation>线宽</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Tube Radius</source>
        <translation>管半径</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Tube Segments</source>
        <translation>管段数</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Points</source>
        <translation>点</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Show Points</source>
        <translation>显示点</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Point Size</source>
        <translation>点大小</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Point Shape</source>
        <translation>点形状</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Dot</source>
        <translation>圆点</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Cube</source>
        <translation>立方体</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Tetrahedron</source>
        <translation>四面体</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Octahedron</source>
        <translation>八面体</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Sphere</source>
        <translation>球体</translation>
    </message>
    <message>
        <location line="+11"/>
        <source>Color</source>
        <translation>颜色</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Use Data Color</source>
        <translation>使用数据着色</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Solid Color</source>
        <translation>纯色</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>Colormap</source>
        <translation>色图</translation>
    </message>
</context>
<context>
    <name>DA::DAChart3DPlotSettingPanel</name>
    <message>
        <location filename="../DAGui/Chart/Setting3D/DAChart3DPlotSettingPanel.cpp" line="+109"/>
        <source>Title</source>
        <translation>标题</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Title Text</source>
        <translation>标题文本</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Title Font</source>
        <translation>标题字体</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Title Color</source>
        <translation>标题颜色</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Background</source>
        <translation>背景</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Background Color</source>
        <translation>背景色</translation>
    </message>
    <message>
        <location line="+5"/>
        <location line="+2"/>
        <source>Projection</source>
        <translation>投影</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Perspective</source>
        <translation>透视</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Orthographic</source>
        <translation>正交</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Aspect Ratio</source>
        <translation>纵横比</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Auto Fill</source>
        <translation>自动填充</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Data Ratio</source>
        <translation>数据比例</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>View Angle</source>
        <translation>视角</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Isometric</source>
        <translation>等轴测</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Front</source>
        <translation>前视</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Top</source>
        <translation>上方</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Side</source>
        <translation>侧视</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Lighting</source>
        <translation>光照</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Enable Lighting</source>
        <translation>启用光照</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Lighting Preset</source>
        <translation>光照预设</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>No Lighting</source>
        <translation>无光照</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Flat Light</source>
        <translation>平面光</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Studio</source>
        <translation>工作室</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Outdoor</source>
        <translation>户外</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Soft</source>
        <translation>柔和</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>Shininess</source>
        <translation>光泽度</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Specular Intensity</source>
        <translation>镜面强度</translation>
    </message>
    <message>
        <location line="+6"/>
        <location line="+2"/>
        <source>Theme</source>
        <translation>主题</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Default</source>
        <translation>默认</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Dark</source>
        <translation>深色</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Scientific</source>
        <translation>科学</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Warm</source>
        <translation>暖色</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Cool</source>
        <translation>冷色</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Matplotlib</source>
        <translation>Matplotlib</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Earth Tones</source>
        <translation>大地色</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Ocean</source>
        <translation>海洋</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>High Contrast</source>
        <translation>高对比</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Presentation</source>
        <translation>演示</translation>
    </message>
    <message>
        <location line="+14"/>
        <location line="+5"/>
        <source>Reset View</source>
        <translation>重置视图</translation>
    </message>
</context>
<context>
    <name>DA::DAChart3DSettingWidget</name>
    <message>
        <location filename="../DAGui/Chart/Setting3D/DAChart3DSettingWidget.cpp" line="+177"/>
        <source>3D Chart Area</source>
        <translation>3D图表区</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Coordinate System</source>
        <translation>坐标系</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>X Axis</source>
        <translation>X轴</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Y Axis</source>
        <translation>Y轴</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Z Axis</source>
        <translation>Z轴</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Color Legend</source>
        <translation>颜色图例</translation>
    </message>
    <message>
        <location line="+211"/>
        <source>Unnamed Item</source>
        <translation>未命名项</translation>
    </message>
</context>
<context>
    <name>DA::DAChart3DSurfaceSettingPanel</name>
    <message>
        <location filename="../DAGui/Chart/Setting3D/DAChart3DSurfaceSettingPanel.cpp" line="+37"/>
        <source>General</source>
        <translation>通用</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Title</source>
        <translation>标题</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Plot Style</source>
        <translation>绘图样式</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Wireframe</source>
        <translation>线框</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Hidden Line</source>
        <translation>隐藏线</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Filled</source>
        <translation>填充</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Filled Mesh</source>
        <translation>填充网格</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Points</source>
        <translation>点</translation>
    </message>
    <message>
        <location line="+11"/>
        <source>Style</source>
        <translation>样式</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Shading</source>
        <translation>着色</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Flat</source>
        <translation>平面着色</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Gouraud</source>
        <translation>平滑着色</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Polygon Offset</source>
        <translation>多边形偏移</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Resolution</source>
        <translation>分辨率</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Color</source>
        <translation>颜色</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>Colormap</source>
        <translation>色图</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Mesh Color</source>
        <translation>网格颜色</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Mesh Line Width</source>
        <translation>网格线宽</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Isolines</source>
        <translation>等值线</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Isolines Count</source>
        <translation>等值线数量</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Smooth Mesh</source>
        <translation>平滑网格</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Floor</source>
        <translation>底面投影</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Floor Style</source>
        <translation>底面样式</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>None</source>
        <translation>无</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Iso</source>
        <translation>等值线</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Data</source>
        <translation>数据</translation>
    </message>
    <message>
        <location line="+9"/>
        <source>Normals</source>
        <translation>法线</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Show Normals</source>
        <translation>显示法线</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Normal Length</source>
        <translation>法线长度</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Normal Quality</source>
        <translation>法线质量</translation>
    </message>
</context>
<context>
    <name>DA::DAChart3DWaterfallSettingPanel</name>
    <message>
        <location filename="../DAGui/Chart/Setting3D/DAChart3DWaterfallSettingPanel.cpp" line="+38"/>
        <source>Basic</source>
        <translation>基础</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Title</source>
        <translation>标题</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Visible</source>
        <translation>可见</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Z Value</source>
        <translation>Z值</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>Style</source>
        <translation>样式</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Plot Style</source>
        <translation>绘图样式</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Ribbon</source>
        <translation>帘幕</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Ribbon + Mesh</source>
        <translation>帘幕+描边</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Wireframe</source>
        <translation>线框</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Tube</source>
        <translation>管状</translation>
    </message>
    <message>
        <location line="+9"/>
        <source>Color</source>
        <translation>颜色</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Color Mode</source>
        <translation>着色方式</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>By Amplitude</source>
        <translation>按幅值</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>By Depth</source>
        <translation>按深度</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Solid</source>
        <translation>单色</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Solid Color</source>
        <translation>纯色</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Color map and dB range are set in Signal Display &gt; Waterfall</source>
        <translation>色带与 dB 范围在「信号显示 → 瀑布图设置」里设置</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Color Map</source>
        <translation>颜色映射</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Appearance</source>
        <translation>外观</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Opacity</source>
        <translation>不透明度</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Depth Order</source>
        <translation>深度方向</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Newest in Front</source>
        <translation>最新在前</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Newest Behind</source>
        <translation>最新在后</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Outline Color</source>
        <translation>描边颜色</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Outline Width</source>
        <translation>描边线宽</translation>
    </message>
</context>
<context>
    <name>DA::DAChartAdd3DBarWidget</name>
    <message>
        <location filename="../DAGui/Chart/AddItem/DAChartAdd3DBarWidget.cpp" line="+107"/>
        <source>Bar3D</source>
        <translation>3D柱状</translation>
    </message>
</context>
<context>
    <name>DA::DAChartAdd3DLineWidget</name>
    <message>
        <location filename="../DAGui/Chart/AddItem/DAChartAdd3DLineWidget.cpp" line="+61"/>
        <source>Line3D</source>
        <translation>3D线图</translation>
    </message>
</context>
<context>
    <name>DA::DAChartAdd3DSurfaceWidget</name>
    <message>
        <location filename="../DAGui/Chart/AddItem/DAChartAdd3DSurfaceWidget.cpp" line="+122"/>
        <source>Surface3D</source>
        <translation>3D曲面</translation>
    </message>
    <message>
        <location line="+146"/>
        <source>scipy is not available, cannot perform scatter interpolation. Please install scipy: pip install scipy</source>
        <translation>scipy 不可用，无法进行散点插值。请安装 scipy：pip install scipy</translation>
    </message>
    <message>
        <location line="-27"/>
        <source>Not enough valid points for surface interpolation</source>
        <translation>散点数量不足，无法插值成曲面</translation>
    </message>
    <message>
        <location line="+11"/>
        <source>The X or Y column has no variation, cannot build a surface</source>
        <translation>X 或 Y 列没有变化范围，无法生成曲面</translation>
    </message>
    <message>
        <location line="+73"/>
        <source>Failed to interpolate the surface: %1</source>
        <translation>曲面插值失败：%1</translation>
    </message>
</context>
<context>
    <name>DA::DAChartAddBoxChartWidget</name>
    <message>
        <location filename="../DAGui/Chart/AddItem/DAChartAddBoxChartWidget.cpp" line="+79"/>
        <location line="+16"/>
        <location line="+28"/>
        <source>Warning</source>
        <translation>警告</translation>
    </message>
    <message>
        <location line="-43"/>
        <source>Please select a dataframe</source>
        <translation>请选择一个数据框</translation>
    </message>
    <message>
        <location line="+16"/>
        <source>Please select at least one column</source>
        <translation>请至少选择一列</translation>
    </message>
    <message>
        <location line="+25"/>
        <source>Exception occurred during box chart data extraction:%1</source>
        <translation>箱线图数据提取过程中出现异常:%1</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Failed to extract data</source>
        <translation>数据提取失败</translation>
    </message>
</context>
<context>
    <name>DA::DAChartAddContourWidget</name>
    <message>
        <location filename="../DAGui/Chart/AddItem/DAChartAddContourWidget.cpp" line="+18"/>
        <source>X</source>
        <translation>X</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Y</source>
        <translation>Y</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Value</source>
        <translation>值</translation>
    </message>
    <message>
        <location line="+34"/>
        <location line="+9"/>
        <location line="+9"/>
        <source>Warning</source>
        <translation>警告</translation>
    </message>
    <message>
        <location line="-17"/>
        <source>X, Y and Value must be series</source>
        <translation>X、Y和Value必须是序列</translation>
    </message>
    <message>
        <location line="+9"/>
        <location line="+9"/>
        <source>The selected data cannot be converted to a series</source>
        <translation>所选数据无法转换为序列</translation>
    </message>
    <message>
        <location line="+22"/>
        <source>Exception occurred during extracting contour data:%1</source>
        <translation>提取等高线数据过程中出现异常:%1</translation>
    </message>
</context>
<context>
    <name>DA::DAChartAddErrorBarWidget</name>
    <message>
        <location filename="../DAGui/Chart/AddItem/DAChartAddErrorBarWidget.cpp" line="+24"/>
        <source>Error Bar</source>
        <translation>误差棒</translation>
    </message>
</context>
<context>
    <name>DA::DAChartAddHistogramWidget</name>
    <message>
        <location filename="../DAGui/Chart/AddItem/DAChartAddHistogramWidget.cpp" line="+18"/>
        <source>Data</source>
        <translation>数据</translation>
    </message>
    <message>
        <location line="+48"/>
        <location line="+11"/>
        <source>Warning</source>
        <translation>警告</translation>
    </message>
    <message>
        <location line="-10"/>
        <location line="+11"/>
        <source>Please select a series</source>
        <translation>请选择一个序列</translation>
    </message>
    <message>
        <location line="+9"/>
        <source>Exception occurred during extracting series:%1</source>
        <translation>提取序列过程中出现异常:%1</translation>
    </message>
</context>
<context>
    <name>DA::DAChartAddMultiBarWidget</name>
    <message>
        <location filename="../DAGui/Chart/AddItem/DAChartAddMultiBarWidget.cpp" line="+90"/>
        <location line="+26"/>
        <source>Warning</source>
        <translation>警告</translation>
    </message>
    <message>
        <location line="-26"/>
        <source>Please drag a series into the X list</source>
        <translation>警告 / 请把一个序列拖入X列表</translation>
    </message>
    <message>
        <location line="+26"/>
        <source>Please drag at least one series into the Y list</source>
        <translation>警告 / 请至少把一个序列拖入Y列表</translation>
    </message>
    <message>
        <location line="+25"/>
        <source>Exception occurred during extracting y series:%1</source>
        <translation>提取y序列过程中出现异常:%1</translation>
    </message>
    <message>
        <location line="+51"/>
        <source>Exception occurred during building multi-bar samples:%1</source>
        <translation>构建多重柱状图样本过程中出现异常:%1</translation>
    </message>
</context>
<context>
    <name>DA::DAChartAddOHLCSeriesWidget</name>
    <message>
        <location filename="../DAGui/Chart/AddItem/DAChartAddOHLCSeriesWidget.cpp" line="+37"/>
        <location line="+9"/>
        <source>Time</source>
        <translation>时间</translation>
    </message>
    <message>
        <location line="-8"/>
        <location line="+9"/>
        <source>Open</source>
        <translation>开盘</translation>
    </message>
    <message>
        <location line="-8"/>
        <location line="+9"/>
        <source>High</source>
        <translation>最高</translation>
    </message>
    <message>
        <location line="-8"/>
        <location line="+9"/>
        <source>Low</source>
        <translation>最低</translation>
    </message>
    <message>
        <location line="-8"/>
        <location line="+9"/>
        <source>Close</source>
        <translation>收盘</translation>
    </message>
    <message>
        <location line="+202"/>
        <location line="+6"/>
        <location line="+6"/>
        <location line="+6"/>
        <location line="+27"/>
        <location line="+14"/>
        <location line="+7"/>
        <location line="+6"/>
        <location line="+6"/>
        <location line="+6"/>
        <source>Warning</source>
        <translation>警告</translation>
    </message>
    <message>
        <location line="-83"/>
        <location line="+66"/>
        <source>open value must be a series</source>
        <translation>开盘值必须是序列</translation>
    </message>
    <message>
        <location line="-60"/>
        <location line="+66"/>
        <source>high value must be a series</source>
        <translation>最高值必须是序列</translation>
    </message>
    <message>
        <location line="-60"/>
        <location line="+66"/>
        <source>low value must be a series</source>
        <translation>最低值必须是序列</translation>
    </message>
    <message>
        <location line="-60"/>
        <location line="+66"/>
        <source>close value must be a series</source>
        <translation>收盘值必须是序列</translation>
    </message>
    <message>
        <location line="-44"/>
        <location line="+73"/>
        <source>Exception occurred during extracting from pandas.Series to double vector:%1</source>
        <translation>从 pandas.Series 提取为 double vector 过程中出现异常：%1</translation>
    </message>
    <message>
        <location line="-68"/>
        <source>Exception occurred during extracting from pandas.Series to double vector</source>
        <translation>从 pandas.Series 提取为 double vector 过程中出现异常</translation>
    </message>
    <message>
        <location line="+14"/>
        <source>time value must be a series</source>
        <translation>时间必须是序列</translation>
    </message>
</context>
<context>
    <name>DA::DAChartAddStatsBarplotWidget</name>
    <message>
        <location filename="../DAGui/Chart/AddItem/DAChartAddStatsBarplotWidget.cpp" line="+21"/>
        <source>X axis (categorical)</source>
        <translation>X 轴（分类）</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Y axis (numeric, optional)</source>
        <translation>Y 轴（数值，可选）</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Hue</source>
        <translation>分组</translation>
    </message>
    <message>
        <location line="+111"/>
        <source>Barplot Settings</source>
        <translation>柱状图设置</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Countplot Settings</source>
        <translation>计数图设置</translation>
    </message>
</context>
<context>
    <name>DA::DAChartAddStatsBoxplotWidget</name>
    <message>
        <location filename="../DAGui/Chart/AddItem/DAChartAddStatsBoxplotWidget.cpp" line="+20"/>
        <source>Data</source>
        <translation>数据</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Hue</source>
        <translation>分组</translation>
    </message>
</context>
<context>
    <name>DA::DAChartAddStatsEcdfplotWidget</name>
    <message>
        <location filename="../DAGui/Chart/AddItem/DAChartAddStatsEcdfplotWidget.cpp" line="+20"/>
        <source>Data</source>
        <translation>数据</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Hue</source>
        <translation>分组</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Weights (optional)</source>
        <translation>权重（可选）</translation>
    </message>
</context>
<context>
    <name>DA::DAChartAddStatsHeatmapWidget</name>
    <message>
        <location filename="../DAGui/Chart/AddItem/DAChartAddStatsHeatmapWidget.cpp" line="+20"/>
        <source>X axis</source>
        <translation>X 轴</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Y axis</source>
        <translation>Y 轴</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Value</source>
        <translation>值</translation>
    </message>
</context>
<context>
    <name>DA::DAChartAddStatsHistplotWidget</name>
    <message>
        <location filename="../DAGui/Chart/AddItem/DAChartAddStatsHistplotWidget.cpp" line="+20"/>
        <source>Data</source>
        <translation>数据</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Hue</source>
        <translation>分组</translation>
    </message>
</context>
<context>
    <name>DA::DAChartAddStatsKdeplot1dWidget</name>
    <message>
        <location filename="../DAGui/Chart/AddItem/DAChartAddStatsKdeplot1dWidget.cpp" line="+20"/>
        <source>Data</source>
        <translation>数据</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Hue</source>
        <translation>分组</translation>
    </message>
</context>
<context>
    <name>DA::DAChartAddStatsKdeplot2dWidget</name>
    <message>
        <location filename="../DAGui/Chart/AddItem/DAChartAddStatsKdeplot2dWidget.cpp" line="+20"/>
        <source>X axis</source>
        <translation>X 轴</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Y axis</source>
        <translation>Y 轴</translation>
    </message>
</context>
<context>
    <name>DA::DAChartAddStatsRegplotWidget</name>
    <message>
        <location filename="../DAGui/Chart/AddItem/DAChartAddStatsRegplotWidget.cpp" line="+20"/>
        <source>X axis</source>
        <translation>X 轴</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Y axis</source>
        <translation>Y 轴</translation>
    </message>
</context>
<context>
    <name>DA::DAChartAddStatsScatterplotWidget</name>
    <message>
        <location filename="../DAGui/Chart/AddItem/DAChartAddStatsScatterplotWidget.cpp" line="+20"/>
        <source>X axis</source>
        <translation>X 轴</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Y axis</source>
        <translation>Y 轴</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Hue</source>
        <translation>分组</translation>
    </message>
</context>
<context>
    <name>DA::DAChartAddVectorFieldWidget</name>
    <message>
        <location filename="../DAGui/Chart/AddItem/DAChartAddVectorFieldWidget.cpp" line="+16"/>
        <source>X</source>
        <translation>X</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Y</source>
        <translation>Y</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>U</source>
        <translation>U</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>V</source>
        <translation>V</translation>
    </message>
    <message>
        <location line="+37"/>
        <location line="+10"/>
        <location line="+10"/>
        <source>Warning</source>
        <translation>警告</translation>
    </message>
    <message>
        <location line="-19"/>
        <source>X, Y, U, V must be series</source>
        <translation>X、Y、U、V必须是序列</translation>
    </message>
    <message>
        <location line="+10"/>
        <location line="+10"/>
        <source>The selected data cannot be converted to a series</source>
        <translation>所选数据无法转换为序列</translation>
    </message>
    <message>
        <location line="+24"/>
        <source>Exception occurred during extracting vector field data:%1</source>
        <translation>提取向量场数据过程中出现异常:%1</translation>
    </message>
</context>
<context>
    <name>DA::DAChartAddXYESeriesWidget</name>
    <message>
        <location filename="../DAGui/Chart/AddItem/DAChartAddXYESeriesWidget.cpp" line="+21"/>
        <source>x</source>
        <translation>x</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>y</source>
        <translation>y</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>error</source>
        <translation>误差</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>X</source>
        <translation>X</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Y</source>
        <translation>Y</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Error</source>
        <translation>错误</translation>
    </message>
    <message>
        <location line="+186"/>
        <location line="+26"/>
        <location line="+23"/>
        <location line="+15"/>
        <location line="+7"/>
        <location line="+23"/>
        <location line="+12"/>
        <location line="+7"/>
        <location line="+6"/>
        <source>Warning</source>
        <translation>警告</translation>
    </message>
    <message>
        <location line="-118"/>
        <source>x and y cannot be set to autoincrement at the same time</source>
        <translation>x和y无法同时设置为自增</translation>
    </message>
    <message>
        <location line="+26"/>
        <source>y - value/error value must be a series</source>
        <translation>y必须是序列</translation>
    </message>
    <message>
        <location line="+18"/>
        <location line="+45"/>
        <location line="+54"/>
        <source>Exception occurred during extracting from pandas.Series to double vector:%1</source>
        <translation>从 pandas.Series 提取为 double vector 过程中出现异常：%1</translation>
    </message>
    <message>
        <location line="-94"/>
        <location line="+45"/>
        <source>Exception occurred during extracting from pandas.Series to double vector</source>
        <translation>从 pandas.Series 提取为 double vector 过程中出现异常</translation>
    </message>
    <message>
        <location line="-30"/>
        <location line="+42"/>
        <source>x must be a series</source>
        <translation>x必须是序列</translation>
    </message>
    <message>
        <location line="-35"/>
        <source>The None value cannot be converted to a series</source>
        <translation>None值无法转换为序列</translation>
    </message>
    <message>
        <location line="+42"/>
        <source>y must be a series</source>
        <translation>y必须是序列</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>error must be a series</source>
        <translation>误差必须是序列</translation>
    </message>
</context>
<context>
    <name>DA::DAChartAddXYSeriesWidget</name>
    <message>
        <location filename="../DAGui/Chart/AddItem/DAChartAddXYSeriesWidget.cpp" line="+26"/>
        <source>x</source>
        <translation>x</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>y</source>
        <translation>y</translation>
    </message>
    <message>
        <location line="+11"/>
        <location line="+213"/>
        <source>Warning</source>
        <translation>警告</translation>
    </message>
    <message>
        <location line="-212"/>
        <source>Only one series can be used as x, the extra series were ignored</source>
        <translation>x只能添加一个序列，多余的序列已被忽略</translation>
    </message>
    <message>
        <location line="+111"/>
        <source>y%1</source>
        <translation>y%1</translation>
    </message>
    <message>
        <location line="+59"/>
        <source>The initial value of x auto increment series must be a floating-point arithmetic number</source>
        <translation>x自增序列的初始值必须为浮点数</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>The step value of x auto increment series must be a floating-point arithmetic number</source>
        <translation>x自增序列的步长必须为浮点数</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>The initial value of y auto increment series must be a floating-point arithmetic number</source>
        <translation>y自增序列的初始值必须为浮点数</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>The step value of y auto increment series must be a floating-point arithmetic number</source>
        <translation>y自增序列的步长必须为浮点数</translation>
    </message>
    <message>
        <location line="-11"/>
        <source>x and y cannot be set to autoincrement at the same time</source>
        <translation>x和y无法同时设置为自增</translation>
    </message>
    <message>
        <location line="+26"/>
        <source>The None value cannot be converted to a series</source>
        <translation>None值无法转换为序列</translation>
    </message>
    <message>
        <location line="+13"/>
        <source>Exception occurred during extracting from pandas.Series to double vector:%1</source>
        <translation>从 pandas.Series 提取为 double vector 过程中出现异常：%1</translation>
    </message>
    <message>
        <location line="-18"/>
        <source>Exception occurred during extracting from pandas.Series to double vector</source>
        <translation>从 pandas.Series 提取为 double vector 过程中出现异常</translation>
    </message>
    <message>
        <location line="-7"/>
        <source>The length of y series &apos;%1&apos; (%2) does not match the length of x series &apos;%3&apos; (%4). All y series must have the same length as x</source>
        <translation>y序列&apos;%1&apos;的长度(%2)与x序列&apos;%3&apos;的长度(%4)不一致，所有y序列的长度必须与x一致</translation>
    </message>
</context>
<context>
    <name>DA::DAChartAddtGridRasterDataWidget</name>
    <message>
        <location filename="../DAGui/Chart/AddItem/DAChartAddtGridRasterDataWidget.cpp" line="+178"/>
        <source>Warning</source>
        <translation>警告</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>The data dimensions are incorrect. The length of x should be equal to the number of columns in value, and the length of y should be equal to the number of rows in value.</source>
        <translation>数据维度不正确，要求x长度和value的列数相等，y的长度和value的行数相等</translation>
    </message>
    <message>
        <location line="+26"/>
        <source>Error</source>
        <translation>错误</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Failed to set data: %1</source>
        <translation>设置数据失败:%1</translation>
    </message>
</context>
<context>
    <name>DA::DAChartArrowMarkerSettingPanel</name>
    <message>
        <location filename="../DAGui/Chart/Setting/DAChartArrowMarkerSettingPanel.cpp" line="+51"/>
        <source>Basic</source>
        <translation>基础</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Title</source>
        <translation>标题</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Z Value</source>
        <translation>Z值</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>X Axis</source>
        <translation>X轴</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Y Axis</source>
        <translation>Y轴</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Position</source>
        <translation>位置</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Position Mode</source>
        <translation>定位模式</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Explicit Points</source>
        <translation>显式起止点</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Start Length Angle</source>
        <translation>起点长度角度</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Start X</source>
        <translation>起点X</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Start Y</source>
        <translation>起点Y</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>End X</source>
        <translation>终点X</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>End Y</source>
        <translation>终点Y</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Length</source>
        <translation>长度</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Angle</source>
        <translation>角度</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Line</source>
        <translation>线</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Line Pen</source>
        <translation>线条画笔</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Head</source>
        <translation>头部</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Head Style</source>
        <translation>头部样式</translation>
    </message>
    <message>
        <location line="+2"/>
        <location line="+30"/>
        <source>None</source>
        <translation>无</translation>
    </message>
    <message>
        <location line="-29"/>
        <location line="+30"/>
        <source>Arrow Head</source>
        <translation>箭头</translation>
    </message>
    <message>
        <location line="-29"/>
        <location line="+30"/>
        <source>Circle</source>
        <translation>圆形</translation>
    </message>
    <message>
        <location line="-29"/>
        <location line="+30"/>
        <source>Square</source>
        <translation>方形</translation>
    </message>
    <message>
        <location line="-29"/>
        <location line="+30"/>
        <source>Diamond</source>
        <translation>菱形</translation>
    </message>
    <message>
        <location line="-29"/>
        <location line="+30"/>
        <source>Triangle</source>
        <translation>三角形</translation>
    </message>
    <message>
        <location line="-29"/>
        <location line="+30"/>
        <source>Custom</source>
        <translation>自定义</translation>
    </message>
    <message>
        <location line="-21"/>
        <source>Head Size</source>
        <translation>头部尺寸</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Head Pen</source>
        <translation>头部画笔</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Head Brush</source>
        <translation>头部画刷</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Tail</source>
        <translation>尾部</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Tail Style</source>
        <translation>尾部样式</translation>
    </message>
    <message>
        <location line="+17"/>
        <source>Tail Size</source>
        <translation>尾部尺寸</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Tail Pen</source>
        <translation>尾部画笔</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Tail Brush</source>
        <translation>尾部画刷</translation>
    </message>
</context>
<context>
    <name>DA::DAChartAutoincrementSeriesWidget</name>
    <message>
        <location filename="../DAGui/Chart/AddItem/DAChartAutoincrementSeriesWidget.cpp" line="+31"/>
        <source>Autoincrement series</source>
        <translation>自增序列</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>Initial value</source>
        <translation>初始值</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>Self increasing step size</source>
        <translation>自增步长</translation>
    </message>
</context>
<context>
    <name>DA::DAChartAxisSettingPanel</name>
    <message>
        <location filename="../DAGui/Chart/Setting/DAChartAxisSettingPanel.cpp" line="+192"/>
        <source>Enable</source>
        <translation>启用</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Enable Axis</source>
        <translation>启用坐标轴</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Label</source>
        <translation>标签</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Label Text</source>
        <translation>标签文本</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Label Font</source>
        <translation>标签字体</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Label Font Color</source>
        <translation>标签字体颜色</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Label Alignment</source>
        <translation>标签对齐</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Label Rotation</source>
        <translation>标签旋转</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Scale</source>
        <translation>刻度</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Margin</source>
        <translation>边距</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Min Scale</source>
        <translation>最小刻度</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Max Scale</source>
        <translation>最大刻度</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Ticks Inside</source>
        <translation>刻度线朝内</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>Normal</source>
        <translation>普通</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>DateTime</source>
        <translation>日期时间</translation>
    </message>
    <message>
        <location line="+29"/>
        <source>Scale Style</source>
        <translation>刻度样式</translation>
    </message>
</context>
<context>
    <name>DA::DAChartBarSettingPanel</name>
    <message>
        <location filename="../DAGui/Chart/Setting/DAChartBarSettingPanel.cpp" line="+51"/>
        <source>Basic</source>
        <translation>基础</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Title</source>
        <translation>标题</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Z Value</source>
        <translation>Z值</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Axis</source>
        <translation>坐标轴</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>X Axis</source>
        <translation>X轴</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Y Axis</source>
        <translation>Y轴</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Legend</source>
        <translation>图例</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Legend Mode</source>
        <translation>图例模式</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Chart Mode</source>
        <translation>图表模式</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Bar Mode</source>
        <translation>柱状模式</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Fill</source>
        <translation>底色</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Enable Fill</source>
        <translation>启用填充</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Fill Brush</source>
        <translation>填充画刷</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Edge</source>
        <translation>边框</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Enable Edge</source>
        <translation>启用边框</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Edge Pen</source>
        <translation>边框画笔</translation>
    </message>
    <message>
        <location line="+6"/>
        <location line="+2"/>
        <source>Baseline</source>
        <translation>基线</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Layout</source>
        <translation>布局</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Layout Policy</source>
        <translation>布局策略</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Auto Adjust Samples</source>
        <translation>自动调整采样</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Scale Samples To Axes</source>
        <translation>采样缩放至坐标轴</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Scale Sample To Canvas</source>
        <translation>采样缩放至画布</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Fixed Sample Size</source>
        <translation>固定采样尺寸</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Layout Hint</source>
        <translation>布局提示</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Spacing</source>
        <translation>间距</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Margin</source>
        <translation>边距</translation>
    </message>
</context>
<context>
    <name>DA::DAChartBoxChartSettingPanel</name>
    <message>
        <location filename="../DAGui/Chart/Setting/DAChartBoxChartSettingPanel.cpp" line="+51"/>
        <source>Basic</source>
        <translation>基础</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Title</source>
        <translation>标题</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Z Value</source>
        <translation>Z值</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>X Axis</source>
        <translation>X轴</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Y Axis</source>
        <translation>Y轴</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Box</source>
        <translation>盒形</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Orientation</source>
        <translation>方向</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Box Style</source>
        <translation>箱体样式</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>No Box</source>
        <translation>无箱体</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Rectangle</source>
        <translation>矩形</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Diamond</source>
        <translation>菱形</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Notched</source>
        <translation>带凹槽</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Box Extent</source>
        <translation>箱体宽度</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Min Box Width</source>
        <translation>最小宽度</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Max Box Width</source>
        <translation>最大宽度</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Pen</source>
        <translation>轮廓画笔</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Brush</source>
        <translation>填充画刷</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Whisker</source>
        <translation>须线</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Whisker Style</source>
        <translation>须线样式</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>No Whiskers</source>
        <translation>无须线</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Standard (T-bar)</source>
        <translation>标准(T形)</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Min-Max Line</source>
        <translation>极值线</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>Median</source>
        <translation>中位数线</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Median Visible</source>
        <translation>中位数线可见</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Median Pen</source>
        <translation>中位数线画笔</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Mean</source>
        <translation>均值</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Mean Visible</source>
        <translation>均值标记可见</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Outliers</source>
        <translation>离群点</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Outlier Jitter</source>
        <translation>离群点抖动</translation>
    </message>
</context>
<context>
    <name>DA::DAChartCanvasSettingPanel</name>
    <message>
        <location filename="../DAGui/Chart/Setting/DAChartCanvasSettingPanel.cpp" line="+130"/>
        <source>Background</source>
        <translation>背景</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Background Brush</source>
        <translation>背景画刷</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Border</source>
        <translation>边框</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Border Width</source>
        <translation>边框宽度</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Border Pen</source>
        <translation>边框画笔</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Style</source>
        <translation>样式</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>No Frame</source>
        <translation>无边框</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Box</source>
        <translation>方框</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Panel</source>
        <translation>面板</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Styled Panel</source>
        <translation>样式面板</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Win Panel</source>
        <translation>窗口面板</translation>
    </message>
    <message>
        <location line="-5"/>
        <source>Frame Shape</source>
        <translation>边框形状</translation>
    </message>
</context>
<context>
    <name>DA::DAChartCurveSettingPanel</name>
    <message>
        <location filename="../DAGui/Chart/Setting/DAChartCurveSettingPanel.cpp" line="+45"/>
        <source>General</source>
        <translation>通用</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Title</source>
        <translation>标题</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Z Value</source>
        <translation>Z值</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>X Axis</source>
        <translation>X轴</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Y Axis</source>
        <translation>Y轴</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Curve Style</source>
        <translation>曲线样式</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Style</source>
        <translation>样式</translation>
    </message>
    <message>
        <location line="+5"/>
        <location line="+2"/>
        <source>Pen</source>
        <translation>画笔</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Marker</source>
        <translation>标记</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Enable Marker</source>
        <translation>启用标记</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Symbol</source>
        <translation>符号</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Attributes</source>
        <translation>属性</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Fitted</source>
        <translation>拟合</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Inverted</source>
        <translation>反转</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Legend</source>
        <translation>图例</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Show Line</source>
        <translation>显示线条</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Show Symbol</source>
        <translation>显示符号</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Show Brush</source>
        <translation>显示画刷</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Fill</source>
        <translation>底色</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Enable Fill</source>
        <translation>启用填充</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Fill Brush</source>
        <translation>填充画刷</translation>
    </message>
    <message>
        <location line="+5"/>
        <location line="+2"/>
        <source>Baseline</source>
        <translation>基线</translation>
    </message>
    <message>
        <location line="+5"/>
        <location line="+2"/>
        <source>Orientation</source>
        <translation>方向</translation>
    </message>
</context>
<context>
    <name>DA::DAChartDataPickerSettingPanel</name>
    <message>
        <location filename="../DAGui/Chart/Setting/DAChartDataPickerSettingPanel.cpp" line="+115"/>
        <source>Basic</source>
        <translation>基础</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Picker Mode</source>
        <translation>拾取模式</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Off</source>
        <translation>关闭</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Y Value</source>
        <translation>Y值</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>XY Value</source>
        <translation>XY值拾取</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Show X Value</source>
        <translation>显示X值</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Text Placement</source>
        <translation>文字位置</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Auto</source>
        <translation>自动</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Follow Top</source>
        <translation>跟随顶部</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Follow Bottom</source>
        <translation>跟随底部</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Follow Mouse</source>
        <translation>跟随鼠标</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Canvas Top Right</source>
        <translation>画布右上</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Canvas Top Left</source>
        <translation>画布左上</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Canvas Bottom Right</source>
        <translation>画布右下</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Canvas Bottom Left</source>
        <translation>画布左下</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Canvas Top Auto</source>
        <translation>画布顶部自动</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Canvas Bottom Auto</source>
        <translation>画布底部自动</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Interpolation</source>
        <translation>插值模式</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>None</source>
        <translation>无</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Linear</source>
        <translation>线性</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Feature Point</source>
        <translation>特征点</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Draw Feature Point</source>
        <translation>绘制特征点</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Feature Point Size</source>
        <translation>特征点大小</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Nearest Search Window</source>
        <translation>搜索窗口大小</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Text Style</source>
        <translation>文字样式</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Background Brush</source>
        <translation>背景画刷</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Text Alignment</source>
        <translation>文字对齐</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Text Offset X</source>
        <translation>文字偏移X</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Text Offset Y</source>
        <translation>文字偏移Y</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Linkage</source>
        <translation>联动</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Picker Group Enabled</source>
        <translation>拾取器联动</translation>
    </message>
</context>
<context>
    <name>DA::DAChartDataProbeMarkerSettingPanel</name>
    <message>
        <location filename="../DAGui/Chart/Setting/DAChartDataProbeMarkerSettingPanel.cpp" line="+48"/>
        <source>Basic</source>
        <translation>基础</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Title</source>
        <translation>标题</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Z Value</source>
        <translation>Z值</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Probe Value</source>
        <translation>探针值</translation>
    </message>
    <message>
        <location line="+9"/>
        <source>Label</source>
        <translation>标签</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Label Visible</source>
        <translation>标签可见</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Label Position</source>
        <translation>标签位置</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Top / Left</source>
        <translation>上/左</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Bottom / Right</source>
        <translation>下/右</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Label Style</source>
        <translation>标签样式</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Plain Text</source>
        <translation>纯文本</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Rounded Rect</source>
        <translation>圆角矩形</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Rectangle</source>
        <translation>矩形</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Ellipse</source>
        <translation>椭圆</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Appearance</source>
        <translation>外观</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Probe Color</source>
        <translation>探针颜色</translation>
    </message>
</context>
<context>
    <name>DA::DAChartErrorBarSettingPanel</name>
    <message>
        <location filename="../DAGui/Chart/Setting/DAChartErrorBarSettingPanel.cpp" line="+49"/>
        <source>Basic</source>
        <translation>基础</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Title</source>
        <translation>标题</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Z Value</source>
        <translation>Z值</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Axis</source>
        <translation>坐标轴</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>X Axis</source>
        <translation>X轴</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Y Axis</source>
        <translation>Y轴</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Error Bar</source>
        <translation>误差棒</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Enable Error Bar</source>
        <translation>启用误差棒</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Error Bar Style</source>
        <translation>误差棒样式</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Bar</source>
        <translation>柱状</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Box</source>
        <translation>方框</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Error Bar Pen</source>
        <translation>误差棒画笔</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>Fill</source>
        <translation>底色</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Enable Fill</source>
        <translation>启用填充</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Fill Brush</source>
        <translation>填充画刷</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Curve</source>
        <translation>曲线</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Orientation</source>
        <translation>方向</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Curve Pen</source>
        <translation>曲线画笔</translation>
    </message>
</context>
<context>
    <name>DA::DAChartGenericItemSettingPanel</name>
    <message>
        <location filename="../DAGui/Chart/Setting/DAChartGenericItemSettingPanel.cpp" line="+41"/>
        <source>Basic</source>
        <translation>基础</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Title</source>
        <translation>标题</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Legend Visible</source>
        <translation>图例可见</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Visible</source>
        <translation>可见</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Z Value</source>
        <translation>Z值</translation>
    </message>
</context>
<context>
    <name>DA::DAChartGraphicSettingPanel</name>
    <message>
        <location filename="../DAGui/Chart/Setting/DAChartGraphicSettingPanel.cpp" line="+42"/>
        <source>Basic</source>
        <translation>基础</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Title</source>
        <translation>标题</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Z Value</source>
        <translation>Z值</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>X Axis</source>
        <translation>X轴</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Y Axis</source>
        <translation>Y轴</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Render</source>
        <translation>渲染</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Antialiased</source>
        <translation>抗锯齿</translation>
    </message>
</context>
<context>
    <name>DA::DAChartGridSettingPanel</name>
    <message>
        <location filename="../DAGui/Chart/Setting/DAChartGridSettingPanel.cpp" line="+44"/>
        <source>Basic</source>
        <translation>基础</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Title</source>
        <translation>标题</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Z Value</source>
        <translation>Z值</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Axis</source>
        <translation>坐标轴</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>X Axis</source>
        <translation>X轴</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Y Axis</source>
        <translation>Y轴</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Line Style</source>
        <translation>线条样式</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Major Pen</source>
        <translation>主笔</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Minor Pen</source>
        <translation>次笔</translation>
    </message>
</context>
<context>
    <name>DA::DAChartHistogramSettingPanel</name>
    <message>
        <location filename="../DAGui/Chart/Setting/DAChartHistogramSettingPanel.cpp" line="+46"/>
        <source>Basic</source>
        <translation>基础</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Title</source>
        <translation>标题</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Z Value</source>
        <translation>Z值</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>X Axis</source>
        <translation>X轴</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Y Axis</source>
        <translation>Y轴</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Style</source>
        <translation>样式</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Orientation</source>
        <translation>方向</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Histogram Style</source>
        <translation>直方图样式</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Outline</source>
        <translation>轮廓</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Columns</source>
        <translation>柱状</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Lines</source>
        <translation>线条</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Pen</source>
        <translation>轮廓画笔</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Brush</source>
        <translation>填充画刷</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Baseline</source>
        <translation>基线</translation>
    </message>
</context>
<context>
    <name>DA::DAChartItemSettingPanel</name>
    <message>
        <location filename="../DAGui/Chart/Setting/DAChartItemSettingPanel.cpp" line="+74"/>
        <source>Lines</source>
        <translation>线条</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Sticks</source>
        <translation>棒状</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Steps</source>
        <translation>阶梯</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Dots</source>
        <translation>点</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>No Curve</source>
        <translation>无曲线</translation>
    </message>
    <message>
        <location line="+28"/>
        <source>Horizontal</source>
        <translation>水平</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Vertical</source>
        <translation>垂直</translation>
    </message>
    <message>
        <location line="+47"/>
        <source>Y Left</source>
        <translation>Y左轴</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Y Right</source>
        <translation>Y右轴</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>X Bottom</source>
        <translation>X底轴</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>X Top</source>
        <translation>X顶轴</translation>
    </message>
    <message>
        <location line="+58"/>
        <source>Normal</source>
        <translation>普通</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>DateTime</source>
        <translation>日期时间</translation>
    </message>
</context>
<context>
    <name>DA::DAChartItemTableModel</name>
    <message>
        <location filename="../DAFigure/Models/DAChartItemTableModel.cpp" line="+593"/>
        <location line="+29"/>
        <location line="+30"/>
        <location line="+11"/>
        <source>x</source>
        <translation>x</translation>
    </message>
    <message>
        <location line="-68"/>
        <location line="+29"/>
        <location line="+30"/>
        <location line="+11"/>
        <source>y</source>
        <translation>y</translation>
    </message>
    <message>
        <location line="-62"/>
        <location line="+11"/>
        <location line="+63"/>
        <location line="+27"/>
        <source>value</source>
        <translation>值</translation>
    </message>
    <message>
        <location line="-99"/>
        <location line="+74"/>
        <source>min</source>
        <translation>最小值</translation>
    </message>
    <message>
        <location line="-72"/>
        <location line="+74"/>
        <source>max</source>
        <translation>最大值</translation>
    </message>
    <message>
        <location line="-65"/>
        <location line="+90"/>
        <source>set %1</source>
        <translation>集合%1</translation>
    </message>
    <message>
        <location line="-80"/>
        <location line="+41"/>
        <source>z</source>
        <translation>z</translation>
    </message>
    <message>
        <location line="-33"/>
        <location line="+56"/>
        <source>time</source>
        <translation>时间</translation>
    </message>
    <message>
        <location line="-54"/>
        <location line="+56"/>
        <source>open</source>
        <translation>开盘</translation>
    </message>
    <message>
        <location line="-54"/>
        <location line="+56"/>
        <source>high</source>
        <translation>最高</translation>
    </message>
    <message>
        <location line="-54"/>
        <location line="+56"/>
        <source>low</source>
        <translation>最低</translation>
    </message>
    <message>
        <location line="-54"/>
        <location line="+56"/>
        <source>close</source>
        <translation>收盘</translation>
    </message>
    <message>
        <location line="+15"/>
        <source>position</source>
        <translation>位置</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>whisker-lower</source>
        <translation>下须</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Q1</source>
        <translation>下四分位</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>median</source>
        <translation>中位数</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Q3</source>
        <translation>上四分位</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>whisker-upper</source>
        <translation>上须</translation>
    </message>
</context>
<context>
    <name>DA::DAChartLegendSettingPanel</name>
    <message>
        <location filename="../DAGui/Chart/Setting/DAChartLegendSettingPanel.cpp" line="+52"/>
        <source>Basic</source>
        <translation>基础</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Title</source>
        <translation>标题</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Z Value</source>
        <translation>Z值</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Position</source>
        <translation>位置</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Alignment</source>
        <translation>对齐</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Horizontal Offset</source>
        <translation>水平偏移</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Vertical Offset</source>
        <translation>垂直偏移</translation>
    </message>
    <message>
        <location line="+6"/>
        <location line="+5"/>
        <source>Spacing</source>
        <translation>间距</translation>
    </message>
    <message>
        <location line="-3"/>
        <source>Margin</source>
        <translation>边距</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Item Margin</source>
        <translation>项边距</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Item Spacing</source>
        <translation>项间距</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Max Columns</source>
        <translation>最大列数</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Appearance</source>
        <translation>外观</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Border Radius</source>
        <translation>边框圆角</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Border Pen</source>
        <translation>边框画笔</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Font</source>
        <translation>字体</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Font Color</source>
        <translation>字体颜色</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Background Brush</source>
        <translation>背景画刷</translation>
    </message>
</context>
<context>
    <name>DA::DAChartManageWidget</name>
    <message>
        <location filename="../DAGui/Chart/DAChartManageWidget.cpp" line="+105"/>
        <location line="+838"/>
        <location line="+17"/>
        <location line="+20"/>
        <location line="+22"/>
        <location line="+19"/>
        <location line="+17"/>
        <source>Rename</source>
        <translation>重命名</translation>
    </message>
    <message>
        <location line="-932"/>
        <source>Visible</source>
        <translation>可见</translation>
    </message>
    <message>
        <location line="+2"/>
        <location line="+1036"/>
        <location line="+24"/>
        <source>Delete</source>
        <translation>删除</translation>
    </message>
    <message>
        <location line="-1058"/>
        <location line="+1107"/>
        <location line="+20"/>
        <source>Remove Chart</source>
        <translation>删除坐标系</translation>
    </message>
    <message>
        <location line="-1122"/>
        <source>Transfer</source>
        <translation>转移</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Setting</source>
        <translation>设置</translation>
    </message>
    <message>
        <location line="+111"/>
        <source>figure</source>
        <translation>绘图</translation>
    </message>
    <message>
        <location line="+504"/>
        <source>received figure create signal, but cannot find figure</source>
        <translation>获取了绘图创建的信号，但无法找到绘图</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>received figure close signal, but cannot find figure index</source>
        <translation>获取了绘图关闭的信号，但无法找到绘图的索引</translation>
    </message>
    <message>
        <location line="+475"/>
        <location line="+20"/>
        <source>Are you sure to remove chart &quot;%1&quot;? All its items will be removed.</source>
        <translation>确认删除坐标系&quot;%1&quot;吗？其全部图元将一并移除。</translation>
    </message>
    <message>
        <location line="-995"/>
        <location line="+696"/>
        <location line="+275"/>
        <location line="+20"/>
        <source>chart</source>
        <translation>绘图</translation>
    </message>
    <message>
        <location line="-290"/>
        <location line="+17"/>
        <location line="+20"/>
        <location line="+22"/>
        <location line="+19"/>
        <location line="+17"/>
        <source>New name:</source>
        <translation>新名称：</translation>
    </message>
    <message>
        <location line="-41"/>
        <source>3D Chart</source>
        <translation>3D绘图</translation>
    </message>
    <message>
        <location line="+147"/>
        <location line="+24"/>
        <source>Are you sure to delete &quot;%1&quot;?</source>
        <translation>确认删除&quot;%1&quot;吗?</translation>
    </message>
</context>
<context>
    <name>DA::DAChartMarkerSettingPanel</name>
    <message>
        <location filename="../DAGui/Chart/Setting/DAChartMarkerSettingPanel.cpp" line="+48"/>
        <source>Basic</source>
        <translation>基础</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Title</source>
        <translation>标题</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Z Value</source>
        <translation>Z值</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>X Axis</source>
        <translation>X轴</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Y Axis</source>
        <translation>Y轴</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Position</source>
        <translation>位置</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>X Value</source>
        <translation>X值</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Y Value</source>
        <translation>Y值</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Line</source>
        <translation>线</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Line Style</source>
        <translation>线样式</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>No Line</source>
        <translation>无线</translation>
    </message>
    <message>
        <location line="+1"/>
        <location line="+23"/>
        <source>Horizontal</source>
        <translation>水平</translation>
    </message>
    <message>
        <location line="-22"/>
        <location line="+23"/>
        <source>Vertical</source>
        <translation>垂直</translation>
    </message>
    <message>
        <location line="-22"/>
        <source>Cross</source>
        <translation>十字标记</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Line Pen</source>
        <translation>线条画笔</translation>
    </message>
    <message>
        <location line="+5"/>
        <location line="+2"/>
        <source>Label</source>
        <translation>标签</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Label Alignment</source>
        <translation>标签对齐</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Label Orientation</source>
        <translation>标签方向</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>Spacing</source>
        <translation>间距</translation>
    </message>
</context>
<context>
    <name>DA::DAChartMultiBarSettingPanel</name>
    <message>
        <location filename="../DAGui/Chart/Setting/DAChartMultiBarSettingPanel.cpp" line="+47"/>
        <source>Basic</source>
        <translation>基础</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Title</source>
        <translation>标题</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Z Value</source>
        <translation>Z值</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>X Axis</source>
        <translation>X轴</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Y Axis</source>
        <translation>Y轴</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Style</source>
        <translation>样式</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Orientation</source>
        <translation>方向</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Chart Style</source>
        <translation>图表样式</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Grouped</source>
        <translation>分组</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Stacked</source>
        <translation>堆叠</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Baseline</source>
        <translation>基线</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Layout</source>
        <translation>布局</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Layout Policy</source>
        <translation>布局策略</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Auto Adjust</source>
        <translation>自动调整</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Scale To Axes</source>
        <translation>缩放到坐标轴</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Scale To Canvas</source>
        <translation>缩放到画布</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Fixed Sample Size</source>
        <translation>固定采样尺寸</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Layout Hint</source>
        <translation>布局提示</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Spacing</source>
        <translation>间距</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Margin</source>
        <translation>边距</translation>
    </message>
</context>
<context>
    <name>DA::DAChartOperateWidget</name>
    <message>
        <location filename="../DAGui/Chart/DAChartOperateWidget.cpp" line="+178"/>
        <source>figure-%1</source>
        <translation>图-%1</translation>
    </message>
    <message>
        <location line="+457"/>
        <source>Question</source>
        <translation>疑问</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Whether to close the figure widget</source>
        <translation>是否关闭绘图窗口</translation>
    </message>
</context>
<context>
    <name>DA::DAChartPlotSettingPanel</name>
    <message>
        <location filename="../DAGui/Chart/Setting/DAChartPlotSettingPanel.cpp" line="+114"/>
        <source>Title</source>
        <translation>标题</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Title Text</source>
        <translation>标题文本</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Title Font</source>
        <translation>标题字体</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Title Color</source>
        <translation>标题颜色</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Footer</source>
        <translation>脚注</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Footer Text</source>
        <translation>脚注文本</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Footer Font</source>
        <translation>脚注字体</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Footer Color</source>
        <translation>脚注颜色</translation>
    </message>
</context>
<context>
    <name>DA::DAChartScaleSettingPanel</name>
    <message>
        <location filename="../DAGui/Chart/Setting/DAChartScaleSettingPanel.cpp" line="+47"/>
        <source>Basic</source>
        <translation>基础</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Title</source>
        <translation>标题</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Z Value</source>
        <translation>Z值</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>X Axis</source>
        <translation>X轴</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Y Axis</source>
        <translation>Y轴</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Scale</source>
        <translation>刻度</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Alignment</source>
        <translation>对齐</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Bottom</source>
        <translation>底部</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Top</source>
        <translation>顶部</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Left</source>
        <translation>左侧</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Right</source>
        <translation>右侧</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Position</source>
        <translation>位置</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Border Distance</source>
        <translation>边框距离</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Sync Scale From Axis</source>
        <translation>同步坐标轴刻度</translation>
    </message>
    <message>
        <location line="+5"/>
        <location line="+2"/>
        <source>Font</source>
        <translation>字体</translation>
    </message>
</context>
<context>
    <name>DA::DAChartSeriesPickerWidget</name>
    <message>
        <location filename="../DAGui/Chart/AddItem/DAChartSeriesPickerWidget.cpp" line="+253"/>
        <source>Warning</source>
        <translation>警告</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Cannot resolve expression &apos;%1&apos;, expected format: data[&apos;column&apos;]</source>
        <translation>无法解析表达式&apos;%1&apos;，期望格式: data[&apos;列名&apos;]</translation>
    </message>
    <message>
        <location line="+89"/>
        <source>Select Series</source>
        <translation>选择序列</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Return to add chart</source>
        <translation>回到添加绘图</translation>
    </message>
    <message>
        <location line="-205"/>
        <source>X:</source>
        <translation>X:</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Y:</source>
        <translation>Y:</translation>
    </message>
</context>
<context>
    <name>DA::DAChartSettingWidget</name>
    <message>
        <location filename="../DAGui/Chart/DAChartSettingWidget.cpp" line="+202"/>
        <source>Chart Area</source>
        <translation>图表区</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Canvas Area</source>
        <translation>绘图区</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Y Left Scale</source>
        <translation>左Y轴</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>X Bottom Scale</source>
        <translation>下X轴</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Y Right Scale</source>
        <translation>右Y轴</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>X Top Scale</source>
        <translation>上X轴</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Data Picker</source>
        <translation>数据拾取</translation>
    </message>
</context>
<context>
    <name>DA::DAChartShapeSettingPanel</name>
    <message>
        <location filename="../DAGui/Chart/Setting/DAChartShapeSettingPanel.cpp" line="+46"/>
        <source>Basic</source>
        <translation>基础</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Title</source>
        <translation>标题</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Z Value</source>
        <translation>Z值</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>X Axis</source>
        <translation>X轴</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Y Axis</source>
        <translation>Y轴</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Appearance</source>
        <translation>外观</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Pen</source>
        <translation>轮廓画笔</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Brush</source>
        <translation>填充画刷</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Legend Mode</source>
        <translation>图例模式</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Shape</source>
        <translation>形状</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Color</source>
        <translation>颜色</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>Render</source>
        <translation>渲染</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Render Tolerance</source>
        <translation>渲染容差</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Clip Polygons</source>
        <translation>裁剪多边形</translation>
    </message>
</context>
<context>
    <name>DA::DAChartSpectroCurveSettingPanel</name>
    <message>
        <location filename="../DAGui/Chart/Setting/DAChartSpectroCurveSettingPanel.cpp" line="+46"/>
        <source>Basic</source>
        <translation>基础</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Title</source>
        <translation>标题</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Z Value</source>
        <translation>Z值</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>X Axis</source>
        <translation>X轴</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Y Axis</source>
        <translation>Y轴</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Drawing</source>
        <translation>绘制</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Orientation</source>
        <translation>方向</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Pen Width</source>
        <translation>笔宽</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Clip Points</source>
        <translation>裁剪点</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Color Map</source>
        <translation>颜色映射</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Color Range Min</source>
        <translation>颜色范围最小值</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Color Range Max</source>
        <translation>颜色范围最大值</translation>
    </message>
</context>
<context>
    <name>DA::DAChartSpectrogramSettingPanel</name>
    <message>
        <location filename="../DAGui/Chart/Setting/DAChartSpectrogramSettingPanel.cpp" line="+46"/>
        <source>Basic</source>
        <translation>基础</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Title</source>
        <translation>标题</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Z Value</source>
        <translation>Z值</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Axis</source>
        <translation>坐标轴</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>X Axis</source>
        <translation>X轴</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Y Axis</source>
        <translation>Y轴</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Display</source>
        <translation>视图显示</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Display Mode</source>
        <translation>显示模式</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Image Mode</source>
        <translation>图像模式</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Contour Mode</source>
        <translation>等值线模式</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Color</source>
        <translation>颜色</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>From Color</source>
        <translation>起始颜色</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>To Color</source>
        <translation>终止颜色</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Contour</source>
        <translation>等值线</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Contour Pen</source>
        <translation>等值线画笔</translation>
    </message>
</context>
<context>
    <name>DA::DAChartSymbolComboBox</name>
    <message>
        <location filename="../DAGui/Chart/Setting/DAChartSymbolComboBox.cpp" line="+38"/>
        <source>No Symbol</source>
        <translation>无符号</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Ellipse</source>
        <translation>椭圆</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Rectangle</source>
        <translation>矩形</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Diamond</source>
        <translation>菱形</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Triangle</source>
        <translation>三角形</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Down Triangle</source>
        <translation>下三角形</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Up Triangle</source>
        <translation>上三角形</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Left Triangle</source>
        <translation>左三角形</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Right Triangle</source>
        <translation>右三角形</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Cross</source>
        <translation>十字标记</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Diagonal Cross</source>
        <translation>斜十字</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Horizontal Line</source>
        <translation>水平线</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Vertical Line</source>
        <translation>垂直线</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Star 1</source>
        <translation>星形1</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Star 2</source>
        <translation>星形2</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Hexagon</source>
        <translation>六边形</translation>
    </message>
</context>
<context>
    <name>DA::DAChartTextEditorPopup</name>
    <message>
        <location filename="../DAFigure/DAChartTextEditorPopup.cpp" line="+71"/>
        <source>Cancel</source>
        <translation>取消</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>OK</source>
        <translation>确定</translation>
    </message>
</context>
<context>
    <name>DA::DAChartTextLabelSettingPanel</name>
    <message>
        <location filename="../DAGui/Chart/Setting/DAChartTextLabelSettingPanel.cpp" line="+47"/>
        <source>Basic</source>
        <translation>基础</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Title</source>
        <translation>标题</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Z Value</source>
        <translation>Z值</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>X Axis</source>
        <translation>X轴</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Y Axis</source>
        <translation>Y轴</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Text</source>
        <translation>文本</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Text Content</source>
        <translation>文本内容</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Font</source>
        <translation>字体</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Text Color</source>
        <translation>文字颜色</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Alignment</source>
        <translation>对齐</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Margin</source>
        <translation>边距</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Background</source>
        <translation>背景</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Border Radius</source>
        <translation>边框圆角</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Background Brush</source>
        <translation>背景画刷</translation>
    </message>
</context>
<context>
    <name>DA::DAChartTextMarkerSettingPanel</name>
    <message>
        <location filename="../DAGui/Chart/Setting/DAChartTextMarkerSettingPanel.cpp" line="+54"/>
        <source>Basic</source>
        <translation>基础</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Title</source>
        <translation>标题</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Z Value</source>
        <translation>Z值</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>X Axis</source>
        <translation>X轴</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Y Axis</source>
        <translation>Y轴</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Anchor X</source>
        <translation>锚点 X</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Anchor Y</source>
        <translation>锚点 Y</translation>
    </message>
    <message>
        <location line="+9"/>
        <source>Text</source>
        <translation>文本</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Edit Rich Text...</source>
        <translation>编辑富文本...</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Content</source>
        <translation>内容</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Font</source>
        <translation>字体</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Text Color</source>
        <translation>文字颜色</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Alignment</source>
        <translation>对齐</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Background</source>
        <translation>背景</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Border Radius</source>
        <translation>圆角</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Background Brush</source>
        <translation>背景画刷</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Layout</source>
        <translation>布局</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Spacing</source>
        <translation>间距</translation>
    </message>
</context>
<context>
    <name>DA::DAChartTradingCurveSettingPanel</name>
    <message>
        <location filename="../DAGui/Chart/Setting/DAChartTradingCurveSettingPanel.cpp" line="+48"/>
        <source>Basic</source>
        <translation>基础</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Title</source>
        <translation>标题</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Z Value</source>
        <translation>Z值</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Axis</source>
        <translation>坐标轴</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>X Axis</source>
        <translation>X轴</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Y Axis</source>
        <translation>Y轴</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Symbol</source>
        <translation>符号</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Symbol Attribute</source>
        <translation>符号属性</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Bar</source>
        <translation>柱状</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Candlestick</source>
        <translation>K线</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Color</source>
        <translation>颜色</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Increasing Brush</source>
        <translation>上涨画刷</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Decreasing Brush</source>
        <translation>下跌画刷</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Direction</source>
        <translation>方向</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Orientation</source>
        <translation>方向</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Size</source>
        <translation>尺寸</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Symbol Extent</source>
        <translation>符号范围</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Min Symbol Width</source>
        <translation>最小符号宽度</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Max Symbol Width</source>
        <translation>最大符号宽度</translation>
    </message>
</context>
<context>
    <name>DA::DAChartVectorFieldSettingPanel</name>
    <message>
        <location filename="../DAGui/Chart/Setting/DAChartVectorFieldSettingPanel.cpp" line="+49"/>
        <source>Basic</source>
        <translation>基础</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Title</source>
        <translation>标题</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Z Value</source>
        <translation>Z值</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>X Axis</source>
        <translation>X轴</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Y Axis</source>
        <translation>Y轴</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Appearance</source>
        <translation>外观</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Pen</source>
        <translation>轮廓画笔</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Brush</source>
        <translation>填充画刷</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Indicator Origin</source>
        <translation>箭头原点</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Head</source>
        <translation>头部</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Tail</source>
        <translation>尾部</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Center</source>
        <translation>居中</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>Magnitude</source>
        <translation>幅值</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Magnitude As Color</source>
        <translation>幅值映射颜色</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Magnitude As Length</source>
        <translation>幅值映射长度</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Min Arrow Length</source>
        <translation>最小箭头长度</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Max Arrow Length</source>
        <translation>最大箭头长度</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Magnitude Scale Factor</source>
        <translation>幅值缩放因子</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Filter</source>
        <translation>过滤</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Filter Vectors</source>
        <translation>过滤矢量</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Raster Width</source>
        <translation>栅格宽度</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Raster Height</source>
        <translation>栅格高度</translation>
    </message>
</context>
<context>
    <name>DA::DAChartZoneSettingPanel</name>
    <message>
        <location filename="../DAGui/Chart/Setting/DAChartZoneSettingPanel.cpp" line="+45"/>
        <source>Basic</source>
        <translation>基础</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Title</source>
        <translation>标题</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Z Value</source>
        <translation>Z值</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>X Axis</source>
        <translation>X轴</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Y Axis</source>
        <translation>Y轴</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Zone</source>
        <translation>区间</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Orientation</source>
        <translation>方向</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Interval Min</source>
        <translation>区间最小值</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Interval Max</source>
        <translation>区间最大值</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Appearance</source>
        <translation>外观</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Pen</source>
        <translation>轮廓画笔</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Brush</source>
        <translation>填充画刷</translation>
    </message>
</context>
<context>
    <name>DA::DACheckListWidget</name>
    <message>
        <location filename="../3rdparty/DAWidgets/src/DACheckListWidget.cpp" line="+63"/>
        <source>Search...</source>
        <translation>搜索</translation>
    </message>
    <message>
        <location line="+16"/>
        <source>Select All</source>
        <translation>全选</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Invert Selection</source>
        <translation>反选</translation>
    </message>
</context>
<context>
    <name>DA::DACoreInterface</name>
    <message>
        <location filename="../DAInterface/DACoreInterface.cpp" line="+59"/>
        <source>Python interpreter is not initialized</source>
        <translation>Python 解释器未初始化</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>Python scripts path is %1</source>
        <translation>Python 脚本路径为 %1</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>Failed to initialize scripts</source>
        <translation>脚本初始化失败</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Failed to initialize script runner, script execution will be unavailable</source>
        <translation>脚本执行引擎初始化失败，脚本执行功能将不可用</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Failed to initialize Python environment: %1</source>
        <translation>初始化 Python 环境失败：%1</translation>
    </message>
</context>
<context>
    <name>DA::DADataHeaderView</name>
    <message>
        <location filename="../DAGui/Table/Views/DADataHeaderView.cpp" line="+484"/>
        <source>Sort Ascending</source>
        <translation>升序排序</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Sort Descending</source>
        <translation>降序排序</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Add Secondary Sort (Ascending)</source>
        <translation>追加为次级排序（升序）</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Add Secondary Sort (Descending)</source>
        <translation>追加为次级排序（降序）</translation>
    </message>
    <message>
        <location line="+9"/>
        <source>Rename Column</source>
        <translation>重命名此列</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Remove Column</source>
        <translation>删除列</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Copy Column Name</source>
        <translation>复制列名</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Copy Selected Columns As</source>
        <translation>复制选中列为</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Tab-separated Text</source>
        <translation>Tab 分隔文本</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Markdown Table</source>
        <translation>Markdown 表格</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>HTML Table (with styles)</source>
        <translation>HTML 表格（含样式）</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>Export Selected Columns</source>
        <translation>导出选中列</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Markdown Document...</source>
        <translation>Markdown 文档...</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>HTML Document (with styles)...</source>
        <translation>HTML 文档（含样式）...</translation>
    </message>
    <message>
        <location line="+11"/>
        <source>Goto Max</source>
        <translation>跳转到最大值</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Goto Min</source>
        <translation>跳转到最小值</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Show Statistics</source>
        <translation>显示统计信息</translation>
    </message>
    <message>
        <location line="-325"/>
        <location line="+327"/>
        <source>Quick Plot</source>
        <translation>快速绘图</translation>
    </message>
    <message>
        <location line="+46"/>
        <source>Edit Formula</source>
        <translation>编辑公式</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Recompute</source>
        <translation>重新计算</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Remove Formula (Keep Data)</source>
        <translation>移除公式（保留数据）</translation>
    </message>
    <message>
        <location line="+14"/>
        <source>Columns</source>
        <translation>列</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Hide This Column</source>
        <translation>隐藏此列</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Show All Columns</source>
        <translation>显示所有列</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>Freeze This Column</source>
        <translation>冻结此列</translation>
    </message>
    <message>
        <location line="-1"/>
        <source>Unfreeze This Column</source>
        <translation>取消冻结此列</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Unfreeze All Columns</source>
        <translation>取消全部冻结</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Manage Columns...</source>
        <translation>列管理…</translation>
    </message>
    <message>
        <location line="-132"/>
        <source>Custom Sort...</source>
        <translation>自定义排序...</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Clear Sort</source>
        <translation>清除排序</translation>
    </message>
    <message>
        <location line="+280"/>
        <source>Set Row Height...</source>
        <translation>设置整表行高...</translation>
    </message>
</context>
<context>
    <name>DA::DADataLinkTableModel</name>
    <message>
        <location filename="../DAGui/Chart/DADataLinkTableModel.cpp" line="+15"/>
        <source>Curve</source>
        <translation>曲线</translation>
    </message>
</context>
<context>
    <name>DA::DADataLinkTableTab</name>
    <message>
        <location filename="../DAGui/Chart/DADataLinkTableTab.cpp" line="+63"/>
        <location line="+380"/>
        <source>Rename</source>
        <translation>重命名</translation>
    </message>
    <message>
        <location line="-377"/>
        <source>Refresh</source>
        <translation>刷新</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Refresh All</source>
        <translation>刷新全部</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Hide</source>
        <translation>隐藏</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Show</source>
        <translation>显示</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Hide All</source>
        <translation>全部隐藏</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Show All</source>
        <translation>全部显示</translation>
    </message>
    <message>
        <location line="+3"/>
        <location line="+420"/>
        <source>Delete</source>
        <translation>删除</translation>
    </message>
    <message>
        <location line="-418"/>
        <location line="+481"/>
        <source>Delete All</source>
        <translation>全部删除</translation>
    </message>
    <message>
        <location line="-405"/>
        <location line="+107"/>
        <location line="+85"/>
        <source>Chart %1</source>
        <translation>绘图 %1</translation>
    </message>
    <message>
        <location line="-184"/>
        <location line="+107"/>
        <location line="+25"/>
        <location line="+57"/>
        <source>Curve</source>
        <translation>曲线</translation>
    </message>
    <message>
        <location line="+48"/>
        <source>Column %1</source>
        <translation>列 %1</translation>
    </message>
    <message>
        <location line="+40"/>
        <source>New name:</source>
        <translation>新名称：</translation>
    </message>
    <message>
        <location line="+58"/>
        <source>Are you sure to delete this column?</source>
        <translation>确定删除这一列吗？</translation>
    </message>
    <message>
        <location line="+63"/>
        <source>Are you sure to delete all columns? This cannot be undone.</source>
        <translation>确定删除所有列吗？此操作不可撤销。</translation>
    </message>
</context>
<context>
    <name>DA::DADataLinkTableWidget</name>
    <message>
        <location filename="../DAGui/Chart/DADataLinkTableWidget.cpp" line="+125"/>
        <source>Figure</source>
        <translation>绘图</translation>
    </message>
</context>
<context>
    <name>DA::DADataManageTableView</name>
    <message>
        <location filename="../DAGui/DataManager/DADataManageTableView.cpp" line="+89"/>
        <source>An item is selected in the data management table, but the corresponding data cannot be obtained</source>
        <translation>在数据管理表中选中了条目，但无法获取对应数据</translation>
    </message>
</context>
<context>
    <name>DA::DADataManageWidget</name>
    <message>
        <location filename="../DAGui/DataManager/DADataManageWidget.cpp" line="+83"/>
        <source>Please select the data item to remove</source>
        <translation>请选择需要删除的数据条目</translation>
    </message>
</context>
<context>
    <name>DA::DADataManager</name>
    <message>
        <location filename="../DAData/DADataManager.cpp" line="+68"/>
        <source>data &apos;%1&apos; has been added</source>
        <translation>数据 &apos;%1&apos; 已被添加过</translation>
    </message>
    <message>
        <location line="+58"/>
        <source>add datas</source>
        <translation>批量添加数据</translation>
    </message>
    <message>
        <location line="+66"/>
        <source>remove datas</source>
        <translation>批量移除数据</translation>
    </message>
</context>
<context>
    <name>DA::DADataManagerTableModel</name>
    <message>
        <location filename="../DAGui/DataManager/DADataManagerTableModel.cpp" line="+33"/>
        <source>name</source>
        <translation>名称</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>type</source>
        <translation>类型</translation>
    </message>
</context>
<context>
    <name>DA::DADataManagerTreeModel</name>
    <message>
        <location filename="../DAGui/DataManager/DADataManagerTreeModel.cpp" line="+289"/>
        <location line="+2"/>
        <location line="+87"/>
        <location line="+3"/>
        <location line="+97"/>
        <location line="+2"/>
        <source>Name</source>
        <translation>名称</translation>
    </message>
    <message>
        <location line="-189"/>
        <location line="+90"/>
        <location line="+99"/>
        <source>Properties</source>
        <translation>属性</translation>
    </message>
    <message>
        <location line="+123"/>
        <source>The dataset name cannot be empty</source>
        <translation>数据集名称不能为空</translation>
    </message>
    <message>
        <location line="+9"/>
        <source>The dataset name &quot;%1&quot; already exists</source>
        <translation>数据集名称&quot;%1&quot;已存在</translation>
    </message>
</context>
<context>
    <name>DA::DADataManagerTreeWidget</name>
    <message>
        <location filename="../DAGui/DataManager/DADataManagerTreeWidget.cpp" line="+438"/>
        <source>Search...</source>
        <translation>搜索</translation>
    </message>
</context>
<context>
    <name>DA::DADataOperateOfDataFrameWidget</name>
    <message>
        <location filename="../DAGui/Table/DADataOperateOfDataFrameWidget.cpp" line="+1116"/>
        <location line="+28"/>
        <location line="+119"/>
        <source>Please select a valid column</source>
        <translation>请选择正确的列</translation>
    </message>
    <message>
        <location line="+424"/>
        <source>This data source is read-only and cannot be sorted.</source>
        <translation>该数据源为只读，无法排序</translation>
    </message>
    <message>
        <location line="-419"/>
        <source>Set Column Width</source>
        <translation>设置列宽</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Width (pixels):</source>
        <translation>列宽（像素）：</translation>
    </message>
    <message>
        <location line="+14"/>
        <source>Set Row Height</source>
        <translation>设置行高</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Height (pixels):</source>
        <translation>行高（像素）：</translation>
    </message>
</context>
<context>
    <name>DA::DADataOperateWidget</name>
    <message>
        <location filename="../DAGui/Table/DADataOperateWidget.cpp" line="+431"/>
        <source>removing a widget that does not exist in the dock</source>
        <translation>正在移除一个不存在的窗口</translation>
    </message>
    <message>
        <location line="+81"/>
        <source>[deleted]</source>
        <translation>[已删除]</translation>
    </message>
    <message>
        <location line="+81"/>
        <source>Question</source>
        <translation>询问</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Whether to close the data table widget</source>
        <translation>是否关闭数据表窗口</translation>
    </message>
</context>
<context>
    <name>DA::DADataStatsWidget</name>
    <message>
        <location filename="../DAGui/Chart/DADataStatsWidget.cpp" line="+1233"/>
        <source>Refresh</source>
        <translation>刷新</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Recompute with the current data</source>
        <translation>按当前数据重新计算</translation>
    </message>
    <message>
        <location line="-1008"/>
        <location line="+819"/>
        <location line="+75"/>
        <location line="+147"/>
        <location line="+5"/>
        <source>Statistic</source>
        <translation>统计量</translation>
    </message>
    <message>
        <location line="-649"/>
        <source>Normality Test</source>
        <translation>正态性检验</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Mean 95% CI</source>
        <translation>均值 95% 置信区间</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Outlier Analysis</source>
        <translation>离群点分析</translation>
    </message>
    <message>
        <location line="-71"/>
        <source>Count</source>
        <translation>数值个数</translation>
    </message>
    <message>
        <location line="-200"/>
        <source>5%</source>
        <translation>5%</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>25%</source>
        <translation>25%</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>50% (Median)</source>
        <translation>50%（中位数）</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>75%</source>
        <translation>75%</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>95%</source>
        <translation>95%</translation>
    </message>
    <message>
        <location line="+163"/>
        <location line="+618"/>
        <source>There is no statistics plot to transfer</source>
        <translation>没有可转入绘图区的统计图</translation>
    </message>
    <message>
        <location line="-584"/>
        <source>Mean</source>
        <translation>均值</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Std Dev</source>
        <translation>标准差</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Min</source>
        <translation>最小值</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Q1 (25%)</source>
        <translation>下四分位数 (25%)</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Median (50%)</source>
        <translation>中位数 (50%)</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Q3 (75%)</source>
        <translation>上四分位数 (75%)</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Max</source>
        <translation>最大值</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Missing</source>
        <translation>缺失值数</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Unique</source>
        <translation>唯一值数</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Sum</source>
        <translation>总和</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Variance</source>
        <translation>方差</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Std Error</source>
        <translation>标准误</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>MAD</source>
        <translation>绝对中位差</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Range</source>
        <translation>极差</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>IQR</source>
        <translation>四分位距</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Mode</source>
        <translation>众数</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>CV</source>
        <translation>变异系数</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>5th Percentile</source>
        <translation>5% 分位数</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>95th Percentile</source>
        <translation>95% 分位数</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Skewness</source>
        <translation>偏度</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Kurtosis</source>
        <translation>峰度</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Outlier Count</source>
        <translation>离群点数</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Lower Fence</source>
        <translation>离群下界</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Upper Fence</source>
        <translation>离群上界</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Normality Statistic</source>
        <translation>正态性统计量</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Normality p-value</source>
        <translation>正态性 p 值</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Normal Distribution</source>
        <translation>正态分布</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Normality Test Method</source>
        <translation>正态性检验方法</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Mean CI Lower</source>
        <translation>均值置信下限</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Mean CI Upper</source>
        <translation>均值置信上限</translation>
    </message>
    <message>
        <location line="+9"/>
        <source>Number of non-missing values</source>
        <translation>非空取值个数</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Arithmetic mean of the values</source>
        <translation>取值算术平均</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Standard deviation (sample, ddof=1)</source>
        <translation>标准差（样本，ddof=1）</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Minimum value</source>
        <translation>最小值</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Maximum value</source>
        <translation>最大值</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Number of missing (NaN) values</source>
        <translation>缺失值（NaN）个数</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Number of distinct values</source>
        <translation>不同取值个数</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Sum of the values</source>
        <translation>取值总和</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Variance (sample, ddof=1)</source>
        <translation>方差（样本，ddof=1）</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Standard error of the mean</source>
        <translation>均值标准误</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Maximum minus minimum</source>
        <translation>极差（最大值减最小值）</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Interquartile range (Q3 - Q1)</source>
        <translation>四分位距（Q3-Q1）</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Median absolute deviation</source>
        <translation>绝对中位差</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Coefficient of variation (std / mean)</source>
        <translation>变异系数（标准差/均值）</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Skewness of the distribution</source>
        <translation>分布偏度</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Excess kurtosis of the distribution</source>
        <translation>分布超额峰度</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>5% percentile</source>
        <translation>5% 分位数</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>25% percentile (Q1)</source>
        <translation>25% 分位数（Q1）</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>50% percentile (median)</source>
        <translation>50% 分位数（中位数）</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>75% percentile (Q3)</source>
        <translation>75% 分位数（Q3）</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>95% percentile</source>
        <translation>95% 分位数</translation>
    </message>
    <message>
        <location line="+24"/>
        <source>Add Shapiro-Wilk / D&apos;Agostino K2 normality test rows</source>
        <translation>追加 Shapiro-Wilk / D&apos;Agostino K² 正态性检验行</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Add the 95% confidence interval rows of the mean</source>
        <translation>追加均值的 95% 置信区间行</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Add 1.5x IQR outlier count and fence rows</source>
        <translation>追加 1.5×IQR 离群点数与上下界行</translation>
    </message>
    <message>
        <location line="+11"/>
        <source>yes</source>
        <translation>是</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>no</source>
        <translation>否</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Shapiro-Wilk</source>
        <translation>Shapiro-Wilk</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>D&apos;Agostino-Pearson K²</source>
        <translation>D&apos;Agostino-Pearson K²</translation>
    </message>
    <message>
        <location line="+30"/>
        <source>No numeric column in the current selection</source>
        <translation>当前选区没有数值列</translation>
    </message>
    <message>
        <location line="+15"/>
        <source>The data has changed. Click Refresh to recompute.</source>
        <translation>数据已变化，点击「刷新」重新计算</translation>
    </message>
    <message>
        <location line="+217"/>
        <location line="+330"/>
        <source>Distribution Rate</source>
        <translation>分布率</translation>
    </message>
    <message>
        <location line="-316"/>
        <source>Cumulative Distribution</source>
        <translation>累计分布</translation>
    </message>
    <message>
        <location line="+20"/>
        <source>Proportion</source>
        <translation>比例</translation>
    </message>
    <message>
        <location line="+14"/>
        <source>Select at least one statistic in the ribbon</source>
        <translation>请在 Ribbon 的统计参数中选择至少一个统计量</translation>
    </message>
    <message>
        <location line="+14"/>
        <location line="+44"/>
        <source>Unable to get statistics for the selected columns</source>
        <translation>无法获取所选列的统计信息</translation>
    </message>
    <message>
        <location line="+109"/>
        <source>The chart area is not available</source>
        <translation>绘图区不可用</translation>
    </message>
    <message>
        <location line="+12"/>
        <source>Failed to create a figure</source>
        <translation>创建绘图失败</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>statistics plot</source>
        <translation>统计绘图</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>Failed to create a chart</source>
        <translation>创建子图失败</translation>
    </message>
    <message>
        <location line="+36"/>
        <source>The statistics plot has been transferred to the chart area</source>
        <translation>统计图已转入绘图区</translation>
    </message>
    <message>
        <location line="+21"/>
        <source>Percentile</source>
        <translation>分位数</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Show the selected percentile rows</source>
        <translation>显示选中的分位数行</translation>
    </message>
    <message>
        <location line="+20"/>
        <source>Plot one box per selected column</source>
        <translation>每个选中列一个箱体</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Pareto</source>
        <translation>帕累托图</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Distribution rate and cumulative distribution of the first numeric column</source>
        <translation>首个数值列的分布率与累计分布</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Show the distribution rate bars</source>
        <translation>显示分布率柱</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Cumulative</source>
        <translation>累计分布</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Show the cumulative distribution curve</source>
        <translation>显示累计分布折线</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Transfer to Chart Area</source>
        <translation>转入绘图区</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Create a new figure with the current statistics plot</source>
        <translation>用当前统计图新建一个绘图</translation>
    </message>
    <message>
        <location line="-411"/>
        <location line="+388"/>
        <source>Boxplot</source>
        <translation>箱线图</translation>
    </message>
    <message>
        <location line="-152"/>
        <location line="+95"/>
        <source>The selected columns cannot be plotted</source>
        <translation>当前选区无法绘图</translation>
    </message>
    <message>
        <location line="-93"/>
        <source>Select distribution rate or cumulative distribution in the ribbon</source>
        <translation>请在 Ribbon 中选择分布率或累计分布</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Sampling stopped early due to the data size limit (%1 of %2 rows sampled)</source>
        <translation>数据量达到采样上限提前停止（已采样 %1 / 共 %2 行）</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Statistics are based on a sampled subset (%1 of %2 rows)</source>
        <translation>统计基于采样数据（%1 / 共 %2 行）</translation>
    </message>
</context>
<context>
    <name>DA::DADataTableModel</name>
    <message>
        <location filename="../DAGui/Table/Models/DADataTableModel.cpp" line="+256"/>
        <source>Formula</source>
        <translation>公式</translation>
    </message>
    <message>
        <location line="+0"/>
        <source>State</source>
        <translation>状态</translation>
    </message>
</context>
<context>
    <name>DA::DADataTableView</name>
    <message>
        <location filename="../DAGui/Table/Views/DADataTableView.cpp" line="+57"/>
        <source>DADataTableView requires a model to be set first</source>
        <translation>你需要先设置模型</translation>
    </message>
    <message>
        <location line="+329"/>
        <source>Cut</source>
        <translation>剪切</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Copy</source>
        <translation>复制</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Paste</source>
        <translation>粘贴</translation>
    </message>
    <message>
        <location line="+9"/>
        <source>Find...</source>
        <translation>查找...</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Replace...</source>
        <translation>替换...</translation>
    </message>
    <message>
        <location line="+11"/>
        <source>Conditional Format</source>
        <translation>条件格式</translation>
    </message>
    <message>
        <location line="+11"/>
        <source>New Computed Column...</source>
        <translation>新建计算列...</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>Split Column...</source>
        <translation>分列...</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Merge Columns...</source>
        <translation>合并列...</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Group By...</source>
        <translation>分组聚合...</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Transpose...</source>
        <translation>转置...</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Unpivot (Melt)...</source>
        <translation>宽转长（melt）...</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>Fill</source>
        <translation>填充</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Fill Down</source>
        <translation>向下填充</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Fill Up</source>
        <translation>向上填充</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Fill Forward (ffill)</source>
        <translation>向下填充空值(ffill)</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Fill Backward (bfill)</source>
        <translation>向上填充空值(bfill)</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Fill Series...</source>
        <translation>序列填充...</translation>
    </message>
    <message>
        <location line="+15"/>
        <source>Validation Rules...</source>
        <translation>校验规则...</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Run Validation</source>
        <translation>执行校验</translation>
    </message>
    <message>
        <location line="+22"/>
        <source>Insert Note</source>
        <translation>插入批注</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Edit Note</source>
        <translation>编辑批注</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Delete Note</source>
        <translation>删除批注</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Clear All Notes</source>
        <translation>清除本表批注</translation>
    </message>
    <message>
        <location line="+14"/>
        <source>Cell Size</source>
        <translation>单元格大小</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>AutoFit Column Width</source>
        <translation>列宽自适应</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Set Column Width...</source>
        <translation>设置列宽...</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Set Row Height...</source>
        <translation>设置行高...</translation>
    </message>
</context>
<context>
    <name>DA::DADialogAgentSessionManager</name>
    <message>
        <location filename="../DAGui/Agent/DADialogAgentSessionManager.cpp" line="+118"/>
        <source>Session Manager</source>
        <translation>会话管理</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>Double-click a session to switch:</source>
        <translation>双击切换会话：</translation>
    </message>
    <message>
        <location line="+5"/>
        <location line="+309"/>
        <source>Show sessions from all projects</source>
        <translation>显示全部工程的会话</translation>
    </message>
    <message>
        <location line="-285"/>
        <source>Title</source>
        <translation>标题</translation>
    </message>
    <message>
        <location line="+1"/>
        <location line="+58"/>
        <source>State</source>
        <translation>状态</translation>
    </message>
    <message>
        <location line="-57"/>
        <location line="+58"/>
        <source>Messages</source>
        <translation>消息数</translation>
    </message>
    <message>
        <location line="-57"/>
        <location line="+62"/>
        <source>Updated</source>
        <translation>更新时间</translation>
    </message>
    <message>
        <location line="-45"/>
        <source>Session Details</source>
        <translation>会话详情</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Select a session to view details</source>
        <translation>选中会话查看详情</translation>
    </message>
    <message>
        <location line="+36"/>
        <source>Input Tokens</source>
        <translation>输入 tokens</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Output Tokens</source>
        <translation>输出 tokens</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Total Tokens</source>
        <translation>合计 tokens</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Created</source>
        <translation>创建时间</translation>
    </message>
    <message>
        <location line="+18"/>
        <location line="+422"/>
        <source>Switch</source>
        <translation>切换</translation>
    </message>
    <message>
        <location line="-420"/>
        <location line="+422"/>
        <source>Rename</source>
        <translation>重命名</translation>
    </message>
    <message>
        <location line="-421"/>
        <location line="+432"/>
        <source>Delete</source>
        <translation>删除</translation>
    </message>
    <message>
        <location line="-431"/>
        <source>Close</source>
        <translation>关闭</translation>
    </message>
    <message>
        <location line="+46"/>
        <location line="+223"/>
        <source>(untitled)</source>
        <translation>（未命名）</translation>
    </message>
    <message>
        <location line="-218"/>
        <source>no project</source>
        <translation>无工程</translation>
    </message>
    <message>
        <location line="+97"/>
        <source>Starting</source>
        <translation>启动中</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Running</source>
        <translation>运行中</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Waiting for you</source>
        <translation>等待输入</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Error</source>
        <translation>出错</translation>
    </message>
    <message>
        <location line="+43"/>
        <source>Show sessions from all projects (%1 running in background)</source>
        <translation>显示全部工程的会话（%1 个后台运行中）</translation>
    </message>
    <message>
        <location line="+80"/>
        <source>Idle</source>
        <translation>空闲</translation>
    </message>
    <message>
        <location line="+28"/>
        <source>%1 sessions · %2 tokens total</source>
        <translation>共 %1 个会话 · 累计 tokens %2</translation>
    </message>
    <message>
        <location line="+44"/>
        <source>Rename Session</source>
        <translation>重命名会话</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>New title:</source>
        <translation>新标题：</translation>
    </message>
    <message>
        <location line="+28"/>
        <source>Delete Session</source>
        <translation>删除会话</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Delete session &quot;%1&quot;? This cannot be undone.</source>
        <translation>删除会话「%1」？此操作不可撤销。</translation>
    </message>
    <message>
        <location line="+42"/>
        <source>Stop</source>
        <translation>终止</translation>
    </message>
</context>
<context>
    <name>DA::DADialogComputedColumn</name>
    <message>
        <location filename="../DAGui/Table/Dialogs/DADialogComputedColumn.cpp" line="+42"/>
        <source>New Computed Column</source>
        <translation>新建计算列</translation>
    </message>
    <message>
        <location line="+139"/>
        <source>Edit Formula</source>
        <translation>编辑公式</translation>
    </message>
    <message>
        <location line="-114"/>
        <source>New column name</source>
        <translation>新列名</translation>
    </message>
    <message>
        <location line="+35"/>
        <source>Write a Python expression or code block. The last expression is the result, or assign it to `result`. Column names can be inserted from the menu.</source>
        <translation>写 Python 表达式或代码段；最后一行表达式为结果，或赋值给 result；列名可从菜单插入</translation>
    </message>
    <message>
        <location line="-38"/>
        <source>Target column:</source>
        <translation>目标列名：</translation>
    </message>
    <message>
        <location line="+13"/>
        <source>Python expression / code</source>
        <translation>Python 表达式 / 代码段</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Insert Column</source>
        <translation>插入列名</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Insert a column name at the cursor</source>
        <translation>在光标处插入列名</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>(no columns)</source>
        <translation>（无列）</translation>
    </message>
    <message>
        <location line="+35"/>
        <source>Preview (first %1 rows)</source>
        <translation>预览（前 %1 行）</translation>
    </message>
    <message>
        <location line="+21"/>
        <source>Cancel</source>
        <translation>取消</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>OK</source>
        <translation>确定</translation>
    </message>
    <message>
        <location line="+115"/>
        <source>No data</source>
        <translation>无数据</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Please specify the target column name</source>
        <translation>请指定目标列名</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>Column &quot;%1&quot; already exists. A computed column must write to a new column (self-overwrite is not allowed).</source>
        <translation>列“%1”已存在。计算列必须写入新列（禁止自覆盖）。</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Please input the Python expression or code</source>
        <translation>请输入 Python 表达式或代码</translation>
    </message>
    <message>
        <location line="+9"/>
        <source>Expression syntax error: %1</source>
        <translation>表达式语法错误：%1</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>The expression must not reference the target column &quot;%1&quot; (self-overwrite is not allowed).</source>
        <translation>表达式不得引用目标列“%1”（禁止自覆盖）。</translation>
    </message>
    <message>
        <location line="+9"/>
        <source>Failed to build preview sample</source>
        <translation>预览样本构建失败</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Expression evaluation failed: %1</source>
        <translation>表达式求值失败：%1</translation>
    </message>
    <message>
        <location line="+30"/>
        <source>OK — %1 dependency column(s): %2</source>
        <translation>通过 — 依赖 %1 列：%2</translation>
    </message>
</context>
<context>
    <name>DA::DADialogConditionalFormat</name>
    <message>
        <location filename="../DAGui/Table/Dialogs/DADialogConditionalFormat.cpp" line="+58"/>
        <source>Conditional Formatting Rules</source>
        <translation>条件格式规则</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Rule Type</source>
        <translation>规则类型</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Cell Rule</source>
        <translation>单元格规则</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Color Scale</source>
        <translation>色阶</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Data Bar</source>
        <translation>数据条</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Applies To Columns</source>
        <translation>应用于列</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>Condition and Format</source>
        <translation>条件与格式</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>greater than</source>
        <translation>大于</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>less than</source>
        <translation>小于</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>between</source>
        <translation>介于</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>equal to</source>
        <translation>等于</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>contains</source>
        <translation>包含</translation>
    </message>
    <message>
        <location line="+1"/>
        <location line="+574"/>
        <source>is empty</source>
        <translation>为空</translation>
    </message>
    <message>
        <location line="-573"/>
        <location line="+576"/>
        <source>is not empty</source>
        <translation>非空</translation>
    </message>
    <message>
        <location line="-575"/>
        <source>a date occurring</source>
        <translation>发生日期</translation>
    </message>
    <message>
        <location line="+1"/>
        <location line="+580"/>
        <source>duplicate values</source>
        <translation>重复值</translation>
    </message>
    <message>
        <location line="-579"/>
        <location line="+582"/>
        <source>unique values</source>
        <translation>唯一值</translation>
    </message>
    <message>
        <location line="-581"/>
        <source>Condition:</source>
        <translation>条件：</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>Date:</source>
        <translation>日期：</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Value:</source>
        <translation>值：</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>And (upper bound):</source>
        <translation>且（上界）：</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>Background</source>
        <translation>背景</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Foreground</source>
        <translation>前景</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Font</source>
        <translation>字体</translation>
    </message>
    <message>
        <location line="+9"/>
        <source>Style:</source>
        <translation>样式：</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>2-Color Scale</source>
        <translation>双色色阶</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>3-Color Scale</source>
        <translation>三色色阶</translation>
    </message>
    <message>
        <location line="+12"/>
        <source>Low:</source>
        <translation>低：</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Middle:</source>
        <translation>中：</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>High:</source>
        <translation>高：</translation>
    </message>
    <message>
        <location line="+11"/>
        <source>Gradient Fill</source>
        <translation>渐变填充</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Bar Color:</source>
        <translation>条颜色：</translation>
    </message>
    <message>
        <location line="+15"/>
        <source>Existing Rules (top to bottom = evaluation order, later rules override earlier ones)</source>
        <translation>现有规则（自上而下=求值顺序，靠后规则覆盖靠前）</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Enabled</source>
        <translation>启用</translation>
    </message>
    <message>
        <location line="+9"/>
        <source>Add Rule</source>
        <translation>新增规则</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Remove</source>
        <translation>删除</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Move Up</source>
        <translation>上移</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Move Down</source>
        <translation>下移</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Clear Rules of Selected Column</source>
        <translation>清除所选列规则</translation>
    </message>
    <message>
        <location line="+56"/>
        <source>Select Font</source>
        <translation>选择字体</translation>
    </message>
    <message>
        <location line="+441"/>
        <source>Yesterday</source>
        <translation>昨天</translation>
    </message>
    <message>
        <location line="+2"/>
        <location line="+18"/>
        <source>Today</source>
        <translation>今天</translation>
    </message>
    <message>
        <location line="-16"/>
        <source>Tomorrow</source>
        <translation>明天</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>In the Last 7 Days</source>
        <translation>最近 7 天</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Last Week</source>
        <translation>上周</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>This Week</source>
        <translation>本周</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Next Week</source>
        <translation>下周</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Last Month</source>
        <translation>上月</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>This Month</source>
        <translation>本月</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Next Month</source>
        <translation>下月</translation>
    </message>
    <message>
        <location line="+76"/>
        <source>Please select at least one column first.</source>
        <translation>请先选择至少一列。</translation>
    </message>
    <message>
        <location line="-489"/>
        <location line="+156"/>
        <location line="+177"/>
        <source>Column %1</source>
        <translation>列 %1</translation>
    </message>
    <message>
        <location line="-319"/>
        <source>Color scale and data bar need full-column statistics, which are unavailable for lazy-loaded or read-only data sources. Cell rules are still available.</source>
        <translation>色阶与数据条需要全列统计，惰性加载或只读数据源不可用；单元格规则仍可正常使用</translation>
    </message>
    <message>
        <location line="+327"/>
        <source>greater than %1</source>
        <translation>大于 %1</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>less than %1</source>
        <translation>小于 %1</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>between %1 and %2</source>
        <translation>介于 %1 和 %2 之间</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>equal to %1</source>
        <translation>等于 %1</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>contains &quot;%1&quot;</source>
        <translation>包含 &quot;%1&quot;</translation>
    </message>
    <message>
        <location line="+9"/>
        <source>date occurring: %1</source>
        <translation>发生日期：%1</translation>
    </message>
    <message>
        <location line="+12"/>
        <source>3-color scale</source>
        <translation>三色色阶</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>2-color scale</source>
        <translation>双色色阶</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>gradient data bar</source>
        <translation>渐变数据条</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>data bar</source>
        <translation>数据条</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>[Off] </source>
        <translation>[停用] </translation>
    </message>
    <message>
        <location line="-560"/>
        <source>Font...</source>
        <translation>字体...</translation>
    </message>
</context>
<context>
    <name>DA::DADialogConditionalFormatQuickRule</name>
    <message>
        <location filename="../DAGui/Table/Dialogs/DADialogConditionalFormatQuickRule.cpp" line="+60"/>
        <source>Value:</source>
        <translation>值：</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>And (upper bound):</source>
        <translation>且（上界）：</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>Rule:</source>
        <translation>规则：</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Duplicate values</source>
        <translation>重复值</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Unique values</source>
        <translation>唯一值</translation>
    </message>
    <message>
        <location line="+19"/>
        <source>Custom Colors...</source>
        <translation>自定义颜色...</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Format Style:</source>
        <translation>格式样式：</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>Background:</source>
        <translation>背景：</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Foreground:</source>
        <translation>前景：</translation>
    </message>
    <message>
        <location line="+46"/>
        <source>Duplicate/Unique Values</source>
        <translation>重复/唯一值</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Format cells whose values are duplicate or unique in the column.</source>
        <translation>对列内重复或唯一的值设置格式。</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>Greater Than</source>
        <translation>大于</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Format cells that are greater than:</source>
        <translation>为大于以下值的单元格设置格式：</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Less Than</source>
        <translation>小于</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Format cells that are less than:</source>
        <translation>为小于以下值的单元格设置格式：</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Between</source>
        <translation>介于</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Format cells that are between:</source>
        <translation>为介于以下值的单元格设置格式：</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Equal To</source>
        <translation>等于</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Format cells that are equal to:</source>
        <translation>为等于以下值的单元格设置格式：</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Text Contains</source>
        <translation>文本包含</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Format cells that contain the text:</source>
        <translation>为包含以下文本的单元格设置格式：</translation>
    </message>
    <message>
        <location line="+30"/>
        <source>Please enter the condition value first.</source>
        <translation>请先输入条件值。</translation>
    </message>
    <message>
        <location line="+13"/>
        <source>Orange-red fill with white text</source>
        <translation>橙红底白字</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Yellow fill with dark slate text</source>
        <translation>金黄底深蓝灰字</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Green fill with white text</source>
        <translation>绿底白字</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Light blue fill with dark slate text</source>
        <translation>浅蓝底深蓝灰字</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Orange-red text</source>
        <translation>仅橙红文本</translation>
    </message>
</context>
<context>
    <name>DA::DADialogFillSeries</name>
    <message>
        <location filename="../DAGui/Table/Dialogs/DADialogFillSeries.cpp" line="+107"/>
        <source>Fill Series</source>
        <translation>序列填充</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Linear series (start / step / stop)</source>
        <translation>数值等差（起始值/步长/终止值）</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Date series (start / step / unit)</source>
        <translation>日期步进（起始日期/步长/单位）</translation>
    </message>
    <message>
        <location line="+1"/>
        <location line="+22"/>
        <source>Start value (empty = default)</source>
        <translation>起始值（留空用默认）</translation>
    </message>
    <message>
        <location line="-21"/>
        <source>Step (empty = 1)</source>
        <translation>步长（留空为 1）</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Stop value (optional)</source>
        <translation>终止值（可选）</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Stop value (empty = no limit)</source>
        <translation>终止值（留空不限）</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Day</source>
        <translation>天</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Week</source>
        <translation>周</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Month</source>
        <translation>月</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Year</source>
        <translation>年</translation>
    </message>
    <message>
        <location line="+13"/>
        <source>Start date, e.g. 2020-01-01 (empty = today)</source>
        <translation>起始日期，如 2020-01-01（留空为今天）</translation>
    </message>
    <message>
        <location line="+18"/>
        <source>Invalid parameters: unable to generate the series</source>
        <translation>参数无效：无法生成序列</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Preview: (empty)</source>
        <translation>预览：（空）</translation>
    </message>
    <message>
        <location line="+13"/>
        <source>Preview: %1</source>
        <translation>预览：%1</translation>
    </message>
</context>
<context>
    <name>DA::DADialogFindReplace</name>
    <message>
        <location filename="../DAGui/Table/Dialogs/DADialogFindReplace.cpp" line="+40"/>
        <source>Entire table</source>
        <translation>全表</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Current selection</source>
        <translation>当前选区</translation>
    </message>
    <message>
        <location line="+129"/>
        <source>No matches</source>
        <translation>无匹配</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>%1 of %2 (truncated from %3)</source>
        <translation>第 %1 条 / 共 %2 条（命中过多，已从 %3 条截断）</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>%1 of %2</source>
        <translation>第 %1 条 / 共 %2 条</translation>
    </message>
    <message>
        <location line="+13"/>
        <source>Invalid pattern</source>
        <translation>无效的匹配模式</translation>
    </message>
</context>
<context>
    <name>DA::DADialogGotoCell</name>
    <message>
        <location filename="../DAGui/Table/Dialogs/DADialogGotoCell.cpp" line="+36"/>
        <source>Go To</source>
        <translation>定位</translation>
    </message>
    <message>
        <location line="+11"/>
        <source>Row number:</source>
        <translation>行号：</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Index label:</source>
        <translation>索引标签：</translation>
    </message>
    <message>
        <location line="+9"/>
        <source>Column:</source>
        <translation>列：</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Keep hidden columns hidden</source>
        <translation>保持隐藏列隐藏</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>First row</source>
        <translation>首行</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Last row</source>
        <translation>尾行</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>First column</source>
        <translation>首列</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Last column</source>
        <translation>尾列</translation>
    </message>
    <message>
        <location line="+35"/>
        <source>1 - %1</source>
        <translation>1 - %1</translation>
    </message>
</context>
<context>
    <name>DA::DADialogGroupBy</name>
    <message>
        <location filename="../DAGui/Table/Dialogs/DADialogGroupBy.cpp" line="+28"/>
        <source>Group By</source>
        <translation>分组聚合</translation>
    </message>
    <message>
        <location line="+18"/>
        <source>Group keys (multi-select)</source>
        <translation>分组键（多选）</translation>
    </message>
    <message>
        <location line="+11"/>
        <source>Aggregate columns (multi-select)</source>
        <translation>聚合列（多选）</translation>
    </message>
    <message>
        <location line="+11"/>
        <source>Aggregations (column / function)</source>
        <translation>聚合设置（列 / 函数）</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Column</source>
        <translation>列</translation>
    </message>
    <message>
        <location line="+0"/>
        <source>Function</source>
        <translation>函数</translation>
    </message>
    <message>
        <location line="+13"/>
        <source>Preview (first %1 rows)</source>
        <translation>预览（前 %1 行）</translation>
    </message>
    <message>
        <location line="+11"/>
        <source>OK</source>
        <translation>确定</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Cancel</source>
        <translation>取消</translation>
    </message>
    <message>
        <location line="+97"/>
        <source>No data</source>
        <translation>无数据</translation>
    </message>
    <message>
        <location line="+11"/>
        <source>Please select at least one group key</source>
        <translation>请至少选择一个分组键</translation>
    </message>
    <message>
        <location line="+14"/>
        <source>Please select at least one aggregation column</source>
        <translation>请至少选择一个聚合列</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>Aggregation failed: %1</source>
        <translation>聚合失败：%1</translation>
    </message>
    <message>
        <location line="+18"/>
        <source>OK — %1 group(s) (result rows)</source>
        <translation>通过 — 共 %1 组（结果行数）</translation>
    </message>
</context>
<context>
    <name>DA::DADialogManageColumns</name>
    <message>
        <location filename="../DAGui/Table/Dialogs/DADialogManageColumns.cpp" line="+207"/>
        <source>Manage Columns</source>
        <translation>列管理</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>Search...</source>
        <translation>搜索</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Rows are listed in column order. Drag a row number on the left or use Move Up/Down to reorder columns.</source>
        <translation>行序即列序，拖动左侧行号或使用上移/下移调整列顺序</translation>
    </message>
    <message>
        <location line="+34"/>
        <source>Drag a row number to reorder columns</source>
        <translation>拖动行号调整列顺序</translation>
    </message>
    <message>
        <location line="-25"/>
        <source>Column</source>
        <translation>列</translation>
    </message>
    <message>
        <location line="+1"/>
        <location line="+6"/>
        <source>Hidden</source>
        <translation>隐藏</translation>
    </message>
    <message>
        <location line="-5"/>
        <location line="+8"/>
        <source>Frozen</source>
        <translation>冻结</translation>
    </message>
    <message>
        <location line="+32"/>
        <source>Move Up</source>
        <translation>上移</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Move the selected column forward</source>
        <translation>把选中列向前移动</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Move Down</source>
        <translation>下移</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Move the selected column backward</source>
        <translation>把选中列向后移动</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Show All</source>
        <translation>显示全部</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Unhide all columns</source>
        <translation>取消所有列的隐藏</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Unfreeze All</source>
        <translation>取消全部冻结</translation>
    </message>
    <message>
        <location line="+245"/>
        <source>Column name cannot be empty</source>
        <translation>列名不能为空</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>Column name &quot;%1&quot; already exists, please use another name</source>
        <translation>列名&quot;%1&quot;已存在，请使用其他名称</translation>
    </message>
    <message>
        <location line="-251"/>
        <source>Remove column freezing</source>
        <translation>取消所有列的冻结</translation>
    </message>
</context>
<context>
    <name>DA::DADialogMergeColumns</name>
    <message>
        <location filename="../DAGui/Table/Dialogs/DADialogMergeColumns.cpp" line="+33"/>
        <source>Merge Columns</source>
        <translation>合并列</translation>
    </message>
    <message>
        <location line="+18"/>
        <source>Merge order (top to bottom)</source>
        <translation>合并顺序（自上而下）</translation>
    </message>
    <message>
        <location line="+29"/>
        <source>can be empty</source>
        <translation>可为空</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Separator:</source>
        <translation>分隔符：</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Skip missing values (no extra separator)</source>
        <translation>跳过空值（不留多余分隔符）</translation>
    </message>
    <message>
        <location line="+13"/>
        <source>Result column name:</source>
        <translation>结果列名：</translation>
    </message>
    <message>
        <location line="+9"/>
        <source>Preview (first %1 rows)</source>
        <translation>预览（前 %1 行）</translation>
    </message>
    <message>
        <location line="+11"/>
        <source>OK</source>
        <translation>确定</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Cancel</source>
        <translation>取消</translation>
    </message>
    <message>
        <location line="+92"/>
        <source>No data</source>
        <translation>无数据</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Merge requires at least 2 columns</source>
        <translation>合并至少需要 2 列</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Result column name must not be empty</source>
        <translation>结果列名不能为空</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Column &quot;%1&quot; already exists, please use another result name</source>
        <translation>列“%1”已存在，请更换结果列名</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>Failed to build preview sample</source>
        <translation>预览样本构建失败</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Merge failed: %1</source>
        <translation>合并失败：%1</translation>
    </message>
    <message>
        <location line="+16"/>
        <source>OK — merged into &quot;%1&quot; at column %2</source>
        <translation>通过 — 合并为“%1”，位于第 %2 列</translation>
    </message>
</context>
<context>
    <name>DA::DADialogReshape</name>
    <message>
        <location filename="../DAGui/Table/Dialogs/DADialogReshape.cpp" line="+36"/>
        <source>Reshape</source>
        <translation>形状变换</translation>
    </message>
    <message>
        <location line="+120"/>
        <source>Unpivot / Melt</source>
        <translation>宽转长（melt）</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Transpose</source>
        <translation>转置</translation>
    </message>
    <message>
        <location line="-100"/>
        <source>Mode</source>
        <translation>模式</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Transpose (rows become columns)</source>
        <translation>转置（行列互换）</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Unpivot / Melt (wide to long)</source>
        <translation>宽转长（melt）</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>ID columns (keep, multi-select)</source>
        <translation>保留列（id_vars，多选）</translation>
    </message>
    <message>
        <location line="+11"/>
        <source>Value columns (unpivot; none = all others)</source>
        <translation>展开列（value_vars；不选=其余全部列）</translation>
    </message>
    <message>
        <location line="+14"/>
        <source>Variable column name:</source>
        <translation>变量名列名：</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Value column name:</source>
        <translation>值列名：</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Replace current table in place (default: create a new dataset)</source>
        <translation>就地替换当前表（默认：产出新数据集）</translation>
    </message>
    <message>
        <location line="+11"/>
        <source>Preview (first %1 rows of a sample)</source>
        <translation>预览（样本前 %1 行）</translation>
    </message>
    <message>
        <location line="+11"/>
        <source>OK</source>
        <translation>确定</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Cancel</source>
        <translation>取消</translation>
    </message>
    <message>
        <location line="+146"/>
        <source>No data</source>
        <translation>无数据</translation>
    </message>
    <message>
        <location line="+11"/>
        <source>Failed to build preview sample</source>
        <translation>预览样本构建失败</translation>
    </message>
    <message>
        <location line="+9"/>
        <source>Column &quot;%1&quot; is in both ID and value columns</source>
        <translation>列“%1”同时出现在保留列与展开列</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>No column left to unpivot (all columns are kept as ID)</source>
        <translation>没有可展开的列（全部列都被设为保留列）</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Variable/value column names must not be empty</source>
        <translation>变量名/值列名不能为空</translation>
    </message>
    <message>
        <location line="+9"/>
        <source>Reshape failed: %1</source>
        <translation>形状变换失败：%1</translation>
    </message>
    <message>
        <location line="+21"/>
        <source> — exceeds the %1-row guard, confirmation required on OK</source>
        <translation> — 超过 %1 行守卫，点确定时需确认</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>OK — estimated output rows: %1 (rows %2 x unpivoted columns %3)%4</source>
        <translation>通过 — 预估输出行数：%1（%2 行 × %3 展开列）%4</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>OK — result will have %1 row(s) (original columns) and one column per original row plus the &quot;index&quot; name column</source>
        <translation>通过 — 结果将有 %1 行（原列数），列为原行索引 + “index” 命名列</translation>
    </message>
    <message>
        <location line="+17"/>
        <source>Melt Scale Guard</source>
        <translation>melt 规模守卫</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>The melt operation is estimated to produce %1 rows (limit %2), which may consume a large amount of memory. Force continue?</source>
        <translation>melt 预估产出 %1 行（上限 %2），可能占用大量内存。强制继续？</translation>
    </message>
</context>
<context>
    <name>DA::DADialogSplitColumn</name>
    <message>
        <location filename="../DAGui/Table/Dialogs/DADialogSplitColumn.cpp" line="+35"/>
        <source>Split Column</source>
        <translation>分列</translation>
    </message>
    <message>
        <location line="+20"/>
        <source>Source column: %1</source>
        <translation>源列：%1</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Split Mode</source>
        <translation>分隔模式</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Delimiter (single char or string)</source>
        <translation>分隔符（单字符/字符串）</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Regular expression (capture groups)</source>
        <translation>正则（捕获组）</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Fixed widths</source>
        <translation>固定宽度</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>comma separated, e.g. 3,5,8</source>
        <translation>逗号分隔，如 3,5,8</translation>
    </message>
    <message>
        <location line="+14"/>
        <source>Max columns:</source>
        <translation>最大列数：</translation>
    </message>
    <message>
        <location line="-1"/>
        <source>Unlimited</source>
        <translation>不限</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Discard extra parts</source>
        <translation>丢弃超出部分</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Keep remainder in last column</source>
        <translation>剩余并入最后一列（保留原文）</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Report error</source>
        <translation>报错</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Overflow policy:</source>
        <translation>溢出策略：</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Try to parse result columns as numeric</source>
        <translation>结果列尝试数值解析</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>comma separated result column names</source>
        <translation>逗号分隔的结果列名</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Result names:</source>
        <translation>结果列名：</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>Preview (first %1 rows)</source>
        <translation>预览（前 %1 行）</translation>
    </message>
    <message>
        <location line="+11"/>
        <source>OK</source>
        <translation>确定</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Cancel</source>
        <translation>取消</translation>
    </message>
    <message>
        <location line="+92"/>
        <source>Delimiter must not be empty</source>
        <translation>分隔符不能为空</translation>
    </message>
    <message>
        <location line="+9"/>
        <source>Regular expression must not be empty</source>
        <translation>正则不能为空</translation>
    </message>
    <message>
        <location line="+12"/>
        <source>Widths must be comma separated positive integers</source>
        <translation>宽度必须是逗号分隔的正整数</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>Widths must not be empty</source>
        <translation>宽度列表不能为空</translation>
    </message>
    <message>
        <location line="+18"/>
        <source>No data</source>
        <translation>无数据</translation>
    </message>
    <message>
        <location line="+13"/>
        <source>Failed to build preview sample</source>
        <translation>预览样本构建失败</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Split failed: %1</source>
        <translation>分列失败：%1</translation>
    </message>
    <message>
        <location line="+9"/>
        <source>Auto name &quot;%1&quot; conflicts with an existing column, please rename the result columns</source>
        <translation>自动列名“%1”与现有列重名，请修改结果列名</translation>
    </message>
    <message>
        <location line="+15"/>
        <source>Result name count (%1) does not match the split column count (%2)</source>
        <translation>结果列名个数（%1）与分列数（%2）不一致</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>Result column name must not be empty</source>
        <translation>结果列名不能为空</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Duplicate result column name &quot;%1&quot;</source>
        <translation>结果列名“%1”重复</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Result column name &quot;%1&quot; already exists in the table</source>
        <translation>结果列名“%1”与现有列重名</translation>
    </message>
    <message>
        <location line="+32"/>
        <source>OK — split into %1 column(s)</source>
        <translation>通过 — 拆分为 %1 列</translation>
    </message>
</context>
<context>
    <name>DA::DADialogTableDisplayFormat</name>
    <message>
        <location filename="../DAGui/Table/Dialogs/DADialogTableDisplayFormat.cpp" line="+101"/>
        <source>Format Cells</source>
        <translation>设置单元格格式</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Preview</source>
        <translation>预览</translation>
    </message>
    <message>
        <location line="+12"/>
        <source>Category</source>
        <translation>类别</translation>
    </message>
    <message>
        <location line="+12"/>
        <source>Options</source>
        <translation>选项</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>No options (default display)</source>
        <translation>无选项（默认显示）</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>Decimal places:</source>
        <translation>小数位数：</translation>
    </message>
    <message>
        <location line="+9"/>
        <source>(custom)</source>
        <translation>(自定义)</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Preset:</source>
        <translation>预设：</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Pattern:</source>
        <translation>格式串：</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>Seconds since epoch</source>
        <translation>自纪元起的秒数</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Milliseconds since epoch</source>
        <translation>自纪元起的毫秒数</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>Display as plain text</source>
        <translation>按纯文本显示</translation>
    </message>
</context>
<context>
    <name>DA::DADialogValidationReport</name>
    <message>
        <location filename="../DAGui/Table/Dialogs/DADialogValidationReport.cpp" line="+35"/>
        <location line="+116"/>
        <source>Validation Report</source>
        <translation>数据校验报告</translation>
    </message>
    <message>
        <location line="-104"/>
        <source>Export...</source>
        <translation>导出...</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Clear Highlights</source>
        <translation>清除高亮</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Close</source>
        <translation>关闭</translation>
    </message>
    <message>
        <location line="+30"/>
        <source>  [column missing]</source>
        <translation>[列不存在]</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>  —  %1 violation(s)</source>
        <translation>—  %1 处违规</translation>
    </message>
    <message>
        <location line="+2"/>
        <source> (showing first %1)</source>
        <translation>（显示前 %1 条）</translation>
    </message>
    <message>
        <location line="+27"/>
        <location line="+40"/>
        <source>Evaluated %1 rule(s), found %2 violation(s), took %3 ms</source>
        <translation>校验 %1 条规则，发现 %2 处违规，耗时 %3 毫秒</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Error</source>
        <translation>错误</translation>
    </message>
    <message>
        <location line="+0"/>
        <source>Warning</source>
        <translation>警告</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Column missing (rule skipped)</source>
        <translation>列不存在（规则被跳过）</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>%1 violation(s)</source>
        <translation>%1 处违规</translation>
    </message>
    <message>
        <location line="+17"/>
        <source>Export Validation Report</source>
        <translation>导出校验报告</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>HTML (*.html);;PDF (*.pdf);;Word (*.docx)</source>
        <translation>HTML (*.html);;PDF (*.pdf);;Word (*.docx)</translation>
    </message>
    <message>
        <location line="+16"/>
        <location line="+7"/>
        <source>Export failed: %1</source>
        <translation>导出失败：%1</translation>
    </message>
</context>
<context>
    <name>DA::DADialogValidationRules</name>
    <message>
        <location filename="../DAGui/Table/Dialogs/DADialogValidationRules.cpp" line="+60"/>
        <source>Validation Rules</source>
        <translation>数据校验规则</translation>
    </message>
    <message>
        <location line="+9"/>
        <source>Add</source>
        <translation>添加</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Remove</source>
        <translation>删除</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Up</source>
        <translation>上移</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Down</source>
        <translation>下移</translation>
    </message>
    <message>
        <location line="+21"/>
        <location line="+166"/>
        <source>%1 (occurrence %2)</source>
        <translation>%1（第 %2 个同名列）</translation>
    </message>
    <message>
        <location line="-160"/>
        <location line="+138"/>
        <source>Numeric range</source>
        <translation>数值区间</translation>
    </message>
    <message>
        <location line="-137"/>
        <location line="+140"/>
        <source>Date range</source>
        <translation>日期区间</translation>
    </message>
    <message>
        <location line="-139"/>
        <location line="+142"/>
        <source>Allowed values (enum)</source>
        <translation>枚举集合</translation>
    </message>
    <message>
        <location line="-141"/>
        <location line="+144"/>
        <source>Not empty</source>
        <translation>非空</translation>
    </message>
    <message>
        <location line="-143"/>
        <location line="+146"/>
        <source>Unique</source>
        <translation>唯一</translation>
    </message>
    <message>
        <location line="-145"/>
        <location line="+148"/>
        <source>Regex (full match)</source>
        <translation>正则（整格匹配）</translation>
    </message>
    <message>
        <location line="-145"/>
        <location line="+149"/>
        <source>Error</source>
        <translation>错误</translation>
    </message>
    <message>
        <location line="-148"/>
        <location line="+147"/>
        <source>Warning</source>
        <translation>警告</translation>
    </message>
    <message>
        <location line="-146"/>
        <source>Enabled</source>
        <translation>启用</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Display name in report (optional)</source>
        <translation>报告显示名（可选）</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Column</source>
        <translation>列</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Type</source>
        <translation>类型</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Level</source>
        <translation>级别</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Name</source>
        <translation>名称</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>Empty = no lower bound</source>
        <translation>留空 = 不限下界</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Empty = no upper bound</source>
        <translation>留空 = 不限上界</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Minimum</source>
        <translation>下界</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Maximum</source>
        <translation>上界</translation>
    </message>
    <message>
        <location line="+11"/>
        <source>From</source>
        <translation>起始</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>To</source>
        <translation>截止</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>One allowed value per line</source>
        <translation>每行一个允许值</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Allow other values when editing (dropdown)</source>
        <translation>编辑时允许其他值（下拉）</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>No parameters</source>
        <translation>无参数</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>Full-match pattern, e.g. [A-Z]{3}\d+</source>
        <translation>整格匹配正则，如 [A-Z]{3}\d+</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Pattern</source>
        <translation>正则</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Parameters</source>
        <translation>参数</translation>
    </message>
    <message>
        <location line="+98"/>
        <source> (disabled)</source>
        <translation>（已停用）</translation>
    </message>
    <message>
        <location line="+192"/>
        <source>Minimum is not a valid number</source>
        <translation>下界不是有效数值</translation>
    </message>
    <message>
        <location line="+9"/>
        <source>Maximum is not a valid number</source>
        <translation>上界不是有效数值</translation>
    </message>
    <message>
        <location line="+13"/>
        <source>From-date is invalid (use yyyy-MM-dd)</source>
        <translation>起始日期无效（用 yyyy-MM-dd）</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>To-date is invalid (use yyyy-MM-dd)</source>
        <translation>截止日期无效（用 yyyy-MM-dd）</translation>
    </message>
    <message>
        <location line="+18"/>
        <source>Rule parameters are incomplete (both bounds empty / no allowed values / empty pattern)</source>
        <translation>规则参数不完整（上下界全空/无允许值/正则为空）</translation>
    </message>
    <message>
        <location line="+88"/>
        <source>Invalid rule parameters</source>
        <translation>规则参数无效</translation>
    </message>
</context>
<context>
    <name>DA::DAExportToPngSettingDialog</name>
    <message>
        <location filename="../APP/Dialog/DAExportToPngSettingDialog.cpp" line="+60"/>
        <source>Images</source>
        <translation>图片</translation>
    </message>
</context>
<context>
    <name>DA::DAFigureDockWidgetTab</name>
    <message>
        <location filename="../DAGui/Chart/DAFigureDockWidgetTab.cpp" line="+44"/>
        <location line="+8"/>
        <source>Rename Figure</source>
        <translation>重命名绘图</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Figure name:</source>
        <translation>绘图名称：</translation>
    </message>
</context>
<context>
    <name>DA::DAFigureTreeModel</name>
    <message>
        <location filename="../DAFigure/Models/DAFigureTreeModel.cpp" line="+184"/>
        <source>element</source>
        <translation>绘图元素</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>visible</source>
        <translation>可见性</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>property</source>
        <translation>属性</translation>
    </message>
    <message>
        <location line="+49"/>
        <source>chart</source>
        <translation>绘图</translation>
    </message>
    <message>
        <location line="+63"/>
        <location line="+730"/>
        <source>Axis</source>
        <translation>坐标轴</translation>
    </message>
    <message>
        <location line="-705"/>
        <location line="+745"/>
        <source>plot item</source>
        <translation>图元</translation>
    </message>
    <message>
        <location line="-97"/>
        <source>3D Chart</source>
        <translation>3D绘图</translation>
    </message>
    <message>
        <location line="+75"/>
        <source>Axis %1</source>
        <translation>%1轴</translation>
    </message>
    <message>
        <location line="+211"/>
        <source>3D Item</source>
        <translation>3D图元</translation>
    </message>
</context>
<context>
    <name>DA::DAFigureWidget</name>
    <message>
        <location filename="../DAFigure/DAFigureWidget.cpp" line="+236"/>
        <source>Unexpected plotting operation: a chart that does not belong to the DAChartWidget type was added to the figure</source>
        <translation>意外的绘图操作：不属于 DAChartWidget 类型的图表被添加到了 figure 中</translation>
    </message>
    <message>
        <location line="+1735"/>
        <source>PNG Image (*.png);;SVG Image (*.svg);;PDF Document (*.pdf)</source>
        <translation>PNG 图片 (*.png);;SVG 图片 (*.svg);;PDF 文档 (*.pdf)</translation>
    </message>
    <message>
        <location line="+67"/>
        <source>Unsupported chart editor type: %1</source>
        <translation>不支持的图表编辑器类型：%1</translation>
    </message>
    <message>
        <location line="+1093"/>
        <source>add data probes</source>
        <translation>添加数据探针</translation>
    </message>
</context>
<context>
    <name>DA::DAFigureWidgetSettingPanel</name>
    <message>
        <location filename="../DAGui/Chart/Setting/DAFigureWidgetSettingPanel.cpp" line="+141"/>
        <source>Exit Grid</source>
        <translation>退出网格</translation>
    </message>
    <message>
        <location line="+1"/>
        <location line="+61"/>
        <source>Enable Grid</source>
        <translation>启用网格</translation>
    </message>
    <message>
        <location line="-25"/>
        <source>Size</source>
        <translation>尺寸</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Min Width</source>
        <translation>最小宽度</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Min Height</source>
        <translation>最小高度</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Max Width</source>
        <translation>最大宽度</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Max Height</source>
        <translation>最大高度</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Background</source>
        <translation>背景</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Background Brush</source>
        <translation>背景画刷</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Grid Layout</source>
        <translation>网格布局</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Enable the retained grid layout: sub charts follow the row/column tracks. Existing sub charts are placed into the cells in reading order.</source>
        <translation>启用保留式网格布局：子图按行列轨道排布，已有子图按阅读顺序放进单元格</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>State</source>
        <translation>状态</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Rows</source>
        <translation>行数</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Columns</source>
        <translation>列数</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Equal Tracks</source>
        <translation>等分轨道</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Reset the row/column ratios to equal tracks</source>
        <translation>把行/列比例恢复为等分</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Tracks</source>
        <translation>轨道比例</translation>
    </message>
    <message>
        <location line="+83"/>
        <source>Failed to leave the grid layout</source>
        <translation>退出网格布局失败</translation>
    </message>
    <message>
        <location line="+12"/>
        <source>Failed to enable the grid layout</source>
        <translation>启用网格布局失败</translation>
    </message>
    <message>
        <location line="+34"/>
        <source>Failed to equalize the grid tracks</source>
        <translation>网格轨道等分失败</translation>
    </message>
    <message>
        <location line="+59"/>
        <source>%1 sub charts do not fit the %2 x %3 grid and stay in the free layout</source>
        <translation>%1 个子图放不进 %2 x %3 网格，保持自由布局</translation>
    </message>
</context>
<context>
    <name>DA::DAGraphicsTextItem</name>
    <message>
        <location filename="../DAGraphicsView/DAGraphicsTextItem.cpp" line="+48"/>
        <location line="+11"/>
        <source>Text</source>
        <translation>文本</translation>
    </message>
</context>
<context>
    <name>DA::DAItemListEditWidget</name>
    <message>
        <location filename="../3rdparty/DAWidgets/src/DAItemListEditWidget.cpp" line="+74"/>
        <source>Add</source>
        <translation>添加</translation>
    </message>
    <message>
        <location line="+1"/>
        <location line="+1"/>
        <source>Remove All</source>
        <translation>移除所有</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Remove all selected items?</source>
        <translation>确定移除所有已选条目吗？</translation>
    </message>
    <message>
        <location line="+19"/>
        <source>Up</source>
        <translation>上移</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Down</source>
        <translation>下移</translation>
    </message>
    <message>
        <location line="+33"/>
        <source>Remove</source>
        <translation>删除</translation>
    </message>
    <message>
        <location line="+98"/>
        <source>No available items</source>
        <translation>无可用条目</translation>
    </message>
</context>
<context>
    <name>DA::DAItemListPickDialog</name>
    <message>
        <location filename="../3rdparty/DAWidgets/src/DAItemListPickDialog.cpp" line="+26"/>
        <source>Select Items</source>
        <translation>选择条目</translation>
    </message>
</context>
<context>
    <name>DA::DALayoutManagerDialog</name>
    <message>
        <location filename="../APP/Dialog/DALayoutManagerDialog.cpp" line="+24"/>
        <source>Layout Manager</source>
        <translation>布局管理</translation>
    </message>
    <message>
        <location line="+21"/>
        <source>Double-click a scheme to apply it</source>
        <translation>双击方案可直接应用</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Save Current</source>
        <translation>保存当前布局</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Apply Selected</source>
        <translation>应用选中布局</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Delete Selected</source>
        <translation>删除选中布局</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Reset Default</source>
        <translation>恢复默认布局</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Save the current window layout as a named scheme</source>
        <translation>把当前窗口布局保存为命名方案</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Apply the selected layout scheme</source>
        <translation>应用选中的布局方案</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Delete the selected custom layout scheme (presets cannot be deleted)</source>
        <translation>删除选中的自定义布局方案（预置方案不可删除）</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Restore the default window layout</source>
        <translation>恢复默认窗口布局</translation>
    </message>
    <message>
        <location line="+13"/>
        <source>Close</source>
        <translation>关闭</translation>
    </message>
    <message>
        <location line="+26"/>
        <source>Default</source>
        <translation>默认布局</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Focus Analysis</source>
        <translation>专注分析</translation>
    </message>
    <message>
        <location line="+41"/>
        <source>Save Layout</source>
        <translation>保存布局方案</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Layout scheme name:</source>
        <translation>布局方案名称：</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>Cannot overwrite preset layout schemes, please use another name</source>
        <translation>不能覆盖预置布局方案，请换一个名称</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Layout scheme &apos;%1&apos; saved</source>
        <translation>布局方案&quot;%1&quot;已保存</translation>
    </message>
    <message>
        <location line="+33"/>
        <source>Remove Layout</source>
        <translation>删除布局方案</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Remove layout scheme &apos;%1&apos;?</source>
        <translation>确定删除布局方案&quot;%1&quot;吗？</translation>
    </message>
    <message>
        <location line="+21"/>
        <source>Reset Layout</source>
        <translation>恢复默认布局</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>This will restore the default window layout. Continue?</source>
        <translation>将恢复默认窗口布局，是否继续？</translation>
    </message>
    <message>
        <location line="-15"/>
        <source>Layout scheme &apos;%1&apos; removed</source>
        <translation>布局方案&quot;%1&quot;已删除</translation>
    </message>
</context>
<context>
    <name>DA::DAMarkdownView</name>
    <message>
        <location filename="../DAGui/Common/MarkdownView/DAMarkdownView.cpp" line="+325"/>
        <source>Copy</source>
        <translation>复制</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>Select All</source>
        <translation>全选</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>View Markdown Source</source>
        <translation>查看 Markdown 源码</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Save Markdown As...</source>
        <translation>保存 Markdown 为...</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Export as HTML...</source>
        <translation>导出为 HTML...</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Export as PDF...</source>
        <translation>导出为 PDF...</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Export as Word Document...</source>
        <translation>导出为 Word 文档...</translation>
    </message>
    <message>
        <location line="+9"/>
        <source>Reload</source>
        <translation>重新加载</translation>
    </message>
    <message>
        <location line="+38"/>
        <source>Markdown Source</source>
        <translation>Markdown 源码</translation>
    </message>
    <message>
        <location line="+29"/>
        <source>Save Markdown</source>
        <translation>保存 Markdown</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Markdown Files (*.md);;Text Files (*.txt);;All Files (*)</source>
        <translation>Markdown 文件 (*.md);;文本文件 (*.txt);;所有文件 (*)</translation>
    </message>
    <message>
        <location line="+6"/>
        <location line="+5"/>
        <source>Failed to save markdown: %1</source>
        <translation>保存 Markdown 失败：%1</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Markdown saved to %1</source>
        <translation>Markdown 已保存到 %1</translation>
    </message>
    <message>
        <location line="+20"/>
        <source>HTML Files (*.html);;All Files (*)</source>
        <translation>HTML 文件 (*.html);;所有文件 (*)</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>PDF Files (*.pdf);;All Files (*)</source>
        <translation>PDF 文件 (*.pdf);;所有文件 (*)</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Word Documents (*.docx);;All Files (*)</source>
        <translation>Word 文档 (*.docx);;所有文件 (*)</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>Export Markdown</source>
        <translation>导出 Markdown</translation>
    </message>
    <message>
        <location line="+15"/>
        <source>Markdown exported to %1</source>
        <translation>Markdown 已导出到 %1</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Failed to export markdown: %1</source>
        <translation>导出 Markdown 失败：%1</translation>
    </message>
</context>
<context>
    <name>DA::DAMessageLogViewWidget</name>
    <message>
        <location filename="../DAGui/Common/DAMessageLogViewWidget.cpp" line="+293"/>
        <source>Info</source>
        <translation>信息</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Show Info Message</source>
        <translation>显示信息消息</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Warning</source>
        <translation>警告</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Show Warning Message</source>
        <translation>显示警告消息</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Critical</source>
        <translation>严重</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Show Critical Message</source>
        <translation>显示严重消息</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Clear</source>
        <translation>清除</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Clear All Messages</source>
        <translation>清空所有消息</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Copy</source>
        <translation>复制</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Copy Selected Message</source>
        <translation>复制选中消息</translation>
    </message>
</context>
<context>
    <name>DA::DAMessageLogsModel</name>
    <message>
        <location filename="../DAGui/Common/DAMessageLogsModel.cpp" line="+66"/>
        <source>date time</source>
        <translation>日期时间</translation>
    </message>
    <message>
        <location line="+2"/>
        <location line="+5"/>
        <source>message</source>
        <translation>消息</translation>
    </message>
</context>
<context>
    <name>DA::DAModelEditDialog</name>
    <message>
        <location filename="../APP/Dialog/DAModelEditDialog.cpp" line="+38"/>
        <source>Model</source>
        <translation>模型</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>model id, e.g. gpt-4o</source>
        <translation>模型 id，如 gpt-4o</translation>
    </message>
    <message>
        <location line="+4"/>
        <location line="+5"/>
        <source> tokens</source>
        <translation> Token</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Model Id</source>
        <translation>模型 id</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Context Window</source>
        <translation>上下文窗口</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Max Output Tokens</source>
        <translation>最大输出 Token 数</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>OK</source>
        <translation>确定</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Cancel</source>
        <translation>取消</translation>
    </message>
</context>
<context>
    <name>DA::DAModelFetchDialog</name>
    <message>
        <location filename="../APP/Dialog/DAModelFetchDialog.cpp" line="+34"/>
        <source>Available Models</source>
        <translation>可用模型</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Select models to add:</source>
        <translation>选择要添加的模型：</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>OK</source>
        <translation>确定</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Cancel</source>
        <translation>取消</translation>
    </message>
</context>
<context>
    <name>DA::DANoDataGuideWidget</name>
    <message>
        <location filename="../DAGui/Common/DANoDataGuideWidget.cpp" line="+131"/>
        <source>No data loaded</source>
        <translation>尚未载入数据</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Open an existing project or import data, then create a chart to start plotting.</source>
        <translation>打开已有工程或导入数据，然后新建绘图开始绘图。</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Open an existing project or import data to start working with data.</source>
        <translation>打开已有工程或导入数据，开始处理数据。</translation>
    </message>
    <message>
        <location line="+27"/>
        <source>Open Existing Project</source>
        <translation>打开已有工程</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Import Data</source>
        <translation>导入数据</translation>
    </message>
    <message>
        <location line="-49"/>
        <source>No figure created</source>
        <translation>尚未创建绘图</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Data is ready. Click Add Figure to start plotting.</source>
        <translation>数据已就绪，点击「添加绘图」新建绘图。</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>No data table open</source>
        <translation>尚未打开数据表</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Double-click data in the Data Manager to open its table.</source>
        <translation>双击数据管理区的数据来打开数据表。</translation>
    </message>
    <message>
        <location line="+42"/>
        <source>Add Figure</source>
        <translation>添加绘图</translation>
    </message>
</context>
<context>
    <name>DA::DANodeItemSettingWidget</name>
    <message>
        <location filename="../DAGui/Workflow/NodeSetting/DANodeItemSettingWidget.cpp" line="+84"/>
        <source>Size</source>
        <translation>尺寸</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Width</source>
        <translation>宽度</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Height</source>
        <translation>高度</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Lock aspect ratio</source>
        <translation>锁定纵横比</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Rotation</source>
        <translation>旋转</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Position</source>
        <translation>位置</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Properties</source>
        <translation>属性</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Movable</source>
        <translation>可移动</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Resizable</source>
        <translation>可缩放</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Tooltip</source>
        <translation>提示</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Link point position</source>
        <translation>连接点位置</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Direction</source>
        <translation>方向</translation>
    </message>
    <message>
        <location line="+25"/>
        <source>Input direction</source>
        <translation>输入方向</translation>
    </message>
    <message>
        <location line="+34"/>
        <source>Output direction</source>
        <translation>输出方向</translation>
    </message>
</context>
<context>
    <name>DA::DANodeLinkItemSettingWidget</name>
    <message>
        <location filename="../DAGui/Workflow/NodeSetting/DANodeLinkItemSettingWidget.cpp" line="+33"/>
        <source>pen</source>
        <translation>画笔</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>link style</source>
        <translation>连线样式</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Knuckle</source>
        <translation>折线</translation>
    </message>
    <message>
        <location line="+0"/>
        <source>Straight</source>
        <translation>直线</translation>
    </message>
    <message>
        <location line="+0"/>
        <source>Bezier</source>
        <translation>贝塞尔</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>end point size</source>
        <translation>端点大小</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>front style</source>
        <translation>前端点样式</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>end style</source>
        <translation>后端点样式</translation>
    </message>
    <message>
        <location line="+135"/>
        <source>None</source>
        <translation>无</translation>
    </message>
</context>
<context>
    <name>DA::DANodeParamSettingPanel</name>
    <message>
        <location filename="../DAGui/Workflow/NodeSetting/DANodeParamSettingPanel.cpp" line="+42"/>
        <source>No configurable parameters</source>
        <translation>无可配置参数</translation>
    </message>
</context>
<context>
    <name>DA::DANodeParamSettingPanelWidget</name>
    <message>
        <location filename="../DAGui/Workflow/NodeSetting/DANodeParamSettingPanelWidget.cpp" line="+47"/>
        <source>No node selected</source>
        <translation>未选中节点</translation>
    </message>
</context>
<context>
    <name>DA::DANodeSettingWidget</name>
    <message>
        <location filename="../DAGui/Workflow/NodeSetting/DANodeSettingWidget.cpp" line="+126"/>
        <source>Metadata</source>
        <translation>元数据</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Prototype</source>
        <translation>原型</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Group</source>
        <translation>分组</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Name</source>
        <translation>名称</translation>
    </message>
</context>
<context>
    <name>DA::DANodeTreeWidget</name>
    <message>
        <location filename="../DAGui/Workflow/DANodeTreeWidget.cpp" line="+180"/>
        <source>Favorite</source>
        <translation>收藏</translation>
    </message>
</context>
<context>
    <name>DA::DAPaperAgentPlugin</name>
    <message>
        <location filename="../../plugins/DAPaperAgent/DAPaperAgentPlugin.h" line="+32"/>
        <source>Built-in paper writing agent with literature search tools</source>
        <translation>内置论文撰写 Agent（附文献检索工具）</translation>
    </message>
</context>
<context>
    <name>DA::DAPeakDockWidget</name>
    <message>
        <location filename="../../plugins/DASignalAnalysis/Page/DAPeakDockWidget.cpp" line="+224"/>
        <source>Rank %1</source>
        <translation>第 %1 名</translation>
    </message>
    <message>
        <location line="+22"/>
        <source>Time (s)</source>
        <translation>时间（秒）</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Frequency (Hz)</source>
        <translation>频率（赫兹）</translation>
    </message>
    <message>
        <location line="+48"/>
        <source>Send to Table</source>
        <translation>送到表格页</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>Export CSV</source>
        <translation>导出 CSV</translation>
    </message>
    <message>
        <location line="-8"/>
        <source>Add the peak table to the data manager; open it from the data manager</source>
        <translation>把峰值表加入数据管理器；可从数据管理器里打开查看</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Open the analysis parameter dialog</source>
        <translation>打开分析参数对话框</translation>
    </message>
    <message>
        <location line="-237"/>
        <location line="+226"/>
        <source>Open this window to compute the per-frame peak curves</source>
        <translation>打开本窗口后计算每帧前 N 峰值曲线</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>Settings...</source>
        <translation>参数设置...</translation>
    </message>
    <message>
        <location line="-22"/>
        <source>Local scan</source>
        <translation>局部扫描</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Peak curves cover only the visible time range or use a coarser frame step.</source>
        <translation>峰值曲线只覆盖可见时间范围，或使用了更粗的帧步进。</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Per-frame top N peaks: frequency over time (color = rank)</source>
        <translation>每帧前 N 名峰值：频率随时间变化（颜色 = 名次）</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Each color is one rank. Adjacent frames whose peak frequency jumps far apart are drawn as separate points instead of a connected line, so lines mean continuous peaks.</source>
        <translation>每种颜色是一个名次；相邻帧频率跳变过大时只画点不连线，因此连线表示连续的峰。</translation>
    </message>
</context>
<context>
    <name>DA::DAPeakMarkerDisplayDialog</name>
    <message>
        <location filename="../../plugins/DASignalAnalysis/Dialogs/DAPeakMarkerDisplayDialog.cpp" line="+166"/>
        <source>Preview: (no text)</source>
        <translation>预览：（不显示文本）</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Preview: %1</source>
        <translation>预览：%1</translation>
    </message>
    <message>
        <location line="+14"/>
        <source>Marker Display</source>
        <translation>标记显示</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Insert placeholders into the text shown above each peak marker. Placeholders: %1 = rank, %2 = frequency, %3 = amplitude.</source>
        <translation>把占位符插入峰值标记上方显示的文字。占位符：%1 = 排序号，%2 = 频率，%3 = 幅值。</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>Index</source>
        <translation>序号</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Insert the rank placeholder %1</source>
        <translation>插入排序号占位符 %1</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Frequency</source>
        <translation>频率</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Insert the frequency placeholder %1</source>
        <translation>插入频率占位符 %1</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Amplitude</source>
        <translation>幅值</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Insert the amplitude placeholder %1</source>
        <translation>插入幅值占位符 %1</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Template for the text above peak markers; leave it empty to hide the text</source>
        <translation>峰值标记上方文本的模板；留空则不显示文本</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Restore Default</source>
        <translation>恢复默认</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>OK</source>
        <translation>确定</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Cancel</source>
        <translation>取消</translation>
    </message>
</context>
<context>
    <name>DA::DAPeakTableModel</name>
    <message>
        <location filename="../../plugins/DASignalAnalysis/Analysis/DAPeakTableModel.cpp" line="+192"/>
        <source>No.</source>
        <translation>序号</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Frequency (Hz)</source>
        <translation>频率（赫兹）</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>Amplitude</source>
        <translation>幅值</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>Rel. peak (dB)</source>
        <translation>相对主峰（dB）</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Share (%)</source>
        <translation>占比（%）</translation>
    </message>
    <message>
        <location line="-12"/>
        <source>Amplitude (dB)</source>
        <translation>幅值（dB）</translation>
    </message>
    <message>
        <location line="-2"/>
        <source>RMS</source>
        <translation>均方根</translation>
    </message>
    <message>
        <location line="-6"/>
        <source>Time (s)</source>
        <translation>时间（秒）</translation>
    </message>
</context>
<context>
    <name>DA::DAPluginManager</name>
    <message>
        <location filename="../DAPluginSupport/DAPluginManager.cpp" line="+64"/>
        <source>The file .pluginignore exists, but failed to read due to the following reason: %1</source>
        <translation>.pluginignore文件存在，但由于以下原因读取失败：%1</translation>
    </message>
    <message>
        <location line="+17"/>
        <source>Will ignore plugin:</source>
        <translation>将忽略以下插件</translation>
    </message>
    <message>
        <location line="+9"/>
        <source>No plugins ignore files, a %1 file will be automatically generated</source>
        <translation>缺少插件忽略文件，将自动生成%1文件</translation>
    </message>
    <message>
        <location line="+47"/>
        <source>Failed to write plugin ignore file %1: %2</source>
        <translation>写入插件忽略文件%1失败：%2</translation>
    </message>
    <message>
        <location line="+97"/>
        <source>Plugins have already been loaded, skipping duplicate load.</source>
        <translation>插件已加载，跳过重复加载</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Plugin directory does not exist: %1</source>
        <translation>插件目录不存在：%1</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>No plugin files found in: %1</source>
        <translation>插件目录中未找到插件文件：%1</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>plugin directory is: %1</source>
        <translation>插件目录为：%1</translation>
    </message>
    <message>
        <location line="+12"/>
        <source>ignoring plugin %1</source>
        <translation>忽略插件 %1</translation>
    </message>
    <message>
        <location line="+5"/>
        <location line="+42"/>
        <source>ignoring invalid file: %1</source>
        <translation>忽略无效文件：%1</translation>
    </message>
    <message>
        <location line="-13"/>
        <source>%1 is not a valid plugin library file</source>
        <translation>%1不是有效的插件库文件</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>plugin %1 is already loaded</source>
        <translation>插件%1已加载</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>plugin %1 is disabled, remove it from the ignore list first</source>
        <translation>插件%1已被禁用，请先将其移出忽略列表</translation>
    </message>
    <message>
        <location line="+17"/>
        <source>plugin %1 loaded at runtime</source>
        <translation>插件%1已在运行期加载</translation>
    </message>
    <message>
        <location line="+131"/>
        <source>Plugin %1 has been finalized and deactivated, but its library could not be released; it will be fully released after restart</source>
        <translation>插件%1已清理并停用，但其库无法释放，将在重启后完全释放</translation>
    </message>
    <message>
        <location line="+21"/>
        <source>Plugin %1 refused to finalize, skip unload.</source>
        <translation>插件 %1 拒绝清理，跳过卸载</translation>
    </message>
    <message>
        <location line="+56"/>
        <source>Plugin Manager Info: is loaded=%1, plugin counts=%2</source>
        <translation>插件管理器信息：已加载=%1，插件数量=%2</translation>
    </message>
    <message>
        <location line="-91"/>
        <source>Plugin %1 refused to finalize, unload cancelled.</source>
        <translation>插件 %1 拒绝完成清理，卸载已取消</translation>
    </message>
    <message>
        <location line="-390"/>
        <source>Failed to create plugin directory: %1</source>
        <translation>创建插件目录失败：%1</translation>
    </message>
    <message>
        <location line="+224"/>
        <location line="+42"/>
        <source>cannot load plugin: %1</source>
        <translation>无法加载插件：%1</translation>
    </message>
    <message>
        <location line="+167"/>
        <source>Failed to unload plugin library for %1.</source>
        <translation>无法卸载插件 %1 的库</translation>
    </message>
    <message>
        <location line="-22"/>
        <source>Plugin %1 not found for unloading.</source>
        <translation>未找到要卸载的插件 %1</translation>
    </message>
</context>
<context>
    <name>DA::DAPluginManagerDialog</name>
    <message>
        <location filename="../APP/DAPluginManagerDialog.cpp" line="+67"/>
        <source>Name</source>
        <translation>名称</translation>
    </message>
    <message>
        <location line="+0"/>
        <source>Version</source>
        <translation>版本</translation>
    </message>
    <message>
        <location line="+0"/>
        <source>Status</source>
        <translation>状态</translation>
    </message>
    <message>
        <location line="+24"/>
        <source>C++ Plugins</source>
        <translation>C++插件</translation>
    </message>
    <message>
        <location line="+13"/>
        <source>Loaded</source>
        <translation>已加载</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Not Loaded</source>
        <translation>未加载</translation>
    </message>
    <message>
        <location line="+3"/>
        <location line="+28"/>
        <source>Disabled</source>
        <translation>已禁用</translation>
    </message>
    <message>
        <location line="-25"/>
        <source>Load Failed</source>
        <translation>加载失败</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Inactive (restart to release library)</source>
        <translation>已停用（重启后释放库）</translation>
    </message>
    <message>
        <location line="+13"/>
        <source>Python Node Packages (changes take effect after restart)</source>
        <translation>Python节点包（变更重启后生效）</translation>
    </message>
    <message>
        <location line="+9"/>
        <source>Enabled</source>
        <translation>启用</translation>
    </message>
    <message>
        <location line="+39"/>
        <source>Failed to save the enabled state of Python package %1</source>
        <translation>保存Python包%1的启用状态失败</translation>
    </message>
    <message>
        <location line="+29"/>
        <source>%1 plugin change(s) applied, some changes take effect after restart</source>
        <translation>已应用%1项插件变更，部分变更将在重启后生效</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>%1 plugin change(s) applied</source>
        <translation>已应用%1项插件变更</translation>
    </message>
    <message>
        <location line="-142"/>
        <source>Description</source>
        <translation>描述</translation>
    </message>
</context>
<context>
    <name>DA::DAProviderEditDialog</name>
    <message>
        <location filename="../APP/Dialog/DAProviderEditDialog.cpp" line="+48"/>
        <source>Provider</source>
        <translation>供应商</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>provider name, e.g. OpenAI</source>
        <translation>供应商名称，如 OpenAI</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>https://api.openai.com/v1</source>
        <translation>https://api.openai.com/v1</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Name</source>
        <translation>名称</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Base URL</source>
        <translation>基础地址</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>API Key</source>
        <translation>API 密钥</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Models</source>
        <translation>模型</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Fetch Available Models</source>
        <translation>获取可用模型</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>+ Add Model</source>
        <translation>+ 新增模型</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>- Remove</source>
        <translation>- 删除</translation>
    </message>
    <message>
        <location line="+11"/>
        <source>Model Name</source>
        <translation>模型名</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Context Size</source>
        <translation>上下文大小</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Max Output Tokens</source>
        <translation>最大输出 Token 数</translation>
    </message>
    <message>
        <location line="+14"/>
        <source>OK</source>
        <translation>确定</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Cancel</source>
        <translation>取消</translation>
    </message>
    <message>
        <location line="+53"/>
        <source>Base URL is required to fetch models</source>
        <translation>获取模型需要先填写基础地址</translation>
    </message>
    <message>
        <location line="+13"/>
        <source>Fetching...</source>
        <translation>获取中...</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>✗ Fetch failed: %1</source>
        <translation>✗ 获取失败: %1</translation>
    </message>
    <message>
        <location line="+17"/>
        <source>✗ No models returned</source>
        <translation>✗ 未返回任何模型</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>✓ %1 models fetched</source>
        <translation>✓ 获取到 %1 个模型</translation>
    </message>
    <message>
        <location line="+14"/>
        <source>Added %1 models</source>
        <translation>已添加 %1 个模型</translation>
    </message>
    <message>
        <location line="+65"/>
        <source>Provider name already exists</source>
        <translation>供应商名称已存在</translation>
    </message>
</context>
<context>
    <name>DA::DAPyDTypeComboBox</name>
    <message>
        <location filename="../DAPyCommonWidgets/DAPyDTypeComboBox.cpp" line="+50"/>
        <source>float64</source>
        <translation>float64</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>float32</source>
        <translation>float32</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>float16</source>
        <translation>float16</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>int64</source>
        <translation>int64</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>uint64</source>
        <translation>uint64</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>int32</source>
        <translation>int32</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>uint32</source>
        <translation>uint32</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>int16</source>
        <translation>int16</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>uint16</source>
        <translation>uint16</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>int8</source>
        <translation>int8</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>uint8</source>
        <translation>uint8</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>str</source>
        <translation>str</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>bool</source>
        <translation>bool</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>complex64</source>
        <translation>complex64</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>complex128</source>
        <translation>complex128</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>datetime64</source>
        <translation>datetime64</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>timedelta64</source>
        <translation>timedelta64</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>bytes</source>
        <translation>bytes</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>object</source>
        <translation>对象</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Int64 (nullable)</source>
        <translation>Int64（可空）</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Int32 (nullable)</source>
        <translation>Int32（可空）</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Int16 (nullable)</source>
        <translation>Int16（可空）</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Int8 (nullable)</source>
        <translation>Int8（可空）</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>UInt64 (nullable)</source>
        <translation>UInt64（可空）</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>UInt32 (nullable)</source>
        <translation>UInt32（可空）</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>UInt16 (nullable)</source>
        <translation>UInt16（可空）</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>UInt8 (nullable)</source>
        <translation>UInt8（可空）</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>boolean (nullable)</source>
        <translation>boolean（可空）</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>string (nullable)</source>
        <translation>string（可空）</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>category</source>
        <translation>category</translation>
    </message>
</context>
<context>
    <name>DA::DAPyDataFrameTableView</name>
    <message>
        <location filename="../DAGui/Table/Views/DAPyDataFrameTableView.cpp" line="+32"/>
        <source>DataFrameTableView requires a model to be set first</source>
        <translation>你需要先设置模型</translation>
    </message>
</context>
<context>
    <name>DA::DAPyWorkFlowEditWidget</name>
    <message>
        <location filename="../DAGui/Workflow/DAPyWorkFlowEditWidget.cpp" line="+130"/>
        <source>no workflow has been set</source>
        <translation>未设置工作流</translation>
    </message>
</context>
<context>
    <name>DA::DAPyWorkFlowGraphicsView</name>
    <message>
        <location filename="../DAGui/Workflow/DAPyWorkFlowGraphicsView.cpp" line="+225"/>
        <source>cut</source>
        <translation>剪切</translation>
    </message>
    <message>
        <location line="+28"/>
        <source>Unrecognized mime formats: %1, paste failed</source>
        <translation>无法识别的mime类型:%1,粘贴失败</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Unsupported pasted content</source>
        <translation>不支持的粘贴内容</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>An exception occurred while parsing and pasting content</source>
        <translation>解析粘贴内容过程出现异常</translation>
    </message>
</context>
<context>
    <name>DA::DAPyWorkFlowNodeItemSettingWidget</name>
    <message>
        <location filename="../DAGui/Workflow/NodeSetting/DAPyWorkFlowNodeItemSettingWidget.cpp" line="+39"/>
        <source>Parameters</source>
        <translation>参数</translation>
    </message>
</context>
<context>
    <name>DA::DAPyWorkFlowNodeListWidget</name>
    <message>
        <location filename="../DAGui/Workflow/DAPyWorkFlowNodeListWidget.cpp" line="+137"/>
        <source>Favorite</source>
        <translation>收藏</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Remove Favorite</source>
        <translation>移除收藏</translation>
    </message>
</context>
<context>
    <name>DA::DAPyWorkFlowOperateWidget</name>
    <message>
        <location filename="../DAGui/Workflow/DAPyWorkFlowOperateWidget.cpp" line="+244"/>
        <source>Title of new workflow</source>
        <translation>新工作流标题</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Title:</source>
        <translation>标题：</translation>
    </message>
    <message>
        <location line="+267"/>
        <location line="+393"/>
        <source>Question</source>
        <translation>疑问</translation>
    </message>
    <message>
        <location line="-392"/>
        <source>Confirm to delete workflow:%1</source>
        <translation>是否确认删除工作流:%1</translation>
    </message>
    <message>
        <location line="+143"/>
        <location line="+13"/>
        <location line="+13"/>
        <source>Missing view</source>
        <translation>缺少视图</translation>
    </message>
    <message>
        <location line="+13"/>
        <location line="+13"/>
        <location line="+15"/>
        <location line="+14"/>
        <location line="+13"/>
        <location line="+13"/>
        <location line="+13"/>
        <location line="+13"/>
        <location line="+515"/>
        <source>No active workflow detected</source>
        <translation>未检测到激活的工作流</translation>
    </message>
    <message>
        <location line="-592"/>
        <source>Workflow execution failed</source>
        <translation>工作流执行失败</translation>
    </message>
    <message>
        <location line="+15"/>
        <source>Workflow termination has not been implemented yet</source>
        <translation>工作流终止功能尚未实现</translation>
    </message>
    <message>
        <location line="+179"/>
        <source>Confirm to close workflow</source>
        <translation>是否确认关闭工作流</translation>
    </message>
    <message>
        <location line="+255"/>
        <location line="+1"/>
        <source>Copy</source>
        <translation>复制</translation>
    </message>
    <message>
        <location line="+1"/>
        <location line="+1"/>
        <source>Cut</source>
        <translation>剪切</translation>
    </message>
    <message>
        <location line="+1"/>
        <location line="+1"/>
        <source>Paste</source>
        <translation>粘贴</translation>
    </message>
    <message>
        <location line="+1"/>
        <location line="+1"/>
        <source>Delete</source>
        <translation>删除</translation>
    </message>
    <message>
        <location line="+1"/>
        <location line="+1"/>
        <source>Cancel</source>
        <translation>取消</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Select All</source>
        <translation>全选</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Select all items</source>
        <translation>全选所有图元</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Zoom In</source>
        <translation>放大</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Zoom in graphics view</source>
        <translation>放大画布</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Zoom Out</source>
        <translation>缩小</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Zoom out graphics view</source>
        <translation>缩小画布</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Zoom to Fit</source>
        <translation>适合屏幕</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Zoom to fit screen size</source>
        <translation>缩放到适合屏幕大小</translation>
    </message>
    <message>
        <location line="+1"/>
        <location line="+1"/>
        <source>Cross Line Marker</source>
        <translation>十字标记线</translation>
    </message>
    <message>
        <location line="+1"/>
        <location line="+1"/>
        <source>Horizontal Line Marker</source>
        <translation>水平标记线</translation>
    </message>
    <message>
        <location line="+1"/>
        <location line="+1"/>
        <source>Vertical Line Marker</source>
        <translation>垂直标记线</translation>
    </message>
    <message>
        <location line="+1"/>
        <location line="+1"/>
        <source>None Marker</source>
        <translation>无标记线</translation>
    </message>
</context>
<context>
    <name>DA::DAPyWorkFlowScene</name>
    <message>
        <location filename="../DAPyWorkFlow/DAPyWorkFlowScene.cpp" line="+122"/>
        <source>DAPyWorkFlowScene::syncPyNodeRegister: registerNode failed</source>
        <translation>同步Python节点注册失败：registerNode 返回空</translation>
    </message>
    <message>
        <location line="+65"/>
        <source>DAPyWorkFlowScene::addPyNodeLink: connectNode failed, no valid connectionId</source>
        <translation>添加节点连接线失败：connectNode 未返回有效连接 ID</translation>
    </message>
    <message>
        <location line="+41"/>
        <source>DAPyWorkFlowScene::removePyNodeLink: disconnectNode failed for connectionId: %1</source>
        <translation>移除节点连接线失败：断开连接 ID %1 失败</translation>
    </message>
    <message>
        <location line="+151"/>
        <source>DAPyWorkFlowScene::createPyNode: Manager or workflow is not set</source>
        <translation>创建 Python 节点失败：管理器或工作流未设置</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>DAPyWorkFlowScene::createPyNode: invalid metadata (qualified_name: %1)</source>
        <translation>创建 Python 节点失败：元数据无效（qualified_name: %1）</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>DAPyWorkFlowScene::createPyNode: factory failed to create proxy for %1</source>
        <translation>创建 Python 节点失败：工厂无法为 %1 创建代理</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>DAPyWorkFlowScene::createPyNode: addNode failed for %1</source>
        <translation>创建 Python 节点失败：注册节点 %1 失败</translation>
    </message>
    <message>
        <location line="+135"/>
        <source>Remove Node</source>
        <translation>移除节点</translation>
    </message>
    <message>
        <location line="+501"/>
        <source>Remove Selected Items</source>
        <translation>移除选中项</translation>
    </message>
    <message>
        <location line="+271"/>
        <source>DAPyWorkFlowScene::saveToXml failed: %1</source>
        <translation>保存场景到 XML 失败：%1</translation>
    </message>
    <message>
        <location line="+36"/>
        <source>DAPyWorkFlowScene::loadFromXml: DAPyWorkFlowScene element not found</source>
        <translation>从 XML 加载场景失败：未找到 DAPyWorkFlowScene 元素</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>DAPyWorkFlowScene::loadFromXml failed: %1</source>
        <translation>从 XML 加载场景失败：%1</translation>
    </message>
    <message>
        <location line="+21"/>
        <source>DAPyWorkFlowScene::saveToFile failed: %1</source>
        <translation>保存场景到文件失败：%1</translation>
    </message>
    <message>
        <location line="+21"/>
        <source>DAPyWorkFlowScene::loadFromFile failed: %1</source>
        <translation>从文件加载场景失败：%1</translation>
    </message>
</context>
<context>
    <name>DA::DAPythonCodeEdit</name>
    <message>
        <location filename="../DAGui/Common/CodeEditor/DAPythonCodeEdit.cpp" line="+42"/>
        <source>e.g. tmp = A * 2, then np.where(tmp &gt; 0, tmp, 0)</source>
        <translation>示例：tmp = A * 2，然后 np.where(tmp &gt; 0, tmp, 0)</translation>
    </message>
</context>
<context>
    <name>DA::DARecentFilesManager</name>
    <message>
        <location filename="../DAGui/Common/DARecentFilesManager.cpp" line="+176"/>
        <source>(empty)</source>
        <translation>空</translation>
    </message>
    <message>
        <location line="+18"/>
        <source>Clear menu</source>
        <translation>清空</translation>
    </message>
    <message>
        <location filename="../DAGui/Common/DARecentFilesManager.h" line="+24"/>
        <source>Recent files</source>
        <translation>最近打开文件</translation>
    </message>
</context>
<context>
    <name>DA::DASettingPageAdvanced</name>
    <message>
        <location filename="../APP/SettingPages/DASettingPageAdvanced.cpp" line="+28"/>
        <source> s</source>
        <translation>秒</translation>
    </message>
    <message>
        <location line="-9"/>
        <source> day</source>
        <translation>天</translation>
    </message>
    <message>
        <location line="+3"/>
        <source> min</source>
        <translation>分钟</translation>
    </message>
    <message>
        <location line="+1"/>
        <location line="+6"/>
        <source>Disabled</source>
        <translation>禁用</translation>
    </message>
    <message>
        <location line="-3"/>
        <source>Empty for system temporary directory</source>
        <translation>留空使用系统临时目录</translation>
    </message>
    <message>
        <location line="+62"/>
        <source>Advanced</source>
        <translation>高级</translation>
    </message>
</context>
<context>
    <name>DA::DASettingPageGeneral</name>
    <message>
        <location filename="../APP/SettingPages/DASettingPageGeneral.cpp" line="+94"/>
        <source>Windows 7</source>
        <translation>Windows 7</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Office 2013</source>
        <translation>Office 2013</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Office 2016 Blue</source>
        <translation>Office 2016 蓝色</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Office 2016 Green</source>
        <translation>Office 2016 绿色</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Office 2016 Dark</source>
        <translation>Office 2016 深色</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Office 2021 Blue</source>
        <translation>Office 2021 蓝色</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Office 2021 Green</source>
        <translation>Office 2021 绿色</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Office 2021 Dark</source>
        <translation>Office 2021 深色</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Dark</source>
        <translation>深色</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Dark 2</source>
        <translation>深色2</translation>
    </message>
    <message>
        <location line="+9"/>
        <source>System</source>
        <translation>跟随系统</translation>
    </message>
    <message>
        <location line="+52"/>
        <source>General</source>
        <translation>通用</translation>
    </message>
    <message>
        <location line="+138"/>
        <source>Question</source>
        <translation>疑问</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>This operation will delete the file that records the window state information. After deleting the file, if the window state information recording is not enabled, the window will open in the default layout</source>
        <translation>此操作将删除记录窗口位置信息的文件，删除文件后，如果不开启窗口位置信息记录，窗口将以默认布局打开</translation>
    </message>
    <message>
        <location line="+9"/>
        <source>Successfully removed window state record file</source>
        <translation>成功删除窗口状态记录文件</translation>
    </message>
    <message>
        <location line="-179"/>
        <source>Top</source>
        <translation>上方</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Bottom</source>
        <translation>下方</translation>
    </message>
    <message>
        <source>Modern</source>
        <translation>现代</translation>
    </message>
    <message>
        <source>Engineering</source>
        <translation>工程</translation>
    </message>
    <message>
        <source>High Contrast</source>
        <translation>高对比</translation>
    </message>
    <message>
        <source>Office 2016</source>
        <translation>Office 2016</translation>
    </message>
    <message>
        <source>Classic</source>
        <translation>经典</translation>
    </message>
    <message>
        <source>Tonal</source>
        <translation>色调</translation>
    </message>
    <message>
        <source>Modern Light</source>
        <translation>现代 浅色</translation>
    </message>
    <message>
        <source>Modern Blue</source>
        <translation>现代 蓝色</translation>
    </message>
    <message>
        <source>Modern Green</source>
        <translation>现代 绿色</translation>
    </message>
    <message>
        <source>Modern Dark</source>
        <translation>现代 深色</translation>
    </message>
    <message>
        <source>Modern Midnight</source>
        <translation>现代 午夜</translation>
    </message>
    <message>
        <source>Engineering Light</source>
        <translation>工程 浅色</translation>
    </message>
    <message>
        <source>Engineering Dark</source>
        <translation>工程 深色</translation>
    </message>
    <message>
        <source>Engineering Silver</source>
        <translation>工程 银灰</translation>
    </message>
    <message>
        <source>Engineering Amber</source>
        <translation>工程 琥珀</translation>
    </message>
    <message>
        <source>Engineering Blueprint</source>
        <translation>工程 蓝图</translation>
    </message>
    <message>
        <source>Engineering Drafting</source>
        <translation>工程 绘图纸</translation>
    </message>
    <message>
        <source>High Contrast Yellow</source>
        <translation>高对比 黄</translation>
    </message>
    <message>
        <source>High Contrast Cyan</source>
        <translation>高对比 青</translation>
    </message>
    <message>
        <source>High Contrast White</source>
        <translation>高对比 白</translation>
    </message>
    <message>
        <source>Windows 7 Aero</source>
        <translation>Windows 7 玻璃</translation>
    </message>
    <message>
        <source>Office 2013 White</source>
        <translation>Office 2013 白色</translation>
    </message>
    <message>
        <source>Classic Blue</source>
        <translation>经典 蓝色</translation>
    </message>
    <message>
        <source>Classic Silver</source>
        <translation>经典 银灰</translation>
    </message>
    <message>
        <source>Tonal Light</source>
        <translation>色调 浅色</translation>
    </message>
    <message>
        <source>Tonal Dark</source>
        <translation>色调 深色</translation>
    </message>
    <message>
        <source>Default (follow the system)</source>
        <translation>默认（跟随系统）</translation>
    </message>
    <message>
        <source>Panels that do not fit the window width are collapsed into one button; click the button to open the panel in a popup.</source>
        <translation>窗口宽度放不下的面板会折叠为一个按钮，点击按钮以弹窗显示该面板</translation>
    </message>
    <message>
        <source>The panel row keeps scrolling left and right with the arrow buttons at both ends.</source>
        <translation>面板排两端显示左右滚动按钮，通过滚动查看全部面板</translation>
    </message>
</context>
<context>
    <name>DA::DASettingPageLog</name>
    <message>
        <location filename="../APP/SettingPages/DASettingPageLog.cpp" line="+21"/>
        <source>Rotating</source>
        <translation>按大小轮转</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Daily</source>
        <translation>按日期分割</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Console only</source>
        <translation>仅控制台</translation>
    </message>
    <message>
        <location line="+4"/>
        <source> MB</source>
        <translation> MB</translation>
    </message>
    <message>
        <location line="+41"/>
        <source>Trace</source>
        <translation>跟踪</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Debug</source>
        <translation>调试</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Info</source>
        <translation>信息</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Warning</source>
        <translation>警告</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Error</source>
        <translation>错误</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Critical</source>
        <translation>严重</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Off</source>
        <translation>关闭</translation>
    </message>
    <message>
        <location line="+24"/>
        <source>Log</source>
        <translation>消息</translation>
    </message>
</context>
<context>
    <name>DA::DASettingPagePython</name>
    <message>
        <location filename="../APP/SettingPages/DASettingPagePython.cpp" line="+72"/>
        <source>Cannot write python config file: %1</source>
        <translation>无法写入Python配置文件：%1</translation>
    </message>
    <message>
        <location line="+30"/>
        <source>Python</source>
        <translation>Python</translation>
    </message>
    <message>
        <location line="+46"/>
        <source>Information</source>
        <translation>信息</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>No Python interpreter found in system PATH</source>
        <translation>系统PATH中未找到Python解释器</translation>
    </message>
    <message>
        <location line="+11"/>
        <source>Please specify a Python interpreter path</source>
        <translation>请指定Python解释器路径</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>File does not exist: %1</source>
        <translation>文件不存在：%1</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Failed to run: %1</source>
        <translation>运行失败：%1</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>OK</source>
        <translation>正常</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Select module search path</source>
        <translation>选择模块搜索路径</translation>
    </message>
    <message>
        <location line="-153"/>
        <source>Add module search paths...</source>
        <translation>添加模块搜索路径...</translation>
    </message>
</context>
<context>
    <name>DA::DASettingPageShortcuts</name>
    <message>
        <location filename="../APP/SettingPages/DASettingPageShortcuts.cpp" line="+65"/>
        <source>Shortcuts</source>
        <translation>快捷键</translation>
    </message>
    <message>
        <location line="+36"/>
        <source>Search:</source>
        <translation>搜索：</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Filter by command or shortcut</source>
        <translation>按命令或快捷键过滤</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Reset All to Defaults</source>
        <translation>全部重置为默认</translation>
    </message>
    <message>
        <location line="+9"/>
        <source>Command</source>
        <translation>命令</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Shortcut</source>
        <translation>快捷键</translation>
    </message>
    <message>
        <location line="+174"/>
        <source>Shortcut %1 is already assigned to: %2</source>
        <translation>快捷键 %1 已被命令占用：%2</translation>
    </message>
    <message>
        <location line="+20"/>
        <source>Shortcut for &quot;%1&quot; changed, click OK or Apply to take effect</source>
        <translation>命令&quot;%1&quot;的快捷键已修改，点击确定或应用后生效</translation>
    </message>
    <message>
        <location line="+28"/>
        <source>Default: %1</source>
        <translation>默认：%1</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>(none)</source>
        <translation>（无）</translation>
    </message>
    <message>
        <location line="+48"/>
        <source>Main</source>
        <translation>主页</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Data</source>
        <translation>数据</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Figure</source>
        <translation>绘图</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Chart</source>
        <translation>图表操作</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>View</source>
        <translation>视图</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Workflow</source>
        <translation>工作流</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Workflow Editor</source>
        <translation>工作流编辑器</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Other</source>
        <translation>其他</translation>
    </message>
    <message>
        <location line="+103"/>
        <source>Reset to Default</source>
        <translation>重置为默认</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Clear Shortcut</source>
        <translation>清除快捷键</translation>
    </message>
    <message>
        <location line="-459"/>
        <source>Failed to save shortcut settings</source>
        <translation>保存快捷键设置失败</translation>
    </message>
</context>
<context>
    <name>DA::DASettingWidget</name>
    <message>
        <location filename="../DAGui/Common/Settings/DASettingWidget.cpp" line="+97"/>
        <source>page changed, but cannot identify the sender widget</source>
        <translation>页面已更改，但无法识别发送者控件</translation>
    </message>
</context>
<context>
    <name>DA::DASignalAnalysisPage</name>
    <message>
        <location filename="../../plugins/DASignalAnalysis/Page/DASignalAnalysisPage.cpp" line="+334"/>
        <source>No signal loaded</source>
        <translation>尚未载入信号</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Import an audio file, a video, or columns from an existing data frame to begin analysis.</source>
        <translation>导入音频文件、视频，或从已有数据帧指定列，开始分析。</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Import Audio...</source>
        <translation>导入音频</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Import Data Frame...</source>
        <translation>导入数据帧</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Import Video...</source>
        <translation>导入视频</translation>
    </message>
</context>
<context>
    <name>DA::DASignalAnalysisPlugin</name>
    <message>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisPlugin.cpp" line="+85"/>
        <source>General purpose time-series signal analysis (spectrum, spectrogram, peaks, playback)</source>
        <translation>通用时序信号分析（频谱、时频图、峰值、播放）</translation>
    </message>
</context>
<context>
    <name>DA::DASignalAnalysisSettingDialog</name>
    <message>
        <location filename="../../plugins/DASignalAnalysis/Dialogs/DASignalAnalysisSettingDialog.cpp" line="+204"/>
        <source>Segment length: unknown (sample rate is invalid)</source>
        <translation>段长：未知（采样率无效）</translation>
    </message>
    <message>
        <location line="+32"/>
        <source>Advanced Analysis Settings</source>
        <translation>高级分析设置</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Restore Defaults</source>
        <translation>恢复默认</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>OK</source>
        <translation>确定</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Cancel</source>
        <translation>取消</translation>
    </message>
    <message>
        <location line="-26"/>
        <source>Spectrum: segment = %1 samples (%2 ms), actual resolution = %3 Hz
STFT: window = %4 samples (%5 ms), hop = %6 samples</source>
        <translation>频谱：段长 = %1 点（%2 毫秒）、实际分辨率 = %3 赫兹
时频：窗长 = %4 点（%5 毫秒）、跳步 = %6 点</translation>
    </message>
</context>
<context>
    <name>DA::DASignalAnalysisSettingPage</name>
    <message>
        <location filename="../../plugins/DASignalAnalysis/Dialogs/DASignalAnalysisSettingPage.cpp" line="+65"/>
        <source>The FFmpeg executable was not found, so the path was not saved.</source>
        <translation>未找到 FFmpeg 可执行文件，路径未保存。</translation>
    </message>
    <message>
        <location line="+14"/>
        <location line="+187"/>
        <source>Signal Analysis</source>
        <translation>信号分析</translation>
    </message>
    <message>
        <location line="-107"/>
        <source>No FFmpeg was found in PATH. Specify an executable to enable video import.</source>
        <translation>系统 PATH 中未找到 FFmpeg；指定可执行文件后才能导入视频。</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Empty: using the FFmpeg found in PATH: %1</source>
        <translation>留空：使用系统 PATH 中的 FFmpeg：%1</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>FFmpeg path is valid.</source>
        <translation>FFmpeg 路径有效。</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>File does not exist.</source>
        <translation>文件不存在。</translation>
    </message>
    <message>
        <location line="+35"/>
        <source>Analysis parameters (frequency resolution, windows, peak thresholds and calibration) are configured per signal in Analysis Settings on the Signal Analysis tab.</source>
        <translation>频率分辨率、窗函数、峰值门限与标定等分析参数在「信号分析」标签页的「分析设置」里按信号单独配置。</translation>
    </message>
    <message>
        <location line="+42"/>
        <source>FFmpeg executable</source>
        <translation>FFmpeg 可执行文件</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Used for video import and compressed audio decoding. Leave empty to use the ffmpeg found in PATH.</source>
        <translation>用于视频导入与压缩音频解码；留空则使用系统 PATH 中的 ffmpeg。</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Executable (*.exe);;All files (*)</source>
        <translation>可执行文件 (*.exe);;所有文件 (*)</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>External Tools</source>
        <translation>外部工具</translation>
    </message>
</context>
<context>
    <name>DA::DASignalAnalysisUI</name>
    <message>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUI.cpp" line="+247"/>
        <source>FFmpeg was not detected; video import is unavailable until a path is specified in Settings &gt; Signal Analysis.</source>
        <translation>未检测到 FFmpeg，在「设置 → 信号分析」里指定路径前视频导入不可用。</translation>
    </message>
    <message>
        <location line="-118"/>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIRetranslate.cpp" line="+399"/>
        <source>Peak table (CSV)</source>
        <translation>峰值表（CSV）</translation>
    </message>
    <message>
        <location line="+3"/>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIRetranslate.cpp" line="+3"/>
        <source>Spectrum curve (CSV)</source>
        <translation>频谱曲线（CSV）</translation>
    </message>
    <message>
        <location line="+7"/>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIRetranslate.cpp" line="+6"/>
        <source>Heatmap matrix (CSV)</source>
        <translation>热图矩阵（CSV）</translation>
    </message>
    <message>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIImport.cpp" line="+143"/>
        <source>Signal imported: %1 (%2 Hz, %3 s)</source>
        <translation>信号已导入：%1（%2 赫兹，%3 秒）</translation>
    </message>
    <message>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUI.cpp" line="+339"/>
        <location line="+3"/>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIRetranslate.cpp" line="-376"/>
        <location line="+27"/>
        <location line="+19"/>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIRibbon.cpp" line="+371"/>
        <source>Signal Analysis</source>
        <translation>信号分析</translation>
    </message>
    <message>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIRetranslate.cpp" line="-42"/>
        <location line="+16"/>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIRibbon.cpp" line="-97"/>
        <location line="+329"/>
        <location line="+2"/>
        <location line="+5"/>
        <source>Peaks</source>
        <translation>峰值</translation>
    </message>
    <message>
        <location line="+284"/>
        <source>Display</source>
        <translation>显示</translation>
    </message>
    <message>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUI.cpp" line="-334"/>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIRetranslate.cpp" line="+82"/>
        <source>Whole page (PNG)...</source>
        <translation>整页（PNG）...</translation>
    </message>
    <message>
        <location line="+3"/>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIRetranslate.cpp" line="+3"/>
        <source>Current sub-chart (PNG/SVG/PDF)...</source>
        <translation>当前子图（PNG/SVG/PDF）...</translation>
    </message>
    <message>
        <location line="+4"/>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIRetranslate.cpp" line="+4"/>
        <source>Copy whole page to clipboard</source>
        <translation>复制整页到剪贴板</translation>
    </message>
    <message>
        <location line="+3"/>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIRetranslate.cpp" line="+3"/>
        <source>Copy current sub-chart to clipboard</source>
        <translation>复制当前子图到剪贴板</translation>
    </message>
    <message>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIRetranslate.cpp" line="-275"/>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIRibbon.cpp" line="-324"/>
        <source>Simple</source>
        <translation>简单</translation>
    </message>
    <message>
        <location line="+1"/>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIRibbon.cpp" line="+1"/>
        <source>Advanced</source>
        <translation>高级</translation>
    </message>
    <message>
        <location line="-8"/>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIRibbon.cpp" line="+14"/>
        <source>Mode</source>
        <translation>模式</translation>
    </message>
    <message>
        <location line="+3"/>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIRibbon.cpp" line="+1"/>
        <source>Threshold</source>
        <translation>相对门限</translation>
    </message>
    <message>
        <location line="-84"/>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIRibbon.cpp" line="+77"/>
        <source>Signal Display</source>
        <translation>信号显示</translation>
    </message>
    <message>
        <location line="+177"/>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIRibbon.cpp" line="-190"/>
        <location line="+38"/>
        <source>Channel</source>
        <translation>通道</translation>
    </message>
    <message>
        <location line="+139"/>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIRibbon.cpp" line="+434"/>
        <source>Follow playback</source>
        <translation>跟随播放</translation>
    </message>
    <message>
        <location line="+1"/>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIRibbon.cpp" line="+1"/>
        <source>Show the current frame while playback advances</source>
        <translation>播放推进时显示当前帧</translation>
    </message>
    <message>
        <location line="+4"/>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIRibbon.cpp" line="+29"/>
        <source>Playback position</source>
        <translation>播放位置</translation>
    </message>
    <message>
        <location line="+3"/>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIRibbon.cpp" line="+18"/>
        <source>Auto scroll</source>
        <translation>自动滚动</translation>
    </message>
    <message>
        <location line="+1"/>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIRibbon.cpp" line="+1"/>
        <source>Scroll the time-frequency view while playback advances</source>
        <translation>播放推进时滚动时频视图</translation>
    </message>
    <message>
        <location line="-108"/>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIRibbon.cpp" line="-507"/>
        <source>Peak amplitude</source>
        <translation>峰值幅度</translation>
    </message>
    <message>
        <location line="+1"/>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIRibbon.cpp" line="+1"/>
        <source>RMS</source>
        <translation>均方根</translation>
    </message>
    <message>
        <location line="+1"/>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIRibbon.cpp" line="+1"/>
        <source>dB (FS)</source>
        <translation>dB（满量程）</translation>
    </message>
    <message>
        <location line="+1"/>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIRibbon.cpp" line="+1"/>
        <source>dB (re 1.0)</source>
        <translation>dB（相对 1.0）</translation>
    </message>
    <message>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIExport.cpp" line="+100"/>
        <source>No peak data to export.</source>
        <translation>没有可导出的峰值数据。</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Export Peak Table</source>
        <translation>导出峰值表</translation>
    </message>
    <message>
        <location line="+0"/>
        <location line="+52"/>
        <location line="+53"/>
        <location line="+75"/>
        <source>CSV Files (*.csv)</source>
        <translation>CSV 文件 (*.csv)</translation>
    </message>
    <message>
        <location line="-149"/>
        <source>Peak table exported: %1</source>
        <translation>峰值表已导出：%1</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Failed to export the peak table.</source>
        <translation>峰值表导出失败。</translation>
    </message>
    <message>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIAnalysis.cpp" line="+312"/>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIExport.cpp" line="+11"/>
        <location line="+51"/>
        <location line="+38"/>
        <location line="+103"/>
        <location line="+31"/>
        <location line="+46"/>
        <location line="+17"/>
        <source>No signal is selected.</source>
        <translation>未选中信号。</translation>
    </message>
    <message>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIExport.cpp" line="-281"/>
        <source>No spectrum data to export.</source>
        <translation>没有可导出的频谱数据。</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Export Spectrum</source>
        <translation>导出频谱</translation>
    </message>
    <message>
        <location line="+26"/>
        <source>Spectrum exported: %1</source>
        <translation>频谱已导出：%1</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Failed to export the spectrum.</source>
        <translation>频谱导出失败。</translation>
    </message>
    <message>
        <location line="+62"/>
        <source>No time-frequency data to export.</source>
        <translation>没有可导出的时频数据。</translation>
    </message>
    <message>
        <location line="+36"/>
        <source>Heatmap matrix: %1 x %2 = %3 cells, the CSV may be large.</source>
        <translation>热图矩阵：%1 x %2 = %3 个单元，CSV 可能较大。</translation>
    </message>
    <message>
        <location line="-25"/>
        <location line="+27"/>
        <source>Export Heatmap Matrix</source>
        <translation>导出热图矩阵</translation>
    </message>
    <message>
        <location line="+40"/>
        <source>Heatmap matrix exported: %1</source>
        <translation>热图矩阵已导出：%1</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Failed to export the heatmap matrix.</source>
        <translation>热图矩阵导出失败。</translation>
    </message>
    <message>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIRetranslate.cpp" line="+126"/>
        <source>Export Image</source>
        <translation>导出图片</translation>
    </message>
    <message>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIExport.cpp" line="+17"/>
        <location line="+37"/>
        <source>PNG Image (*.png)</source>
        <translation>PNG 图片 (*.png)</translation>
    </message>
    <message>
        <location line="+21"/>
        <source>3D sub-chart supports PNG export only; saved as PNG.</source>
        <translation>三维子图仅支持 PNG 导出，已按 PNG 保存。</translation>
    </message>
    <message>
        <location line="+50"/>
        <source>No peak data to send.</source>
        <translation>没有可发送的峰值数据。</translation>
    </message>
    <message>
        <location line="+30"/>
        <source>Peaks - %1</source>
        <translation>峰值 - %1</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Peak table added to the data manager as &quot;%1&quot;.</source>
        <translation>峰值表已作为「%1」加入数据管理器。</translation>
    </message>
    <message>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIAnalysis.cpp" line="+244"/>
        <source>Spectrum ready: resolution %1 Hz, %2 bins</source>
        <translation>频谱计算完成：分辨率 %1 赫兹，%2 个频点</translation>
    </message>
    <message>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIRetranslate.cpp" line="-323"/>
        <source>Import Audio</source>
        <translation>导入音频</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Import an audio file (WAV/AIFF/FLAC/OGG)</source>
        <translation>导入音频文件</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Import Data Frame</source>
        <translation>导入数据帧</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Import columns from an existing data frame</source>
        <translation>从已有数据帧指定列导入</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Import Video</source>
        <translation>导入视频</translation>
    </message>
    <message>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIDisplay.cpp" line="+389"/>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIPlayback.cpp" line="+168"/>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIRetranslate.cpp" line="+11"/>
        <source>Play</source>
        <translation>播放</translation>
    </message>
    <message>
        <location line="+0"/>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIPlayback.cpp" line="+0"/>
        <source>Pause</source>
        <translation>暂停</translation>
    </message>
    <message>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIRetranslate.cpp" line="+5"/>
        <source>Stop</source>
        <translation>停止</translation>
    </message>
    <message>
        <location line="-50"/>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIRibbon.cpp" line="-106"/>
        <source>Analysis Settings</source>
        <translation>分析设置</translation>
    </message>
    <message>
        <location line="+66"/>
        <source>Stop Calculation</source>
        <translation>停止计算</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Stop all running signal analysis computations</source>
        <translation>停止全部正在进行的信号分析计算</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Peak Markers</source>
        <translation>峰值标记</translation>
    </message>
    <message>
        <location line="+28"/>
        <source>Peak Window</source>
        <translation>峰值窗口</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Show or hide the peak dock window</source>
        <translation>显示或隐藏峰值停靠窗口</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>2D</source>
        <translation>二维</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Show the 2D time-frequency heatmap</source>
        <translation>显示二维时频热图</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>3D</source>
        <translation>三维</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Show the 3D surface waterfall</source>
        <translation>显示三维曲面瀑布</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Hide</source>
        <translation>隐藏</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Hide the waterfall view</source>
        <translation>隐藏瀑布视图</translation>
    </message>
    <message>
        <location line="+102"/>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIRibbon.cpp" line="+129"/>
        <source>Amplitude</source>
        <translation>幅值模式</translation>
    </message>
    <message>
        <location line="+41"/>
        <location line="+44"/>
        <source>Color Map</source>
        <translation>色带</translation>
    </message>
    <message>
        <location line="+32"/>
        <source>Export Peaks</source>
        <translation>导出峰值表</translation>
    </message>
    <message>
        <location line="-130"/>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIRibbon.cpp" line="-1"/>
        <source>Window</source>
        <translation>窗口</translation>
    </message>
    <message>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIArchive.cpp" line="+303"/>
        <source>Audio/Video files (*.wav *.aiff *.aif *.flac *.ogg *.mp3 *.m4a *.mp4 *.mkv *.avi);;All files (*)</source>
        <translation>音频/视频文件 (*.wav *.aiff *.aif *.flac *.ogg *.mp3 *.m4a *.mp4 *.mkv *.avi);;所有文件 (*)</translation>
    </message>
    <message>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIPlayback.cpp" line="-103"/>
        <source>Cannot start playback for this signal.</source>
        <translation>无法开始播放该信号。</translation>
    </message>
    <message>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIAnalysis.cpp" line="-499"/>
        <source>Continue</source>
        <translation>继续</translation>
    </message>
    <message>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIImport.cpp" line="+267"/>
        <source>Data frame:</source>
        <translation>数据帧：</translation>
    </message>
    <message>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIExport.cpp" line="-217"/>
        <source>Downsample x2</source>
        <translation>2 倍降采样</translation>
    </message>
    <message>
        <location line="-60"/>
        <source>Export Power Spectral Density</source>
        <translation>导出功率谱密度</translation>
    </message>
    <message>
        <location line="+59"/>
        <source>Export full</source>
        <translation>导出完整矩阵</translation>
    </message>
    <message>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUI.cpp" line="+280"/>
        <source>Extract the audio track of a video file</source>
        <translation>抽取视频音频轨</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>FFmpeg was not detected. Specify its path in Settings &gt; Signal Analysis.</source>
        <translation>未检测到 FFmpeg，请在「设置 → 信号分析」里指定路径。</translation>
    </message>
    <message>
        <location line="+52"/>
        <source>Failed to create the signal analysis page.</source>
        <translation>创建信号分析页面失败。</translation>
    </message>
    <message>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIExport.cpp" line="-41"/>
        <source>Failed to export the power spectral density.</source>
        <translation>功率谱密度导出失败。</translation>
    </message>
    <message>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIImport.cpp" line="+120"/>
        <source>Failed to import audio.</source>
        <translation>导入音频失败。</translation>
    </message>
    <message>
        <location line="-452"/>
        <source>Failed to import data frame.</source>
        <translation>导入数据帧失败。</translation>
    </message>
    <message>
        <location line="+452"/>
        <source>Failed to import video.</source>
        <translation>导入视频失败。</translation>
    </message>
    <message>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIPlayback.cpp" line="-7"/>
        <location line="+60"/>
        <source>Failed to prepare the playback audio for this signal.</source>
        <translation>准备该信号的播放音频失败。</translation>
    </message>
    <message>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIImport.cpp" line="-79"/>
        <location line="+14"/>
        <source>Failed to relink the data frame source.</source>
        <translation>重新指定数据帧来源失败。</translation>
    </message>
    <message>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIArchive.cpp" line="+19"/>
        <source>Failed to restore signal &quot;%1&quot;.</source>
        <translation>恢复信号「%1」失败。</translation>
    </message>
    <message>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIExport.cpp" line="+263"/>
        <source>Failed to send the peak table.</source>
        <translation>峰值表发送失败。</translation>
    </message>
    <message>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIAnalysis.cpp" line="-8"/>
        <location line="+43"/>
        <source>Large Signal</source>
        <translation>大信号</translation>
    </message>
    <message>
        <location line="-20"/>
        <source>Large signal confirmed: %1 assumes about %2 GB of memory.</source>
        <translation>大信号已确认：%1 预计占用约 %2 GB 内存。</translation>
    </message>
    <message>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIArchive.cpp" line="-21"/>
        <source>Locate Signal Source</source>
        <translation>重新指定信号源</translation>
    </message>
    <message>
        <location line="-9"/>
        <source>Locate...</source>
        <translation>重新指定...</translation>
    </message>
    <message>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIImport.cpp" line="-66"/>
        <source>No data frame is available. Import or create a data frame first.</source>
        <translation>没有可用的数据帧，请先导入或创建数据帧。</translation>
    </message>
    <message>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIExport.cpp" line="-285"/>
        <source>No power spectral density data to export.</source>
        <translation>没有可导出的功率谱密度数据。</translation>
    </message>
    <message>
        <location line="+15"/>
        <source>PSD (dB re 1.0/Hz)</source>
        <translation>功率谱密度（dB，相对 1.0/赫兹）</translation>
    </message>
    <message>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIRetranslate.cpp" line="-186"/>
        <source>Open the signal analysis workspace</source>
        <translation>打开信号分析界面</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Import</source>
        <translation>导入</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Import audio, a data frame or a video, or relink a missing data frame source</source>
        <translation>导入音频、数据帧或视频，或重新指定缺失的数据帧来源</translation>
    </message>
    <message>
        <location line="+29"/>
        <source>Stop playback and return to the beginning</source>
        <translation>停止播放并回到开头</translation>
    </message>
    <message>
        <location line="+9"/>
        <source>Advanced Settings...</source>
        <translation>高级设置...</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Configure zero padding, power spectrum, advanced peak and calibration options</source>
        <translation>配置零填充、功率谱、峰值高级项与标定</translation>
    </message>
    <message>
        <location line="+11"/>
        <source>Mark the detected peaks on the spectrum</source>
        <translation>在频谱图上标出检测到的峰值</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Marker Count</source>
        <translation>标记数量</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Number of peaks to mark (10/20/50)</source>
        <translation>标记的峰值数量（10/20/50）</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Marker Display</source>
        <translation>标记显示</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Edit the text shown above peak markers</source>
        <translation>编辑峰值标记上方显示的文字</translation>
    </message>
    <message>
        <location line="+12"/>
        <source>Peak search mode: simple or advanced</source>
        <translation>峰值查找模式：简单/高级</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Only keep peaks within this range below the strongest peak</source>
        <translation>只保留低于最强峰不超过该门限的峰值</translation>
    </message>
    <message>
        <location line="+21"/>
        <source>Time Cursor</source>
        <translation>当前帧标记</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Mark the current frame: a dashed line on the heatmap and a highlighted trace in the 3D waterfall</source>
        <translation>标记当前帧：二维云图上的虚线，三维瀑布里的当前迹线高亮</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>View</source>
        <translation>视图</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Time axis format, sub-chart layout and reset display</source>
        <translation>时间轴格式、子图布局比例与重置显示</translation>
    </message>
    <message>
        <location line="+24"/>
        <source>Restore all display settings to their defaults</source>
        <translation>把所有显示类设置恢复为默认值</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Measure</source>
        <translation>测量</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Linked zoom, dual cursors and peak hold</source>
        <translation>联动缩放、双光标测量与峰值保持</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Keep the waveform/heatmap time axes and the spectrum/heatmap frequency axes in sync</source>
        <translation>波形与云图的时间轴、频谱与云图的频率轴保持同步缩放</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Click a sub-chart to place cursor A, then B: readouts show delta time/frequency and amplitudes</source>
        <translation>点一下子图放 A、再点放 B：读数给出 Δt/Δf 与对应幅值</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Keep the maximum spectrum while following playback (requires Follow playback)</source>
        <translation>跟随播放时保留历史最大值谱（需先开启跟随播放）</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Clear the accumulated maximum spectrum</source>
        <translation>清空已累积的最大值谱</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>Channel analysed by the spectrum, the time-frequency view and the peak table</source>
        <translation>频谱、时频图与峰值表分析的通道</translation>
    </message>
    <message>
        <location line="+11"/>
        <source>Remove the DC offset or a linear trend before analysis</source>
        <translation>分析前去掉直流分量或线性趋势</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Remove the DC offset before analysis</source>
        <translation>分析前去掉直流分量</translation>
    </message>
    <message>
        <location line="+13"/>
        <source>Window function shared by the spectrum and the time-frequency view</source>
        <translation>频谱与时频视图共用的窗函数</translation>
    </message>
    <message>
        <location line="+12"/>
        <source>Amplitude scale used by the plots, the peak table and exports</source>
        <translation>频谱图、峰值表与导出使用的幅值口径</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>Frequency resolution of the spectrum (linked to the STFT window length)</source>
        <translation>频谱频率分辨率（与 STFT 窗长联动）</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>Window length of the time-frequency view (linked to the frequency resolution)</source>
        <translation>时频视图的窗长（与频率分辨率联动）</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>Overlap between consecutive time-frequency frames</source>
        <translation>相邻时频帧之间的重叠率</translation>
    </message>
    <message>
        <location line="+12"/>
        <source>Color map of the 2D time-frequency heatmap</source>
        <translation>二维时频热图的色带</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Color bar</source>
        <translation>色标</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Show or hide the time-frequency color bar</source>
        <translation>显示或隐藏时频图色标</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>Heatmap color scale lower limit (dB)</source>
        <translation>热图色标下限（dB）</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Heatmap display mode and interpolation</source>
        <translation>云图的显示模式与插值方式</translation>
    </message>
    <message>
        <location line="+20"/>
        <source>Waterfall Settings...</source>
        <translation>瀑布设置...</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Open the 3D settings panel for the waterfall item (style, color mode, opacity, outline)</source>
        <translation>在右侧 3D 设置面板里编辑瀑布图元（几何样式/着色方式/不透明度/描边）</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Color map of the 3D waterfall</source>
        <translation>三维瀑布的色带</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>3D waterfall color range lower limit (dB)</source>
        <translation>三维瀑布色域下限（dB）</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Current Trace</source>
        <translation>当前迹线高亮</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Highlight the trace of the current frame (unavailable in solid color mode)</source>
        <translation>高亮当前帧对应的迹线（单色着色方式下不可用）</translation>
    </message>
    <message>
        <location line="+37"/>
        <source>Export the chart page or the current sub-chart, or copy it to the clipboard</source>
        <translation>导出整页/当前子图或复制到剪贴板</translation>
    </message>
    <message>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUI.cpp" line="-299"/>
        <source>Playback failed. See the message log for details.</source>
        <translation>播放失败，详情见消息日志。</translation>
    </message>
    <message>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIRetranslate.cpp" line="-312"/>
        <source>Point a signal whose data frame is missing to an existing data frame</source>
        <translation>把数据帧缺失的信号重新指向现有数据帧</translation>
    </message>
    <message>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUI.cpp" line="-55"/>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIRetranslate.cpp" line="+304"/>
        <source>Power spectral density (CSV)</source>
        <translation>功率谱密度（CSV）</translation>
    </message>
    <message>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIExport.cpp" line="+4"/>
        <source>Power spectral density exported: %1</source>
        <translation>功率谱密度已导出：%1</translation>
    </message>
    <message>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIAnalysis.cpp" line="+28"/>
        <source>Reduce precision</source>
        <translation>降低精度</translation>
    </message>
    <message>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIImport.cpp" line="+10"/>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIRetranslate.cpp" line="-305"/>
        <source>Relink Data Frame Source</source>
        <translation>重新指定数据帧来源</translation>
    </message>
    <message>
        <location line="-271"/>
        <source>Signal &quot;%1&quot; is a placeholder: its data frame is missing.</source>
        <translation>信号「%1」为占位：其数据帧缺失。</translation>
    </message>
    <message>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIArchive.cpp" line="-5"/>
        <source>Signal &quot;%1&quot; refers to a missing file:
%2

Locate the file again?</source>
        <translation>信号「%1」引用的文件不存在：%2。要重新指定文件吗？</translation>
    </message>
    <message>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIImport.cpp" line="+348"/>
        <source>Signal &quot;%1&quot; relinked to data frame &quot;%2&quot;.</source>
        <translation>信号「%1」已重新指向数据帧「%2」。</translation>
    </message>
    <message>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIArchive.cpp" line="-1"/>
        <source>Signal Source Missing</source>
        <translation>信号源缺失</translation>
    </message>
    <message>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIAnalysis.cpp" line="-36"/>
        <source>Signal analysis cancelled: %1 needs more than the memory budget.</source>
        <translation>已取消信号分析：%1 超出内存预算。</translation>
    </message>
    <message>
        <location line="+511"/>
        <source>Signal analysis failed. See the message log for details.</source>
        <translation>信号分析失败，详情见消息日志。</translation>
    </message>
    <message>
        <location line="-130"/>
        <source>Signal analysis: parameters applied, recomputing.</source>
        <translation>信号分析：参数已应用，正在重算。</translation>
    </message>
    <message>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIArchive.cpp" line="-12"/>
        <source>Signal source missing: data frame &quot;%1&quot; (signal &quot;%2&quot;). Use &quot;Relink Data Frame Source&quot; to point it to an existing data frame.</source>
        <translation>信号源缺失：数据帧「%1」（信号「%2」）。可用「重新指定数据帧来源」指向现有数据帧。</translation>
    </message>
    <message>
        <location line="+19"/>
        <source>Skip</source>
        <translation>跳过</translation>
    </message>
    <message>
        <location line="+230"/>
        <source>Some chart items could not be restored and were discarded (%1 item(s)).</source>
        <translation>部分图元未能恢复，已丢弃（%1 个）。</translation>
    </message>
    <message>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIImport.cpp" line="-106"/>
        <source>The current signal&apos;s source is available; there is nothing to relink.</source>
        <translation>当前信号的来源可用，无需重新指定。</translation>
    </message>
    <message>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIAnalysis.cpp" line="-395"/>
        <source>The estimated peak memory for the %1 is about %2 GB, above the 1.5 GB budget.
Continue or cancel?</source>
        <translation>%1 的预计峰值内存约 %2 GB，超过 1.5 GB 预算。继续还是取消？</translation>
    </message>
    <message>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIExport.cpp" line="+35"/>
        <source>The heatmap matrix is %1 x %2 = %3 cells (about %4 MB as CSV).
Export the full matrix or downsample by 2?</source>
        <translation>热图矩阵为 %1 x %2 = %3 个单元（CSV 约 %4 兆字节）。导出完整矩阵还是 2 倍降采样？</translation>
    </message>
    <message>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIAnalysis.cpp" line="+95"/>
        <source>peak table</source>
        <translation>峰值表</translation>
    </message>
    <message>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUI.cpp" line="+120"/>
        <source>soundfile is not available; only WAV files can be read directly. Install soundfile or use FFmpeg.</source>
        <translation>未安装 soundfile，只能直接读取 WAV；可安装 soundfile 或改用 FFmpeg。</translation>
    </message>
    <message>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIAnalysis.cpp" line="+453"/>
        <source>spectrum</source>
        <translation>频谱</translation>
    </message>
    <message>
        <location line="+23"/>
        <source>waveform envelope</source>
        <translation>波形包络</translation>
    </message>
    <message>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUI.cpp" line="+200"/>
        <source>FFmpeg is available; video import is enabled.</source>
        <translation>FFmpeg 可用，视频导入已启用。</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>FFmpeg is still not available; video import stays disabled.</source>
        <translation>仍未检测到 FFmpeg，视频导入保持置灰。</translation>
    </message>
    <message>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIImport.cpp" line="+147"/>
        <source>Signal imported.</source>
        <translation>信号导入完成。</translation>
    </message>
    <message>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIAnalysis.cpp" line="-528"/>
        <source>The estimated peak memory for the %1 is about %2 GB, above the 1.5 GB budget.
Reduce the precision, scan only the visible range, or cancel?</source>
        <translation>%1 的预计峰值内存约 %2 GB，超过 1.5 GB 预算。降低精度、只扫可见区段，还是取消？</translation>
    </message>
    <message>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIRetranslate.cpp" line="-60"/>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIRibbon.cpp" line="-118"/>
        <source>Import / Export</source>
        <translation>导入导出</translation>
    </message>
    <message>
        <location line="+3"/>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIRibbon.cpp" line="+50"/>
        <source>Preprocess</source>
        <translation>预处理</translation>
    </message>
    <message>
        <location line="+217"/>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIRibbon.cpp" line="+2"/>
        <source>Remove DC</source>
        <translation>去直流</translation>
    </message>
    <message>
        <location line="-7"/>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIRibbon.cpp" line="+6"/>
        <source>None</source>
        <translation>无</translation>
    </message>
    <message>
        <location line="+1"/>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIRibbon.cpp" line="+1"/>
        <source>Constant</source>
        <translation>常数</translation>
    </message>
    <message>
        <location line="+1"/>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIRibbon.cpp" line="+1"/>
        <source>Linear</source>
        <translation>线性插值</translation>
    </message>
    <message>
        <location line="-6"/>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIRibbon.cpp" line="+6"/>
        <source>Detrend</source>
        <translation>去趋势</translation>
    </message>
    <message>
        <location line="-203"/>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIRibbon.cpp" line="+7"/>
        <source>Spectrum</source>
        <translation>频谱</translation>
    </message>
    <message>
        <location line="+223"/>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIRibbon.cpp" line="+11"/>
        <source>Rectangular</source>
        <translation>矩形</translation>
    </message>
    <message>
        <location line="+1"/>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIRibbon.cpp" line="+1"/>
        <source>Hann</source>
        <translation>汉宁</translation>
    </message>
    <message>
        <location line="+1"/>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIRibbon.cpp" line="+1"/>
        <source>Hamming</source>
        <translation>汉明</translation>
    </message>
    <message>
        <location line="+1"/>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIRibbon.cpp" line="+1"/>
        <source>Blackman</source>
        <translation>布莱克曼</translation>
    </message>
    <message>
        <location line="+1"/>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIRibbon.cpp" line="+1"/>
        <source>Flat top</source>
        <translation>平顶</translation>
    </message>
    <message>
        <location line="+17"/>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIRibbon.cpp" line="+32"/>
        <source>Resolution</source>
        <translation>分辨率</translation>
    </message>
    <message>
        <location line="-241"/>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIRibbon.cpp" line="+5"/>
        <source>Time-Frequency</source>
        <translation>时频</translation>
    </message>
    <message>
        <location line="+248"/>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIRibbon.cpp" line="+31"/>
        <source>Window length</source>
        <translation>窗长</translation>
    </message>
    <message>
        <location line="+8"/>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIRibbon.cpp" line="+1"/>
        <source>Hop overlap</source>
        <translation>跳步重叠</translation>
    </message>
    <message>
        <location line="-250"/>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIRibbon.cpp" line="+50"/>
        <source>More</source>
        <translation>更多</translation>
    </message>
    <message>
        <location line="+13"/>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIRibbon.cpp" line="+74"/>
        <source>Time-Frequency View</source>
        <translation>时频图设置</translation>
    </message>
    <message>
        <location line="+151"/>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIRibbon.cpp" line="+21"/>
        <source>Linked zoom</source>
        <translation>联动缩放</translation>
    </message>
    <message>
        <location line="+6"/>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIRibbon.cpp" line="+4"/>
        <source>Dual cursors</source>
        <translation>双光标测量</translation>
    </message>
    <message>
        <location line="+6"/>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIRibbon.cpp" line="+5"/>
        <source>Peak hold</source>
        <translation>峰值保持</translation>
    </message>
    <message>
        <location line="+5"/>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIRibbon.cpp" line="+4"/>
        <source>Reset peak hold</source>
        <translation>重置峰值保持</translation>
    </message>
    <message>
        <location line="-46"/>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIRibbon.cpp" line="+8"/>
        <source>Time format</source>
        <translation>时间格式</translation>
    </message>
    <message>
        <location line="+4"/>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIRibbon.cpp" line="+4"/>
        <source>Seconds</source>
        <translation>秒</translation>
    </message>
    <message>
        <location line="+1"/>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIRibbon.cpp" line="+0"/>
        <source>Milliseconds</source>
        <translation>毫秒</translation>
    </message>
    <message>
        <location line="+1"/>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIRibbon.cpp" line="+0"/>
        <source>mm:ss.s</source>
        <translation>mm:ss.s</translation>
    </message>
    <message>
        <location line="+3"/>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIRibbon.cpp" line="+10"/>
        <source>Layout</source>
        <translation>布局</translation>
    </message>
    <message>
        <location line="+4"/>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIRibbon.cpp" line="+2"/>
        <source>1:1</source>
        <translation>1:1</translation>
    </message>
    <message>
        <location line="+1"/>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIRibbon.cpp" line="+0"/>
        <source>Waveform priority</source>
        <translation>波形优先</translation>
    </message>
    <message>
        <location line="+1"/>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIRibbon.cpp" line="+0"/>
        <source>Analysis priority</source>
        <translation>分析优先</translation>
    </message>
    <message>
        <location line="+1"/>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIRibbon.cpp" line="+0"/>
        <source>Restore default</source>
        <translation>恢复默认</translation>
    </message>
    <message>
        <location line="+3"/>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIRibbon.cpp" line="+9"/>
        <source>Reset display</source>
        <translation>重置显示</translation>
    </message>
    <message>
        <location line="-138"/>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIRibbon.cpp" line="+7"/>
        <source>Heatmap</source>
        <translation>云图设置</translation>
    </message>
    <message>
        <location line="+257"/>
        <location line="+39"/>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIRibbon.cpp" line="+27"/>
        <location line="+65"/>
        <source>dB</source>
        <translation>dB</translation>
    </message>
    <message>
        <location line="-26"/>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIRibbon.cpp" line="-57"/>
        <source>Display mode</source>
        <translation>显示模式</translation>
    </message>
    <message>
        <location line="+3"/>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIRibbon.cpp" line="+2"/>
        <source>Image</source>
        <translation>图像</translation>
    </message>
    <message>
        <location line="+1"/>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIRibbon.cpp" line="+0"/>
        <source>Contour</source>
        <translation>等值线</translation>
    </message>
    <message>
        <location line="+1"/>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIRibbon.cpp" line="+0"/>
        <source>Image + Contour</source>
        <translation>图像+等高线</translation>
    </message>
    <message>
        <location line="+3"/>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIRibbon.cpp" line="+11"/>
        <source>Interpolation</source>
        <translation>插值模式</translation>
    </message>
    <message>
        <location line="+3"/>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIRibbon.cpp" line="+2"/>
        <source>Nearest neighbour</source>
        <translation>最近邻</translation>
    </message>
    <message>
        <location line="+1"/>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIRibbon.cpp" line="+0"/>
        <source>Bilinear</source>
        <translation>双线性</translation>
    </message>
    <message>
        <location line="-279"/>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIRibbon.cpp" line="+16"/>
        <source>Waterfall</source>
        <translation>瀑布图设置</translation>
    </message>
    <message>
        <location line="+43"/>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIRibbon.cpp" line="+171"/>
        <source>Playback position / total duration</source>
        <translation>播放位置 / 总时长</translation>
    </message>
    <message>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIDisplay.cpp" line="+1"/>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIPlayback.cpp" line="+51"/>
        <source>Pause playback</source>
        <translation>暂停播放</translation>
    </message>
    <message>
        <location line="+0"/>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIPlayback.cpp" line="+0"/>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIRetranslate.cpp" line="-9"/>
        <source>Start playback</source>
        <translation>开始播放</translation>
    </message>
    <message>
        <location line="+150"/>
        <source>The 3D waterfall is not ready yet; its item appears after the time-frequency analysis finishes.</source>
        <translation>三维瀑布尚未生成；时频分析完成后才会出现对应图元。</translation>
    </message>
    <message>
        <location line="+124"/>
        <source>Display settings reset.</source>
        <translation>显示设置已重置。</translation>
    </message>
    <message>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIAnalysis.cpp" line="+10"/>
        <source>Scan visible range</source>
        <translation>只扫可见区段</translation>
    </message>
    <message>
        <location line="+57"/>
        <source>peak curves</source>
        <translation>峰值曲线</translation>
    </message>
    <message>
        <location line="+15"/>
        <source>Peak curves were limited to the visible time range (local scan).</source>
        <translation>峰值曲线已限制为可见时间范围（局部扫描）。</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>Peak curves use a coarser frame step (local scan).</source>
        <translation>峰值曲线改用更粗的帧步进（局部扫描）。</translation>
    </message>
    <message>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIExport.cpp" line="+86"/>
        <source>Export Whole Page</source>
        <translation>导出整页</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>Whole page exported: %1</source>
        <translation>整页已导出：%1</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Failed to export the whole page.</source>
        <translation>整页导出失败。</translation>
    </message>
    <message>
        <location line="+24"/>
        <source>Export Sub-chart</source>
        <translation>导出当前子图</translation>
    </message>
    <message>
        <location line="+26"/>
        <source>Sub-chart exported: %1</source>
        <translation>当前子图已导出：%1</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Failed to export the sub-chart.</source>
        <translation>当前子图导出失败。</translation>
    </message>
    <message>
        <location line="+15"/>
        <source>Whole page copied to the clipboard.</source>
        <translation>整页已复制到剪贴板。</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Failed to copy the whole page to the clipboard.</source>
        <translation>复制整页到剪贴板失败。</translation>
    </message>
    <message>
        <location line="+15"/>
        <source>Current sub-chart copied to the clipboard.</source>
        <translation>当前子图已复制到剪贴板。</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Failed to copy the current sub-chart to the clipboard.</source>
        <translation>复制当前子图到剪贴板失败。</translation>
    </message>
    <message>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIDisplay.cpp" line="+95"/>
        <source>Frequency resolution of the time-frequency view</source>
        <translation>时频视图的频率分辨率</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>Δf ≈ %1 Hz</source>
        <translation>Δf ≈ %1 Hz</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Frequency resolution derived from the window length</source>
        <translation>由窗长派生的频率分辨率</translation>
    </message>
    <message>
        <location filename="../../plugins/DASignalAnalysis/DASignalAnalysisUIAnalysis.cpp" line="+345"/>
        <source>%1 tasks</source>
        <translation>%1 项任务</translation>
    </message>
    <message>
        <location line="+196"/>
        <source>heatmap</source>
        <translation>热图</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>Heatmap precision reduced to %1 x %2 (smaller block size).</source>
        <translation>热图精度已降至 %1 x %2（更小的分块）。</translation>
    </message>
    <message>
        <location line="+13"/>
        <source>Heatmap was limited to the visible time range.</source>
        <translation>热图已限制为可见时间范围。</translation>
    </message>
</context>
<context>
    <name>DA::DASignalAnalysisView</name>
    <message>
        <location filename="../../plugins/DASignalAnalysis/Page/DASignalAnalysisView.cpp" line="+471"/>
        <location line="+2725"/>
        <source>Envelope</source>
        <translation>包络</translation>
    </message>
    <message>
        <location line="-2682"/>
        <location line="+2685"/>
        <source>Amplitude spectrum</source>
        <translation>幅值谱</translation>
    </message>
    <message>
        <location line="-1260"/>
        <location line="+1271"/>
        <source>Waterfall</source>
        <translation>三维瀑布</translation>
    </message>
    <message>
        <location line="-922"/>
        <location line="+917"/>
        <source>Spectrogram</source>
        <translation>时频图</translation>
    </message>
    <message>
        <location line="-1249"/>
        <location line="+72"/>
        <location line="+336"/>
        <location line="+290"/>
        <source>dB</source>
        <translation>分贝</translation>
    </message>
    <message>
        <location line="-1293"/>
        <source> · peak %1 Hz</source>
        <translation> · 主峰 %1 赫兹</translation>
    </message>
    <message>
        <location line="+239"/>
        <location line="+1602"/>
        <source>Max hold</source>
        <translation>峰值保持</translation>
    </message>
    <message>
        <location line="-1543"/>
        <source>Time (ms)</source>
        <translation>时间（毫秒）</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Time (mm:ss)</source>
        <translation>时间（分:秒）</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Time (s)</source>
        <translation>时间（秒）</translation>
    </message>
    <message>
        <location line="+287"/>
        <location line="+685"/>
        <location line="+17"/>
        <source>Frequency (Hz)</source>
        <translation>频率（赫兹）</translation>
    </message>
    <message>
        <location line="-699"/>
        <source>Trace</source>
        <translation>跟踪</translation>
    </message>
    <message>
        <location line="+675"/>
        <location line="+8"/>
        <source>Amplitude</source>
        <translation>幅值</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>dB (FS)</source>
        <translation>dB（满量程）</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>dB (re 1.0)</source>
        <translation>dB（相对 1.0）</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>RMS</source>
        <translation>均方根</translation>
    </message>
</context>
<context>
    <name>DA::DASignalAnalysisWorker</name>
    <message>
        <location filename="../../plugins/DASignalAnalysis/Analysis/DASignalAnalysisWorker.cpp" line="+179"/>
        <source>Signal is invalid or not loaded.</source>
        <translation>信号无效或未载入。</translation>
    </message>
    <message>
        <location line="+78"/>
        <location line="+9"/>
        <source>Failed to start the spectrum task.</source>
        <translation>频谱任务启动失败。</translation>
    </message>
    <message>
        <location line="-4"/>
        <source>Computing spectrum...</source>
        <translation>正在计算频谱...</translation>
    </message>
    <message>
        <location line="+79"/>
        <location line="+8"/>
        <source>Failed to start the time-frequency task.</source>
        <translation>时频任务启动失败。</translation>
    </message>
    <message>
        <location line="+220"/>
        <source>FFmpeg is not available. Specify its path in the signal analysis settings.</source>
        <translation>未检测到 FFmpeg，请在信号分析设置里指定路径。</translation>
    </message>
    <message>
        <location line="+262"/>
        <source>Background task disappeared.</source>
        <translation>后台任务丢失。</translation>
    </message>
    <message>
        <location line="+52"/>
        <source>Spectrum result is empty.</source>
        <translation>频谱结果为空。</translation>
    </message>
    <message>
        <location line="-8"/>
        <source>Computation failed. See the message log for details.</source>
        <translation>计算失败，详见消息日志。</translation>
    </message>
    <message>
        <location line="-356"/>
        <location line="+56"/>
        <source>Failed to create the temporary audio file.</source>
        <translation>创建临时音频文件失败。</translation>
    </message>
    <message>
        <location line="+238"/>
        <source>Failed to query background tasks.</source>
        <translation>查询后台任务失败。</translation>
    </message>
    <message>
        <location line="+203"/>
        <source>Failed to read the background result.</source>
        <translation>读取后台结果失败。</translation>
    </message>
    <message>
        <location line="-716"/>
        <source>Failed to start the envelope task.</source>
        <translation>包络任务启动失败。</translation>
    </message>
    <message>
        <location line="+127"/>
        <source>Failed to start the peak curve task.</source>
        <translation>峰值曲线任务启动失败。</translation>
    </message>
    <message>
        <location line="-43"/>
        <source>Failed to start the peak table task.</source>
        <translation>峰值表任务启动失败。</translation>
    </message>
    <message>
        <location line="+150"/>
        <location line="+10"/>
        <source>Failed to start the playback audio export.</source>
        <translation>播放音频导出任务启动失败。</translation>
    </message>
    <message>
        <location line="-31"/>
        <source>Playback audio export is only available for dataframe signals.</source>
        <translation>只有数据帧来源的信号需要导出播放音频。</translation>
    </message>
    <message>
        <location line="+468"/>
        <source>Playback audio export produced no result.</source>
        <translation>播放音频导出没有结果。</translation>
    </message>
    <message>
        <location line="+9"/>
        <source>Playback audio file was not created.</source>
        <translation>播放音频文件未生成。</translation>
    </message>
    <message>
        <location line="-451"/>
        <source>Preparing playback audio...</source>
        <translation>正在准备播放音频...</translation>
    </message>
    <message>
        <location line="+21"/>
        <source>No file selected.</source>
        <translation>未选择文件。</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>File does not exist.</source>
        <translation>文件不存在。</translation>
    </message>
    <message>
        <location line="+29"/>
        <location line="+10"/>
        <source>Failed to start the import task.</source>
        <translation>导入任务启动失败。</translation>
    </message>
    <message>
        <location line="-5"/>
        <source>Preparing import...</source>
        <translation>正在准备导入...</translation>
    </message>
    <message>
        <location line="-412"/>
        <source>The signal source is missing. Relink or re-import it before analyzing.</source>
        <translation>信号源缺失，请重新指定来源或重新导入后再分析。</translation>
    </message>
    <message>
        <location line="+12"/>
        <source>The signal source cannot be read (it may have been renamed or removed, or the file is unavailable).</source>
        <translation>信号源无法读取（可能已改名或移除，或文件不可用）。</translation>
    </message>
</context>
<context>
    <name>DA::DASignalImportDialog</name>
    <message>
        <location filename="../../plugins/DASignalAnalysis/Dialogs/DASignalImportDialog.cpp" line="+609"/>
        <source>File</source>
        <translation>文件</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Data Frame</source>
        <translation>源数据帧</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Time Column</source>
        <translation>时间列</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Value Columns</source>
        <translation>幅值列（可多选）</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Sample Rate (Hz)</source>
        <translation>采样率（赫兹）</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Signal Name</source>
        <translation>信号名</translation>
    </message>
    <message>
        <location line="-177"/>
        <source>No data frame is available. Import data first.</source>
        <translation>没有可用的数据帧，请先导入数据。</translation>
    </message>
    <message>
        <location line="+168"/>
        <source>No time column</source>
        <translation>无时间列</translation>
    </message>
    <message>
        <location line="-165"/>
        <source>Please enter a positive sample rate.</source>
        <translation>请输入合法的正数采样率。</translation>
    </message>
    <message>
        <location line="-48"/>
        <source>No time column: enter the sample rate manually.</source>
        <translation>无时间列：请手动填写采样率。</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Inferred sample rate = %1 Hz, duration = %2 s</source>
        <translation>推断采样率 = %1 赫兹，时长 = %2 秒</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Cannot infer the sample rate from the time column: %1</source>
        <translation>无法从时间列推断采样率：%1</translation>
    </message>
    <message>
        <location line="+87"/>
        <source>Video Files (*.mp4 *.mov *.m4v *.avi *.mkv *.webm *.flv *.wmv *.ts *.mts);;All Files (*)</source>
        <translation>视频文件 (*.mp4 *.mov *.m4v *.avi *.mkv *.webm *.flv *.wmv *.ts *.mts);;所有文件 (*)</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Audio Files (*.wav *.aiff *.aif *.flac *.ogg *.oga *.mp3 *.m4a *.aac *.wma *.opus);;All Files (*)</source>
        <translation>音频文件 (*.wav *.aiff *.aif *.flac *.ogg *.oga *.mp3 *.m4a *.aac *.wma *.opus);;所有文件 (*)</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Select File</source>
        <translation>选择文件</translation>
    </message>
    <message>
        <location line="+86"/>
        <source>Import Audio</source>
        <translation>导入音频</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Import Video</source>
        <translation>导入视频</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Import Data Frame</source>
        <translation>导入数据帧</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Browse...</source>
        <translation>浏览</translation>
    </message>
    <message>
        <location line="+31"/>
        <source>Import</source>
        <translation>导入</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Cancel</source>
        <translation>取消</translation>
    </message>
    <message>
        <location line="-181"/>
        <source>FFmpeg was not detected. Specify its path in Settings &gt; Signal Analysis.</source>
        <translation>未检测到 FFmpeg，请在「设置 → 信号分析」里指定路径。</translation>
    </message>
    <message>
        <location line="-351"/>
        <source>Sample rate: %1 Hz, channels: %2, duration: %3 s</source>
        <translation>采样率：%1 赫兹，通道数：%2，时长：%3 秒</translation>
    </message>
</context>
<context>
    <name>DA::DASignalPlayer</name>
    <message>
        <location filename="../../plugins/DASignalAnalysis/Playback/DASignalPlayer.cpp" line="+210"/>
        <source>Signal is invalid.</source>
        <translation>信号无效。</translation>
    </message>
    <message>
        <location line="+22"/>
        <source>No playable audio file for this signal.</source>
        <translation>该信号没有可播放的音频文件。</translation>
    </message>
    <message>
        <location line="-43"/>
        <source>The playback audio file is missing.</source>
        <translation>播放音频文件缺失。</translation>
    </message>
</context>
<context>
    <name>DA::DAStatusBarWidget</name>
    <message>
        <location filename="../DAGui/Common/DAStatusBarWidget.cpp" line="+55"/>
        <source>Workflow</source>
        <translation>工作流</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Switch to Workflow Mode</source>
        <translation>切换为工作流模式</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Data</source>
        <translation>数据</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Switch to Data Mode</source>
        <translation>切换为数据模式</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Chart</source>
        <translation>图表</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Switch to Chart Mode</source>
        <translation>切换为图表模式</translation>
    </message>
</context>
<context>
    <name>DA::DAStringListEditWidget</name>
    <message>
        <location filename="../3rdparty/DAWidgets/src/DAStringListEditWidget.cpp" line="+72"/>
        <source>Add</source>
        <translation>添加</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Remove</source>
        <translation>删除</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Up</source>
        <translation>上移</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Down</source>
        <translation>下移</translation>
    </message>
</context>
<context>
    <name>DA::DATableCellOps</name>
    <message>
        <location filename="../DAGui/Table/Ops/DATableCellOps.cpp" line="+66"/>
        <source>Please select a valid cell</source>
        <translation>请选择正确的单元格</translation>
    </message>
    <message>
        <location line="+49"/>
        <source>Clipboard is empty</source>
        <translation>剪贴板为空</translation>
    </message>
    <message>
        <location line="+15"/>
        <source>Please select a cell to paste into</source>
        <translation>请先选中要粘贴的起始单元格</translation>
    </message>
    <message>
        <location line="+50"/>
        <source>Nothing to paste: the clipboard content exceeds the table boundary</source>
        <translation>无可粘贴内容：剪贴板内容超出表格边界</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Paste partially dropped: %1 row(s) and %2 cell(s) outside the table were ignored</source>
        <translation>粘贴部分丢弃：%1 行与 %2 个单元格超出表格范围被忽略</translation>
    </message>
    <message>
        <location line="+13"/>
        <source>Paste failed: the content does not match the column data type</source>
        <translation>粘贴失败：内容与列数据类型不匹配</translation>
    </message>
    <message>
        <location line="+20"/>
        <source>No cells selected to cut</source>
        <translation>没有选中可剪切的单元格</translation>
    </message>
    <message>
        <location line="-173"/>
        <source>Cell Operations</source>
        <translation>单元格操作</translation>
    </message>
</context>
<context>
    <name>DA::DATableChartRolePanel</name>
    <message>
        <location filename="../DAGui/Table/Chart/DATableChartRolePanel.cpp" line="+150"/>
        <source>Row number</source>
        <translation>行号</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>(none)</source>
        <translation>（无）</translation>
    </message>
    <message>
        <location line="+62"/>
        <source>Remove this series</source>
        <translation>移除此序列</translation>
    </message>
    <message>
        <location line="+27"/>
        <source>Add series</source>
        <translation>添加序列</translation>
    </message>
    <message>
        <location line="+50"/>
        <source>Aggregation</source>
        <translation>聚合</translation>
    </message>
    <message>
        <location line="+22"/>
        <source>Bins</source>
        <translation>分箱</translation>
    </message>
    <message>
        <location line="+15"/>
        <source>Mean</source>
        <translation>平均值</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Median</source>
        <translation>中位数</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Sum</source>
        <translation>求和</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Count</source>
        <translation>计数</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Std</source>
        <translation>标准差</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Var</source>
        <translation>方差</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Min</source>
        <translation>最小值</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Max</source>
        <translation>最大值</translation>
    </message>
    <message>
        <location line="+127"/>
        <location line="+35"/>
        <source>X axis</source>
        <translation>X 轴</translation>
    </message>
    <message>
        <location line="-29"/>
        <location line="+17"/>
        <location line="+18"/>
        <location line="+85"/>
        <location line="+17"/>
        <location line="+17"/>
        <location line="+23"/>
        <source>Y</source>
        <translation>Y</translation>
    </message>
    <message>
        <location line="-165"/>
        <location line="+103"/>
        <location line="+17"/>
        <location line="+17"/>
        <location line="+23"/>
        <source>X</source>
        <translation>X</translation>
    </message>
    <message>
        <location line="-125"/>
        <location line="+36"/>
        <location line="+42"/>
        <source>Value</source>
        <translation>值</translation>
    </message>
    <message>
        <location line="-65"/>
        <location line="+42"/>
        <source>Values</source>
        <translation>数值</translation>
    </message>
    <message>
        <location line="-32"/>
        <source>Group</source>
        <translation>分组</translation>
    </message>
    <message>
        <location line="+7"/>
        <location line="+20"/>
        <source>Category</source>
        <translation>分类</translation>
    </message>
    <message>
        <location line="+45"/>
        <source>Error</source>
        <translation>误差</translation>
    </message>
    <message>
        <location line="+17"/>
        <source>U</source>
        <translation>U</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>V</source>
        <translation>V</translation>
    </message>
    <message>
        <location line="+18"/>
        <source>Z</source>
        <translation>Z</translation>
    </message>
</context>
<context>
    <name>DA::DATableChildWindow</name>
    <message>
        <location filename="../DAGui/Table/Views/DATableChildWindow.cpp" line="+74"/>
        <source>Drag to move</source>
        <translation>拖动移动</translation>
    </message>
    <message>
        <location line="+5"/>
        <location line="+619"/>
        <source>Close</source>
        <translation>关闭</translation>
    </message>
    <message>
        <location line="-4"/>
        <source>Maximize</source>
        <translation>最大化</translation>
    </message>
    <message>
        <location line="-1"/>
        <source>Restore</source>
        <translation>还原</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Reset position and size</source>
        <translation>重置位置与大小</translation>
    </message>
</context>
<context>
    <name>DA::DATableColumnCombineOps</name>
    <message>
        <location filename="../DAGui/Table/Ops/DATableColumnCombineOps.cpp" line="+76"/>
        <source>Split Column requires an editable table</source>
        <translation>分列需要可编辑的表格</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>Please select exactly one column to split</source>
        <translation>请选择要拆分的单个列</translation>
    </message>
    <message>
        <location line="+14"/>
        <source>Failed to snapshot the source column</source>
        <translation>源列快照失败</translation>
    </message>
    <message>
        <location line="+59"/>
        <source>Split column failed: %1</source>
        <translation>分列失败：%1</translation>
    </message>
    <message>
        <location line="+23"/>
        <source>Merge Columns requires an editable table</source>
        <translation>合并列需要可编辑的表格</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Please select at least two columns to merge</source>
        <translation>请选择至少两列进行合并</translation>
    </message>
    <message>
        <location line="+16"/>
        <source>Failed to snapshot the source columns</source>
        <translation>源列快照失败</translation>
    </message>
    <message>
        <location line="+88"/>
        <source>Merge columns failed: %1</source>
        <translation>合并列失败：%1</translation>
    </message>
    <message>
        <location line="+9"/>
        <source>Computed column(s) %1 became invalid because their dependency column(s) were merged</source>
        <translation>计算列 %1 因依赖列被合并已失效</translation>
    </message>
    <message>
        <location line="-244"/>
        <source>Split / Merge Columns</source>
        <translation>分列/合并列</translation>
    </message>
</context>
<context>
    <name>DA::DATableColumnOps</name>
    <message>
        <location filename="../DAGui/Table/Ops/DATableColumnOps.cpp" line="+172"/>
        <source>Please select a valid column</source>
        <translation>请选择正确的列</translation>
    </message>
    <message>
        <location line="+152"/>
        <source>Computed column(s) %1 became invalid because their dependency column(s) were removed</source>
        <translation>计算列 %1 因依赖列被删除已失效</translation>
    </message>
    <message>
        <location line="-242"/>
        <source>Warning</source>
        <translation>警告</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>The name of the new column to be inserted must be specified</source>
        <translation>必须指定列的名字</translation>
    </message>
    <message>
        <location line="-31"/>
        <source>Column Operations</source>
        <translation>列操作</translation>
    </message>
</context>
<context>
    <name>DA::DATableColumnViewController</name>
    <message>
        <location filename="../DAGui/Table/Controllers/DATableColumnViewController.cpp" line="+312"/>
        <source>Freeze Columns</source>
        <translation>冻结列</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Freeze the first N columns (added to already frozen columns, 0 = no change):</source>
        <translation>冻结前 N 列（追加到已冻结的列，0 = 不做修改）：</translation>
    </message>
    <message>
        <location line="+232"/>
        <source>Column names must be unique</source>
        <translation>列名不能重复</translation>
    </message>
    <message>
        <location line="-38"/>
        <source>Manage Columns</source>
        <translation>列管理</translation>
    </message>
    <message>
        <location line="+100"/>
        <source>Rename and update column view</source>
        <translation>重命名并更新列视图</translation>
    </message>
</context>
<context>
    <name>DA::DATableComputedColumnController</name>
    <message>
        <location filename="../DAGui/Table/Controllers/DATableComputedColumnController.cpp" line="+180"/>
        <source>The table is read-only and does not support computed columns</source>
        <translation>只读表格不支持计算列</translation>
    </message>
    <message>
        <location line="+23"/>
        <source>The formula must not reference the target column itself</source>
        <translation>公式不得引用目标列自身</translation>
    </message>
    <message>
        <location line="+163"/>
        <source>Rename Column</source>
        <translation>重命名列</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>%1 computed column(s) reference the renamed column(s): %2. Their references will be updated automatically. Continue?</source>
        <translation>有 %1 个计算列引用被改名的列：%2。其引用将自动批量更新，是否继续？</translation>
    </message>
    <message>
        <location line="-115"/>
        <source>Recompute All Computed Columns</source>
        <translation>重算全部计算列</translation>
    </message>
    <message>
        <location line="-100"/>
        <location line="+139"/>
        <source>Failed to evaluate the formula of computed column &quot;%1&quot;: %2</source>
        <translation>计算列“%1”公式求值失败：%2</translation>
    </message>
    <message>
        <location line="-64"/>
        <source>Column &quot;%1&quot; has no computed formula</source>
        <translation>列“%1”没有计算公式</translation>
    </message>
</context>
<context>
    <name>DA::DATableComputedColumnStore</name>
    <message>
        <location filename="../DAGui/Table/Metadata/DATableComputedColumnStore.cpp" line="+470"/>
        <source>Valid</source>
        <translation>有效</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Needs Recompute</source>
        <translation>待重算</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Invalid</source>
        <translation>失效</translation>
    </message>
</context>
<context>
    <name>DA::DATableConditionalFormatController</name>
    <message>
        <location filename="../DAGui/Table/Controllers/DATableConditionalFormatController.cpp" line="+63"/>
        <location line="+35"/>
        <location line="+79"/>
        <source>Please select a column first</source>
        <translation>请先选择列</translation>
    </message>
    <message>
        <location line="-76"/>
        <location line="+32"/>
        <source>Clear Conditional Format Rules</source>
        <translation>清除条件格式规则</translation>
    </message>
    <message>
        <location line="-22"/>
        <source>The selected columns have no conditional format rules</source>
        <translation>所选列没有条件格式规则</translation>
    </message>
    <message>
        <location line="+19"/>
        <source>The table has no conditional format rules</source>
        <translation>本表没有条件格式规则</translation>
    </message>
    <message>
        <location line="+95"/>
        <source>Blue</source>
        <translation>蓝色</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Green</source>
        <translation>绿色</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Red</source>
        <translation>红色</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Yellow</source>
        <translation>黄色</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Cyan</source>
        <translation>青色</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Purple</source>
        <translation>紫色</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Data Bars</source>
        <translation>数据条</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Gradient Fill</source>
        <translation>渐变填充</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>%1 Gradient Fill</source>
        <translation>%1渐变填充</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>Solid Fill</source>
        <translation>实心填充</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>%1 Solid Fill</source>
        <translation>%1实心填充</translation>
    </message>
    <message>
        <location line="+9"/>
        <location line="+30"/>
        <location line="+54"/>
        <source>Other Rules...</source>
        <translation>其他规则...</translation>
    </message>
    <message>
        <location line="-77"/>
        <source>Color Scales</source>
        <translation>色阶</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>%1-Color Scale</source>
        <translation>%1色色阶</translation>
    </message>
    <message>
        <location line="+25"/>
        <source>Highlight Cells Rules</source>
        <translation>突出显示单元格规则</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Greater Than...</source>
        <translation>大于...</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Less Than...</source>
        <translation>小于...</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Between...</source>
        <translation>介于...</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Equal To...</source>
        <translation>等于...</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Text Contains...</source>
        <translation>文本包含...</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>A Date Occurring</source>
        <translation>发生日期</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Yesterday</source>
        <translation>昨天</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Today</source>
        <translation>今天</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Tomorrow</source>
        <translation>明天</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>In the Last 7 Days</source>
        <translation>最近 7 天</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Last Week</source>
        <translation>上周</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>This Week</source>
        <translation>本周</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Next Week</source>
        <translation>下周</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Last Month</source>
        <translation>上月</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>This Month</source>
        <translation>本月</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Next Month</source>
        <translation>下月</translation>
    </message>
    <message>
        <location line="+19"/>
        <source>Duplicate Values...</source>
        <translation>重复值...</translation>
    </message>
    <message>
        <location line="+11"/>
        <source>Clear Rules</source>
        <translation>清除规则</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Clear Rules from Selected Columns</source>
        <translation>清除所选列的规则</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Clear Rules from Entire Sheet</source>
        <translation>清除全表的规则</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Custom Rules...</source>
        <translation>自定义设置...</translation>
    </message>
    <message>
        <location line="+17"/>
        <source>Change Conditional Format Rules</source>
        <translation>更改条件格式规则</translation>
    </message>
</context>
<context>
    <name>DA::DATableDisplayFormatComboBox</name>
    <message>
        <location filename="../DAGui/Table/Views/DATableDisplayFormatComboBox.cpp" line="+38"/>
        <location line="+31"/>
        <source>General</source>
        <translation>通用</translation>
    </message>
    <message>
        <location line="-30"/>
        <location line="+32"/>
        <source>Number</source>
        <translation>数值</translation>
    </message>
    <message>
        <location line="-31"/>
        <location line="+32"/>
        <source>Scientific</source>
        <translation>科学计数法</translation>
    </message>
    <message>
        <location line="-31"/>
        <location line="+32"/>
        <source>Percentage</source>
        <translation>百分比</translation>
    </message>
    <message>
        <location line="-31"/>
        <location line="+34"/>
        <source>Date/Time</source>
        <translation>日期时间</translation>
    </message>
    <message>
        <location line="-33"/>
        <location line="+34"/>
        <source>Datetime as Number</source>
        <translation>时间显示为数字</translation>
    </message>
    <message>
        <location line="-33"/>
        <location line="+36"/>
        <source>Text</source>
        <translation>文本</translation>
    </message>
</context>
<context>
    <name>DA::DATableFillOps</name>
    <message>
        <location filename="../DAGui/Table/Ops/DATableFillOps.cpp" line="+124"/>
        <source>Fill down</source>
        <translation>向下填充</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Fill up</source>
        <translation>向上填充</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Fill forward (ffill)</source>
        <translation>向下填充空值(ffill)</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Fill backward (bfill)</source>
        <translation>向上填充空值(bfill)</translation>
    </message>
    <message>
        <location line="-24"/>
        <location line="+64"/>
        <source>Cannot fill a read-only data source</source>
        <translation>只读数据源不能填充</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Please select cells to fill</source>
        <translation>请先选中要填充的单元格</translation>
    </message>
    <message>
        <location line="+30"/>
        <source>Failed to generate the fill series</source>
        <translation>生成填充序列失败</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>Fill series</source>
        <translation>序列填充</translation>
    </message>
    <message>
        <location line="-137"/>
        <source>Fill failed: the content does not match the column data type</source>
        <translation>填充失败：内容与列数据类型不匹配</translation>
    </message>
    <message>
        <location line="-39"/>
        <source>Fill Operations</source>
        <translation>填充操作</translation>
    </message>
</context>
<context>
    <name>DA::DATableFindController</name>
    <message>
        <location filename="../DAGui/Table/Controllers/DATableFindController.cpp" line="+361"/>
        <source>This data source is read-only and cannot be modified.</source>
        <translation>该数据源为只读，无法修改</translation>
    </message>
    <message>
        <location line="+14"/>
        <location line="+22"/>
        <location line="+51"/>
        <source>No matches found</source>
        <translation>未找到匹配项</translation>
    </message>
    <message>
        <location line="-45"/>
        <source>Replace All</source>
        <translation>全部替换</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Too many cells will be changed (%1). This operation cannot be undone. Continue?</source>
        <translation>改动量过大（%1 格），本次替换将不可撤销，是否继续？</translation>
    </message>
</context>
<context>
    <name>DA::DATableMetadata</name>
    <message>
        <location filename="../DAGui/Table/Metadata/DATableMetadata.cpp" line="+241"/>
        <source>Cell styles</source>
        <translation>样式</translation>
    </message>
    <message>
        <location line="+9"/>
        <source>Conditional format rules</source>
        <translation>条件格式规则</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Computed columns</source>
        <translation>计算列</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Validation rules</source>
        <translation>校验规则</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Cell notes</source>
        <translation>批注</translation>
    </message>
    <message>
        <location line="-12"/>
        <source>Column view settings</source>
        <translation>列视图设置</translation>
    </message>
</context>
<context>
    <name>DA::DATableNavigationService</name>
    <message>
        <location filename="../DAGui/Table/Controllers/DATableNavigationService.cpp" line="+100"/>
        <source>Row number is out of range</source>
        <translation>行号超出范围</translation>
    </message>
    <message>
        <location line="+27"/>
        <source>Index label not found: %1</source>
        <translation>未找到索引标签：%1</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>There are %1 rows with this index label; jumped to the first one</source>
        <translation>有 %1 行使用该索引标签，已跳到第一个</translation>
    </message>
    <message>
        <location line="+27"/>
        <source>Column not found: %1</source>
        <translation>未找到列名：%1</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>There are %1 columns with this name; used the first one</source>
        <translation>有 %1 个同名列，已取第一个</translation>
    </message>
    <message>
        <location line="+53"/>
        <location line="+63"/>
        <source>The column &quot;%1&quot; was hidden and has been made visible</source>
        <translation>列&quot;%1&quot;已隐藏，现已显示</translation>
    </message>
</context>
<context>
    <name>DA::DATableNoteController</name>
    <message>
        <location filename="../DAGui/Table/Controllers/DATableNoteController.cpp" line="+41"/>
        <source>Please select a cell to annotate</source>
        <translation>请先选中要批注的单元格</translation>
    </message>
    <message>
        <location line="+93"/>
        <source>Please select a cell whose note is to be deleted</source>
        <translation>请先选中要删除批注的单元格</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>The selected cell has no note</source>
        <translation>选中单元格没有批注</translation>
    </message>
    <message>
        <location line="+21"/>
        <source>This table has no notes</source>
        <translation>本表没有批注</translation>
    </message>
</context>
<context>
    <name>DA::DATableNoteEditDialog</name>
    <message>
        <location filename="../DAGui/Table/Dialogs/DATableNoteEditDialog.cpp" line="+31"/>
        <source>Cell Note</source>
        <translation>单元格批注</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Enter note text...</source>
        <translation>输入批注文本...</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Delete</source>
        <translation>删除</translation>
    </message>
</context>
<context>
    <name>DA::DATableQuickPlotController</name>
    <message>
        <location filename="../DAGui/Table/Controllers/DATableQuickPlotController.cpp" line="+168"/>
        <source>The chart area is not available</source>
        <translation>绘图区不可用</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Failed to transfer to the chart area</source>
        <translation>转入绘图区失败</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>The chart has been transferred to the chart area</source>
        <translation>已转入绘图区</translation>
    </message>
</context>
<context>
    <name>DA::DATableQuickPlotSettingWidget</name>
    <message>
        <location filename="../DAGui/Table/Chart/DATableQuickPlotSettingWidget.cpp" line="+253"/>
        <source>Open a quick plot from the data table to configure it here</source>
        <translation>请先在数据表格中打开快速绘图，再在此处设置</translation>
    </message>
    <message>
        <location line="-94"/>
        <source>Chart</source>
        <translation>图表</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Chart type</source>
        <translation>图型</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Columns</source>
        <translation>列</translation>
    </message>
    <message>
        <location line="-8"/>
        <source>Chart type (unavailable types are disabled with the reason)</source>
        <translation>图型（不满足当前选区的置灰并给出原因）</translation>
    </message>
    <message>
        <location line="+12"/>
        <source>Data roles</source>
        <translation>数据角色</translation>
    </message>
    <message>
        <location line="+32"/>
        <source>Update to current selection</source>
        <translation>更新为当前选区</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Re-bind the chart to the current column selection</source>
        <translation>按当前表格选区重新绑定绘图</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Refresh</source>
        <translation>刷新</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Redraw with the current data</source>
        <translation>按当前数据重绘</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>Transfer to chart area</source>
        <translation>转入绘图区</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Create a formal chart from this quick plot</source>
        <translation>把当前快速绘图转成正式图表</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>New figure tab</source>
        <translation>新建绘图标签页</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Append to current chart</source>
        <translation>追加到当前图表</translation>
    </message>
</context>
<context>
    <name>DA::DATableQuickPlotWindow</name>
    <message>
        <location filename="../DAGui/Table/Chart/DATableQuickPlotWindow.cpp" line="+90"/>
        <source>Select one or more columns first</source>
        <translation>请先选择一列或多列</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>The current data is not a table and cannot be plotted</source>
        <translation>当前数据不是表格型数据，无法快速绘图</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>The selection has no numeric column</source>
        <translation>当前选区没有数值列</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Select a numeric column together with the time column</source>
        <translation>请再选一列数值列</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>This combination of columns is not supported yet. Select one category column plus one numeric column, or only numeric columns</source>
        <translation>当前列组合暂不支持，请选择「一个分类列 + 一个数值列」或纯数值列</translation>
    </message>
    <message>
        <location line="+13"/>
        <source>Line</source>
        <translation>折线</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Scatter</source>
        <translation>散点图</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Histogram</source>
        <translation>直方图</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Box plot</source>
        <translation>箱线图</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Bar</source>
        <translation>柱状</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Multi-series line</source>
        <translation>多序列折线</translation>
    </message>
    <message>
        <location line="+71"/>
        <source>Mean</source>
        <translation>平均值</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Median</source>
        <translation>中位数线</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Sum</source>
        <translation>求和</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Count</source>
        <translation>计数</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Std</source>
        <translation>标准差</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Var</source>
        <translation>方差</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Min</source>
        <translation>最小值</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Max</source>
        <translation>最大值</translation>
    </message>
    <message>
        <location line="+25"/>
        <source>the 3D surface preview interpolates sampled points into a 30x30 grid (%1 of %2 rows were used); transfer the chart to the chart area to rebuild it with all rows</source>
        <translation>3D 曲面预览把采样后的散点插值成 30×30 网格（只用了 %1 / %2 行）；可用「转入绘图区」按全量数据重建</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>the data source cannot be read in full, so only %1 of %2 rows were drawn</source>
        <translation>数据源无法全量取数，只绘制了 %1 / %2 行</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>the data was sampled before drawing</source>
        <translation>绘制前对数据做了采样</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>data fetching stopped at the budget limit to keep the UI responsive, so only part of the rows were read</source>
        <translation>取数触及预算上限（为避免界面卡死）而提前停止，只读取了部分行</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>the aggregation is computed from the sample, so bar heights and boxes are approximate</source>
        <translation>聚合基于采样计算，柱高/箱线为近似值</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>only the top %1 of %2 categories are drawn</source>
        <translation>只绘制了前 %1 类（共 %2 类）</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Quick plot is truncated: %1.</source>
        <translation>快速绘图未绘制全部数据：%1。</translation>
    </message>
    <message>
        <location line="+139"/>
        <source>Loading data...</source>
        <translation>正在取数…</translation>
    </message>
    <message>
        <location line="-39"/>
        <source>Based on %1 of %2 sampled rows</source>
        <translation>基于 %1 / %2 行采样</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Aggregation uses the sample</source>
        <translation>聚合结果基于采样</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Ignored %1 rows with missing values</source>
        <translation>已忽略 %1 行缺失值</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Showing top %1 of %2 categories</source>
        <translation>显示前 %1 类 / 共 %2 类</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Sample limited: data fetching stopped at the budget limit</source>
        <translation>样本受限：取数触及预算上限，图表只使用受限样本</translation>
    </message>
    <message>
        <location line="+3"/>
        <location line="+188"/>
        <source>The data has changed, click Refresh to redraw</source>
        <translation>数据已变化，点击刷新</translation>
    </message>
    <message>
        <location line="-44"/>
        <source>The previous chart type is not available for the new selection, switched to the default type</source>
        <translation>新选区不支持原来的图型，已切换为默认图型</translation>
    </message>
    <message>
        <location line="-389"/>
        <source>Contour</source>
        <translation>等高线</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Error bar</source>
        <translation>误差棒</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Vector field</source>
        <translation>向量场</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Multi-bar</source>
        <translation>多重柱状</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>3D surface</source>
        <translation>3D 曲面</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>3D line</source>
        <translation>3D 线图</translation>
    </message>
    <message>
        <location line="+13"/>
        <source>Bar (count)</source>
        <translation>柱状（计数）</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Bar (aggregate)</source>
        <translation>柱状（聚合）</translation>
    </message>
    <message>
        <location line="+12"/>
        <location line="+6"/>
        <source>Requires at least 1 numeric column</source>
        <translation>需要至少 1 列数值</translation>
    </message>
    <message>
        <location line="-4"/>
        <source>Requires 2 numeric columns</source>
        <translation>需要 2 列数值</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Requires 1 numeric column</source>
        <translation>需要 1 列数值</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Requires 1 category column, or a low-cardinality numeric column</source>
        <translation>需要 1 列分类，或低基数数值列</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Requires 3 numeric columns, or 1 time column and 2 numeric columns</source>
        <translation>需要 3 列数值，或 1 列时间 + 2 列数值</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Requires 3 numeric columns</source>
        <translation>需要 3 列数值</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Requires 4 numeric columns</source>
        <translation>需要 4 列数值</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Requires 1 category column and at least 2 numeric columns</source>
        <translation>需要 1 列分类 + 至少 2 列数值</translation>
    </message>
    <message>
        <location line="+289"/>
        <source>%1 (manual)</source>
        <translation>%1（手动配置）</translation>
    </message>
</context>
<context>
    <name>DA::DATableRenameOps</name>
    <message>
        <location filename="../DAGui/Table/Ops/DATableRenameOps.cpp" line="+67"/>
        <source>Column name cannot be empty</source>
        <translation>列名不能为空</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Column name &quot;%1&quot; already exists, please use another name</source>
        <translation>列名&quot;%1&quot;已存在，请使用其他名称</translation>
    </message>
    <message>
        <location line="-32"/>
        <source>Rename Column</source>
        <translation>重命名列</translation>
    </message>
</context>
<context>
    <name>DA::DATableReshapeOps</name>
    <message>
        <location filename="../DAGui/Table/Ops/DATableReshapeOps.cpp" line="+73"/>
        <source>%1_GroupBy</source>
        <translation>%1_分组聚合</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Group-by aggregation of %1</source>
        <translation>生成%1的分组聚合结果</translation>
    </message>
    <message>
        <location line="+35"/>
        <source>Reshape failed: %1</source>
        <translation>形状变换失败：%1</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>Melt table in place</source>
        <translation>就地宽转长</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Transpose table in place</source>
        <translation>就地转置</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>%1_Melted</source>
        <translation>%1_宽转长</translation>
    </message>
    <message>
        <location line="+0"/>
        <source>Melt (wide to long) of %1</source>
        <translation>生成%1的宽转长结果</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>%1_Transposed</source>
        <translation>%1_转置</translation>
    </message>
    <message>
        <location line="+0"/>
        <source>Transpose of %1</source>
        <translation>生成%1的转置结果</translation>
    </message>
    <message>
        <location line="-87"/>
        <source>Reshape Operations</source>
        <translation>形状变换</translation>
    </message>
</context>
<context>
    <name>DA::DATableResultOps</name>
    <message>
        <location filename="../DAGui/Table/Ops/DATableResultOps.cpp" line="+114"/>
        <source>(no table metadata to clear)</source>
        <translation>（无需要清除的表元数据）</translation>
    </message>
    <message>
        <location line="+4"/>
        <location line="+22"/>
        <source>Replace In Place</source>
        <translation>就地替换</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>The table is very large (%1 cells). Keeping the old data for undo would double memory usage, so this in-place replacement will NOT be undoable. Continue?</source>
        <translation>表格过大（%1 单元格）。保留旧数据用于撤销将使内存翻倍，本次就地替换将不可撤销。是否继续？</translation>
    </message>
    <message>
        <location line="-99"/>
        <source>Result Operations</source>
        <translation>结果落库</translation>
    </message>
    <message>
        <location line="+77"/>
        <source>Replacing in place will clear the following table metadata:
%1

Data and metadata share one undo unit (Ctrl+Z restores both). Continue?</source>
        <translation>就地替换将清除本表的以下元数据：
%1

数据与元数据共用一个撤销单元（Ctrl+Z 一并还原）。是否继续？</translation>
    </message>
</context>
<context>
    <name>DA::DATableRowOps</name>
    <message>
        <location filename="../DAGui/Table/Ops/DATableRowOps.cpp" line="+126"/>
        <source>Please select valid data cells</source>
        <translation>请选择正确的行</translation>
    </message>
    <message>
        <location line="-87"/>
        <source>Row Operations</source>
        <translation>行操作</translation>
    </message>
</context>
<context>
    <name>DA::DATableSortController</name>
    <message>
        <location filename="../DAGui/Table/Controllers/DATableSortController.cpp" line="+182"/>
        <source>This data source is read-only and cannot be sorted.</source>
        <translation>该数据源为只读，无法排序</translation>
    </message>
    <message>
        <location line="+116"/>
        <source>Cannot sort: the column contains values of incomparable mixed types.</source>
        <translation>无法排序：该列包含不可比较的混合类型</translation>
    </message>
</context>
<context>
    <name>DA::DATableSortDialog</name>
    <message>
        <location filename="../DAGui/Table/Dialogs/DATableSortDialog.cpp" line="+42"/>
        <source>Sort</source>
        <translation>排序</translation>
    </message>
    <message>
        <location line="+35"/>
        <source>Add Condition</source>
        <translation>添加条件</translation>
    </message>
    <message>
        <location line="+16"/>
        <source>Column</source>
        <translation>列</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Sort On</source>
        <translation>排序依据</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Order</source>
        <translation>次序</translation>
    </message>
    <message>
        <location line="+70"/>
        <source>Values</source>
        <translation>数值</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Sorting always compares cell values (dates/numbers/text by their natural order)</source>
        <translation>排序始终比较单元格的值（日期/数值/文本按其自然顺序）</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Ascending</source>
        <translation>升序</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Descending</source>
        <translation>降序</translation>
    </message>
    <message>
        <location line="+17"/>
        <source>Move up</source>
        <translation>上移</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Move down</source>
        <translation>下移</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Duplicate condition</source>
        <translation>复制条件</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Delete condition</source>
        <translation>删除条件</translation>
    </message>
    <message>
        <location line="-38"/>
        <source>Index (Row Number)</source>
        <translation>索引（行号）</translation>
    </message>
    <message>
        <location line="-39"/>
        <source>Tip: sorting does not renumber rows. Use &quot;Clear Sort&quot; to restore the original row order.</source>
        <translation>提示：排序不会重新编号行，可用「清除排序」按索引恢复原始行顺序。</translation>
    </message>
    <message>
        <location line="+9"/>
        <source>OK</source>
        <translation>确定</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Cancel</source>
        <translation>取消</translation>
    </message>
</context>
<context>
    <name>DA::DATableStatsWidget</name>
    <message>
        <location filename="../DAGui/Table/Views/DATableStatsWidget.cpp" line="+158"/>
        <source>%1 rows × %2 cols</source>
        <translation>%1 行 × %2 列</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>%1 cols selected · %2 rows</source>
        <translation>已选 %1 列 · %2 行</translation>
    </message>
    <message>
        <location line="+64"/>
        <location line="+30"/>
        <source>Count</source>
        <translation>计数</translation>
    </message>
    <message>
        <location line="-29"/>
        <location line="+30"/>
        <source>Null</source>
        <translation>空值</translation>
    </message>
    <message>
        <location line="-27"/>
        <location line="+29"/>
        <source>Sum</source>
        <translation>求和</translation>
    </message>
    <message>
        <location line="-28"/>
        <location line="+29"/>
        <source>Mean</source>
        <translation>均值</translation>
    </message>
    <message>
        <location line="-28"/>
        <location line="+29"/>
        <source>Min</source>
        <translation>最小值</translation>
    </message>
    <message>
        <location line="-28"/>
        <location line="+29"/>
        <source>Max</source>
        <translation>最大值</translation>
    </message>
    <message>
        <location line="-26"/>
        <location line="+28"/>
        <source>Unique</source>
        <translation>唯一值数</translation>
    </message>
    <message>
        <location line="-20"/>
        <source>&lt;b&gt;Per-column details&lt;/b&gt;</source>
        <translation>&lt;b&gt;逐列明细&lt;/b&gt;</translation>
    </message>
    <message>
        <location line="-38"/>
        <source>Selection is too large; per-column details were not computed</source>
        <translation>选区过大，未计算明细</translation>
    </message>
    <message>
        <location line="-35"/>
        <source>%1 segments · %2 rows × %3 cols · %4 cells</source>
        <translation>%1 段 · %2 行 × %3 列 · %4 格</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Aggregation is not available for multi-range selections</source>
        <translation>多段选区不提供聚合</translation>
    </message>
    <message>
        <location line="-21"/>
        <source>Row %1 · %2: %3</source>
        <translation>第 %1 行 · %2：%3</translation>
    </message>
    <message>
        <location line="+57"/>
        <source>Statistics are not available for the current data source</source>
        <translation>当前数据源不支持选区统计</translation>
    </message>
</context>
<context>
    <name>DA::DATableStyleController</name>
    <message>
        <location filename="../DAGui/Table/Controllers/DATableStyleController.cpp" line="+134"/>
        <location line="+60"/>
        <location line="+108"/>
        <location line="+147"/>
        <location line="+50"/>
        <source>Please select a valid cell</source>
        <translation>请选择正确的单元格</translation>
    </message>
    <message>
        <location line="+181"/>
        <location line="+27"/>
        <source>Please select a valid column</source>
        <translation>请选择正确的列</translation>
    </message>
</context>
<context>
    <name>DA::DATableTypeOps</name>
    <message>
        <location filename="../DAGui/Table/Ops/DATableTypeOps.cpp" line="+63"/>
        <location line="+32"/>
        <location line="+39"/>
        <location line="+40"/>
        <source>Please select a valid column</source>
        <translation>请选择正确的列</translation>
    </message>
    <message>
        <location line="-135"/>
        <source>Type Operations</source>
        <translation>类型操作</translation>
    </message>
</context>
<context>
    <name>DA::DATableValidationController</name>
    <message>
        <location filename="../DAGui/Table/Controllers/DATableValidationController.cpp" line="+46"/>
        <source>Numeric range</source>
        <translation>数值区间</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Date range</source>
        <translation>日期区间</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Allowed values (enum)</source>
        <translation>枚举集合</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Not empty</source>
        <translation>非空</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Unique</source>
        <translation>唯一</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Regex (full match)</source>
        <translation>正则（整格匹配）</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>%1 (occurrence %2)</source>
        <translation>%1（第 %2 个同名列）</translation>
    </message>
    <message>
        <location line="+142"/>
        <source>Validation failed: %1</source>
        <translation>数据校验失败：%1</translation>
    </message>
    <message>
        <location line="+49"/>
        <source>No enabled validation rules yet — add rules first</source>
        <translation>暂无启用的校验规则——请先添加规则</translation>
    </message>
    <message>
        <location line="+26"/>
        <source>Row %1: %2</source>
        <translation>行 %1：%2</translation>
    </message>
    <message>
        <location line="+57"/>
        <source>Rename Column</source>
        <translation>重命名列</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>%1 validation rule(s) reference the renamed column(s): %2. Their references will be updated automatically. Continue?</source>
        <translation>有 %1 条校验规则引用被改名的列：%2。其引用将自动批量更新，是否继续？</translation>
    </message>
</context>
<context>
    <name>DA::DATableViewStateController</name>
    <message>
        <location filename="../DAGui/Table/Controllers/DATableViewStateController.cpp" line="+60"/>
        <source>Some column view settings were dropped because the table columns have changed.</source>
        <translation>表格的列已变化，部分列视图设置已被丢弃</translation>
    </message>
</context>
<context>
    <name>DA::DATextAlignmentEditWidget</name>
    <message>
        <location filename="../3rdparty/DAWidgets/src/DATextAlignmentEditWidget.cpp" line="+142"/>
        <source>Align Left</source>
        <translation>左对齐</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Align Center</source>
        <translation>居中</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Align Right</source>
        <translation>右对齐</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Align Top</source>
        <translation>顶端对齐</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Align Middle</source>
        <translation>垂直居中</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Align Bottom</source>
        <translation>底端对齐</translation>
    </message>
</context>
<context>
    <name>DA::DATimeFormatEditWidget</name>
    <message>
        <location filename="../3rdparty/DAWidgets/src/DATimeFormatEditWidget.cpp" line="+59"/>
        <source>example: 8:5</source>
        <translation>示例：8:5</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>example: 08:05</source>
        <translation>示例：08:05</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>example: 8:5:12</source>
        <translation>示例：8:5:12</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>example: 08:05:12</source>
        <translation>示例：08:05:12</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>example: 2017-8-1</source>
        <translation>示例：2017-8-1</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>example: 2017-8-1 8:5</source>
        <translation>示例：2017-8-1 8:5</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>example: 2017-8-1 8:5:12</source>
        <translation>示例：2017-8-1 8:5:12</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>example: 2017-08-01</source>
        <translation>示例：2017-08-01</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>example: 2017-08-01 08:05</source>
        <translation>示例：2017-08-01 08:05</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>example: 2017-08-01 08:05:12</source>
        <translation>示例：2017-08-01 08:05:12</translation>
    </message>
</context>
<context>
    <name>DA::DAToolBox</name>
    <message>
        <location filename="../DAGui/Workflow/DAToolBox.cpp" line="+108"/>
        <source>Favorite</source>
        <translation>收藏</translation>
    </message>
</context>
<context>
    <name>DA::DATreeModel</name>
    <message>
        <location filename="../DAGui/Common/DATreeModel.cpp" line="+114"/>
        <source>DATreeModel encountered invalid item</source>
        <translation>DATreeModel遇到无效的item</translation>
    </message>
</context>
<context>
    <name>DA::DATxtFileImportDialog</name>
    <message>
        <location filename="../DAGui/Table/Dialogs/DATxtFileImportDialog.cpp" line="+49"/>
        <source>,(comma)</source>
        <translation>,逗号</translation>
    </message>
    <message>
        <location line="+1"/>
        <source> (space)</source>
        <translation>空格</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>\t(tab stop)</source>
        <translation>tab制表位</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>;(semicolon)</source>
        <translation>;分号</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>_(underscore)</source>
        <translation>_下横杠</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>-(dash)</source>
        <translation>-横杠</translation>
    </message>
    <message>
        <location line="+137"/>
        <source>Error</source>
        <translation>错误</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Failed to read text file(%1), reason: %2</source>
        <translation>读取文本文件(%1)失败，原因：%2</translation>
    </message>
</context>
<context>
    <name>DA::DAUndoHistoryWidget</name>
    <message>
        <location filename="../3rdparty/DAWidgets/src/DAUndoHistoryWidget.cpp" line="+22"/>
        <source>Undo depth:</source>
        <translation>撤销深度：</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Maximum number of undo steps kept per table page (larger uses more memory for swap-type commands)</source>
        <translation>每个表格页保留的最大撤销步数（调大对转置类命令会增加内存占用）</translation>
    </message>
</context>
<context>
    <name>DA::DAVirtualScrollBar</name>
    <message>
        <location filename="../DAGui/Table/Views/DAVirtualScrollBar.cpp" line="+221"/>
        <source>Row %1 of %2</source>
        <translation>第 %1 行 / 共 %2 行</translation>
    </message>
    <message>
        <location line="+126"/>
        <source>Go To Row...</source>
        <translation>定位到行...</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>First Row</source>
        <translation>首行</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Last Row</source>
        <translation>尾行</translation>
    </message>
</context>
<context>
    <name>DA::DAWorkbenchAboutDialog</name>
    <message>
        <location filename="../APP/Dialog/DAWorkbenchAboutDialog.cpp" line="+138"/>
        <source>Version %1.%2.%3</source>
        <translation>版本 %1.%2.%3</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>AI Agent driven data analysis workbench</source>
        <translation>AI Agent 驱动的数据分析工作平台</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>The third-party libraries listed above retain their original licenses, please refer to the corresponding projects for details.</source>
        <translation>上述第三方库保留其原始许可证，详见对应项目。</translation>
    </message>
    <message>
        <location line="+20"/>
        <source>DAWorkbench is an AI Agent driven data analysis workbench built on C++17/Qt, featuring a directed-graph workflow engine, embedded Python (pandas/numpy) data processing, interactive publication-grade charting, and a plugin architecture supporting both C++ and Python extensions.</source>
        <translation>DAWorkbench 是一个基于 C++17/Qt 的 AI Agent 驱动数据分析工作平台，具备有向图工作流引擎、内嵌 Python（pandas/numpy）数据处理、交互式出版级图表绘制，以及同时支持 C++ 与 Python 扩展的插件架构。</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>This software is open source under the LGPL v3.0 license.</source>
        <translation>本软件基于 LGPL v3.0 许可证开源。</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Project homepage: %1</source>
        <translation>项目主页：%1</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Documentation: %1</source>
        <translation>文档：%1</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Contact email: %1</source>
        <translation>联系邮箱：%1</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>C++ Third-Party Libraries</source>
        <translation>C++ 第三方库</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Application and UI framework</source>
        <translation>应用程序与 UI 框架</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Ribbon style main window framework</source>
        <translation>Ribbon 风格主窗口框架</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>Advanced docking system</source>
        <translation>高级停靠系统</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Plotting engine (maintained fork with QwtFigure extensions)</source>
        <translation>绘图引擎（维护分支，含 QwtFigure 扩展）</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Logging library</source>
        <translation>日志库</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Seamless C++/Python interoperability</source>
        <translation>C++/Python 无缝互操作</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>ZIP archive reading/writing</source>
        <translation>ZIP 压缩包读写</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Data compression</source>
        <translation>数据压缩</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Ordered hash map</source>
        <translation>有序哈希表</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Lightweight CTK widget set</source>
        <translation>轻量 CTK 控件集</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>General purpose widgets</source>
        <translation>通用控件</translation>
    </message>
    <message>
        <location line="+4"/>
        <location line="+35"/>
        <source>Name</source>
        <translation>名称</translation>
    </message>
    <message>
        <location line="-34"/>
        <location line="+35"/>
        <source>Usage</source>
        <translation>用途</translation>
    </message>
    <message>
        <location line="-34"/>
        <location line="+35"/>
        <source>License</source>
        <translation>许可证</translation>
    </message>
    <message>
        <location line="-34"/>
        <source>Version</source>
        <translation>版本</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>Python Dependencies</source>
        <translation>Python 依赖</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Embedded Python interpreter: %1</source>
        <translation>内嵌 Python 解释器：%1</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Core data analysis</source>
        <translation>核心数据分析</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Numerical computing</source>
        <translation>数值计算</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Scientific computing</source>
        <translation>科学计算</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Excel file reading/writing</source>
        <translation>Excel 文件读写</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Text encoding detection</source>
        <translation>文本编码检测</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Arrow/Parquet data format</source>
        <translation>Arrow/Parquet 数据格式</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Plotting foundation</source>
        <translation>绘图基础</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Statistical plotting</source>
        <translation>统计绘图</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Wavelet analysis</source>
        <translation>小波分析</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>AI Agent orchestration framework</source>
        <translation>AI Agent 编排框架</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>LLM service integration</source>
        <translation>LLM 服务集成</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>LangGraph command line tools</source>
        <translation>LangGraph 命令行工具</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Data model validation</source>
        <translation>数据模型校验</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Token counting</source>
        <translation>Token 计数</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Python logging</source>
        <translation>Python 日志</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Type hint backports</source>
        <translation>类型注解向后移植</translation>
    </message>
</context>
<context>
    <name>DAAligmentEditWidget</name>
    <message>
        <location filename="../3rdparty/DAWidgets/src/DAAligmentEditWidget.ui" line="+20"/>
        <source>Aligment Edit Widget</source>
        <translation>对齐编辑控件</translation>
    </message>
    <message>
        <location line="+21"/>
        <source>Aligment Left</source>
        <translation>左对齐</translation>
    </message>
    <message>
        <location line="+17"/>
        <source>Aligment Right</source>
        <translation>右对齐</translation>
    </message>
    <message>
        <location line="+17"/>
        <source>Aligment Top</source>
        <translation>顶端对齐</translation>
    </message>
    <message>
        <location line="+17"/>
        <source>Aligment Bottom</source>
        <translation>底端对齐</translation>
    </message>
    <message>
        <location line="+17"/>
        <source>Aligment Center</source>
        <translation>居中对齐</translation>
    </message>
</context>
<context>
    <name>DAAligmentPositionEditWidget</name>
    <message>
        <location filename="../3rdparty/DAWidgets/src/DAAligmentPositionEditWidget.ui" line="+20"/>
        <source>Aligment Position</source>
        <translation>对齐位置</translation>
    </message>
</context>
<context>
    <name>DAAppController</name>
    <message>
        <location filename="../APP/Controller/DAAppChartActionHandler.cpp" line="-667"/>
        <location filename="../APP/Controller/DAAppControllerAgent.cpp" line="-106"/>
        <location filename="../APP/Controller/DAAppControllerConnections.cpp" line="+140"/>
        <location filename="../APP/Controller/DAAppControllerCore.cpp" line="-996"/>
        <location filename="../APP/Controller/DAAppControllerPage.cpp" line="-348"/>
        <location filename="../APP/Controller/DAAppControllerProject.cpp" line="-194"/>
        <location filename="../APP/Controller/DAAppControllerView.cpp" line="-50"/>
        <location filename="../APP/Controller/DAAppDataActionHandler.cpp" line="-638"/>
        <location filename="../APP/Controller/DAAppTableActionHandler.cpp" line="-218"/>
        <location filename="../APP/Controller/DAAppWorkflowActionHandler.cpp" line="-238"/>
        <location filename="../APP/DAAppController.cpp" line="+140"/>
        <source>DA</source>
        <translation>DA</translation>
    </message>
</context>
<context>
    <name>DAAppRibbonArea</name>
    <message>
        <location line="+11"/>
        <location filename="../APP/Controller/DAAppControllerAgent.cpp" line="+11"/>
        <location filename="../APP/Controller/DAAppControllerConnections.cpp" line="+11"/>
        <location filename="../APP/Controller/DAAppControllerCore.cpp" line="+11"/>
        <location filename="../APP/Controller/DAAppControllerPage.cpp" line="+11"/>
        <location filename="../APP/Controller/DAAppControllerProject.cpp" line="+11"/>
        <location filename="../APP/Controller/DAAppControllerView.cpp" line="+11"/>
        <location filename="../APP/Controller/DAAppDataActionHandler.cpp" line="+11"/>
        <location filename="../APP/Controller/DAAppTableActionHandler.cpp" line="+11"/>
        <location filename="../APP/Controller/DAAppWorkflowActionHandler.cpp" line="+11"/>
        <location filename="../APP/DAAppController.cpp" line="+11"/>
        <source>Warning</source>
        <translation>警告</translation>
    </message>
    <message>
        <location line="+1"/>
        <location filename="../APP/Controller/DAAppControllerAgent.cpp" line="+1"/>
        <location filename="../APP/Controller/DAAppControllerConnections.cpp" line="+1"/>
        <location filename="../APP/Controller/DAAppControllerCore.cpp" line="+1"/>
        <location filename="../APP/Controller/DAAppControllerPage.cpp" line="+1"/>
        <location filename="../APP/Controller/DAAppControllerProject.cpp" line="+1"/>
        <location filename="../APP/Controller/DAAppControllerView.cpp" line="+1"/>
        <location filename="../APP/Controller/DAAppDataActionHandler.cpp" line="+1"/>
        <location filename="../APP/Controller/DAAppTableActionHandler.cpp" line="+1"/>
        <location filename="../APP/Controller/DAAppWorkflowActionHandler.cpp" line="+1"/>
        <location filename="../APP/DAAppController.cpp" line="+1"/>
        <source>The current function is not implemented, only the UI is reserved, please pay attention: https://gitee.com/czyt1988/data-work-flow</source>
        <translation>当前功能未实现，仅保留UI，请留意：https://gitee.com/czyt1988/data-work-flow</translation>
    </message>
</context>
<context>
    <name>DAAxObjectExcelWrapper</name>
    <message>
        <location filename="../DAAxOfficeWrapper/DAAxObjectExcelWrapper.cpp" line="-711"/>
        <source>File &quot;%1&quot; does not exist</source>
        <translation>文件 &quot;%1&quot; 不存在</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Failed to open Excel file &quot;%1&quot;</source>
        <translation>无法打开 Excel 文件 &quot;%1&quot;</translation>
    </message>
</context>
<context>
    <name>DABrushEditWidget</name>
    <message>
        <location filename="../3rdparty/DAWidgets/src/DABrushEditWidget.ui" line="+20"/>
        <source>Brush Edit</source>
        <translation>画刷编辑</translation>
    </message>
</context>
<context>
    <name>DAChart3DCommonItemsSettingWidget</name>
    <message>
        <location filename="../DAGui/Chart/Setting3D/DAChart3DCommonItemsSettingWidget.ui" line="+14"/>
        <source>3D Common Item Setting</source>
        <translation>3D 通用元素设置</translation>
    </message>
</context>
<context>
    <name>DAChart3DSettingWidget</name>
    <message>
        <location filename="../DAGui/Chart/Setting3D/DAChart3DSettingWidget.ui" line="+14"/>
        <source>3D Chart Setting</source>
        <translation>3D 图表设置</translation>
    </message>
</context>
<context>
    <name>DAChartAdd3DBarWidget</name>
    <message>
        <location filename="../DAGui/Chart/AddItem/DAChartAdd3DBarWidget.ui" line="+14"/>
        <source>Add 3D Bar</source>
        <translation>添加 3D 柱状图</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Data Mode</source>
        <translation>数据模式</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>1D Series (one column)</source>
        <translation>一维序列（单列）</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>2D Grid (DataFrame as Z matrix)</source>
        <translation>二维网格（DataFrame 作为 Z 矩阵）</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>DataFrame</source>
        <translation>DataFrame</translation>
    </message>
    <message>
        <location line="+25"/>
        <source>Value Column</source>
        <translation>数值列</translation>
    </message>
    <message>
        <location line="+28"/>
        <source>Rows and columns of the DataFrame are used as Y and X coordinates, cell values as bar height.</source>
        <translation>DataFrame 的行和列分别作为 Y 和 X 坐标，单元格数值作为柱高</translation>
    </message>
</context>
<context>
    <name>DAChartAdd3DLineWidget</name>
    <message>
        <location filename="../DAGui/Chart/AddItem/DAChartAdd3DLineWidget.ui" line="+14"/>
        <source>Add 3D Line</source>
        <translation>添加 3D 折线图</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>DataFrame</source>
        <translation>DataFrame</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>X Column</source>
        <translation>X 列</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>Y Column</source>
        <translation>Y 列</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>Z Column</source>
        <translation>Z 列</translation>
    </message>
</context>
<context>
    <name>DAChartAdd3DSurfaceWidget</name>
    <message>
        <location filename="../DAGui/Chart/AddItem/DAChartAdd3DSurfaceWidget.ui" line="+14"/>
        <source>Add 3D Surface</source>
        <translation>添加 3D 曲面图</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Data Mode</source>
        <translation>数据模式</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>Grid (DataFrame as Z matrix)</source>
        <translation>网格（DataFrame 作为 Z 矩阵）</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Scatter (X/Y/Z columns)</source>
        <translation>散点（X/Y/Z 列）</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>DataFrame</source>
        <translation>DataFrame</translation>
    </message>
    <message>
        <location line="+25"/>
        <source>Rows and columns of the DataFrame are used as Y and X coordinates, cell values as Z height.</source>
        <translation>DataFrame 的行和列分别作为 Y 和 X 坐标，单元格数值作为 Z 高度</translation>
    </message>
    <message>
        <location line="+28"/>
        <source>X Column</source>
        <translation>X 列</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>Y Column</source>
        <translation>Y 列</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>Z Column</source>
        <translation>Z 列</translation>
    </message>
</context>
<context>
    <name>DAChartAddBoxChartWidget</name>
    <message>
        <location filename="../DAGui/Chart/AddItem/DAChartAddBoxChartWidget.ui" line="+14"/>
        <source>Add Box Chart</source>
        <translation>添加箱线图</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>DataFrame</source>
        <translation>DataFrame</translation>
    </message>
    <message>
        <location line="+15"/>
        <source>Columns</source>
        <translation>柱状</translation>
    </message>
    <message>
        <location line="+9"/>
        <source>Select columns to plot as box charts</source>
        <translation>选择要绘制箱线图的列</translation>
    </message>
</context>
<context>
    <name>DAChartAddContourWidget</name>
    <message>
        <location filename="../DAGui/Chart/AddItem/DAChartAddContourWidget.ui" line="+14"/>
        <source>Add Contour Map</source>
        <translation>添加等高线图</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>X</source>
        <translation>X</translation>
    </message>
    <message>
        <location line="+15"/>
        <source>Y</source>
        <translation>Y</translation>
    </message>
    <message>
        <location line="+15"/>
        <source>Value</source>
        <translation>值</translation>
    </message>
    <message>
        <location line="+28"/>
        <source>Select three columns (x, y, value) to render a contour map</source>
        <translation>选择三列（x、y、数值）以绘制等高线图</translation>
    </message>
</context>
<context>
    <name>DAChartAddHistogramWidget</name>
    <message>
        <location filename="../DAGui/Chart/AddItem/DAChartAddHistogramWidget.ui" line="+14"/>
        <source>Add Histogram</source>
        <translation>添加直方图</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Data Series</source>
        <translation>数据序列</translation>
    </message>
    <message>
        <location line="+15"/>
        <source>Bins</source>
        <translation>分箱</translation>
    </message>
    <message>
        <location line="+9"/>
        <source>Number of bins</source>
        <translation>分箱数量</translation>
    </message>
    <message>
        <location line="+23"/>
        <source>Y Axis</source>
        <translation>Y轴</translation>
    </message>
    <message>
        <location line="+9"/>
        <source>Count</source>
        <translation>计数</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>Density</source>
        <translation>密度</translation>
    </message>
</context>
<context>
    <name>DAChartAddMultiBarWidget</name>
    <message>
        <location filename="../DAGui/Chart/AddItem/DAChartAddMultiBarWidget.ui" line="+14"/>
        <source>Add Multi Bar Chart</source>
        <translation>添加多系列柱状图</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>X</source>
        <translation>X</translation>
    </message>
    <message>
        <location line="+29"/>
        <source>Y (Multiple)</source>
        <translation>Y（多选）</translation>
    </message>
    <message>
        <location line="+39"/>
        <source>Drag the data into the corresponding list. Multiple Y series will be grouped as bar sets.</source>
        <translation>将数据拖入对应列表，多个 Y 序列将分组为柱组</translation>
    </message>
</context>
<context>
    <name>DAChartAddOHLCSeriesWidget</name>
    <message>
        <location filename="../DAGui/Chart/AddItem/DAChartAddOHLCSeriesWidget.ui" line="+14"/>
        <source>Add XY Series</source>
        <translation>添加 XY 序列</translation>
    </message>
    <message>
        <location line="+16"/>
        <source>Time</source>
        <translation>时间</translation>
    </message>
    <message>
        <location line="+18"/>
        <source>Open</source>
        <translation>打开</translation>
    </message>
    <message>
        <location line="+15"/>
        <source>Hight</source>
        <translation>最高</translation>
    </message>
    <message>
        <location line="+15"/>
        <source>Low</source>
        <translation>最低</translation>
    </message>
    <message>
        <location line="+15"/>
        <source>Close</source>
        <translation>收盘</translation>
    </message>
</context>
<context>
    <name>DAChartAddSpectrogramWidget</name>
    <message>
        <location filename="../DAGui/Chart/AddItem/DAChartAddSpectrogramWidget.ui" line="+14"/>
        <source>Add Curve</source>
        <translation>折线图</translation>
    </message>
    <message>
        <location line="+23"/>
        <source>1.Data</source>
        <translation>1.数据</translation>
    </message>
    <message>
        <location line="+29"/>
        <source>&gt;&gt;</source>
        <translation>&gt;&gt;</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>2.Plot</source>
        <translation>2.绘图</translation>
    </message>
</context>
<context>
    <name>DAChartAddStatsBarplotWidget</name>
    <message>
        <location filename="../DAGui/Chart/AddItem/DAChartAddStatsBarplotWidget.ui" line="+14"/>
        <source>Barplot Settings</source>
        <translation>柱状图设置</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>X axis (categorical)</source>
        <translation>X 轴（分类）</translation>
    </message>
    <message>
        <location line="+15"/>
        <source>Y axis (numeric, optional — empty for countplot)</source>
        <translation>Y 轴（数值列，可选——留空则绘制计数图）</translation>
    </message>
    <message>
        <location line="+15"/>
        <source>Hue (optional grouping column)</source>
        <translation>分组列（可选）</translation>
    </message>
    <message>
        <location line="+21"/>
        <source>Statistics</source>
        <translation>数据统计</translation>
    </message>
    <message>
        <location line="+9"/>
        <source>Estimator</source>
        <translation>估计函数</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>mean</source>
        <translation>均值</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>median</source>
        <translation>中位数</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>sum</source>
        <translation>求和</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>count</source>
        <translation>计数</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>std</source>
        <translation>标准差</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>var</source>
        <translation>方差</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>min</source>
        <translation>最小值</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>max</source>
        <translation>最大值</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>Confidence interval</source>
        <translation>置信区间</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>None</source>
        <translation>无</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>68</source>
        <translation>68</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>95</source>
        <translation>95</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>99</source>
        <translation>99</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>Bootstrap iterations</source>
        <translation>Bootstrap 迭代次数</translation>
    </message>
    <message>
        <location line="+20"/>
        <source>Orientation</source>
        <translation>方向</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>vertical</source>
        <translation>垂直</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>horizontal</source>
        <translation>水平</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>Bar width</source>
        <translation>柱宽</translation>
    </message>
    <message>
        <location line="+23"/>
        <source>Show legend (hue)</source>
        <translation>显示图例（分组）</translation>
    </message>
</context>
<context>
    <name>DAChartAddStatsBoxplotWidget</name>
    <message>
        <location filename="../DAGui/Chart/AddItem/DAChartAddStatsBoxplotWidget.ui" line="+14"/>
        <source>Stats Boxplot Settings</source>
        <translation>统计箱线图设置</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Data (select one or more columns)</source>
        <translation>数据（选择一列或多列）</translation>
    </message>
    <message>
        <location line="+15"/>
        <source>Hue (optional grouping column)</source>
        <translation>分组列（可选）</translation>
    </message>
    <message>
        <location line="+21"/>
        <source>Options</source>
        <translation>选项</translation>
    </message>
    <message>
        <location line="+9"/>
        <source>Whisker multiplier (IQR)</source>
        <translation>须线倍数（IQR）</translation>
    </message>
    <message>
        <location line="+23"/>
        <source>Box width (0-1)</source>
        <translation>箱体宽度（0-1）</translation>
    </message>
    <message>
        <location line="+23"/>
        <source>Show outliers</source>
        <translation>显示离群点</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>Show means</source>
        <translation>显示均值</translation>
    </message>
</context>
<context>
    <name>DAChartAddStatsEcdfplotWidget</name>
    <message>
        <location filename="../DAGui/Chart/AddItem/DAChartAddStatsEcdfplotWidget.ui" line="+14"/>
        <source>ECDF Plot Settings</source>
        <translation>ECDF 图设置</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Data</source>
        <translation>数据</translation>
    </message>
    <message>
        <location line="+15"/>
        <source>Hue (optional grouping column)</source>
        <translation>分组列（可选）</translation>
    </message>
    <message>
        <location line="+21"/>
        <source>Weights (optional — overrides stat to proportion)</source>
        <translation>权重（可选——统计量将强制为占比）</translation>
    </message>
    <message>
        <location line="+21"/>
        <source>Options</source>
        <translation>选项</translation>
    </message>
    <message>
        <location line="+9"/>
        <source>Statistic</source>
        <translation>统计量</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>proportion</source>
        <translation>占比</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>count</source>
        <translation>计数</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>Complementary CDF (1-CDF)</source>
        <translation>互补 CDF（1-CDF）</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>Line width</source>
        <translation>线宽</translation>
    </message>
    <message>
        <location line="+23"/>
        <source>Show legend (hue)</source>
        <translation>显示图例（分组）</translation>
    </message>
</context>
<context>
    <name>DAChartAddStatsHeatmapWidget</name>
    <message>
        <location filename="../DAGui/Chart/AddItem/DAChartAddStatsHeatmapWidget.ui" line="+14"/>
        <source>Stats Heatmap Settings</source>
        <translation>统计热力图设置</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>X axis (column direction)</source>
        <translation>X 轴（列方向）</translation>
    </message>
    <message>
        <location line="+15"/>
        <source>Y axis (row direction)</source>
        <translation>Y 轴（行方向）</translation>
    </message>
    <message>
        <location line="+15"/>
        <source>Value column (optional — unchecked = count)</source>
        <translation>数值列（可选——不勾选则计数）</translation>
    </message>
    <message>
        <location line="+21"/>
        <source>Aggregation &amp;&amp; Colour</source>
        <translation>聚合与颜色</translation>
    </message>
    <message>
        <location line="+9"/>
        <source>Aggregation function</source>
        <translation>聚合函数</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>mean</source>
        <translation>均值</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>sum</source>
        <translation>求和</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>count</source>
        <translation>计数</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>median</source>
        <translation>中位数</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>max</source>
        <translation>最大值</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>min</source>
        <translation>最小值</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>Colour map</source>
        <translation>色图</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>viridis</source>
        <translation>viridis</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>plasma</source>
        <translation>plasma</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>inferno</source>
        <translation>inferno</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>magma</source>
        <translation>magma</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>cividis</source>
        <translation>cividis</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>coolwarm</source>
        <translation>coolwarm</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>RdBu_r</source>
        <translation>RdBu_r</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>Standardisation</source>
        <translation>标准化</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>None</source>
        <translation>无</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>row</source>
        <translation>按行</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>column</source>
        <translation>按列</translation>
    </message>
    <message>
        <location line="+11"/>
        <source>Value Range (0 = auto)</source>
        <translation>数值范围（0 = 自动）</translation>
    </message>
    <message>
        <location line="+9"/>
        <source>vmin (0 = auto)</source>
        <translation>最小值 vmin（0 = 自动）</translation>
    </message>
    <message>
        <location line="+23"/>
        <source>vmax (0 = auto)</source>
        <translation>最大值 vmax（0 = 自动）</translation>
    </message>
    <message>
        <location line="+23"/>
        <source>center (0 = none)</source>
        <translation>中心值 center（0 = 无）</translation>
    </message>
    <message>
        <location line="+26"/>
        <source>Annotations</source>
        <translation>标注</translation>
    </message>
    <message>
        <location line="+9"/>
        <source>Annotate cells</source>
        <translation>标注单元格</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>Format string</source>
        <translation>格式字符串</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>.2f</source>
        <translation>.2f</translation>
    </message>
</context>
<context>
    <name>DAChartAddStatsHistplotWidget</name>
    <message>
        <location filename="../DAGui/Chart/AddItem/DAChartAddStatsHistplotWidget.ui" line="+14"/>
        <source>Stats Histplot Settings</source>
        <translation>统计直方图设置</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Data</source>
        <translation>数据</translation>
    </message>
    <message>
        <location line="+15"/>
        <source>Hue (optional grouping column)</source>
        <translation>分组列（可选）</translation>
    </message>
    <message>
        <location line="+21"/>
        <source>Bins</source>
        <translation>分箱</translation>
    </message>
    <message>
        <location line="+9"/>
        <source>Number of bins</source>
        <translation>分箱数量</translation>
    </message>
    <message>
        <location line="+20"/>
        <source>Bin width (0 = auto)</source>
        <translation>分箱宽度（0 = 自动）</translation>
    </message>
    <message>
        <location line="+23"/>
        <source>Bin range min (blank = auto)</source>
        <translation>分箱范围下限（留空 = 自动）</translation>
    </message>
    <message>
        <location line="+23"/>
        <source>Bin range max (blank = auto)</source>
        <translation>分箱范围上限（留空 = 自动）</translation>
    </message>
    <message>
        <location line="+26"/>
        <source>Statistics</source>
        <translation>数据统计</translation>
    </message>
    <message>
        <location line="+9"/>
        <source>Y-axis statistic</source>
        <translation>Y 轴统计量</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>count</source>
        <translation>计数</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>density</source>
        <translation>密度</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>frequency</source>
        <translation>频数</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>probability</source>
        <translation>概率</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>percent</source>
        <translation>百分比</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>Overlay KDE curve</source>
        <translation>叠加 KDE 曲线</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>KDE bandwidth</source>
        <translation>KDE 带宽</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>scott</source>
        <translation>scott</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>silverman</source>
        <translation>silverman</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>Cumulative</source>
        <translation>累积</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>Fill bars</source>
        <translation>填充柱形</translation>
    </message>
</context>
<context>
    <name>DAChartAddStatsKdeplot1dWidget</name>
    <message>
        <location filename="../DAGui/Chart/AddItem/DAChartAddStatsKdeplot1dWidget.ui" line="+14"/>
        <source>Stats KDE 1D Settings</source>
        <translation>统计 KDE 一维设置</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Data</source>
        <translation>数据</translation>
    </message>
    <message>
        <location line="+15"/>
        <source>Hue (optional grouping column)</source>
        <translation>分组列（可选）</translation>
    </message>
    <message>
        <location line="+21"/>
        <source>Bandwidth</source>
        <translation>带宽</translation>
    </message>
    <message>
        <location line="+9"/>
        <source>Bandwidth method</source>
        <translation>带宽方法</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>scott</source>
        <translation>scott</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>silverman</source>
        <translation>silverman</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>custom</source>
        <translation>自定义</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>Custom bandwidth value</source>
        <translation>自定义带宽值</translation>
    </message>
    <message>
        <location line="+23"/>
        <source>Grid size (smoothness)</source>
        <translation>网格大小（平滑度）</translation>
    </message>
    <message>
        <location line="+23"/>
        <source>Options</source>
        <translation>选项</translation>
    </message>
    <message>
        <location line="+9"/>
        <source>Fill area under curve</source>
        <translation>填充曲线下区域</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>Shade mode (low alpha)</source>
        <translation>阴影模式（低透明度）</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>Cumulative distribution</source>
        <translation>累积分布</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>Common normalization (hue)</source>
        <translation>统一归一化（按分组）</translation>
    </message>
    <message>
        <location line="+13"/>
        <source>Threshold fill (requires fill)</source>
        <translation>阈值填充（需启用填充）</translation>
    </message>
    <message>
        <location line="+9"/>
        <source>Fill x &lt;=</source>
        <translation>填充 x &lt;=</translation>
    </message>
    <message>
        <location line="+23"/>
        <source>Fill x &gt;=</source>
        <translation>填充 x &gt;=</translation>
    </message>
    <message>
        <location line="+23"/>
        <source>(NaN = no lower limit)</source>
        <translation>（NaN = 无下限）</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>(NaN = no upper limit)</source>
        <translation>（NaN = 无上限）</translation>
    </message>
</context>
<context>
    <name>DAChartAddStatsKdeplot2dWidget</name>
    <message>
        <location filename="../DAGui/Chart/AddItem/DAChartAddStatsKdeplot2dWidget.ui" line="+14"/>
        <source>Stats KDE 2D Settings</source>
        <translation>统计 KDE 二维设置</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Data</source>
        <translation>数据</translation>
    </message>
    <message>
        <location line="+18"/>
        <source>Bandwidth</source>
        <translation>带宽</translation>
    </message>
    <message>
        <location line="+9"/>
        <source>Bandwidth method</source>
        <translation>带宽方法</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>scott</source>
        <translation>scott</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>silverman</source>
        <translation>silverman</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>custom</source>
        <translation>自定义</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>Custom bandwidth value</source>
        <translation>自定义带宽值</translation>
    </message>
    <message>
        <location line="+23"/>
        <source>Grid size (resolution)</source>
        <translation>网格大小（分辨率）</translation>
    </message>
    <message>
        <location line="+23"/>
        <source>Contours</source>
        <translation>等高线</translation>
    </message>
    <message>
        <location line="+9"/>
        <source>Number of contour levels</source>
        <translation>等高线层数</translation>
    </message>
    <message>
        <location line="+20"/>
        <source>Threshold (0-1)</source>
        <translation>阈值（0-1）</translation>
    </message>
    <message>
        <location line="+23"/>
        <source>Fill contours</source>
        <translation>填充等高线区域</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>Show heatmap</source>
        <translation>显示热力图</translation>
    </message>
    <message>
        <location line="+13"/>
        <source>Options</source>
        <translation>选项</translation>
    </message>
    <message>
        <location line="+9"/>
        <source>Common normalization (reserved for hue)</source>
        <translation>统一归一化（为分组预留）</translation>
    </message>
</context>
<context>
    <name>DAChartAddStatsRegplotWidget</name>
    <message>
        <location filename="../DAGui/Chart/AddItem/DAChartAddStatsRegplotWidget.ui" line="+14"/>
        <source>Regplot Settings</source>
        <translation>回归图设置</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>X axis</source>
        <translation>X 轴</translation>
    </message>
    <message>
        <location line="+15"/>
        <source>Y axis</source>
        <translation>Y 轴</translation>
    </message>
    <message>
        <location line="+15"/>
        <source>Regression</source>
        <translation>回归</translation>
    </message>
    <message>
        <location line="+9"/>
        <source>Polynomial order</source>
        <translation>多项式阶数</translation>
    </message>
    <message>
        <location line="+20"/>
        <source>Confidence interval</source>
        <translation>置信区间</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>None</source>
        <translation>无</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>68</source>
        <translation>68</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>95</source>
        <translation>95</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>99</source>
        <translation>99</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>Bootstrap iterations</source>
        <translation>Bootstrap 迭代次数</translation>
    </message>
    <message>
        <location line="+20"/>
        <source>Draw scatter points</source>
        <translation>绘制散点</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>Draw regression line</source>
        <translation>绘制回归线</translation>
    </message>
    <message>
        <location line="+13"/>
        <source>Scatter style</source>
        <translation>散点样式</translation>
    </message>
    <message>
        <location line="+9"/>
        <source>Marker size</source>
        <translation>标记大小</translation>
    </message>
    <message>
        <location line="+20"/>
        <source>Alpha (transparency)</source>
        <translation>透明度（Alpha）</translation>
    </message>
    <message>
        <location line="+26"/>
        <source>Regression line style</source>
        <translation>回归线样式</translation>
    </message>
    <message>
        <location line="+9"/>
        <source>Line width</source>
        <translation>线宽</translation>
    </message>
</context>
<context>
    <name>DAChartAddStatsScatterplotWidget</name>
    <message>
        <location filename="../DAGui/Chart/AddItem/DAChartAddStatsScatterplotWidget.ui" line="+14"/>
        <source>Stats Scatterplot Settings</source>
        <translation>统计散点图设置</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>X axis</source>
        <translation>X 轴</translation>
    </message>
    <message>
        <location line="+15"/>
        <source>Y axis</source>
        <translation>Y 轴</translation>
    </message>
    <message>
        <location line="+15"/>
        <source>Hue (optional grouping column)</source>
        <translation>分组列（可选）</translation>
    </message>
    <message>
        <location line="+21"/>
        <source>Marker</source>
        <translation>标记</translation>
    </message>
    <message>
        <location line="+9"/>
        <source>Marker size</source>
        <translation>标记大小</translation>
    </message>
    <message>
        <location line="+20"/>
        <source>Marker style</source>
        <translation>标记样式</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>circle</source>
        <translation>圆形</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>square</source>
        <translation>方形</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>diamond</source>
        <translation>菱形</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>triangle</source>
        <translation>三角形</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>cross</source>
        <translation>十字形</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>plus</source>
        <translation>加号形</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>star</source>
        <translation>星形</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>Alpha (transparency)</source>
        <translation>透明度（Alpha）</translation>
    </message>
    <message>
        <location line="+23"/>
        <source>Show legend (hue)</source>
        <translation>显示图例（分组）</translation>
    </message>
</context>
<context>
    <name>DAChartAddVectorFieldWidget</name>
    <message>
        <location filename="../DAGui/Chart/AddItem/DAChartAddVectorFieldWidget.ui" line="+14"/>
        <source>Add Vector Field</source>
        <translation>添加向量场</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>X</source>
        <translation>X</translation>
    </message>
    <message>
        <location line="+15"/>
        <source>Y</source>
        <translation>Y</translation>
    </message>
    <message>
        <location line="+15"/>
        <source>U (vector x)</source>
        <translation>U（向量 x 分量）</translation>
    </message>
    <message>
        <location line="+15"/>
        <source>V (vector y)</source>
        <translation>V（向量 y 分量）</translation>
    </message>
    <message>
        <location line="+28"/>
        <source>Select four columns (x, y, u, v) to render a vector field</source>
        <translation>选择四列（x、y、u、v）以绘制向量场</translation>
    </message>
</context>
<context>
    <name>DAChartAddXYESeriesWidget</name>
    <message>
        <location filename="../DAGui/Chart/AddItem/DAChartAddXYESeriesWidget.ui" line="+14"/>
        <source>Add XY Series</source>
        <translation>添加 XY 序列</translation>
    </message>
    <message>
        <location line="+13"/>
        <source>X</source>
        <translation>X</translation>
    </message>
    <message>
        <location line="+18"/>
        <source>Y</source>
        <translation>Y</translation>
    </message>
    <message>
        <location line="+24"/>
        <source>Error</source>
        <translation>错误</translation>
    </message>
</context>
<context>
    <name>DAChartAddXYSeriesWidget</name>
    <message>
        <location filename="../DAGui/Chart/AddItem/DAChartAddXYSeriesWidget.ui" line="+14"/>
        <source>Add XY Series</source>
        <translation>添加 XY 序列</translation>
    </message>
    <message>
        <location line="+13"/>
        <source>X</source>
        <translation>X</translation>
    </message>
    <message>
        <location line="+12"/>
        <source>Add series to X</source>
        <translation>添加序列到 X</translation>
    </message>
    <message>
        <location line="+31"/>
        <source>Y</source>
        <translation>Y</translation>
    </message>
    <message>
        <location line="+12"/>
        <source>Add series to Y</source>
        <translation>添加序列到 Y</translation>
    </message>
    <message>
        <location line="+44"/>
        <source>Drag the data into the corresponding list</source>
        <translation>把数据拖入对应的列表</translation>
    </message>
</context>
<context>
    <name>DAChartAddtGridRasterDataWidget</name>
    <message>
        <location filename="../DAGui/Chart/AddItem/DAChartAddtGridRasterDataWidget.ui" line="+14"/>
        <source>Add XY Series</source>
        <translation>添加 XY 序列</translation>
    </message>
    <message>
        <location line="+13"/>
        <source>X</source>
        <translation>X</translation>
    </message>
    <message>
        <location line="+15"/>
        <source>Y</source>
        <translation>Y</translation>
    </message>
    <message>
        <location line="+21"/>
        <source>Matrics</source>
        <translation>矩阵</translation>
    </message>
</context>
<context>
    <name>DAChartCommonItemsSettingWidget</name>
    <message>
        <location filename="../DAGui/Chart/Setting/DAChartCommonItemsSettingWidget.ui" line="+14"/>
        <source>Common Item Setting</source>
        <translation>通用图元设置</translation>
    </message>
</context>
<context>
    <name>DAChartManageWidget</name>
    <message>
        <location filename="../DAGui/Chart/DAChartManageWidget.ui" line="+14"/>
        <source>Chart Manage</source>
        <translation>图表管理</translation>
    </message>
</context>
<context>
    <name>DAChartQuickPlot</name>
    <message>
        <location filename="../DAGui/Table/Chart/DAChartQuickPlot.cpp" line="+162"/>
        <source>mean</source>
        <translation>平均值</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>median</source>
        <translation>中位数</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>sum</source>
        <translation>求和</translation>
    </message>
    <message>
        <location line="+2"/>
        <location line="+152"/>
        <location line="+194"/>
        <source>count</source>
        <translation>计数</translation>
    </message>
    <message>
        <location line="-344"/>
        <source>std</source>
        <translation>标准差</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>var</source>
        <translation>方差</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>min</source>
        <translation>最小值</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>max</source>
        <translation>最大值</translation>
    </message>
    <message>
        <location line="+55"/>
        <source>row</source>
        <translation>行号</translation>
    </message>
    <message>
        <location line="+6"/>
        <location line="+63"/>
        <location line="+33"/>
        <location line="+101"/>
        <location line="+115"/>
        <location line="+169"/>
        <location line="+48"/>
        <source>The selected columns cannot be plotted</source>
        <translation>当前选区无法绘图</translation>
    </message>
    <message>
        <location line="-521"/>
        <location line="+63"/>
        <source>No valid numeric data in the selected column</source>
        <translation>所选列没有可绘制的数值</translation>
    </message>
    <message>
        <location line="-56"/>
        <location line="+22"/>
        <source>Failed to build the series</source>
        <translation>构建序列失败</translation>
    </message>
    <message>
        <location line="-7"/>
        <location line="+152"/>
        <location line="+158"/>
        <source>No valid numeric data in the selected columns</source>
        <translation>所选列没有可绘制的数值</translation>
    </message>
    <message>
        <location line="-261"/>
        <source>Failed to build the histogram</source>
        <translation>构建直方图失败</translation>
    </message>
    <message>
        <location line="+102"/>
        <source>box plot</source>
        <translation>箱线图</translation>
    </message>
    <message>
        <location line="+66"/>
        <source>No valid data for the bar chart</source>
        <translation>没有可用于柱状图的数据</translation>
    </message>
    <message>
        <location line="+21"/>
        <source>count of %1</source>
        <translation>%1 的计数</translation>
    </message>
    <message>
        <location line="+1"/>
        <location line="+331"/>
        <source>%1 by %2</source>
        <translation>%1 按 %2 聚合</translation>
    </message>
    <message>
        <location line="-328"/>
        <source>Failed to build the bar chart</source>
        <translation>构建柱状图失败</translation>
    </message>
    <message>
        <location line="+384"/>
        <source>There is no chart to draw on</source>
        <translation>没有可用的图表</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>The current selection cannot be plotted</source>
        <translation>当前选区无法绘图</translation>
    </message>
    <message>
        <location line="+4"/>
        <location line="+90"/>
        <source>The chart specification is incomplete</source>
        <translation>绘图规格不完整</translation>
    </message>
    <message>
        <location line="+90"/>
        <location line="+88"/>
        <source>The chart area is not available</source>
        <translation>绘图区不可用</translation>
    </message>
    <message>
        <location line="-81"/>
        <location line="+97"/>
        <source>Failed to create a figure</source>
        <translation>创建绘图失败</translation>
    </message>
    <message>
        <location line="-92"/>
        <location line="+41"/>
        <location line="+56"/>
        <source>quick plot</source>
        <translation>快速绘图</translation>
    </message>
    <message>
        <location line="-87"/>
        <source>Failed to create a chart</source>
        <translation>创建子图失败</translation>
    </message>
    <message>
        <location line="+26"/>
        <location line="+54"/>
        <source>There is no current chart to append to</source>
        <translation>当前没有可追加的图表</translation>
    </message>
    <message>
        <location line="-571"/>
        <source>Failed to build the contour plot</source>
        <translation>构建等高线图失败</translation>
    </message>
    <message>
        <location line="+41"/>
        <source>Failed to build the error bar chart</source>
        <translation>构建误差棒图失败</translation>
    </message>
    <message>
        <location line="+42"/>
        <source>Failed to build the vector field chart</source>
        <translation>构建向量场图失败</translation>
    </message>
    <message>
        <location line="+54"/>
        <source>No valid data for the multi-bar chart</source>
        <translation>没有可用于多重柱状图的数据</translation>
    </message>
    <message>
        <location line="+93"/>
        <source>Failed to build the multi-bar chart</source>
        <translation>构建多重柱状图失败</translation>
    </message>
    <message>
        <location line="+30"/>
        <source>Not enough valid rows for the 3D chart</source>
        <translation>有效数据行不足以绘制 3D 图</translation>
    </message>
    <message>
        <location line="+74"/>
        <source>The 3D chart must be drawn on a 3D chart widget</source>
        <translation>3D 图需要绘制在 3D 图表控件上</translation>
    </message>
    <message>
        <location line="+62"/>
        <source>Failed to build the 3D surface</source>
        <translation>构建 3D 曲面失败</translation>
    </message>
    <message>
        <location line="+18"/>
        <source>Failed to build the 3D line chart</source>
        <translation>构建 3D 线图失败</translation>
    </message>
    <message>
        <location line="+18"/>
        <source>There is no 3D chart to draw on</source>
        <translation>没有可用的 3D 图表</translation>
    </message>
    <message>
        <location line="+14"/>
        <source>%1 · %2 · %3</source>
        <translation>%1 · %2 · %3</translation>
    </message>
    <message>
        <location line="+116"/>
        <source>The chart type is not a 3D chart</source>
        <translation>当前图型不是 3D 图型</translation>
    </message>
    <message>
        <location line="+34"/>
        <source>Failed to create a 3D chart</source>
        <translation>创建 3D 子图失败</translation>
    </message>
</context>
<context>
    <name>DAChartSeriesPickerWidget</name>
    <message>
        <location filename="../DAGui/Chart/AddItem/DAChartSeriesPickerWidget.ui" line="+14"/>
        <source>Select Series</source>
        <translation>选择序列</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>X:</source>
        <translation>X:</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>data[&apos;column&apos;]</source>
        <translation>data[&apos;column&apos;]</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>Return to add chart</source>
        <translation>回到添加绘图</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>...</source>
        <translation>...</translation>
    </message>
</context>
<context>
    <name>DAChartSeriesSelectWidget</name>
    <message>
        <location filename="../DAGui/Chart/AddItem/DAChartSeriesSelectWidget.ui" line="+14"/>
        <source>Series Select</source>
        <translation>序列选择</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>Add series</source>
        <translation>添加序列</translation>
    </message>
    <message>
        <location line="+14"/>
        <source>Remove selected series</source>
        <translation>移除所选序列</translation>
    </message>
</context>
<context>
    <name>DAChartSettingWidget</name>
    <message>
        <location filename="../DAGui/Chart/DAChartSettingWidget.ui" line="+14"/>
        <source>Chart Setting</source>
        <translation>图表设置</translation>
    </message>
</context>
<context>
    <name>DAChartSymbolEditWidget</name>
    <message>
        <location filename="../DAGui/Chart/Setting/DAChartSymbolEditWidget.ui" line="+26"/>
        <source>Chart Symbol Edit</source>
        <translation>图表符号编辑</translation>
    </message>
    <message>
        <location line="+24"/>
        <source>Fill Color</source>
        <translation>填充颜色</translation>
    </message>
    <message>
        <location line="+39"/>
        <source>Style</source>
        <translation>样式</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>Size</source>
        <translation>尺寸</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>Outline</source>
        <translation>轮廓</translation>
    </message>
</context>
<context>
    <name>DADataManageWidget</name>
    <message>
        <location filename="../DAGui/DataManager/DADataManageWidget.ui" line="+14"/>
        <source>Data Manage</source>
        <translation>数据管理</translation>
    </message>
</context>
<context>
    <name>DADataManagerTreeWidget</name>
    <message>
        <location filename="../DAGui/DataManager/DADataManagerTreeWidget.ui" line="+14"/>
        <source>Form</source>
        <translation>窗体</translation>
    </message>
    <message>
        <location line="+37"/>
        <source>-</source>
        <translation>-</translation>
    </message>
</context>
<context>
    <name>DADataOperateOfDataFrameWidget</name>
    <message>
        <location filename="../DAGui/Table/DADataOperateOfDataFrameWidget.ui" line="+14"/>
        <source>DataFrame Operate</source>
        <translation>DataFrame 操作</translation>
    </message>
</context>
<context>
    <name>DADialogChartGuide</name>
    <message>
        <location filename="../DAGui/Chart/DADialogChartGuide.ui" line="+14"/>
        <source>Chart Guide</source>
        <translation>图表向导</translation>
    </message>
    <message>
        <location filename="../DAGui/Chart/AddItem/DAChartAddItemWidgetFactory.cpp" line="+114"/>
        <source>curve</source>
        <translation>曲线</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>scatter</source>
        <translation>散点</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>bar</source>
        <translation>柱状</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>error bar</source>
        <translation>误差棒</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>box</source>
        <translation>箱体</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>cloud map</source>
        <translation>云图</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>multi bar</source>
        <translation>多重柱状</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>histogram</source>
        <translation>直方图</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>contour</source>
        <translation>等高线</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>vector field</source>
        <translation>向量场</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>surface 3D</source>
        <translation>3D曲面</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>bar 3D</source>
        <translation>3D柱状</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>line 3D</source>
        <translation>3D线图</translation>
    </message>
</context>
<context>
    <name>DADialogDataframeColumnCastToDatetime</name>
    <message>
        <location filename="../DAGui/Table/Dialogs/DADialogDataframeColumnCastToDatetime.ui" line="+14"/>
        <source>Cast To Datetime</source>
        <translation>转换为日期时间</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;If True and no format is given, attempt to infer the format of the datetime strings, and if it can be inferred, switch to a faster method of parsing them. In some cases this can increase the parsing speed by ~5-10x.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
        <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;若为 True 且未指定 format，将尝试推断日期时间字符串的格式，若可推断则切换到更快的解析方式。某些情况下可将解析速度提升约 5-10 倍。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>infer datetime format </source>
        <translation>推断日期时间格式</translation>
    </message>
    <message>
        <location line="+7"/>
        <location line="+8"/>
        <source>format</source>
        <translation>格式</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>%d/%m/%Y</source>
        <translation>%d/%m/%Y</translation>
    </message>
    <message>
        <location line="+23"/>
        <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;If True, require an exact format match.&lt;/p&gt;&lt;p&gt;If False, allow the format to match anywhere in the target string.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
        <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;若为 True，要求格式精确匹配。&lt;/p&gt;&lt;p&gt;若为 False，允许格式匹配目标字符串的任意位置。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>exact </source>
        <translation>精确匹配</translation>
    </message>
    <message>
        <location line="+16"/>
        <source>errors:</source>
        <translation>错误处理：</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>invalid parsing will raise an exception</source>
        <translation>无效解析将抛出异常</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>invalid parsing will be set as NaN</source>
        <translation>无效解析将设为 NaN</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>invalid parsing will return the input</source>
        <translation>无效解析将返回原输入</translation>
    </message>
    <message>
        <location line="+12"/>
        <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;Define the reference date. The numeric values would be parsed as number of units (defined by unit) since this reference date.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
        <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;定义参考日期。数值将被解析为自该参考日期起以指定单位（由 unit 定义）计数的值。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>origin</source>
        <translation>参考日期</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;origin is set to 1970-01-01&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
        <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;参考日期设为 1970-01-01&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>unix</source>
        <translation>unix</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;unit must be ‘D’, and origin is set to beginning of Julian Calendar. Julian day number 0 is assigned to the day starting at noon on January 1, 4713 BC&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
        <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;单位必须为 ‘D’，参考日期设为儒略历的起始。儒略日 0 对应公元前 4713 年 1 月 1 日正午开始的那一天。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>julian</source>
        <translation>julian</translation>
    </message>
    <message>
        <location line="+10"/>
        <location line="+9"/>
        <location line="+10"/>
        <location line="+10"/>
        <location line="+13"/>
        <location line="+10"/>
        <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;unit of the arg (D,s,ms,us,ns) denote the unit, which is an integer or float number. This will be based off the origin. Example, with unit=’ms’ and origin=’unix’ (the default), this would calculate the number of milliseconds to the unix epoch start.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
        <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;参数的单位（D,s,ms,us,ns）表示数值的单位，可为整数或浮点数。该值基于参考日期计算。例如，当 unit=’ms’ 且 origin=’unix’（默认）时，将计算距离 Unix 纪元起点的毫秒数。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
    </message>
    <message>
        <location line="-49"/>
        <source>unit</source>
        <translation>单位</translation>
    </message>
    <message>
        <location line="+9"/>
        <source>D</source>
        <translation>D</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>s</source>
        <translation>s</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>ms</source>
        <translation>ms</translation>
    </message>
    <message>
        <location line="+13"/>
        <source>us</source>
        <translation>us</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>ns</source>
        <translation>ns</translation>
    </message>
    <message>
        <location line="+12"/>
        <source>parse set:</source>
        <translation>解析设置：</translation>
    </message>
    <message>
        <location line="+18"/>
        <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;Specify a date parse order&lt;/p&gt;&lt;p&gt;If True, parses dates with the day first, eg 10/11/12 is parsed as 2012-11-10. &lt;/p&gt;&lt;p&gt;&lt;span style=&quot; font-weight:600; color:#afaf00;&quot;&gt;Warning&lt;/span&gt;:&lt;span style=&quot; font-style:italic;&quot;&gt; dayfirst=True is not strict, but will prefer to parse with day first (this is a known bug, based on dateutil behavior)&lt;/span&gt;&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
        <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;指定日期解析顺序&lt;/p&gt;&lt;p&gt;若为 True，优先按日解析，例如 10/11/12 将解析为 2012-11-10。&lt;/p&gt;&lt;p&gt;&lt;span style=&quot; font-weight:600; color:#afaf00;&quot;&gt;警告&lt;/span&gt;:&lt;span style=&quot; font-style:italic;&quot;&gt; dayfirst=True 并非严格规则，只是优先按日解析（这是基于 dateutil 行为的已知问题）。&lt;/span&gt;&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>day first</source>
        <translation>日优先</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;Specify a date parse order&lt;/p&gt;&lt;p&gt;- If True parses dates with the year first, eg 10/11/12 is parsed as 2010-11-12.&lt;/p&gt;&lt;p&gt;- If both dayfirst and yearfirst are True, yearfirst is preceded (same as dateutil).&lt;/p&gt;&lt;p&gt;&lt;span style=&quot; font-weight:600; color:#b6a80b;&quot;&gt;Warning&lt;/span&gt;:&lt;span style=&quot; font-style:italic;&quot;&gt; yearfirst=True is not strict, but will prefer to parse with year first (this is a known bug, based on dateutil behavior).&lt;/span&gt;&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
        <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;指定日期解析顺序&lt;/p&gt;&lt;p&gt;- 若为 True，优先按年解析，例如 10/11/12 将解析为 2010-11-12。&lt;/p&gt;&lt;p&gt;- 若 dayfirst 和 yearfirst 同时为 True，yearfirst 优先（与 dateutil 一致）。&lt;/p&gt;&lt;p&gt;&lt;span style=&quot; font-weight:600; color:#b6a80b;&quot;&gt;警告&lt;/span&gt;:&lt;span style=&quot; font-style:italic;&quot;&gt; yearfirst=True 并非严格规则，只是优先按年解析（这是基于 dateutil 行为的已知问题）。&lt;/span&gt;&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>year first</source>
        <translation>年优先</translation>
    </message>
    <message>
        <location line="+10"/>
        <location line="+15"/>
        <source>utc</source>
        <translation>UTC</translation>
    </message>
    <message>
        <location line="-3"/>
        <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;Return UTC DatetimeIndex if True (converting any tz-aware datetime.datetime objects as well).&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
        <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;若为 True，返回 UTC DatetimeIndex（同时转换带时区的 datetime.datetime 对象）。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
    </message>
    <message>
        <location line="+13"/>
        <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;If True, use a cache of unique, converted dates to apply the datetime conversion. May produce significant speed-up when parsing duplicate date strings, especially ones with timezone offsets.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
        <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;若为 True，使用唯一已转换日期的缓存来执行日期时间转换。在解析重复日期字符串（尤其是带时区偏移的）时可显著提升速度。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>cache</source>
        <translation>缓存</translation>
    </message>
    <message>
        <location line="+38"/>
        <source>OK</source>
        <translation>确定</translation>
    </message>
    <message>
        <location line="+11"/>
        <source>Cancel</source>
        <translation>取消</translation>
    </message>
</context>
<context>
    <name>DADialogDataframeColumnCastToNumeric</name>
    <message>
        <location filename="../DAGui/Table/Dialogs/DADialogDataframeColumnCastToNumeric.ui" line="+14"/>
        <source>Cast To Numeric</source>
        <translation>转换为数值</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>errors:</source>
        <translation>错误处理：</translation>
    </message>
    <message>
        <location line="+23"/>
        <source>invalid parsing will raise an exception</source>
        <translation>无效解析将抛出异常</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>invalid parsing will be set as NaN</source>
        <translation>无效解析将设为 NaN</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>invalid parsing will return the input</source>
        <translation>无效解析将返回原输入</translation>
    </message>
    <message>
        <location line="+12"/>
        <source>downcast:</source>
        <translation>向下转换：</translation>
    </message>
    <message>
        <location line="+35"/>
        <source>None</source>
        <translation>无</translation>
    </message>
    <message>
        <location line="+13"/>
        <location line="+10"/>
        <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;smallest signed int dtype (min.: np.int8)&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
        <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;最小的有符号整数类型（最小为 np.int8）&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
    </message>
    <message>
        <location line="-7"/>
        <source>integer</source>
        <translation>整数</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>signed</source>
        <translation>有符号</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;smallest unsigned int dtype (min.: np.uint8)&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
        <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;最小的无符号整数类型（最小为 np.uint8）&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>unsigned</source>
        <translation>无符号</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;smallest float dtype (min.: np.float32)&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
        <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;最小的浮点数类型（最小为 np.float32）&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>float</source>
        <translation>浮点数</translation>
    </message>
    <message>
        <location line="+40"/>
        <source>OK</source>
        <translation>确定</translation>
    </message>
    <message>
        <location line="+11"/>
        <source>Cancel</source>
        <translation>取消</translation>
    </message>
</context>
<context>
    <name>DADialogFindReplace</name>
    <message>
        <location filename="../DAGui/Table/Dialogs/DADialogFindReplace.ui" line="+14"/>
        <source>Find and Replace</source>
        <translation>查找和替换</translation>
    </message>
    <message>
        <location line="+26"/>
        <source>Find:</source>
        <translation>查找：</translation>
    </message>
    <message>
        <location line="+52"/>
        <source>Replace:</source>
        <translation>替换：</translation>
    </message>
    <message>
        <location line="-31"/>
        <source>Previous</source>
        <translation>上一个</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>Next</source>
        <translation>下一个</translation>
    </message>
    <message>
        <location line="+38"/>
        <source>Replace</source>
        <translation>替换</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>Replace All</source>
        <translation>全部替换</translation>
    </message>
    <message>
        <location line="+12"/>
        <source>Case sensitive</source>
        <translation>区分大小写</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>Regex</source>
        <translation>正则表达式</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>Whole cell</source>
        <translation>整格匹配</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>Scope:</source>
        <translation>范围：</translation>
    </message>
    <message>
        <location line="+23"/>
        <source>Close</source>
        <translation>关闭</translation>
    </message>
</context>
<context>
    <name>DADialogInsertNewColumn</name>
    <message>
        <location filename="../DAGui/Table/Dialogs/DADialogInsertNewColumn.ui" line="+14"/>
        <source>Insert New Column</source>
        <translation>插入新列</translation>
    </message>
    <message>
        <location line="+18"/>
        <source>Name</source>
        <translation>名称</translation>
    </message>
    <message>
        <location line="+27"/>
        <source>dtype</source>
        <translation>数据类型</translation>
    </message>
    <message>
        <location line="+25"/>
        <source>Fill Setting</source>
        <translation>填充设置</translation>
    </message>
    <message>
        <location line="+6"/>
        <location line="+20"/>
        <source>Fill in the same value</source>
        <translation>填充相同值</translation>
    </message>
    <message>
        <location line="-10"/>
        <location line="+29"/>
        <source>Generate growth value</source>
        <translation>生成递增值</translation>
    </message>
    <message>
        <location line="-13"/>
        <source>default value</source>
        <translation>默认值</translation>
    </message>
    <message>
        <location line="+26"/>
        <location line="+24"/>
        <source>start</source>
        <translation>起始</translation>
    </message>
    <message>
        <location line="-14"/>
        <location line="+34"/>
        <source>stop</source>
        <translation>结束</translation>
    </message>
    <message>
        <location line="-7"/>
        <location line="+20"/>
        <source>yyyy-MM-dd HH:mm:ss</source>
        <translation>yyyy-MM-dd HH:mm:ss</translation>
    </message>
    <message>
        <location line="+42"/>
        <source>OK</source>
        <translation>确定</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>Cancel</source>
        <translation>取消</translation>
    </message>
</context>
<context>
    <name>DADialogStatsChartGuide</name>
    <message>
        <location filename="../DAGui/Chart/DADialogStatsChartGuide.ui" line="+14"/>
        <source>Statistics Chart Guide</source>
        <translation>统计图表向导</translation>
    </message>
    <message>
        <location filename="../DAGui/Chart/AddItem/DAChartAddItemWidgetFactory.cpp" line="+18"/>
        <source>Histplot</source>
        <translation>直方图</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>KDE 1D</source>
        <translation>一维核密度</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>KDE 2D</source>
        <translation>二维核密度</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>Boxplot</source>
        <translation>箱线图</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>Heatmap</source>
        <translation>热力图</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>Scatter</source>
        <translation>散点图</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>Barplot</source>
        <translation>柱状图</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>Regplot</source>
        <translation>回归图</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>ECDF</source>
        <translation>经验累积分布</translation>
    </message>
</context>
<context>
    <name>DAExportToPngSettingDialog</name>
    <message>
        <location filename="../APP/Dialog/DAExportToPngSettingDialog.ui" line="+14"/>
        <source>Export PNG</source>
        <translation>导出PNG</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>custom</source>
        <translation>自定义</translation>
    </message>
    <message>
        <location line="+13"/>
        <source>screen</source>
        <translation>屏幕</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>print</source>
        <translation>打印</translation>
    </message>
    <message>
        <location line="+14"/>
        <source>DPI</source>
        <translation>DPI</translation>
    </message>
    <message>
        <location line="+56"/>
        <source>Cancel</source>
        <translation>取消</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>Export</source>
        <translation>导出</translation>
    </message>
</context>
<context>
    <name>DAFigureWidget</name>
    <message>
        <location filename="../DAFigure/DAFigureWidget.cpp" line="-3004"/>
        <source>Figure</source>
        <translation>绘图</translation>
    </message>
</context>
<context>
    <name>DAFilePathEditWidget</name>
    <message>
        <location filename="../3rdparty/DAWidgets/src/DAFilePathEditWidget.ui" line="+14"/>
        <source>File Path Edit</source>
        <translation>文件路径编辑</translation>
    </message>
    <message>
        <location line="+24"/>
        <source>Open</source>
        <translation>打开</translation>
    </message>
    <message>
        <location line="+13"/>
        <source>Ctrl+O</source>
        <translation>Ctrl+O</translation>
    </message>
</context>
<context>
    <name>DAFontEditPannelWidget</name>
    <message>
        <location filename="../3rdparty/DAWidgets/src/DAFontEditPannelWidget.ui" line="+26"/>
        <source>Font Edit</source>
        <translation>字体编辑</translation>
    </message>
</context>
<context>
    <name>DAGraphicsPixmapItemSettingWidget</name>
    <message>
        <location filename="../DAGui/Workflow/NodeSetting/DAGraphicsPixmapItemSettingWidget.ui" line="+14"/>
        <source>Pixmap Item Setting</source>
        <translation>图像图元设置</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>Alpha</source>
        <translation>透明度</translation>
    </message>
</context>
<context>
    <name>DAMessageLogViewWidget</name>
    <message>
        <location filename="../DAGui/Common/DAMessageLogViewWidget.ui" line="+17"/>
        <source>Message View</source>
        <translation>消息视图</translation>
    </message>
    <message>
        <location line="+46"/>
        <location line="+20"/>
        <source>...</source>
        <translation>...</translation>
    </message>
</context>
<context>
    <name>DANodeItemSettingWidget</name>
    <message>
        <location filename="../DAGui/Workflow/NodeSetting/DANodeItemSettingWidget.ui" line="+14"/>
        <source>Node Item Setting</source>
        <translation>节点图元设置</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Size</source>
        <translation>尺寸</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Width</source>
        <translation>宽度</translation>
    </message>
    <message>
        <location line="+20"/>
        <source>Height</source>
        <translation>高度</translation>
    </message>
    <message>
        <location line="+20"/>
        <source>Lock Aspect Ratio</source>
        <translation>锁定宽高比</translation>
    </message>
    <message>
        <location line="+17"/>
        <source>rotation</source>
        <translation>旋转</translation>
    </message>
    <message>
        <location line="+20"/>
        <source>Position</source>
        <translation>位置</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>x</source>
        <translation>x</translation>
    </message>
    <message>
        <location line="+23"/>
        <source>y</source>
        <translation>y</translation>
    </message>
    <message>
        <location line="+26"/>
        <source>Link Point Location</source>
        <translation>连接点位置</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Input Location</source>
        <translation>输入位置</translation>
    </message>
    <message>
        <location line="+199"/>
        <source>Output Location</source>
        <translation>输出位置</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>Property</source>
        <translation>属性</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>movable</source>
        <translation>可移动</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>resizable</source>
        <translation>可缩放</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>tooltip</source>
        <translation>工具提示</translation>
    </message>
</context>
<context>
    <name>DANodeLinkItemSettingWidget</name>
    <message>
        <location filename="../DAGui/Workflow/NodeSetting/DANodeLinkItemSettingWidget.ui" line="+14"/>
        <source>Node Link Item Setting</source>
        <translation>节点连线图元设置</translation>
    </message>
    <message>
        <location line="+21"/>
        <source>front style</source>
        <translation>前端点样式</translation>
    </message>
    <message>
        <location line="+23"/>
        <source>pen:</source>
        <translation>画笔：</translation>
    </message>
    <message>
        <location line="+23"/>
        <source>link style:</source>
        <translation>连线样式：</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>end style</source>
        <translation>后端点样式</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>end point size</source>
        <translation>端点大小</translation>
    </message>
</context>
<context>
    <name>DANodeSettingWidget</name>
    <message>
        <location filename="../DAGui/Workflow/NodeSetting/DANodeSettingWidget.ui" line="+14"/>
        <source>Node Setting</source>
        <translation>节点设置</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Meta Data</source>
        <translation>元数据</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Prototype</source>
        <translation>原型</translation>
    </message>
    <message>
        <location line="+14"/>
        <source>Group</source>
        <translation>分组</translation>
    </message>
    <message>
        <location line="+19"/>
        <source>Name:</source>
        <translation>名称：</translation>
    </message>
</context>
<context>
    <name>DAPenEditWidget</name>
    <message>
        <location filename="../3rdparty/DAWidgets/src/DAPenEditWidget.cpp" line="+137"/>
        <source>Pen Editor</source>
        <translation>画笔编辑器</translation>
    </message>
    <message>
        <location line="+1"/>
        <source> px</source>
        <translation> 像素</translation>
    </message>
</context>
<context>
    <name>DAPluginManagerDialog</name>
    <message>
        <location filename="../APP/DAPluginManagerDialog.ui" line="+14"/>
        <source>Plugin Manager</source>
        <translation>插件管理</translation>
    </message>
    <message>
        <location line="+43"/>
        <source>Apply</source>
        <translation>应用</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>ok</source>
        <translation>确定</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>cannel</source>
        <translation>取消</translation>
    </message>
</context>
<context>
    <name>DAPyDType</name>
    <message>
        <location filename="../DAPyBindQt/numpy/DAPyDType.cpp" line="+707"/>
        <source>None</source>
        <translation>无</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>string (nullable)</source>
        <translation>string（可空）</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>boolean (nullable)</source>
        <translation>boolean（可空）</translation>
    </message>
    <message>
        <location line="+3"/>
        <location line="+3"/>
        <source>(nullable)</source>
        <translation>（可空）</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>category</source>
        <translation>category</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>datetime (with timezone)</source>
        <translation>datetime（带时区）</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>period</source>
        <translation>period</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>interval</source>
        <translation>interval</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Arrow</source>
        <translation>Arrow</translation>
    </message>
</context>
<context>
    <name>DAPyWorkFlowEditWidget</name>
    <message>
        <location filename="../DAGui/Workflow/DAPyWorkFlowEditWidget.ui" line="+20"/>
        <source>Workflow Edit</source>
        <translation>工作流编辑</translation>
    </message>
</context>
<context>
    <name>DAPyWorkFlowNodeItemSettingWidget</name>
    <message>
        <location filename="../DAGui/Workflow/NodeSetting/DAPyWorkFlowNodeItemSettingWidget.ui" line="+14"/>
        <source>Node Setting</source>
        <translation>节点设置</translation>
    </message>
    <message>
        <location line="+35"/>
        <source>Node</source>
        <translation>节点</translation>
    </message>
    <message>
        <location line="+9"/>
        <source>Item</source>
        <translation>图元</translation>
    </message>
    <message>
        <location line="+9"/>
        <source>Link</source>
        <translation>连线</translation>
    </message>
    <message>
        <location line="+9"/>
        <source>Picture</source>
        <translation>图片</translation>
    </message>
</context>
<context>
    <name>DAPyWorkFlowNodeListWidget</name>
    <message>
        <location filename="../DAGui/Workflow/DAPyWorkFlowNodeListWidget.ui" line="+23"/>
        <source>Node List</source>
        <translation>节点列表</translation>
    </message>
</context>
<context>
    <name>DAPyWorkFlowSceneSerializer</name>
    <message>
        <location filename="../DAPyWorkFlow/DAPyWorkFlowSceneSerializer.cpp" line="+105"/>
        <source>scene or doc pointer is null</source>
        <translation>scene或doc指针为空</translation>
    </message>
    <message>
        <location line="+93"/>
        <source>sceneElement or scene pointer is null</source>
        <translation>sceneElement或scene指针为空</translation>
    </message>
    <message>
        <location line="+12"/>
        <source>Manager or workflow is invalid</source>
        <translation>管理器或工作流无效</translation>
    </message>
    <message>
        <location line="+93"/>
        <source>Cannot open file for writing: %1</source>
        <translation>无法打开文件写入: %1</translation>
    </message>
    <message>
        <location line="+32"/>
        <source>Cannot open file for reading: %1</source>
        <translation>无法打开文件读取: %1</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>XML parse error: %1 (line:%2 col:%3)</source>
        <translation>XML解析错误: %1 (行:%2 列:%3)</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>XML document has no root element</source>
        <translation>XML文档无根元素</translation>
    </message>
</context>
<context>
    <name>DASettingContainerWidget</name>
    <message>
        <location filename="../DAGui/Common/Settings/DASettingContainerWidget.ui" line="+20"/>
        <source>Setting</source>
        <translation>设置</translation>
    </message>
</context>
<context>
    <name>DASettingDialog</name>
    <message>
        <location filename="../DAGui/Common/Settings/DASettingDialog.ui" line="+14"/>
        <source>Setting</source>
        <translation>设置</translation>
    </message>
    <message>
        <location line="+31"/>
        <source>OK</source>
        <translation>确定</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>Cancel</source>
        <translation>取消</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>Apply</source>
        <translation>应用</translation>
    </message>
</context>
<context>
    <name>DASettingPageAdvanced</name>
    <message>
        <location filename="../APP/SettingPages/DASettingPageAdvanced.ui" line="+14"/>
        <source>Advanced Setting</source>
        <translation>高级设置</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Behavior</source>
        <translation>行为</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Max recent files</source>
        <translation>最大最近文件数</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>Crash dump retention days</source>
        <translation>崩溃转储保留天数</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>Auto-save interval</source>
        <translation>自动保存间隔</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>Show splash screen on startup</source>
        <translation>启动时显示启动画面</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>Script workspace</source>
        <translation>脚本工作区</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Workspace directory</source>
        <translation>工作区目录</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>Script execution timeout</source>
        <translation>脚本执行超时</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>Script result max characters</source>
        <translation>脚本结果最大字符数</translation>
    </message>
    <message>
        <location line="+13"/>
        <source>Note: plugin path, node script paths and splash changes take effect after restarting the program; script workspace directory takes effect when the project is next opened</source>
        <translation>注意：插件路径、节点脚本路径和启动画面的修改在重启程序后生效；脚本工作区目录在下次打开工程时生效</translation>
    </message>
</context>
<context>
    <name>DASettingPageGeneral</name>
    <message>
        <location filename="../APP/SettingPages/DASettingPageGeneral.ui" line="+14"/>
        <source>General Setting</source>
        <translation>通用设置</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Appearance</source>
        <translation>外观</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>Standard Mode</source>
        <translation>标准模式</translation>
    </message>
    <message>
        <location line="+13"/>
        <source>Standard Mode With 2 Row</source>
        <translation>2行标准模式</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>Compact Mode</source>
        <translation>紧凑模式</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>Minimalist mode</source>
        <translation>最小模式</translation>
    </message>
    <message>
        <location line="+27"/>
        <source>Ribbon theme</source>
        <translation>Ribbon 主题</translation>
    </message>
    <message>
        <location line="+27"/>
        <source>Operation window tab position</source>
        <translation>操作窗口标签页位置</translation>
    </message>
    <message>
        <location line="+27"/>
        <source>Application font</source>
        <translation>应用程序字体</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>Size</source>
        <translation>尺寸</translation>
    </message>
    <message>
        <location line="+25"/>
        <source>Is the geometry and status of the program interface recorded</source>
        <translation>是否在程序退出的时候记录程序的界面布局和位置</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>Clear the saved window state</source>
        <translation>删除窗口状态记录文件</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>Language</source>
        <translation>语言</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>Interface language</source>
        <translation>界面语言</translation>
    </message>
    <message>
        <location line="+28"/>
        <source>Note: language and font changes take effect after restarting the program</source>
        <translation>注意：语言和字体更改在重启程序后生效</translation>
    </message>
    <message>
        <source>Overflowing panels</source>
        <translation>放不下的面板</translation>
    </message>
    <message>
        <source>Collapse into a button</source>
        <translation>折叠为按钮</translation>
    </message>
    <message>
        <source>Scroll horizontally</source>
        <translation>横向滚动</translation>
    </message>
</context>
<context>
    <name>DASettingPageLog</name>
    <message>
        <location filename="../APP/SettingPages/DASettingPageLog.ui" line="+14"/>
        <source>Log Setting</source>
        <translation>日志设置</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Log Level</source>
        <translation>日志级别</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>File log level</source>
        <translation>文件日志级别</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>UI queue level</source>
        <translation>UI 队列级别</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>Output log to stdout</source>
        <translation>输出日志到标准输出</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>Log File</source>
        <translation>日志文件</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Rotation mode</source>
        <translation>轮转模式</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>Max size per file</source>
        <translation>单文件最大大小</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>Max files to keep</source>
        <translation>最大保留文件数</translation>
    </message>
    <message>
        <location line="+13"/>
        <source>UI Display</source>
        <translation>界面显示</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Display number of logs</source>
        <translation>显示的日志条数</translation>
    </message>
    <message>
        <location line="+13"/>
        <source>Note: file level, stdout and rotation changes take effect after restarting the program</source>
        <translation>注意：文件级别、标准输出和轮转更改在重启程序后生效</translation>
    </message>
</context>
<context>
    <name>DASettingPagePython</name>
    <message>
        <location filename="../APP/SettingPages/DASettingPagePython.ui" line="+14"/>
        <source>Python Setting</source>
        <translation>Python 设置</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Python Interpreter</source>
        <translation>Python 解释器</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>Interpreter path</source>
        <translation>解释器路径</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>Auto Detect</source>
        <translation>自动检测</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>Test</source>
        <translation>测试</translation>
    </message>
    <message>
        <location line="+19"/>
        <source>Extra module search paths (sys.path)</source>
        <translation>额外模块搜索路径 (sys.path)</translation>
    </message>
    <message>
        <location line="+12"/>
        <source>Note: interpreter and module path changes take effect after restarting the program</source>
        <translation>注意：解释器和模块路径更改在重启程序后生效</translation>
    </message>
</context>
<context>
    <name>DASettingWidget</name>
    <message>
        <location filename="../DAGui/Common/Settings/DASettingWidget.ui" line="+14"/>
        <source>Setting</source>
        <translation>设置</translation>
    </message>
</context>
<context>
    <name>DAShapeEditPannelWidget</name>
    <message>
        <location filename="../3rdparty/DAWidgets/src/DAShapeEditPannelWidget.ui" line="+14"/>
        <source>Shape Edit</source>
        <translation>形状编辑</translation>
    </message>
    <message>
        <location line="+21"/>
        <source>Border</source>
        <translation>边框</translation>
    </message>
    <message>
        <location line="+27"/>
        <source>Fill</source>
        <translation>填充</translation>
    </message>
</context>
<context>
    <name>DASignalFormSpecBuilder</name>
    <message>
        <location filename="../../plugins/DASignalAnalysis/Form/DASignalFormSpecBuilder.cpp" line="+67"/>
        <location line="+39"/>
        <source>Zero padding points (advanced)</source>
        <translation>零填充点数（高级）</translation>
    </message>
    <message>
        <location line="-23"/>
        <source>Averaging</source>
        <translation>平均方式</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Mean</source>
        <translation>均值</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Median</source>
        <translation>中位数</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Overlap (%)</source>
        <translation>重叠率（%）</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>Power Spectrum</source>
        <translation>功率谱</translation>
    </message>
    <message>
        <location line="-23"/>
        <source>Spectrum (Advanced)</source>
        <translation>频谱（高级）</translation>
    </message>
    <message>
        <location line="+39"/>
        <source>Time-Frequency (Advanced)</source>
        <translation>时频（高级）</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>Prominence (advanced)</source>
        <translation>突出度（高级）</translation>
    </message>
    <message>
        <location line="+11"/>
        <source>Minimum spacing (Hz, advanced)</source>
        <translation>最小间距（赫兹，高级）</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>Minimum height (advanced)</source>
        <translation>绝对高度门限（高级）</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>Peak Search (Advanced)</source>
        <translation>峰值查找（高级）</translation>
    </message>
    <message>
        <location line="+9"/>
        <source>Calibration factor</source>
        <translation>标定系数</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Amplitude unit</source>
        <translation>幅值单位</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Calibration</source>
        <translation>标定</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Advanced Analysis Settings</source>
        <translation>高级分析设置</translation>
    </message>
</context>
<context>
    <name>DASignalImporter</name>
    <message>
        <location filename="../../plugins/DASignalAnalysis/Signal/DASignalImporter.cpp" line="+122"/>
        <location line="+409"/>
        <source>FFmpeg is not available. Specify its path in Settings &gt; Signal Analysis.</source>
        <translation>未检测到 FFmpeg，请在「设置 → 信号分析」里指定路径。</translation>
    </message>
    <message>
        <location line="-396"/>
        <source>FFmpeg failed to convert the file. Last output lines:
%1</source>
        <translation>FFmpeg 执行失败，最后输出：
%1</translation>
    </message>
    <message>
        <location line="+35"/>
        <source>Cannot read audio file: %1</source>
        <translation>无法读取音频文件：%1</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>Audio file contains no samples.</source>
        <translation>音频文件不包含采样数据。</translation>
    </message>
    <message>
        <location line="+298"/>
        <location line="+45"/>
        <source>File does not exist: %1</source>
        <translation>文件不存在：%1</translation>
    </message>
    <message>
        <location line="-29"/>
        <source>The converted file could not be read: %1</source>
        <translation>转码后的文件无法读取：%1</translation>
    </message>
    <message>
        <location line="+49"/>
        <source>The file does not contain an audio track.</source>
        <translation>文件不含音频轨。</translation>
    </message>
    <message>
        <location line="+34"/>
        <source>The prepared audio file does not exist.</source>
        <translation>准备好的音频文件不存在。</translation>
    </message>
    <message>
        <location line="+22"/>
        <source>The source data is not a dataframe.</source>
        <translation>源数据不是数据帧。</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>Please select at least one value column.</source>
        <translation>请至少选择一个幅值列。</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>Sample rate must be a positive number.</source>
        <translation>采样率必须是正数。</translation>
    </message>
    <message>
        <location line="+12"/>
        <source>The dataframe is empty.</source>
        <translation>数据帧为空。</translation>
    </message>
    <message>
        <location line="+51"/>
        <source>No time column selected.</source>
        <translation>未选择时间列。</translation>
    </message>
    <message>
        <location line="-24"/>
        <source>Failed to create a signal from the dataframe.</source>
        <translation>从数据帧创建信号失败。</translation>
    </message>
    <message>
        <location line="+49"/>
        <source>Failed to infer the sample rate from the time column.</source>
        <translation>无法由时间列推断采样率。</translation>
    </message>
    <message>
        <location line="-252"/>
        <source>Failed to probe the audio file.</source>
        <translation>探测音频文件失败。</translation>
    </message>
    <message>
        <location line="+102"/>
        <source>Failed to probe the video file.</source>
        <translation>探测视频文件失败。</translation>
    </message>
    <message>
        <location line="-361"/>
        <source>Failed to read the audio file.</source>
        <translation>读取音频文件失败。</translation>
    </message>
    <message>
        <location line="-43"/>
        <source>Failed to run the FFmpeg conversion.</source>
        <translation>执行 FFmpeg 转码失败。</translation>
    </message>
    <message>
        <location line="+267"/>
        <source>No file selected.</source>
        <translation>未选择文件。</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>This format is decoded through FFmpeg; the sample rate is shown after import.</source>
        <translation>该格式经 FFmpeg 解码，采样率在导入后显示。</translation>
    </message>
</context>
<context>
    <name>DATableExporter</name>
    <message>
        <location filename="../DAGui/Table/DATableExporter.cpp" line="+334"/>
        <source>Failed to read data block from row %1</source>
        <translation>从第 %1 行读取数据块失败</translation>
    </message>
    <message>
        <location line="+152"/>
        <source>Operation canceled</source>
        <translation>操作已取消</translation>
    </message>
    <message>
        <location line="+114"/>
        <source>Only table-shaped data can be exported</source>
        <translation>仅支持导出表格型数据</translation>
    </message>
    <message>
        <location line="+56"/>
        <source>Output device is not open for writing</source>
        <translation>输出设备未以写模式打开</translation>
    </message>
</context>
<context>
    <name>DATimeFormatEditWidget</name>
    <message>
        <location filename="../3rdparty/DAWidgets/src/DATimeFormatEditWidget.ui" line="+26"/>
        <source>Time Format Set</source>
        <translation>时间格式设置</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>select time format：</source>
        <translation>选择时间格式：</translation>
    </message>
    <message>
        <location line="+16"/>
        <source>example:</source>
        <translation>示例：</translation>
    </message>
    <message>
        <location line="+28"/>
        <source>TextLabel</source>
        <translation>文本标签</translation>
    </message>
</context>
<context>
    <name>DATxtFileImportDialog</name>
    <message>
        <location filename="../DAGui/Table/Dialogs/DATxtFileImportDialog.ui" line="+14"/>
        <source>Txt Import</source>
        <translation>Txt 导入</translation>
    </message>
    <message>
        <location line="+13"/>
        <source>Text File Path</source>
        <translation>文本文件路径</translation>
    </message>
    <message>
        <location line="+15"/>
        <source>The maximum number of rows to read</source>
        <translation>读取的最大行数</translation>
    </message>
    <message>
        <location line="+13"/>
        <source>The number of lines to skip at the end of the file</source>
        <translation>文件末尾跳过的行数</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>Auto</source>
        <translation>自动</translation>
    </message>
    <message>
        <location line="+13"/>
        <source>max rows</source>
        <translation>最大行数</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>The number of lines to skip at the beginning of the file</source>
        <translation>文件开头跳过的行数</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>delimiter</source>
        <translation>分隔符</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>skip rows</source>
        <translation>跳过行数</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>encoding</source>
        <translation>编码</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;Character or regex pattern to treat as the delimiter&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
        <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;作为分隔符的字符或正则表达式模式&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>skip over blank lines rather than interpreting as NaN values</source>
        <translation>跳过空行而不是将其解析为 NaN 值</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>skip blank lines</source>
        <translation>跳过空行</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>skip footer</source>
        <translation>跳过末尾</translation>
    </message>
    <message>
        <location line="+7"/>
        <location line="+13"/>
        <source>Row number(s) containing column labels and marking the start of the data</source>
        <translation>包含列标签并标记数据起点的行号</translation>
    </message>
    <message>
        <location line="-10"/>
        <source>header row</source>
        <translation>表头行</translation>
    </message>
    <message>
        <location line="+38"/>
        <source>No Error</source>
        <translation>无错误</translation>
    </message>
    <message>
        <location line="+16"/>
        <source>Preview</source>
        <translation>预览</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;&lt;span style=&quot; font-family:&apos;-apple-system&apos;,&apos;BlinkMacSystemFont&apos;,&apos;Segoe UI&apos;,&apos;Roboto&apos;,&apos;Ubuntu&apos;,&apos;Helvetica Neue&apos;,&apos;Helvetica&apos;,&apos;Arial&apos;,&apos;PingFang SC&apos;,&apos;Hiragino Sans GB&apos;,&apos;Microsoft YaHei UI&apos;,&apos;Microsoft YaHei&apos;,&apos;Source Han Sans CN&apos;,&apos;sans-serif&apos;,&apos;Apple Color Emoji&apos;,&apos;Segoe UI Emoji&apos;; font-size:15px; color:#05073b; background-color:#fdfdfe;&quot;&gt;In order to avoid the interface stalling due to loading of large texts, the maximum number of words in this preview is limited to 100,000 characters&lt;/span&gt;&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
        <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;&lt;span style=&quot; font-family:&apos;-apple-system&apos;,&apos;BlinkMacSystemFont&apos;,&apos;Segoe UI&apos;,&apos;Roboto&apos;,&apos;Ubuntu&apos;,&apos;Helvetica Neue&apos;,&apos;Helvetica&apos;,&apos;Arial&apos;,&apos;PingFang SC&apos;,&apos;Hiragino Sans GB&apos;,&apos;Microsoft YaHei UI&apos;,&apos;Microsoft YaHei&apos;,&apos;Source Han Sans CN&apos;,&apos;sans-serif&apos;,&apos;Apple Color Emoji&apos;,&apos;Segoe UI Emoji&apos;; font-size:15px; color:#05073b; background-color:#fdfdfe;&quot;&gt;为避免加载大段文本导致界面卡顿，此预览的最大字数限制为 100,000 字符。&lt;/span&gt;&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Refresh</source>
        <translation>刷新</translation>
    </message>
    <message>
        <location line="+20"/>
        <source>preview max row:</source>
        <translation>预览最大行数：</translation>
    </message>
    <message>
        <location line="+35"/>
        <source>Text</source>
        <translation>文本</translation>
    </message>
    <message>
        <location line="+32"/>
        <source>Data</source>
        <translation>数据</translation>
    </message>
</context>
<context>
    <name>DAWorkbenchAboutDialog</name>
    <message>
        <location filename="../APP/Dialog/DAWorkbenchAboutDialog.ui" line="+20"/>
        <source>About DAWorkbench</source>
        <translation>关于 DAWorkbench</translation>
    </message>
    <message>
        <location line="+159"/>
        <source>OK</source>
        <translation>确认</translation>
    </message>
</context>
<context>
    <name>DataAnalysisUI</name>
    <message>
        <location filename="../../plugins/DataAnalysis/DataAnalysisUI.cpp" line="+299"/>
        <source>Missing Values</source>
        <translation>缺失值</translation>
    </message>
    <message>
        <location line="-35"/>
        <location line="+74"/>
        <source>Statistics</source>
        <translation>数据统计</translation>
    </message>
    <message>
        <location line="-55"/>
        <source>Export Individual Data</source>
        <translation>导出
单个数据</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Export Multiple Data</source>
        <translation>导出
多个数据</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Export all data from the data management area to a folder, with each dataset saved as an individual data file.</source>
        <translation>把数据管理区所有数据导出到一个文件夹中，每个数据形成一个数据文件</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Export To Excel</source>
        <translation>导出Excel</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Export all data from the data management area to an Excel file, with each dataset as a separate sheet.</source>
        <translation>把数据管理区所有数据导出到一个 Excel 文件中，每个数据将作为 Excel 的一个工作表</translation>
    </message>
    <message>
        <location line="+13"/>
        <source>Drop None</source>
        <translation>删除缺失值</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Drop rows which contain missing values</source>
        <translation>删除包含缺失值的行</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Drop Duplicates</source>
        <translation>删除重复值</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Drop duplicate data</source>
        <translation>删除数据中的重复记录</translation>
    </message>
    <message>
        <location line="-6"/>
        <source>Missing value handling: drop, fill or interpolate</source>
        <translation>缺失值处理：删除、填充或插值</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Outliers</source>
        <translation>异常值</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Outlier handling: IQR, Z-Score or skewed data transform</source>
        <translation>异常值处理：IQR、Z-Score 或偏态转换</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>Fill rows which contain missing values by interpolation</source>
        <translation>插值法填充包含缺失值的行</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>The Z-Score outlier replacement method is a parametric approach based on the normal distribution assumption. It identifies outliers by quantifying how many standard deviations a data point deviates from the mean, and replaces outliers with reasonable strategies to preserve data integrity.</source>
        <translation>Z-Score（标准化分数）异常值替换方法是一种基于正态分布假设的参数化方法，通过量化数据点偏离均值的标准差倍数识别异常值，并采用合理策略替换异常值以保留数据完整性。</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Transform Skewed</source>
        <translation>转换偏态数据</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Query Data</source>
        <translation>条件筛选</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>Data Description</source>
        <translation>数据描述</translation>
    </message>
    <message>
        <location line="-32"/>
        <source>Fill None</source>
        <translation>填充缺失值</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Fill rows which contain missing values</source>
        <translation>填充包含缺失值的行</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Fill Interpolate</source>
        <translation>插值填充</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>IQR Outlier Handling</source>
        <translation>IQR 异常值处理</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>The IQR (Interquartile Range) outlier handling method is a non-parametric approach based on data distribution. It identifies extreme values deviating from the overall distribution using the interquartile range, unaffected by outliers themselves and featuring strong stability.</source>
        <translation>IQR（四分位距）异常值处理是一种基于数据分布的非参数方法，核心逻辑是通过数据的四分位数范围识别偏离整体分布的极端值，不受异常值本身影响，稳定性强。</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Z-Score Outlier Handling</source>
        <translation>Z-Score 异常值处理</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>Transform skewed numerical data to improve distribution</source>
        <translation>转换偏态数值数据以改善分布</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Filter data outside of the given criteria</source>
        <translation>过滤给定条件外的数据</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Filter by Column</source>
        <translation>列数据过滤</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>Pivot Table</source>
        <translation>数据
透视表</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Create Pivot Table</source>
        <translation>创建数据透视表</translation>
    </message>
    <message>
        <location line="-143"/>
        <location line="+99"/>
        <source>Missing &amp; Outliers</source>
        <translation>缺失与异常</translation>
    </message>
</context>
<context>
    <name>DataFrameCreatePivotTableDialog</name>
    <message>
        <location filename="../../plugins/DataAnalysis/Dialogs/DataFrameCreatePivotTableDialog.ui" line="+14"/>
        <source>Pivot Table Guide</source>
        <translation>数据透视表向导</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Pivot Table</source>
        <translation>数据
透视表</translation>
    </message>
    <message>
        <location line="+9"/>
        <source>Aggregate function</source>
        <translation>聚合函数</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>Special All columns and rows will be added with partial group aggregates across the categories on the rows and columns</source>
        <translation>特殊：所有列和行都会添加按行/列类别的部分分组聚合值</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Margins</source>
        <translation>边缘汇总</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>Specifies if the result should be sorted.</source>
        <translation>指定结果是否需要排序。</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Sort</source>
        <translation>数据排序</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>Name of the row / column that will contain the totals</source>
        <translation>包含合计的行/列名称</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>All</source>
        <translation>全部</translation>
    </message>
    <message>
        <location line="+25"/>
        <source>OK</source>
        <translation>确定</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>Cancel</source>
        <translation>取消</translation>
    </message>
    <message>
        <location filename="../../plugins/DataAnalysis/Dialogs/DataFrameCreatePivotTableDialog.cpp" line="+77"/>
        <source>Value</source>
        <translation>值</translation>
    </message>
    <message>
        <location line="+0"/>
        <source>Index</source>
        <translation>索引</translation>
    </message>
    <message>
        <location line="+0"/>
        <source>Columns</source>
        <translation>值、索引、列</translation>
    </message>
    <message>
        <location line="+134"/>
        <source>mean</source>
        <translation>均值</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>sum</source>
        <translation>求和</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>count</source>
        <translation>计数</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>size</source>
        <translation>大小</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>min</source>
        <translation>最小值</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>max</source>
        <translation>最大值</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>median</source>
        <translation>中位数</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>std</source>
        <translation>标准差</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>var</source>
        <translation>方差</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>first</source>
        <translation>第一个</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>last</source>
        <translation>最后一个</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>prod</source>
        <translation>乘积</translation>
    </message>
</context>
<context>
    <name>DataFrameDataSelectDialog</name>
    <message>
        <location filename="../../plugins/DataAnalysis/Dialogs/DataFrameDataSelectDialog.ui" line="+14"/>
        <location line="+6"/>
        <source>Data Filter</source>
        <translation>数据筛选</translation>
    </message>
    <message>
        <location line="+20"/>
        <source>Data</source>
        <translation>数据</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>Range</source>
        <translation>范围</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>-</source>
        <translation>-</translation>
    </message>
    <message>
        <location line="+41"/>
        <source>OK</source>
        <translation>确定</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>Cancel</source>
        <translation>取消</translation>
    </message>
    <message>
        <location filename="../../plugins/DataAnalysis/Dialogs/DataFrameDataSelectDialog.cpp" line="+75"/>
        <location line="+24"/>
        <source>The current input cannot be converted to a floating-point number.</source>
        <translation>当前输入内容无法转换为浮点数</translation>
    </message>
</context>
<context>
    <name>DataFrameExportRangeSelectDialog</name>
    <message>
        <location filename="../../plugins/DataAnalysis/Dialogs/DataFrameExportRangeSelectDialog.ui" line="+14"/>
        <source>Export Setting</source>
        <translation>导出设置</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Select Export Range</source>
        <translation>选择导出范围</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Export All</source>
        <translation>导出全部</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>Export Selected</source>
        <translation>导出所选</translation>
    </message>
</context>
<context>
    <name>DataFrameQueryDatasDialog</name>
    <message>
        <location filename="../../plugins/DataAnalysis/Dialogs/DataFrameQueryDatasDialog.ui" line="+14"/>
        <source>Query Data</source>
        <translation>条件筛选</translation>
    </message>
    <message>
        <location line="+22"/>
        <source>You can refer to column names that are not valid Python variable names by surrounding them in backticks. Column names containing spaces or punctuations (besides underscores) or starting with digits must be surrounded by backticks. (For example, a column named “Area (cm^2)” would be referenced as `Area (cm^2)`). Column names which are Python keywords (like “list”, “for”, “import”, etc) cannot be used. For example, if one of your columns is called a a and you want to compare it with b, your query should be `a a` &gt; b.</source>
        <translation>可以用反引号包围不合法的 Python 列名。包含空格或下划线以外标点、或以数字开头的列名必须用反引号包围。（例如名为 “Area (cm^2)” 的列应写为 `Area (cm^2)`）。Python 关键字（如 “list”、“for”、“import” 等）不能作为列名使用。例如，如果某列名为 a a，想与 b 比较，query 表达式应写为 `a a` &gt; b。</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>The query string to evaluate</source>
        <translation>要求值的查询字符串</translation>
    </message>
    <message>
        <location line="+22"/>
        <source>OK</source>
        <translation>确定</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>Cancel</source>
        <translation>取消</translation>
    </message>
    <message>
        <location line="+9"/>
        <source>Explanation：</source>
        <translation>说明：</translation>
    </message>
    <message>
        <location filename="../../plugins/DataAnalysis/Dialogs/DataFrameQueryDatasDialog.cpp" line="+15"/>
        <source>Using the **Query Data** feature, you can filter data using expressions:

1  **Comparison Operators**: Supports `==`, `&gt;`, `&lt;`, `&gt;=`, `&lt;=`, `!=` for direct comparison of column names and values.  
   **Example**:  
   `A &gt; 2 &amp; B &lt; 8` filters rows where the value in column **A** is greater than **2** and the value in column **B** is less than **8**.

2  **Inter-Column Comparisons**: Directly compare values between columns.  
   **Example**:  
   `A &gt; B` filters rows where the value in column **A** is greater than the value in column **B**.

3  **Logical Operators**: Supports `and`, `or`, `not`, `in`, and `not in` for simplified multi-condition filtering.
   **Examples**:  
   - `A &gt; 2 and B &lt; 8` filters rows where **A** &gt; 2 and **B** &lt; 8.  
   - `A in (&quot;S&quot;, &quot;C&quot;)` filters rows where **A** is either &quot;S&quot; or &quot;C&quot;.

4  **Arithmetic and Complex Logic**: Allows arithmetic operations and complex logical expressions.  
   **Example**:  
   `(A * 3 &gt; 1) | ((B + 12.5) &lt; 5)`.

5  **Range Filtering with `between`**: Use `between` to filter numeric ranges.  
   **Example**:  
   `A.between(2, 8)` filters values in column **A** between **2** and **8**.

6  **String Operations with `str` Methods**: Supports string column processing (e.g., length, prefix matching).  
   **Example**:  
   `Ticket.str.startswith(&quot;A&quot;)` filters rows where the **Ticket** column starts with &quot;A&quot;.

**Note**:  
If a column name contains spaces or special characters, enclose it in backticks (`` ` ``), e.g., `` `Embarked On` ``.</source>
        <translation>使用 **数据查询** 功能，可以通过表达式筛选数据：

1  **比较运算符**：支持 `==`、`&gt;`、`&lt;`、`&gt;=`、`&lt;=`、`!=`，用于直接比较列名和值。  
   **示例**：  
   `A &gt; 2 &amp; B &lt; 8` 筛选 **A** 列值大于 **2** 且 **B** 列值小于 **8** 的行。

2  **列间比较**：直接比较不同列之间的值。  
   **示例**：  
   `A &gt; B` 筛选 **A** 列值大于 **B** 列值的行。

3  **逻辑运算符**：支持 `and`、`or`、`not`、`in`、`not in`，简化多条件筛选。  
   **示例**：  
   - `A &gt; 2 and B &lt; 8` 筛选 **A** &gt; 2 且 **B** &lt; 8 的行。  
   - `A in (&quot;S&quot;, &quot;C&quot;)` 筛选 **A** 为 &quot;S&quot; 或 &quot;C&quot; 的行。

4  **算术与复杂逻辑**：支持算术运算和复杂逻辑表达式。  
   **示例**：  
   `(A * 3 &gt; 1) | ((B + 12.5) &lt; 5)`。

5  **使用 `between` 进行范围筛选**：用 `between` 筛选数值范围。  
   **示例**：  
   `A.between(2, 8)` 筛选 **A** 列值介于 **2** 和 **8** 之间的行。

6  **使用 `str` 方法的字符串操作**：支持字符串列处理（如长度、前缀匹配）。  
   **示例**：  
   `Ticket.str.startswith(&quot;A&quot;)` 筛选 **Ticket** 列以 &quot;A&quot; 开头的行。

**注意**：  
若列名包含空格或特殊字符，需用反引号包围（`` ` ``），如 `` `Embarked On` ``。</translation>
    </message>
</context>
<context>
    <name>DataframeExportSettingsDialog</name>
    <message>
        <location filename="../../plugins/DataAnalysis/Dialogs/DataframeExportSettingsDialog.ui" line="+14"/>
        <source>Export Data Setting</source>
        <translation>导出数据设置</translation>
    </message>
    <message>
        <location line="+14"/>
        <source>Export All</source>
        <translation>导出全部</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>Export Selected</source>
        <translation>导出所选</translation>
    </message>
    <message>
        <location line="+17"/>
        <source>Feather</source>
        <translation>Feather</translation>
    </message>
    <message>
        <location line="+16"/>
        <source>Comma-separated values - Universal text format. Best for data exchange and basic analysis.</source>
        <translation>逗号分隔值 - 通用文本格式。最适合数据交换和基础分析。</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>Column-oriented binary format. High compression and fast querying. Perfect for big data and analytics.</source>
        <translation>列式二进制格式。高压缩比，查询速度快。适合大数据和分析场景。</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>JSON</source>
        <translation>JSON</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>Microsoft Excel format. Supports multiple sheets and formatting.</source>
        <translation>Microsoft Excel 格式。支持多表和格式设置。</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>Python-specific binary format. Preserves complete object structure. Best for temporary storage within Python applications.</source>
        <translation>Python 专用二进制格式。保留完整的对象结构。最适合在 Python 应用内临时存储。</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>Lightweight binary format. Extremely fast read/write speeds. Great for intermediate data storage and Python/R interoperability.</source>
        <translation>轻量级二进制格式。读写速度极快。适合中间数据存储以及 Python/R 互操作。</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>Pickle</source>
        <translation>Pickle</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>HTML</source>
        <translation>HTML</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>csv</source>
        <translation>csv</translation>
    </message>
    <message>
        <location line="+13"/>
        <source>xlsx</source>
        <translation>xlsx</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>Parquet</source>
        <translation>Parquet</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>JavaScript Object Notation. Human-readable, web-friendly format. Excellent for web APIs and configuration files.</source>
        <translation>JavaScript 对象表示法。人类可读、Web 友好的格式。非常适合 Web API 和配置文件。</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>Web page format. Preserves table styling. Ideal for embedding data in reports or emails.</source>
        <translation>网页格式。保留表格样式。适合在报告或邮件中嵌入数据。</translation>
    </message>
    <message>
        <location filename="../../plugins/DataAnalysis/Dialogs/DataframeExportSettingsDialog.cpp" line="+15"/>
        <source>Select Folder</source>
        <translation>选择文件夹</translation>
    </message>
    <message>
        <location line="+62"/>
        <source>Warning</source>
        <translation>警告</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Please select the folder for exporting data</source>
        <translation>请选择需要导出数据的文件夹</translation>
    </message>
</context>
<context>
    <name>DataframeIOWorker</name>
    <message>
        <location filename="../../plugins/DataAnalysis/DataframeIOWorker.cpp" line="+71"/>
        <source>No data is selected. Please select the data to export first.</source>
        <translation>没有选中任何数据，请先选中要导出的数据</translation>
    </message>
    <message>
        <location line="+13"/>
        <source>Export Data</source>
        <translation>导出数据</translation>
    </message>
    <message>
        <location line="+18"/>
        <source>Successfully exported %1 to %2</source>
        <translation>成功把%1导出到%2</translation>
    </message>
    <message>
        <location line="+47"/>
        <source>Excel</source>
        <translation>Excel</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Save as Excel File</source>
        <translation>保存为 Excel 文件</translation>
    </message>
    <message>
        <location line="+80"/>
        <source>%1. Elapsed: %2:%3</source>
        <translation>%1. 已用时 %2:%3</translation>
    </message>
</context>
<context>
    <name>DataframeOperateWorker</name>
    <message>
        <location filename="../../plugins/DataAnalysis/DataframeOperateWorker.cpp" line="+65"/>
        <source>Please first open the data table to operate on.</source>
        <translation>请先打开要操作的数据表</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>This function only supports data in the pandas DataFrame format.</source>
        <translation>只支持 DataFrame 格式数据</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>%1_Describe</source>
        <translation>%1_描述</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Generate descriptive statistics that summarize the central tendency, dispersion and shape of the [%1]’s distribution, excluding NaN values</source>
        <translation>生成描述性统计数据，总结[%1]分布的集中趋势、离散度和形状，排除NaN值</translation>
    </message>
    <message>
        <location line="+58"/>
        <source>%1_PivotTable</source>
        <translation>%1_数据透视表</translation>
    </message>
    <message>
        <location line="+1"/>
        <source>Generate a pivot table of %1</source>
        <translation>生成%1的数据透视表</translation>
    </message>
</context>
<context>
    <name>QObject</name>
    <message>
        <location filename="../APP/main.cpp" line="+192"/>
        <source>Initializing...</source>
        <translation>正在初始化...</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Initializing core components...</source>
        <translation>正在初始化核心组件...</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Kernel initialization failed</source>
        <translation>内核初始化失败</translation>
    </message>
    <message>
        <location line="+9"/>
        <source>Loading user interface...</source>
        <translation>正在加载用户界面...</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>Opening project...</source>
        <translation>正在打开工程...</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>Importing data...</source>
        <translation>正在导入数据...</translation>
    </message>
    <message>
        <location line="+9"/>
        <source>Ready</source>
        <translation>启动完成</translation>
    </message>
    <message>
        <location line="+136"/>
        <source>Python interpreter path is %1</source>
        <translation>Python解释器路径为%1</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Python home path is %1</source>
        <translation>Python主目录路径为%1</translation>
    </message>
    <message>
        <location filename="../DAGui/Table/Ops/DACommandsDataFrame.cpp" line="+24"/>
        <source>set dataframe data</source>
        <translation>改变单元格数据</translation>
    </message>
    <message>
        <location line="+24"/>
        <source>insert row</source>
        <translation>插入一行</translation>
    </message>
    <message>
        <location line="+44"/>
        <location line="+27"/>
        <source>insert column &quot;%1&quot;</source>
        <translation>插入列“%1”</translation>
    </message>
    <message>
        <location line="+47"/>
        <source>drop dataframe rows</source>
        <translation>移除 DataFrame 行</translation>
    </message>
    <message>
        <location line="+26"/>
        <source>drop dataframe columns</source>
        <translation>移除 DataFrame 列</translation>
    </message>
    <message>
        <location line="+75"/>
        <source>change column type</source>
        <translation>改变列数据类型</translation>
    </message>
    <message>
        <location line="+66"/>
        <source>paste data</source>
        <translation>粘贴数据</translation>
    </message>
    <message>
        <location line="+143"/>
        <source>cast column to number</source>
        <translation>转换列数据为数值</translation>
    </message>
    <message>
        <location line="+26"/>
        <source>cast column to datetime</source>
        <translation>改变列数据为日期</translation>
    </message>
    <message>
        <location line="+24"/>
        <source>set column to index</source>
        <translation>转换列为索引</translation>
    </message>
    <message>
        <location filename="../DAGui/Table/Commands/DACommandsTableStyle.cpp" line="+16"/>
        <source>change table style</source>
        <translation>改变表格样式</translation>
    </message>
    <message>
        <location filename="../DAGui/Archive/DAXmlHelper.cpp" line="+944"/>
        <location line="+281"/>
        <source>error occurred while loading nodes</source>
        <translation>加载节点时发生错误</translation>
    </message>
    <message>
        <location line="-275"/>
        <location line="+278"/>
        <source>error occurred while loading node links</source>
        <translation>加载节点连线时发生错误</translation>
    </message>
    <message>
        <location line="-271"/>
        <source>error occurred while loading special items</source>
        <translation>加载特殊图元时发生错误</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>error occurred while loading scene info</source>
        <translation>加载场景信息时发生错误</translation>
    </message>
    <message>
        <location line="+39"/>
        <source>loadNodesView: error occurred</source>
        <translation>加载节点视图时发生错误</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>loadNodeLinksView: error occurred</source>
        <translation>加载连线视图时发生错误</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>loadCommonItems: error occurred</source>
        <translation>加载通用图元时发生错误</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>loadSceneInfo: error occurred</source>
        <translation>加载场景信息时发生错误</translation>
    </message>
    <message>
        <location line="+21"/>
        <source>loadNodesView: manager or workflow is not valid</source>
        <translation>加载节点视图：管理器或工作流无效</translation>
    </message>
    <message>
        <location line="+16"/>
        <source>loadNodesView: node element missing id attribute</source>
        <translation>加载节点视图：节点元素缺少id属性</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>loadNodesView: node_id=%1 not found in Python workflow</source>
        <translation>加载节点视图：在Python工作流中未找到node_id=%1</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>loadNodesView: wrapPyNode failed for node_id=%1</source>
        <translation>加载节点视图：为node_id=%1包装节点失败</translation>
    </message>
    <message>
        <location line="+54"/>
        <source>loadNodeLinksView: cannot find nodes for link (from=%1, to=%2)</source>
        <translation>加载连线视图：无法找到连线对应的节点(from=%1, to=%2)</translation>
    </message>
    <message>
        <location line="+8"/>
        <source>loadNodeLinksView: wrapPyNodeLink failed</source>
        <translation>加载连线视图：包装连线失败</translation>
    </message>
    <message>
        <location line="+8"/>
        <location line="+6"/>
        <location line="+654"/>
        <location line="+6"/>
        <location line="+85"/>
        <location line="+6"/>
        <source>link item failed to load from xml</source>
        <translation>连线图元从xml加载失败</translation>
    </message>
    <message>
        <location line="-676"/>
        <source>Load Nodes</source>
        <translation>加载节点</translation>
    </message>
    <message>
        <location line="+11"/>
        <source>error occurred while loading items</source>
        <translation>加载图元时发生错误</translation>
    </message>
    <message>
        <location line="+179"/>
        <location line="+75"/>
        <source>node missing id attribute, will skip this node</source>
        <translation>节点缺少id属性，将跳过此节点</translation>
    </message>
    <message>
        <location line="-55"/>
        <location line="+75"/>
        <source>Unable to create node by prototype=%1,name=%2</source>
        <translation>无法通过原型=%1创建节点，名称=%2</translation>
    </message>
    <message>
        <location line="-69"/>
        <location line="+75"/>
        <source>Node item has no proxy, prototype=%1,name=%2</source>
        <translation>节点图元没有代理，原型=%1，名称=%2</translation>
    </message>
    <message>
        <location line="+106"/>
        <location line="+20"/>
        <source>node(prototype=%1,name=%2) %3 tag is missing child tag &lt;name&gt;</source>
        <translation>节点(原型=%1,名称=%2)的%3标签缺少子标签&lt;name&gt;</translation>
    </message>
    <message>
        <location line="+108"/>
        <source>link item failed to save to xml</source>
        <translation>链接线保存到xml失败</translation>
    </message>
    <message>
        <location line="+31"/>
        <location line="+9"/>
        <location line="+69"/>
        <location line="+21"/>
        <source>link info: cannot find node in scene, id = %1</source>
        <translation>连线信息：无法在场景中找到节点，id = %1</translation>
    </message>
    <message>
        <location line="-83"/>
        <location line="+91"/>
        <source>Unable to link to node %3&apos;s link point %4 through link point %2 of node %1</source>
        <translation>节点%1无法通过连接点%2链接到节点%3的连接点%4</translation>
    </message>
    <message>
        <location line="-39"/>
        <location line="+21"/>
        <source>During the pasting process, the mapping corresponding to ID(%1) cannot be found</source>
        <translation>粘贴过程中，找不到ID(%1)对应的映射</translation>
    </message>
    <message>
        <location line="+157"/>
        <source>Unable to load item information from &lt;%1&gt;</source>
        <translation>无法通过&lt;%1&gt;加载元件信息</translation>
    </message>
    <message>
        <location line="+275"/>
        <source>current workflow file version:</source>
        <translation>当前工作流文件版本：</translation>
    </message>
    <message>
        <location line="+69"/>
        <source>An exception occurred during the process of parsing and pasting content, missing workflow tag</source>
        <translation>解析粘贴内容过程出现异常，缺失 workflow 标签</translation>
    </message>
    <message>
        <location line="+42"/>
        <source>Cannot create item by class name:%1, maybe unregistered to DAGraphicsItemFactory</source>
        <translation>无法通过类名 %1 创建元件，类名没有注册到 DAGraphicsItemFactory</translation>
    </message>
    <message>
        <location line="+185"/>
        <source>unknown exception: get null figure widget at %1</source>
        <translation>未知异常：在第%1个位置获取到空的figure窗口</translation>
    </message>
    <message>
        <location line="+1278"/>
        <source>The attribute %1=%2 under the tag %3 cannot be converted to double</source>
        <translation>标签%3下的属性%1=%2无法转换为double</translation>
    </message>
    <message>
        <location filename="../DAGui/Archive/DAZipArchive.cpp" line="+121"/>
        <source>No error</source>
        <translation>无错误</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>End of list of file</source>
        <translation>文件列表结束</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>File I/O error: %1</source>
        <translation>文件I/O错误: %1</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Invalid parameter</source>
        <translation>无效参数</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Bad zip file</source>
        <translation>损坏的zip文件</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Internal error</source>
        <translation>内部错误</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>CRC error</source>
        <translation>CRC校验错误</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Open error</source>
        <translation>打开错误</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Unknown error (%1)</source>
        <translation>未知错误(%1)</translation>
    </message>
    <message>
        <location line="+392"/>
        <source>Failed to replace archive file</source>
        <translation>替换归档文件失败</translation>
    </message>
    <message>
        <location line="+202"/>
        <source>Failed to open archive</source>
        <translation>打开归档失败</translation>
    </message>
    <message>
        <location filename="../DAGui/Archive/DAZipArchiveTask_Xml.cpp" line="+57"/>
        <source>cannot create archive at &quot;%1&quot;, because %2</source>
        <translation>无法在&quot;%1&quot;创建归档，因为%2</translation>
    </message>
    <message>
        <location filename="../DAGui/DataManager/DADataManagerTreeModel.cpp" line="-446"/>
        <source>%1.%2,size:%3</source>
        <translation>%1.%2,长度:%3</translation>
    </message>
    <message>
        <location filename="../DAPyWorkFlow/DAPyNodeFactory.cpp" line="+236"/>
        <source>DA Python Node Factory</source>
        <translation>DA Python 节点工厂</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>Python workflow node factory, discovers and creates Python-defined nodes via DANodeRegistry</source>
        <translation>Python工作流节点工厂，通过DANodeRegistry发现和创建Python定义的节点</translation>
    </message>
    <message>
        <location filename="../DAPyWorkFlow/DAPyWorkFlowUndoCommands.cpp" line="+29"/>
        <source>Add Node</source>
        <translation>添加节点</translation>
    </message>
    <message>
        <location line="+71"/>
        <source>Remove Node</source>
        <translation>移除节点</translation>
    </message>
    <message>
        <location line="+59"/>
        <source>Add Link</source>
        <translation>添加连接</translation>
    </message>
    <message>
        <location line="+57"/>
        <source>Remove Link</source>
        <translation>移除连接</translation>
    </message>
    <message>
        <location filename="../DAUtils/DAFormSchemaIO.cpp" line="+30"/>
        <source>field missing required &apos;name&apos;</source>
        <translation>字段缺少必需的 &apos;name&apos;</translation>
    </message>
    <message>
        <location line="+140"/>
        <source>&apos;items&apos; must be an array</source>
        <translation>&apos;items&apos; 必须是数组</translation>
    </message>
    <message>
        <location filename="../DAUtils/DATextReadWriter.cpp" line="+404"/>
        <source>No error occurred</source>
        <translation>没有发生错误</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>An error occurred when reading from the file</source>
        <translation>读取文件时发生错误</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>An error occurred when writing to the file</source>
        <translation>写入文件时发生错误</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>A fatal error occurred</source>
        <translation>发生致命错误</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Out of resources (eg, too many open files, out of memory, etc)</source>
        <translation>资源不足（例如：打开文件过多、内存不足等）</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>The file could not be opened</source>
        <translation>无法打开文件</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>The operation was aborted</source>
        <translation>操作被中止</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>A timeout occurred</source>
        <translation>发生超时</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>An unspecified error occurred</source>
        <translation>发生未指定的错误</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>The file could not be removed</source>
        <translation>无法删除文件</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>The file could not be renamed</source>
        <translation>无法重命名文件</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>The position in the file could not be changed</source>
        <translation>无法更改文件位置</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>The file could not be resized</source>
        <translation>无法调整文件大小</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>The file could not be accessed</source>
        <translation>无法访问文件</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>The file could not be copied</source>
        <translation>无法复制文件</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>User Terminated</source>
        <translation>用户终止</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Unknown Error</source>
        <translation>未知错误</translation>
    </message>
    <message>
        <location filename="../DAUtils/DAXMLProtocol.cpp" line="+91"/>
        <source>DA xml protocol&apos;s root element error</source>
        <translation>DA xml协议的根节点异常</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>root element name error, require &quot;da&quot; but get %1</source>
        <translation>DA xml协议根节点要求为&quot;da&quot;标签，但解析到的为%1</translation>
    </message>
    <message>
        <location line="+14"/>
        <source>DA xml protocol missing &lt;props&gt; tag</source>
        <translation>DA xml协议缺失&lt;props&gt;标签</translation>
    </message>
    <message>
        <location filename="../DAPyScripts/DAPyScripts.cpp" line="+71"/>
        <source>Failed to initialize import scripts: %1</source>
        <translation>初始化导入脚本失败：%1</translation>
    </message>
    <message>
        <location line="+14"/>
        <source>DAPyScripts is not initialized, getIO() called before initScripts()</source>
        <translation>DAPyScripts 未初始化，在 initScripts() 之前调用了 getIO()</translation>
    </message>
    <message>
        <location line="+15"/>
        <source>DAPyScripts is not initialized, getDataFrame() called before initScripts()</source>
        <translation>DAPyScripts 未初始化，在 initScripts() 之前调用了 getDataFrame()</translation>
    </message>
    <message>
        <location line="+11"/>
        <source>DAPyScripts is not initialized, getDataProcess() called before initScripts()</source>
        <translation>DAPyScripts 未初始化，在 initScripts() 之前调用了 getDataProcess()</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>DAPyScripts is not initialized, getStatistics() called before initScripts()</source>
        <translation>DAPyScripts 未初始化，在 initScripts() 之前调用了 getStatistics()</translation>
    </message>
    <message>
        <location filename="../DAPyScripts/DAPyScriptsDataFrame.cpp" line="+18"/>
        <source>cannot import da_dataframe module</source>
        <translation>无法导入 da_dataframe 模块</translation>
    </message>
    <message>
        <location line="+9"/>
        <source>cannot import DAWorkbench.dataframe</source>
        <translation>无法导入 DAWorkbench.dataframe 模块</translation>
    </message>
    <message>
        <location line="+266"/>
        <source>setnan: rowsIndex size(%1) != colsIndex size(%2)</source>
        <translation>setnan: 行索引长度(%1)与列索引长度(%2)不一致</translation>
    </message>
    <message>
        <location filename="../DAPyScripts/DAPyScriptsDataProcess.cpp" line="+41"/>
        <source>cannot import da_data_processing module</source>
        <translation>无法导入 da_data_processing 模块</translation>
    </message>
    <message>
        <location line="+9"/>
        <source>cannot import DAWorkbench.data_processing</source>
        <translation>无法导入 DAWorkbench.data_processing 模块</translation>
    </message>
    <message>
        <location filename="../DAPyScripts/DAPyScriptsIO.cpp" line="+68"/>
        <source>cannot import da_io module</source>
        <translation>无法导入 da_io 模块</translation>
    </message>
    <message>
        <location line="+10"/>
        <source>cannot import DAWorkbench.io</source>
        <translation>无法导入 DAWorkbench.io 模块</translation>
    </message>
    <message>
        <location filename="../DAPyScripts/DAPyWorkBench.cpp" line="+41"/>
        <source>cannot import DAWorkbench module</source>
        <translation>无法导入 DAWorkbench 模块</translation>
    </message>
    <message>
        <location filename="../DAPyBindQt/pandas/DAPyIndex.cpp" line="+355"/>
        <source>DAPyIndex: the Python object type is not pandas.Index</source>
        <translation>DAPyIndex：Python 对象类型不是 pandas.Index</translation>
    </message>
    <message>
        <location filename="../DAPyBindQt/pandas/DAPyModulePandas.cpp" line="+193"/>
        <source>failed to open file %1 with UTF-8, trying ANSI encoding</source>
        <translation>使用 UTF-8 打开文件 %1 失败，尝试使用 ANSI 编码</translation>
    </message>
    <message>
        <location filename="../DAPyBindQt/pandas/DAPySeries.cpp" line="+736"/>
        <source>DAPySeries: the Python object type is not pandas.Series</source>
        <translation>DAPySeries：Python 对象类型不是 pandas.Series</translation>
    </message>
    <message>
        <location filename="../DAPluginSupport/DAPluginOption.cpp" line="+95"/>
        <source>Failed to load %1 (Reason: %2)</source>
        <translation>加载 %1 失败（原因：%2）</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>Failed to create plugin instance from %1. Error: %2</source>
        <translation>无法从 %1 创建插件实例。错误：%2</translation>
    </message>
    <message>
        <location line="+11"/>
        <source>Failed to cast to DA plugin interface: %1</source>
        <translation>无法转换到 DA 插件接口：%1</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Loaded plugin: %1</source>
        <translation>已加载插件：%1</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>successfully loaded plugin %1, but failed to initialize</source>
        <translation>成功加载插件 %1，但插件初始化失败</translation>
    </message>
    <message>
        <location line="+120"/>
        <source>plugin file name:%1,iid:%2,name:%3,description:%4,version:%5,error string:%6</source>
        <translation>插件文件名：%1，iid：%2，名称：%3，描述：%4，版本：%5，错误信息：%6</translation>
    </message>
    <message>
        <location filename="../DAGraphicsView/DACommandsForGraphics.cpp" line="+31"/>
        <source>Item Add</source>
        <translation>添加图元</translation>
    </message>
    <message>
        <location line="+49"/>
        <source>Items Add</source>
        <translation>添加多个图元</translation>
    </message>
    <message>
        <location line="+55"/>
        <source>Item Remove</source>
        <translation>移除图元</translation>
    </message>
    <message>
        <location line="+48"/>
        <source>Items Remove</source>
        <translation>移除多个图元</translation>
    </message>
    <message>
        <location line="+63"/>
        <source>Items Move</source>
        <translation>移动多个图元</translation>
    </message>
    <message>
        <location line="+114"/>
        <source>Item Move</source>
        <translation>移动图元</translation>
    </message>
    <message>
        <location line="+88"/>
        <location line="+9"/>
        <source>Item Resize</source>
        <translation>调整图元尺寸</translation>
    </message>
    <message>
        <location line="+88"/>
        <source>Item Resize Width</source>
        <translation>调整图元宽度</translation>
    </message>
    <message>
        <location line="+63"/>
        <source>Item Resize Height</source>
        <translation>调整图元高度</translation>
    </message>
    <message>
        <location line="+70"/>
        <source>Item Rotation</source>
        <translation>旋转图元</translation>
    </message>
    <message>
        <location line="+270"/>
        <source>change text content</source>
        <translation>修改文本内容</translation>
    </message>
    <message>
        <location filename="../DAGraphicsView/DAGraphicsItemFactory.cpp" line="+88"/>
        <source>Class name %1 not registered to item factory</source>
        <translation>类名 %1 未注册到 item 工厂</translation>
    </message>
    <message>
        <location line="+15"/>
        <source>Type %1 not registered to item factory</source>
        <translation>类型 %1 未注册到 item 工厂</translation>
    </message>
    <message>
        <location filename="../DAFigure/DAChartItemCreatInteractor.cpp" line="+173"/>
        <source>Horizontal Line Marker</source>
        <translation>水平线标记</translation>
    </message>
    <message>
        <location line="+18"/>
        <source>Vertical Line Marker</source>
        <translation>垂直直线标记</translation>
    </message>
    <message>
        <location line="+18"/>
        <source>Cross Line Marker</source>
        <translation>十字线标记</translation>
    </message>
    <message>
        <location filename="../DAFigure/DAChartUtil.cpp" line="+48"/>
        <source>unknown chart</source>
        <translation>未知绘图</translation>
    </message>
    <message>
        <location line="+8"/>
        <location line="+7"/>
        <source>untitle-chart</source>
        <translation>绘图-未命名</translation>
    </message>
    <message>
        <location line="-2"/>
        <source>chart-%1</source>
        <translation>绘图-%1</translation>
    </message>
    <message>
        <location line="+19"/>
        <source>untitle</source>
        <translation>未命名</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>item[%1]</source>
        <translation>图元[%1]</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>grid</source>
        <translation>网格</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>scale-%1</source>
        <translation>比例图元-%1</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>legend-%1</source>
        <translation>图例-%1</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>marker-%1</source>
        <translation>标记-%1</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>curve-%1</source>
        <translation>曲线-%1</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>spectro-%1</source>
        <translation>色谱图-%1</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>interval curve-%1</source>
        <translation>区间图-%1</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>histogram-%1</source>
        <translation>直方图-%1</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>spectrogram-%1</source>
        <translation>谱图-%1</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>graphic-%1</source>
        <translation>图像-%1</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>OHLC-%1</source>
        <translation>OHLC图-%1</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>bar-%1</source>
        <translation>柱状图-%1</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>multibar-%1</source>
        <translation>柱状图-%1</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>shape-%1</source>
        <translation>形状-%1</translation>
    </message>
    <message>
        <location line="+3"/>
        <location line="+18"/>
        <source>text-%1</source>
        <translation>文本-%1</translation>
    </message>
    <message>
        <location line="-15"/>
        <source>zone-%1</source>
        <translation>区间-%1</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>quiver-%1</source>
        <translation>流场图-%1</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>arrow-%1</source>
        <translation>箭头-%1</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>box-%1</source>
        <translation>箱线图-%1</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>probe-%1</source>
        <translation>探针-%1</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>unknown-%1</source>
        <translation>未知-%1</translation>
    </message>
    <message>
        <location filename="../DAFigure/DAFigureWidgetCommands.cpp" line="+268"/>
        <location line="+14"/>
        <source>create chart</source>
        <translation>创建绘图</translation>
    </message>
    <message>
        <location line="+95"/>
        <location line="+17"/>
        <source>create 3D chart</source>
        <translation>创建3D绘图</translation>
    </message>
    <message>
        <location line="+80"/>
        <source>remove chart</source>
        <translation>移除绘图</translation>
    </message>
    <message>
        <location line="+63"/>
        <source>remove 3D chart</source>
        <translation>移除3D绘图</translation>
    </message>
    <message>
        <location line="+66"/>
        <source>set figure widget size</source>
        <translation>设置绘图中窗体的尺寸</translation>
    </message>
    <message>
        <location line="+64"/>
        <source>resize grid tracks</source>
        <translation>调整网格比例</translation>
    </message>
    <message>
        <location line="+52"/>
        <source>add item in chart</source>
        <translation>添加图元到绘图</translation>
    </message>
    <message>
        <location line="+66"/>
        <source>add 3D item in chart</source>
        <translation>添加3D图元到绘图</translation>
    </message>
    <message>
        <location line="+67"/>
        <source>move plot item to another chart</source>
        <translation>移动图元到另一个绘图</translation>
    </message>
    <message>
        <location line="+63"/>
        <source>move 3D plot item to another chart</source>
        <translation>移动3D图元到另一个绘图</translation>
    </message>
    <message>
        <location line="+58"/>
        <source>remove item from chart</source>
        <translation>删除绘图中的图元</translation>
    </message>
    <message>
        <location line="+68"/>
        <source>move plot item position</source>
        <translation>移动图元位置</translation>
    </message>
    <message>
        <location filename="../DAFigure/Models/DAStandardItemPlot.cpp" line="+72"/>
        <source>layout-%1</source>
        <translation>布局-%1</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>layout</source>
        <translation>布局</translation>
    </message>
    <message>
        <location line="+41"/>
        <source>Parasite Plot</source>
        <translation>寄生绘图</translation>
    </message>
    <message>
        <location filename="../DAFigure/Models/DAStandardItemPlotScale.cpp" line="+167"/>
        <source>DateTime Scale</source>
        <translation>时间轴</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Log Scale</source>
        <translation>对数轴</translation>
    </message>
    <message>
        <location line="+16"/>
        <source>Y Left</source>
        <translation>Y左轴</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Y Right</source>
        <translation>Y右轴</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>X Bottom</source>
        <translation>X底轴</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>X Top</source>
        <translation>X顶轴</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Unknown</source>
        <translation>未知</translation>
    </message>
    <message>
        <location filename="../DAData/DAAbstractData.cpp" line="+214"/>
        <source>none</source>
        <translation>无</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>package</source>
        <translation>数据包</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>object</source>
        <translation>对象</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>dataframe</source>
        <translation>数据框</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>series</source>
        <translation>序列</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>raw</source>
        <translation>原始数据</translation>
    </message>
    <message>
        <location filename="../DAData/DACommandsDataManager.cpp" line="+22"/>
        <source>add data</source>
        <translation>添加数据</translation>
    </message>
    <message>
        <location line="+32"/>
        <source>remove data</source>
        <translation>移除数据</translation>
    </message>
    <message>
        <location line="+32"/>
        <source>rename data</source>
        <translation>重命名数据</translation>
    </message>
    <message>
        <location filename="../../plugins/DataAnalysis/Commands.cpp" line="+25"/>
        <source>Data Select</source>
        <translation>数据过滤</translation>
    </message>
    <message>
        <location line="+40"/>
        <source>Data Query</source>
        <translation>数据查询</translation>
    </message>
    <message>
        <location filename="../DAPyScripts/DAPyScriptsStatistics.cpp" line="+17"/>
        <source>cannot import DAWorkbench.DAStatistics module</source>
        <translation>无法导入 DAWorkbench.DAStatistics 模块</translation>
    </message>
    <message>
        <location line="+9"/>
        <source>cannot import DAWorkbench.DAStatistics</source>
        <translation>无法导入 DAWorkbench.DAStatistics 模块</translation>
    </message>
    <message>
        <location filename="../DAGui/Chart/DAStatsPlotCoordinator.cpp" line="+81"/>
        <source>The selected data source is empty</source>
        <translation>选中的数据源为空</translation>
    </message>
    <message>
        <location line="+11"/>
        <source>Python error in statistical plot: %1</source>
        <translation>统计绘图 Python 错误: %1</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Error in statistical plot: %1</source>
        <translation>统计绘图错误: %1</translation>
    </message>
    <message>
        <location line="+24"/>
        <source>Column &apos;%1&apos; not found in data</source>
        <translation>数据中找不到列 &apos;%1&apos;</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>Failed to compute histogram for column &apos;%1&apos;: %2</source>
        <translation>计算列 &apos;%1&apos; 的直方图失败: %2</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>Histogram result is empty for column &apos;%1&apos;</source>
        <translation>列 &apos;%1&apos; 的直方图结果为空</translation>
    </message>
    <message>
        <location line="+20"/>
        <source>KDE overlay failed for column &apos;%1&apos;: %2</source>
        <translation>列 &apos;%1&apos; 的 KDE 叠加失败: %2</translation>
    </message>
    <message>
        <location line="+11"/>
        <source>Failed to compute grouped histogram (column &apos;%1&apos;, hue &apos;%2&apos;): %3</source>
        <translation>计算分组直方图失败 (列 &apos;%1&apos;, 分组 &apos;%2&apos;): %3</translation>
    </message>
    <message>
        <location line="+49"/>
        <source>KDE overlay failed for hue groups: %1</source>
        <translation>分组 KDE 叠加失败: %1</translation>
    </message>
    <message>
        <location filename="../DAFigure/Models/DAStandardItemPlot3D.cpp" line="+69"/>
        <source>3D Chart</source>
        <translation>3D绘图</translation>
    </message>
    <message>
        <location filename="../DAGui/Table/Commands/DACommandsTableColumnFormat.cpp" line="+16"/>
        <source>change table display format</source>
        <translation>改变表格显示格式</translation>
    </message>
    <message>
        <location filename="../DAPyScripts/DAPyScriptRunner.cpp" line="+299"/>
        <source>Python interpreter is not initialized, script runner cannot start</source>
        <translation>Python 解释器未初始化，脚本执行引擎无法启动</translation>
    </message>
    <message>
        <location line="+12"/>
        <source>Script runner failed to import baseline modules: %1</source>
        <translation>脚本执行引擎导入基线模块失败：%1</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Failed to initialize script runner: %1</source>
        <translation>初始化脚本执行引擎失败：%1</translation>
    </message>
    <message>
        <location filename="../DAFigure/DARichTextEditWidget.cpp" line="+69"/>
        <source>Text Background Color</source>
        <translation>文字背景色</translation>
    </message>
    <message>
        <location line="+13"/>
        <source>Strikethrough</source>
        <translation>删除线</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>Superscript</source>
        <translation>上标</translation>
    </message>
    <message>
        <location line="+7"/>
        <source>Subscript</source>
        <translation>下标</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Clear</source>
        <translation>清除</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Clear character format of selected text</source>
        <translation>清除选中文本的字符格式</translation>
    </message>
    <message>
        <location filename="../DAFigure/DAChartTextMarkerEditor.cpp" line="+128"/>
        <source>Text Marker</source>
        <translation>文本标注</translation>
    </message>
    <message>
        <location line="+4"/>
        <source>Text</source>
        <translation>文本</translation>
    </message>
    <message>
        <location filename="../DAGui/Agent/DAAgentDockWidget.cpp" line="-597"/>
        <source>(untitled)</source>
        <translation>（未命名）</translation>
    </message>
    <message>
        <location line="+20"/>
        <source>Starting</source>
        <translation>启动中</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Running</source>
        <translation>运行中</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Waiting for you</source>
        <translation>等待输入</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Error</source>
        <translation>出错</translation>
    </message>
    <message>
        <location filename="../DAGui/Table/Ops/DACommandsDataFrame.cpp" line="+35"/>
        <source>Sort rows</source>
        <translation>排序</translation>
    </message>
    <message>
        <location line="+79"/>
        <source>Replace all</source>
        <translation>全部替换</translation>
    </message>
    <message>
        <location filename="../DAGui/Table/Commands/DACommandsConditionalFormat.cpp" line="+24"/>
        <source>Add Conditional Format Rule</source>
        <translation>添加条件格式规则</translation>
    </message>
    <message>
        <location line="+43"/>
        <source>Remove Conditional Format Rule</source>
        <translation>删除条件格式规则</translation>
    </message>
    <message>
        <location line="+50"/>
        <source>Modify Conditional Format Rule</source>
        <translation>修改条件格式规则</translation>
    </message>
    <message>
        <location line="+39"/>
        <source>Move Conditional Format Rule</source>
        <translation>移动条件格式规则</translation>
    </message>
    <message>
        <location line="+37"/>
        <source>Clear Conditional Format Rules of Column</source>
        <translation>清除列条件格式规则</translation>
    </message>
    <message>
        <location filename="../DAGui/Table/Ops/DACommandsDataFrame.cpp" line="-266"/>
        <source>compute column &quot;%1&quot;</source>
        <translation>计算列“%1”</translation>
    </message>
    <message>
        <location line="+70"/>
        <source>remove formula of column &quot;%1&quot; (keep data)</source>
        <translation>移除列“%1”的公式（保留数据）</translation>
    </message>
    <message>
        <location line="+256"/>
        <source>split column &quot;%1&quot;</source>
        <translation>分列“%1”</translation>
    </message>
    <message>
        <location line="+81"/>
        <source>merge %1 columns into &quot;%2&quot;</source>
        <translation>合并 %1 列为“%2”</translation>
    </message>
    <message>
        <location filename="../DAGui/Table/Commands/DACommandsTableValidation.cpp" line="+21"/>
        <source>edit validation rules</source>
        <translation>编辑校验规则</translation>
    </message>
    <message>
        <location filename="../DAGui/Table/Commands/DACommandsTableStyle.cpp" line="+117"/>
        <source>add note</source>
        <translation>添加批注</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>delete note</source>
        <translation>删除批注</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>edit note</source>
        <translation>编辑批注</translation>
    </message>
    <message>
        <location line="+37"/>
        <source>clear all notes</source>
        <translation>清除本表批注</translation>
    </message>
    <message>
        <location filename="../DAGui/Workflow/DACommandsForWorkFlow.cpp" line="+28"/>
        <source>Set workflow background image</source>
        <translation>设置工作流背景图</translation>
    </message>
    <message>
        <location line="+74"/>
        <source>Change shape border</source>
        <translation>修改图元边框</translation>
    </message>
    <message>
        <location line="+53"/>
        <source>Change shape background</source>
        <translation>修改图元背景</translation>
    </message>
    <message>
        <location line="+54"/>
        <location line="+52"/>
        <source>Change text font</source>
        <translation>修改文本字体</translation>
    </message>
    <message>
        <location line="+52"/>
        <location line="+51"/>
        <source>Change text color</source>
        <translation>修改文本颜色</translation>
    </message>
    <message>
        <location line="+54"/>
        <location line="+57"/>
        <source>Edit text content</source>
        <translation>编辑文本内容</translation>
    </message>
    <message>
        <location filename="../DAData/DADataUndoCommand.cpp" line="+69"/>
        <source>Replace data object</source>
        <translation>替换数据对象</translation>
    </message>
    <message>
        <location line="+74"/>
        <source>Modify data (persisted snapshot)</source>
        <translation>修改数据（持久化快照）</translation>
    </message>
    <message>
        <location filename="../DAGraphicsView/DACommandsForGraphics.cpp" line="-195"/>
        <source>group items</source>
        <translation>组合图元</translation>
    </message>
    <message>
        <location line="+96"/>
        <source>ungroup items</source>
        <translation>取消组合图元</translation>
    </message>
    <message>
        <location line="+49"/>
        <source>edit text document</source>
        <translation>编辑文本文档</translation>
    </message>
    <message>
        <location filename="../DAGui/Table/Ops/DACommandsDataFrame.cpp" line="-560"/>
        <location line="+10"/>
        <source>rename columns</source>
        <translation>重命名列</translation>
    </message>
    <message>
        <location line="+66"/>
        <source>clear cells</source>
        <translation>清除单元格</translation>
    </message>
    <message>
        <location filename="../DAGui/Table/Commands/DACommandsTableColumnView.cpp" line="+48"/>
        <source>Reorder columns</source>
        <translation>重排列序</translation>
    </message>
    <message>
        <location line="+57"/>
        <source>Hide column &quot;%1&quot;</source>
        <translation>隐藏列&quot;%1&quot;</translation>
    </message>
    <message>
        <location line="-6"/>
        <location line="+8"/>
        <location line="+3"/>
        <source>Show all columns</source>
        <translation>显示所有列</translation>
    </message>
    <message>
        <location line="+81"/>
        <source>Freeze column &quot;%1&quot;</source>
        <translation>冻结列&quot;%1&quot;</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Freeze columns</source>
        <translation>冻结列</translation>
    </message>
    <message>
        <location line="-4"/>
        <source>Unfreeze column &quot;%1&quot;</source>
        <translation>取消冻结列&quot;%1&quot;</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>Unfreeze columns</source>
        <translation>取消冻结列</translation>
    </message>
    <message>
        <location line="-4"/>
        <source>Unfreeze all columns</source>
        <translation>取消全部冻结</translation>
    </message>
    <message>
        <location filename="../3rdparty/DAWidgets/src/DABrushStyleComboBox.cpp" line="+56"/>
        <source>No Brush</source>
        <translation>无画刷</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Solid Pattern</source>
        <translation>实心图案</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Dense1 Pattern</source>
        <translation>密集图案 1</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Dense2 Pattern</source>
        <translation>密集图案 2</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Dense3 Pattern</source>
        <translation>密集图案 3</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Dense4 Pattern</source>
        <translation>密集图案 4</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Dense5 Pattern</source>
        <translation>密集图案 5</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Dense6 Pattern</source>
        <translation>密集图案 6</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Dense7 Pattern</source>
        <translation>密集图案 7</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Hor Pattern</source>
        <translation>水平线图案</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Ver Pattern</source>
        <translation>垂直线图案</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Cross Pattern</source>
        <translation>交叉线图案</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Backward Diagonal Pattern</source>
        <translation>反向斜线图案</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Forward Diagonal Pattern</source>
        <translation>正向斜线图案</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Crossing Diagonal Pattern</source>
        <translation>交叉斜线图案</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Linear Gradient Pattern</source>
        <translation>线性渐变图案</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Conical Gradient Pattern</source>
        <translation>锥形渐变图案</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Radial Gradient Pattern</source>
        <translation>径向渐变图案</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Texture Pattern</source>
        <translation>纹理图案</translation>
    </message>
    <message>
        <location filename="../3rdparty/DAWidgets/src/DAPenStyleComboBox.cpp" line="+62"/>
        <source>No Pen</source>
        <translation>无画笔</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Solid Line</source>
        <translation>实线</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Dash Line</source>
        <translation>虚线</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Dot Line</source>
        <translation>点线</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Dash Dot Line</source>
        <translation>点划线</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Dash Dot Dot Line</source>
        <translation>双点划线</translation>
    </message>
    <message>
        <location line="+2"/>
        <source>Custom Dash Line</source>
        <translation>自定义虚线</translation>
    </message>
    <message>
        <location filename="../DAGui/Chart/DAChartOperateWidgetCommands.cpp" line="+25"/>
        <source>create figure</source>
        <translation>创建绘图</translation>
    </message>
    <message>
        <location filename="../DAGui/Chart/DAStatsPlotRequest.cpp" line="+28"/>
        <source>No figure/chart available for statistical plot</source>
        <translation>没有可用于统计绘图的图表窗口</translation>
    </message>
    <message>
        <location line="+3"/>
        <source>Cannot resolve the data source for statistical plot; please ensure a dataframe is selected in the settings window</source>
        <translation>无法确定统计绘图的数据源，请确保在设置窗口中已选择数据表</translation>
    </message>
    <message>
        <location filename="../DAGui/Chart/DAStatsPlotRequests.cpp" line="+30"/>
        <location line="+48"/>
        <location line="+333"/>
        <source>Please select a data column before plotting</source>
        <translation>请先选择数据列再绘图</translation>
    </message>
    <message>
        <location line="-288"/>
        <location line="+99"/>
        <location line="+55"/>
        <location line="+43"/>
        <location line="+44"/>
        <source>Please select an X-axis data column before plotting</source>
        <translation>请先选择 X 轴数据列再绘图</translation>
    </message>
    <message>
        <location line="-238"/>
        <location line="+99"/>
        <location line="+55"/>
        <location line="+87"/>
        <source>Please select a Y-axis data column before plotting</source>
        <translation>请先选择 Y 轴数据列再绘图</translation>
    </message>
    <message>
        <location line="-195"/>
        <source>Please select one or more data columns before plotting</source>
        <translation>请先选择数据列再绘图</translation>
    </message>
</context>
<context>
    <name>main</name>
    <message>
        <location filename="../APP/main.cpp" line="-121"/>
        <source>version:%1,compile datetime:%2</source>
        <translation>版本：%1，编译时间：%2</translation>
    </message>
    <message>
        <location line="+6"/>
        <source>The project file to open</source>
        <translation>要打开的工程文件</translation>
    </message>
    <message>
        <location line="+5"/>
        <source>Import data into the application, supporting formats such as CSV, XLSX, TXT, PKL, etc.If you want to import multiple datasets, you can use the command multiple times; the program will execute them one by one</source>
        <translation>导入数据到应用程序中，支持csv/xlsx/txt/pkl等格式，如果要导入多个数据，你可以使用多次命令，程序会逐一执行</translation>
    </message>
    <message>
        <location line="+9"/>
        <source>Disable the splash screen during startup, useful for debugging to avoid the splash window blocking the IDE</source>
        <translation>禁用启动画面，适用于调试时避免启动窗口遮挡IDE</translation>
    </message>
    <message>
        <source>Preview a rich tooltip by action objectName (development)</source>
        <translation>开发预览富 Tooltip（按动作 objectName）</translation>
    </message>
    <message>
        <source>Save the previewed rich tooltip to a PNG (development)</source>
        <translation>保存预览的富 Tooltip 为 PNG（开发用）</translation>
    </message>
</context>
<context>
    <name>DA::DAAppToolTipCatalog</name>
    <message>
        <source>Add Background</source>
        <translation>添加背景</translation>
    </message>
    <message>
        <source>Load an image onto the workflow canvas as a background, so the canvas can carry a sketch, a flow sketch taken from paper or a reference layout behind the elements.</source>
        <translation>给工作流画布加一张背景图：可以把手绘流程草稿、界面截图或参考版式放到画布上，图片在元件之下，方便照着图连线。</translation>
    </message>
    <message>
        <source>Click this button and pick a PNG or JPG image</source>
        <translation>点击本按钮，选择一张 PNG/JPG 图片</translation>
    </message>
    <message>
        <source>The image is placed on the canvas at its own size and drawn behind all elements</source>
        <translation>图片按自身尺寸放到画布上并置于所有元件之下</translation>
    </message>
    <message>
        <source>Drag or resize it as needed, or lock it once aligned</source>
        <translation>按需拖动/缩放对齐，定稿后可用「锁定背景」固定</translation>
    </message>
    <message>
        <source>Workflow Edit &gt; Background · Background image is stored with the project; large images slow down zoom and pan, so prefer a reasonably sized picture.</source>
        <translation>入口：工作流编辑 › 背景 · 背景图随工程保存；图片过大时缩放/平移会变慢，建议用尺寸适中的图。</translation>
    </message>
    <message>
        <source>To Datetime</source>
        <translation>转换为日期类型</translation>
    </message>
    <message>
        <source>Parse the current column into datetime values so dates sort correctly and feed time-based charts.</source>
        <translation>把当前列按日期时间解析，识别常见日期写法并转成日期类型，之后按时间排序、取年月日或画时间序列图都正常。</translation>
    </message>
    <message>
        <source>Select the column that holds dates as text</source>
        <translation>选中写着日期的文本列</translation>
    </message>
    <message>
        <source>Click To Datetime to parse the column</source>
        <translation>点击转换为日期类型进行解析</translation>
    </message>
    <message>
        <source>Fix the writing style where a date was not recognised</source>
        <translation>个别日期没识别时检查写法或显示格式</translation>
    </message>
    <message>
        <source>Table Operations &gt; Type &amp; Format · Unparseable values become NaT; undo with Ctrl+Z.</source>
        <translation>入口：表格操作 › 类型与格式 · 解析不了的写法会变成 NaT（空日期），转换前先统一日期格式；操作写入撤销栈，Ctrl+Z 可撤销。</translation>
    </message>
    <message>
        <source>To Numeric</source>
        <translation>转换为数值类型</translation>
    </message>
    <message>
        <source>Convert the current column to a numeric type so the values can be sorted, summed and plotted as numbers.</source>
        <translation>把当前列转成数值类型，可解析的数字变成真正的数字（右对齐显示），之后才能求和、排序和绘图。</translation>
    </message>
    <message>
        <source>Values that cannot be parsed become nan.</source>
        <translation>解析失败的值会变成空值（nan）。</translation>
    </message>
    <message>
        <source>Select the column that holds numbers stored as text</source>
        <translation>选中存着“数字文本”的那一列</translation>
    </message>
    <message>
        <source>Click To Numeric to convert the whole column</source>
        <translation>点击转换为数值类型</translation>
    </message>
    <message>
        <source>Check the few cells that turned into nan</source>
        <translation>检查转成空值的个别单元格</translation>
    </message>
    <message>
        <source>Table Operations &gt; Type &amp; Format · Undo with Ctrl+Z; the Type selector does the same.</source>
        <translation>入口：表格操作 › 类型与格式 · 转换写入撤销栈，Ctrl+Z 可撤销；面板左侧的「类型」下拉框也能直接选 numpy 数值类型。</translation>
    </message>
    <message>
        <source>To String</source>
        <translation>转换为字符串类型</translation>
    </message>
    <message>
        <source>Convert the current column to text so every value keeps its original spelling, digits and leading zeros.</source>
        <translation>把当前列转成字符串类型，每个值按原样保留成文本（左对齐显示），前导零、单位和特殊写法都不会再被当成数字改写。</translation>
    </message>
    <message>
        <source>Select the column to keep as text</source>
        <translation>选中要以文本保存的那一列</translation>
    </message>
    <message>
        <source>Click To String to convert the whole column</source>
        <translation>点击转换为字符串类型</translation>
    </message>
    <message>
        <source>Use it as a label column in group-by or merge</source>
        <translation>把它当标签列用于分组、合并</translation>
    </message>
    <message>
        <source>Table Operations &gt; Type &amp; Format · Undo with Ctrl+Z; numbers become left-aligned text.</source>
        <translation>入口：表格操作 › 类型与格式 · 转换后列内容变为左对齐文本，数字运算不再生效；操作写入撤销栈，Ctrl+Z 可撤销。</translation>
    </message>
    <message>
        <source>Cell Size</source>
        <translation>单元格大小</translation>
    </message>
    <message>
        <source>Auto-fit the current column to its content, or set an exact column width or row height.</source>
        <translation>让列宽自动适应内容长度，把被截断的列撑开到刚好放得下；下拉箭头里还能精确填写列宽和行高。</translation>
    </message>
    <message>
        <source>Click the column that looks too narrow or too wide</source>
        <translation>点击需要调整的那一列</translation>
    </message>
    <message>
        <source>Click Cell Size to auto-fit the width</source>
        <translation>点击单元格大小，列宽自动适应内容</translation>
    </message>
    <message>
        <source>Open the drop-down to set an exact width or row height</source>
        <translation>需要精确值时展开下拉菜单填写数值</translation>
    </message>
    <message>
        <source>Table Operations &gt; View · Auto-fit is per column; width and row height live in the drop-down.</source>
        <translation>入口：表格操作 › 视图 · 按钮主体是列宽自适应，只作用于当前列；下拉箭头里有「设置列宽」「设置行高」，可以填具体像素值。</translation>
    </message>
    <message>
        <source>To Index</source>
        <translation>转换为索引</translation>
    </message>
    <message>
        <source>Turn the selected column into the table row index so every row is labelled by that column.</source>
        <translation>把选中的这一列转成表格的行索引，行首出现一列标签、原列从数据区移走，之后筛选、排序都以它为行标识。</translation>
    </message>
    <message>
        <source>The column leaves the data area and becomes the row labels.</source>
        <translation>该列会从数据区移到行首，变成行标签。</translation>
    </message>
    <message>
        <source>Select the column whose values should identify rows</source>
        <translation>选中要用作行标识的那一列</translation>
    </message>
    <message>
        <source>Click To Index and watch it move to the row header</source>
        <translation>点击转换为索引，该列移到行首</translation>
    </message>
    <message>
        <source>Sort or filter afterwards to see the index follow the rows</source>
        <translation>之后排序、筛选都按这个索引导航</translation>
    </message>
    <message>
        <source>Table Operations &gt; Rows &amp; Columns · Undo with Ctrl+Z to get the column back.</source>
        <translation>入口：表格操作 › 行与列 · 索引列固定在行首、不参与列宽调整；转换写入撤销栈，Ctrl+Z 可以把它恢复成普通列。</translation>
    </message>
    <message>
        <source>Add Bar 3D</source>
        <translation>3D柱状图</translation>
    </message>
    <message>
        <source>Stand bars on a base plane in an isometric view: their position on the plane gives the row and column, their height gives the value, so a whole matrix can be compared at once.</source>
        <translation>在等轴测底面上立起柱群：平面位置表示行与列，柱高表示数值，整个矩阵的高低强弱可以一次比完。</translation>
    </message>
    <message>
        <source>Pick a single numeric column, or a matrix to fill the whole base</source>
        <translation>选择单列数值，或选一个矩阵铺满整个底面</translation>
    </message>
    <message>
        <source>Confirm; bars grow out of the base plane in order</source>
        <translation>确认后柱子按顺序从底面上长出来</translation>
    </message>
    <message>
        <source>Rotate the view, then compare heights rather than colours</source>
        <translation>旋转视角，然后比较柱高而不是颜色</translation>
    </message>
    <message>
        <source>Figure &gt; Add Plot · A single column gives one row of bars, a matrix fills the grid; very dense matrices hide the bars behind each other.</source>
        <translation>入口：绘图 › 添加绘图 · 单列画一排柱子，矩阵铺满底面；矩阵太密时后排柱子会被前排挡住。</translation>
    </message>
    <message>
        <source>Add Line 3D</source>
        <translation>3D线图</translation>
    </message>
    <message>
        <source>Connect (x, y, z) points in row order into a line in space, so a trajectory that moves in three dimensions — a path, a parametric curve, a measured orbit — stays readable without flattening it.</source>
        <translation>把 x、y、z 三列按行序在空间里连成折线：三维轨迹（空间路径、参数曲线、实测轨道）不必压平到平面上就能看清走向。</translation>
    </message>
    <message>
        <source>Map three columns to X, Y and Z</source>
        <translation>把三列分别指定为 X、Y、Z</translation>
    </message>
    <message>
        <source>Confirm; rows are joined in sheet order into one trajectory</source>
        <translation>确认后按表格行序串成一条空间轨迹</translation>
    </message>
    <message>
        <source>Rotate the view to read where the path turns in depth</source>
        <translation>旋转视角，看清轨迹在纵深方向上的转折</translation>
    </message>
    <message>
        <source>Figure &gt; Add Plot · Needs three numeric columns and relies on row order; sort the table first if the path should follow a parameter rather than storage order.</source>
        <translation>入口：绘图 › 添加绘图 · 需要三列数值且依赖行序；若轨迹应沿某个参数走，请先按该参数排序。</translation>
    </message>
    <message>
        <source>Add Surface 3D</source>
        <translation>3D曲面图</translation>
    </message>
    <message>
        <source>Lift a 2-D grid of heights into an isometric view and drape a surface over it, so a value that depends on two inputs reads as real terrain instead of a flat colour map.</source>
        <translation>把二维数值网格按高度立起来，在等轴测视角里铺成一张曲面：一个受两个自变量影响的量，起伏和坡度会比平面图直观得多。</translation>
    </message>
    <message>
        <source>Choose matrix mode, or scatter mode with x, y and z columns</source>
        <translation>选择「矩阵」模式，或使用 x、y、z 三列的散点模式</translation>
    </message>
    <message>
        <source>Confirm; scattered points are interpolated into a regular grid first</source>
        <translation>确认后散点会先被插值成规则网格，再生成曲面</translation>
    </message>
    <message>
        <source>Drag to rotate the view and read the peaks and slopes</source>
        <translation>拖动旋转视角，观察峰谷与坡度</translation>
    </message>
    <message>
        <source>Figure &gt; Add Plot · Matrix mode needs a 2-D numeric grid; scatter mode needs three numeric columns and scipy for the interpolation.</source>
        <translation>入口：绘图 › 添加绘图 · 矩阵模式需要二维数值网格；散点模式需要三列数值，依赖 scipy 做插值。</translation>
    </message>
    <message>
        <source>Add Bar</source>
        <translation>柱状图</translation>
    </message>
    <message>
        <source>Compare one numeric value across categories with equal-width bars whose height encodes the value — the most direct way to show which category is larger.</source>
        <translation>用一排等宽矩形比较各类别的数值：柱子的高度就是数值大小，是「谁比谁多」这类问题最直接的画法。</translation>
    </message>
    <message>
        <source>Put the category column on X and the value column on Y</source>
        <translation>把类别列放 X、数值列放 Y</translation>
    </message>
    <message>
        <source>Confirm; bars grow from the baseline in category order</source>
        <translation>确认后按类别顺序从基线长出柱子</translation>
    </message>
    <message>
        <source>Tune bar width, colour and labels in the settings</source>
        <translation>在设置里调整柱宽、颜色与数值标签</translation>
    </message>
    <message>
        <source>Figure &gt; Add Plot · Needs one category column and one numeric column; aggregate repeated categories before plotting, or switch to a MultiBar chart.</source>
        <translation>入口：绘图 › 添加绘图 · 需要一列类别与一列数值；同一类别有多行时请先聚合，或改用多重柱状图。</translation>
    </message>
    <message>
        <source>Add Box Plot</source>
        <translation>箱线图</translation>
    </message>
    <message>
        <source>Compress a whole distribution into one glyph — median line, quartile box and whiskers to the extremes — so several groups can be compared side by side without stacking hundreds of dots.</source>
        <translation>把一组数据的分布压成一个符号：中位线、四分位箱体与到最值的须线；多组并排就能比较中位水平、离散程度与偏态，不必堆上几百个散点。</translation>
    </message>
    <message>
        <source>Pick the DataFrame and tick one or more numeric columns</source>
        <translation>选择数据框，并勾选一列或多列数值</translation>
    </message>
    <message>
        <source>Confirm; each ticked column is summarised into one box</source>
        <translation>确认后每一列被归纳成一个箱体</translation>
    </message>
    <message>
        <source>Compare medians, box height and whiskers, then tune the style</source>
        <translation>对比中位线位置、箱体高度与须线范围，再在设置里调样式</translation>
    </message>
    <message>
        <source>Figure &gt; Add Plot · At least one numeric column is required; a group column can split one column into several boxes for comparison.</source>
        <translation>入口：绘图 › 添加绘图 · 至少需要一列数值；需要分组比较时，按分组列把同一列拆成多个箱体。</translation>
    </message>
    <message>
        <source>Add Cloud Map</source>
        <translation>云图</translation>
    </message>
    <message>
        <source>Paint a 2-D field as a continuous colour image — each cell takes a colour from its value — so peaks, valleys and gradients are read by colour instead of by contour lines.</source>
        <translation>把二维数值场按大小直接映射成颜色块并铺满绘图区：峰谷与梯度靠颜色就能读出来，比等值线更适合看整体强弱分布。</translation>
    </message>
    <message>
        <source>Choose the DataFrame, then map X, Y and the matrix</source>
        <translation>选择数据框，再指定 X、Y 与矩阵（Matrics）</translation>
    </message>
    <message>
        <source>Pick the colour mapping and, if needed, the value range</source>
        <translation>选择颜色映射方案，必要时指定数值上下限</translation>
    </message>
    <message>
        <source>Confirm; the whole field is coloured cell by cell</source>
        <translation>确认后整个场按数值逐格上色</translation>
    </message>
    <message>
        <source>Figure &gt; Add Plot · Needs a 2-D value matrix plus the x and y values of its rows and columns; every cell is painted by the number it holds.</source>
        <translation>入口：绘图 › 添加绘图 · 需要一个二维数值矩阵，以及行列对应的 x、y 取值；每个格子按其中的数值上色。</translation>
    </message>
    <message>
        <source>Add Contour Map</source>
        <translation>等高线图</translation>
    </message>
    <message>
        <source>Turn three-column samples (x, y, value) into a continuous 2-D field and draw iso-lines on it: every point of one line has the same value, so hills, valleys and gradients read like a topographic map.</source>
        <translation>把 x、y、值三列散点插值成连续的二维场并画出等值线：同一条线上的数值相等，峰谷与梯度看起来就像地形图。</translation>
    </message>
    <message>
        <source>Choose the DataFrame that holds x, y and value</source>
        <translation>选择含 x、y、值三列的数据框</translation>
    </message>
    <message>
        <source>Map the three columns, then set how many iso-lines to draw</source>
        <translation>指定这三列，再设置等值线的条数</translation>
    </message>
    <message>
        <source>Confirm; lines crowd together where the field changes fast</source>
        <translation>确认后绘出等值线，线越密表示该处变化越陡</translation>
    </message>
    <message>
        <source>Figure &gt; Add Plot · Needs three numeric columns (x, y, value); the field is interpolated internally, so scattered samples work as well as a grid.</source>
        <translation>入口：绘图 › 添加绘图 · 需要三列数值（x、y、值）；场由内部插值得到，散点数据同样可用，不必先排成网格。</translation>
    </message>
    <message>
        <source>Add Curve</source>
        <translation>折线图</translation>
    </message>
    <message>
        <source>Join numeric points with a line so the change along an ordered axis becomes visible at a glance — the default choice for trends, time series and sampled signals.</source>
        <translation>把数值点按顺序连成一条线，让某个量沿有序坐标（时间、序号、距离）的变化一眼可见，是最常用的趋势图。</translation>
    </message>
    <message>
        <source>Click this button, then pick the DataFrame to plot</source>
        <translation>点击本按钮，选择要绘图的数据框</translation>
    </message>
    <message>
        <source>Put one column on X and one or more columns on Y</source>
        <translation>把一列放 X，把一列或多列放 Y</translation>
    </message>
    <message>
        <source>Confirm to draw, then restyle the line in the item settings</source>
        <translation>确认后生成曲线，可在图元设置里改线型、颜色与标记</translation>
    </message>
    <message>
        <source>Figure &gt; Add Plot · Needs two numeric columns (X and Y); every Y column becomes its own curve, and rows are connected in sheet order.</source>
        <translation>入口：绘图 › 添加绘图 · 需要两列数值（X 与 Y）；一个 Y 列画一条曲线，默认按表格行序依次连接。</translation>
    </message>
    <message>
        <source>Add Error Bar</source>
        <translation>误差棒图</translation>
    </message>
    <message>
        <source>Attach an uncertainty interval to every point: the marker shows the value and the bar above and below shows how far it can vary — ideal for measurement results, repeat experiments and model-versus-data comparisons.</source>
        <translation>每个数据点配一段上下对称的误差范围：点表示数值，棒表示它可能波动的幅度，适合实验测量值、重复实验结果以及与模型预测的对比。</translation>
    </message>
    <message>
        <source>Map the columns to X, Y and Error</source>
        <translation>把列分别指定为 X、Y 与误差（Error）</translation>
    </message>
    <message>
        <source>Confirm to draw the points first, then the bars grow out of them</source>
        <translation>确认后先生成数据点，再由点向上下长出误差棒</translation>
    </message>
    <message>
        <source>Adjust cap width, colour and whether both sides are drawn</source>
        <translation>在设置里调整帽宽、颜色以及是否上下对称</translation>
    </message>
    <message>
        <source>Figure &gt; Add Plot · Needs three columns (X, Y and the +/- half-length of the error); the error column is a single radius, not an absolute upper bound.</source>
        <translation>入口：绘图 › 添加绘图 · 需要三列（X、Y 与误差列的 ± 半长）；误差列给的是单侧半长，不是上下界。</translation>
    </message>
    <message>
        <source>Add Histogram</source>
        <translation>分布图</translation>
    </message>
    <message>
        <source>Bin one numeric column into intervals and count how many values fall into each bin, so the shape of the distribution — symmetric, skewed, one peak or two — becomes visible before any fitting.</source>
        <translation>把一列数值按区间分箱、统计每箱的个数：分布形状（对称、偏斜、单峰还是双峰）在建模拟合之前就能看清楚。</translation>
    </message>
    <message>
        <source>Pick one numeric column as the data series</source>
        <translation>选一列数值作为数据序列</translation>
    </message>
    <message>
        <source>Set the bin count, or keep the automatic one</source>
        <translation>设置分箱数量（也可保留自动值）</translation>
    </message>
    <message>
        <source>Confirm, then switch Y between count and density</source>
        <translation>确认后用 Y 轴方案在计数与密度之间切换</translation>
    </message>
    <message>
        <source>Figure &gt; Add Plot · Only one numeric column is needed; a larger bin count shows detail, a smaller one shows the overall shape.</source>
        <translation>入口：绘图 › 添加绘图 · 只需要一列数值；分箱多则细节多，分箱少则整体轮廓清楚。</translation>
    </message>
    <message>
        <source>Add MultiBar</source>
        <translation>多重柱状图</translation>
    </message>
    <message>
        <source>Group several numeric series inside each category, so one category can be compared across series: the bars stand side by side and their heights are not stacked into one total.</source>
        <translation>在每个类别里并排放多根柱子：同一个类别可以横向比较不同序列的高低，也就是分组柱状图，柱高不做累加。</translation>
    </message>
    <message>
        <source>Put one category column on X</source>
        <translation>把类别列放到 X</translation>
    </message>
    <message>
        <source>Drag several numeric columns into Y; each becomes one bar in every group</source>
        <translation>把多列数值拖进 Y，每一列在每个类别里成为一根柱子</translation>
    </message>
    <message>
        <source>Confirm and read each group left to right</source>
        <translation>确认后按组从左到右并排比较</translation>
    </message>
    <message>
        <source>Figure &gt; Add Plot · Needs one category column plus two or more numeric columns; more than three or four series per group gets hard to read.</source>
        <translation>入口：绘图 › 添加绘图 · 需要一列类别加两列以上数值；每组超过三四根柱子就会拥挤难读。</translation>
    </message>
    <message>
        <source>Add Scatter</source>
        <translation>散点图</translation>
    </message>
    <message>
        <source>Draw each row as one dot on a plane, so the relationship between two numeric columns shows up as a cloud — correlation, clusters and outliers all read at once.</source>
        <translation>把每一行画成一个点：两列数值之间的关系变成一片点云，相关性、聚集与离群点一眼就能看出来。</translation>
    </message>
    <message>
        <source>Click this button and choose the data source</source>
        <translation>点击本按钮，选择数据来源</translation>
    </message>
    <message>
        <source>Map two numeric columns to X and Y</source>
        <translation>把两列数值分别指定为 X 与 Y</translation>
    </message>
    <message>
        <source>Confirm to generate; more points make the correlation clearer</source>
        <translation>确认后生成点云；点越多，相关关系越清楚</translation>
    </message>
    <message>
        <source>Figure &gt; Add Plot · Needs two numeric columns; unlike a curve, points are not connected, so the order of rows does not matter.</source>
        <translation>入口：绘图 › 添加绘图 · 需要两列数值；与折线不同，点与点之间不连线，因此行序不影响结果。</translation>
    </message>
    <message>
        <source>Add Vector Field</source>
        <translation>向量场图</translation>
    </message>
    <message>
        <source>Draw one arrow per grid point, with direction and length encoding the local vector, so flow patterns — heading, magnitude, circulation and sources — become visible at a glance.</source>
        <translation>在每个网格点上画一根箭头，方向与长度表示该处的向量：流场的走向、强弱、旋转与源汇一眼可见。</translation>
    </message>
    <message>
        <source>Map four columns to X, Y, U and V</source>
        <translation>把四列分别指定为 X、Y、U、V</translation>
    </message>
    <message>
        <source>Choose arrow density and scale so neighbours do not overlap</source>
        <translation>选择箭头密度与缩放倍数，避免相邻箭头互相压住</translation>
    </message>
    <message>
        <source>Confirm and read direction first, then relative length</source>
        <translation>确认后先看方向，再看相对长度</translation>
    </message>
    <message>
        <source>Figure &gt; Add Plot · Needs four numeric columns; U and V are the x and y components of the vector, not the endpoint coordinates.</source>
        <translation>入口：绘图 › 添加绘图 · 需要四列数值；U、V 是向量在 x/y 方向的分量，不是箭头的终点坐标。</translation>
    </message>
    <message>
        <source>Disable X Zoom</source>
        <translation>禁止水平缩放</translation>
    </message>
    <message>
        <source>Lock the horizontal scale: wheel zoom and zoom gestures only stretch or shrink the Y axis, while the range of X stays where it is.</source>
        <translation>锁住横向刻度：勾选后滚轮缩放与放大/缩小只改变纵向范围，X 轴显示区段保持不变，看趋势时不会把横轴拉跑。</translation>
    </message>
    <message>
        <source>Handy for comparing amplitudes and reading a single X window steadily; untick to zoom both directions again.</source>
        <translation>适合比较不同曲线幅度、或需要固定 X 区段细看时；取消勾选恢复双向缩放。</translation>
    </message>
    <message>
        <source>Tick this button (it is the X half of the zoom lock)</source>
        <translation>勾选本按钮（缩放锁定里的 X 方向）</translation>
    </message>
    <message>
        <source>Scroll or zoom on the plot — only the vertical range changes</source>
        <translation>在图上滚轮缩放，只有纵向范围变化</translation>
    </message>
    <message>
        <source>Chart Setting · The wheel and zoom in/out then only change the other direction; the check state is per subplot.</source>
        <translation>入口：图表设置 · 勾选后滚轮与放大/缩小只改变另一个方向；勾选状态按子图记录。</translation>
    </message>
    <message>
        <source>Disable Y Zoom</source>
        <translation>禁止垂直缩放</translation>
    </message>
    <message>
        <source>Lock the vertical scale: zooming then only stretches or shrinks the X axis, so the Y range (and the amplitude comparison) stays fixed.</source>
        <translation>锁住纵向刻度：勾选后缩放只改变横向范围，Y 轴显示区段保持不变，曲线幅度之间可以直接比较。</translation>
    </message>
    <message>
        <source>Use it when amplitude must not be exaggerated by zooming; untick to zoom both directions again.</source>
        <translation>适合不希望缩放把幅度放大的场景；取消勾选恢复双向缩放。</translation>
    </message>
    <message>
        <source>Tick this button (it is the Y half of the zoom lock)</source>
        <translation>勾选本按钮（缩放锁定里的 Y 方向）</translation>
    </message>
    <message>
        <source>Scroll or zoom on the plot — only the horizontal range changes</source>
        <translation>在图上滚轮缩放，只有横向范围变化</translation>
    </message>
    <message>
        <source>Chart Style &gt; Chart Settings · Needs Pan/Zoom enabled on the chart; the check state is per subplot.</source>
        <translation>入口：绘图样式 › 图表设置 · 需先启用图表缩放；勾选状态按子图记录。</translation>
    </message>
    <message>
        <source>Data Probe</source>
        <translation>数据探针</translation>
    </message>
    <message>
        <source>Pin a read-out on the plot: click anywhere to place a probe, and every subplot shows the same X position while the data link table lists the values there.</source>
        <translation>在图上钉一个读数点：点击即建立探针，各子图同时标出同一横坐标位置，并通过数据联动表列出该处各曲线的数值，便于逐点核对。</translation>
    </message>
    <message>
        <source>Probes are annotations only — the data is not modified, and the link table can be opened from the View tab.</source>
        <translation>探针只是标注，不改动数据；数据联动表也可在「视图」标签页单独打开。</translation>
    </message>
    <message>
        <source>Click this button to enter probe mode</source>
        <translation>点击本按钮进入探针模式</translation>
    </message>
    <message>
        <source>Click on the curve to place the probe</source>
        <translation>在曲线上点击放置探针</translation>
    </message>
    <message>
        <source>Move the probe to re-read; the data link table follows</source>
        <translation>拖动探针可重新取数，数据联动表随之更新</translation>
    </message>
    <message>
        <source>Chart Edit &gt; Chart Assist Tool · Best with picking enabled on all subplots so one X position is read across the whole figure.</source>
        <translation>入口：图表编辑 › 辅助工具 · 建议各子图都开启拾取，这样同一横坐标可在整张图上对照读取。</translation>
    </message>
    <message>
        <source>Cross</source>
        <translation>十字标记</translation>
    </message>
    <message>
        <source>Show a horizontal and a vertical line that follow the pointer across the plot; the crossing shows the pointer's X/Y position on the current axes.</source>
        <translation>打开十字拾取：绘图区出现一条水平、一条垂直的虚线，跟着鼠标移动，交汇处显示当前指针在坐标轴上的 X/Y 位置，方便对齐读数。</translation>
    </message>
    <message>
        <source>Tick this button to turn the crosshair on</source>
        <translation>勾选本按钮开启十字标记</translation>
    </message>
    <message>
        <source>Move the mouse across the plot</source>
        <translation>在绘图区移动鼠标</translation>
    </message>
    <message>
        <source>The crosshair and the X/Y read-out follow the pointer</source>
        <translation>十字线与 X/Y 读数跟随光标</translation>
    </message>
    <message>
        <source>Chart Setting · The read-out is the pointer position, not the value of a curve; it is a the data, and can be turned off the same way.</source>
        <translation>入口：图表设置 · 读数是指针在坐标轴上的位置（不是某条曲线的值），只用于读值、不改数据；再次点击关闭。</translation>
    </message>
    <message>
        <source>Clear All Notes</source>
        <translation>清除本表批注</translation>
    </message>
    <message>
        <source>Delete every note in the current table in one go and clear all folded corner markers.</source>
        <translation>一次性清除当前表格里的全部批注，所有折角标记同时消失，适合交付前把草稿备注统一清掉。</translation>
    </message>
    <message>
        <source>Only the current table is affected.</source>
        <translation>只影响当前这一张表。</translation>
    </message>
    <message>
        <source>Make sure you are on the table to clean up</source>
        <translation>确认当前操作的是要清理的那张表</translation>
    </message>
    <message>
        <source>Open the drop-down and choose Clear All Notes</source>
        <translation>展开下拉菜单，选择清除所有批注</translation>
    </message>
    <message>
        <source>Confirm; every corner marker disappears</source>
        <translation>确认后全部折角标记消失</translation>
    </message>
    <message>
        <source>Table Operations &gt; Edit &gt; Note drop-down · Removes all notes of this table; undo with Ctrl+Z.</source>
        <translation>入口：表格操作 › 编辑 › 批注下拉 · 只清理当前表，其他表的批注不受影响；整次清除写入撤销栈，Ctrl+Z 可撤销。</translation>
    </message>
    <message>
        <source>New Computed Column...</source>
        <translation>新建计算列...</translation>
    </message>
    <message>
        <source>Create a new column whose values come from a Python expression over the existing columns. The formula is remembered with the column, so it can be recomputed later instead of being typed again.</source>
        <translation>用 Python 表达式基于现有列新建一列：新列会记住公式，之后源列数据变化时可以重新计算，不用把公式再写一遍。</translation>
    </message>
    <message>
        <source>The new column depends on its source columns and is marked stale once they change; use Recompute All to refresh it.</source>
        <translation>新列依赖源列：源列改动后它会被标为「待重算」，用「全部重算」一键刷新。</translation>
    </message>
    <message>
        <source>Type a name that no existing column uses yet</source>
        <translation>先填写一个不与现有列重名的新列名</translation>
    </message>
    <message>
        <source>Write the expression; the last line is the result</source>
        <translation>写表达式（最后一行即结果，可从工具栏插入列名）</translation>
    </message>
    <message>
        <source>Check the preview on the right, then confirm</source>
        <translation>看右侧预览确认无误后点确定</translation>
    </message>
    <message>
        <source>Data Operations &gt; Computed Column · The name must not clash with an existing column and the expression refers to columns by name; undo with Ctrl+Z</source>
        <translation>入口：数据操作 › 计算列 · 目标列名不能与现有列重名，表达式里按列名引用源列，结果可 Ctrl+Z 撤销。</translation>
    </message>
    <message>
        <source>Copy Column Name</source>
        <translation>复制列名</translation>
    </message>
    <message>
        <source>Copy the current column name to the system clipboard as plain text.</source>
        <translation>把当前列的列名以纯文本复制到系统剪贴板，可以直接粘到公式、计算列或脚本里，省去手抄长列名的麻烦。</translation>
    </message>
    <message>
        <source>Click the column whose name you need</source>
        <translation>点击要复制列名的那一列</translation>
    </message>
    <message>
        <source>Click Copy Column Name to put it on the clipboard</source>
        <translation>点击复制列名，名字进入剪贴板</translation>
    </message>
    <message>
        <source>Paste it with Ctrl+V where you need it</source>
        <translation>在需要的地方用 Ctrl+V 粘贴</translation>
    </message>
    <message>
        <source>Table Operations &gt; Column (also in the column header menu) · Read-only analysis, changes no data.</source>
        <translation>入口：表格操作 › 列（列标题右键菜单里也有） · 只读操作，不修改表格数据、不占用撤销栈；复制的是列名原文，不含引号。</translation>
    </message>
    <message>
        <source>Delete Note</source>
        <translation>删除批注</translation>
    </message>
    <message>
        <source>Remove the note from the current cell and clear its folded corner marker.</source>
        <translation>删除当前单元格上的批注，右上角的折角标记一起消失，单元格里的数据保持原样，只去掉备注。</translation>
    </message>
    <message>
        <source>Select the cell whose note should go</source>
        <translation>选中要清除批注的单元格</translation>
    </message>
    <message>
        <source>Open the drop-down and choose Delete Note</source>
        <translation>展开下拉菜单，选择删除批注</translation>
    </message>
    <message>
        <source>Confirm; the corner marker disappears</source>
        <translation>确认后折角标记消失</translation>
    </message>
    <message>
        <source>Table Operations &gt; Edit &gt; Note drop-down · Undo with Ctrl+Z; it only removes the note.</source>
        <translation>入口：表格操作 › 编辑 › 批注下拉 · 只删批注、不动单元格数据；操作写入撤销栈，Ctrl+Z 可以恢复这条批注。</translation>
    </message>
    <message>
        <source>Edit Note</source>
        <translation>编辑批注</translation>
    </message>
    <message>
        <source>Rewrite the note attached to the current cell while the cell value stays untouched.</source>
        <translation>修改当前单元格已有的批注内容，可以在原文后面继续补充说明，单元格里的数据完全不受影响。</translation>
    </message>
    <message>
        <source>Select the cell that already has a note</source>
        <translation>选中已有批注的单元格</translation>
    </message>
    <message>
        <source>Open the drop-down and choose Edit Note</source>
        <translation>展开下拉菜单，选择编辑批注</translation>
    </message>
    <message>
        <source>Update the text and confirm</source>
        <translation>改完备注内容再点确定</translation>
    </message>
    <message>
        <source>Table Operations &gt; Edit &gt; Note drop-down · Only available on cells that already have a note.</source>
        <translation>入口：表格操作 › 编辑 › 批注下拉 · 只有已有批注的单元格才能编辑，空单元格请先用「插入批注」。</translation>
    </message>
    <message>
        <source>Move With Background</source>
        <translation>元件随背景移动</translation>
    </message>
    <message>
        <source>Move the picture and the elements as one: dragging the background carries every element along, keeping their positions relative to the image.</source>
        <translation>让元件跟着背景一起走：勾选后拖动背景图时，画布上的元件会整体跟着平移，元件相对底图的位置保持不变，相当于把整张流程图当一张图来搬。</translation>
    </message>
    <message>
        <source>Useful after drawing the flow on a reference image; untick it when elements should be arranged independently again.</source>
        <translation>适合照着参考图排好流程后整体挪动；需要单独调整元件位置时取消勾选。</translation>
    </message>
    <message>
        <source>Tick this button</source>
        <translation>勾选本按钮</translation>
    </message>
    <message>
        <source>Drag the background image</source>
        <translation>拖动背景图</translation>
    </message>
    <message>
        <source>The elements move with it, keeping their layout</source>
        <translation>元件随背景一起移动，版面结构不变</translation>
    </message>
    <message>
        <source>Workflow Edit &gt; Background · Requires a background image; the switch is a session state and is not stored in the project file.</source>
        <translation>入口：工作流编辑 › 背景 · 需要先有背景图；开关只在当前会话生效，不写入工程文件。</translation>
    </message>
    <message>
        <source>Export Individual Data</source>
        <translation>导出单个数据</translation>
    </message>
    <message>
        <source>Save the dataset you selected in the data manager as one file. The save dialog picks the path and the format (CSV, Excel, Parquet, Pickle, Feather, JSON or HTML).</source>
        <translation>把数据管理区里选中的那一份数据另存成一个文件：在保存对话框中选择路径与格式（CSV、Excel、Parquet、Pickle、Feather、JSON 或 HTML），确认后立即写盘。</translation>
    </message>
    <message>
        <source>If several datasets are selected, only the first one is exported.</source>
        <translation>同时选中多份数据时，只导出选中的第一份。</translation>
    </message>
    <message>
        <source>Select one dataset in the data manager</source>
        <translation>在数据管理区选中要导出的数据</translation>
    </message>
    <message>
        <source>Choose a path and a file format in the dialog</source>
        <translation>在对话框里选择保存路径与文件格式</translation>
    </message>
    <message>
        <source>Confirm, and the dataset becomes one file</source>
        <translation>确认后该数据写入一个文件</translation>
    </message>
    <message>
        <source>Data &gt; Dataset (provided by the Data Analysis plugin) · A file export cannot be undone; the source data stays unchanged.</source>
        <translation>入口：数据 › 数据集（由 DataAnalysis 插件提供） · 导出只写文件、不改动表格，不进入撤销栈。</translation>
    </message>
    <message>
        <source>Export Multiple Data</source>
        <translation>导出多个数据</translation>
    </message>
    <message>
        <source>Batch-export the datasets in the data manager into one folder: every dataset becomes its own file, all in the same format.</source>
        <translation>把数据管理区里的多份数据批量导到同一个文件夹：每份数据一个文件、统一格式，适合整批交付或备份。</translation>
    </message>
    <message>
        <source>Progress is shown in the status bar; a large batch keeps running in the background.</source>
        <translation>进度显示在状态栏；数据很多时在后台逐份写入，界面仍可继续操作。</translation>
    </message>
    <message>
        <source>Open the export settings from this button</source>
        <translation>点击本按钮，打开导出设置</translation>
    </message>
    <message>
        <source>Pick the target folder and format, and choose all data or only the selected ones</source>
        <translation>选择目标文件夹与文件格式，并选择导出全部数据还是仅选中的数据</translation>
    </message>
    <message>
        <source>Confirm, then each dataset is written as its own file</source>
        <translation>确认后逐份写入，每份数据一个文件</translation>
    </message>
    <message>
        <source>Data &gt; Dataset (provided by the Data Analysis plugin) · For one workbook with a sheet per dataset, use Export to Excel instead.</source>
        <translation>入口：数据 › 数据集（由 DataAnalysis 插件提供） · 想要「每个数据一个 sheet」的单个工作簿，请改用导出 Excel。</translation>
    </message>
    <message>
        <source>New XY Axis</source>
        <translation>新建坐标系</translation>
    </message>
    <message>
        <source>Add another pair of X/Y axes to the current figure window and split the layout, so two independent plots can sit side by side in one figure.</source>
        <translation>在当前绘图窗口里再加一套 X/Y 坐标系，绘图区自动分成多个面板：同一张 figure 里可以并排放两张独立的图，导出时仍是一张图。</translation>
    </message>
    <message>
        <source>Make sure the figure window has room for one more plot</source>
        <translation>确认绘图窗口还有排布空间</translation>
    </message>
    <message>
        <source>Click this button to add the new axes</source>
        <translation>点击本按钮新增一套坐标系</translation>
    </message>
    <message>
        <source>Pick data for the new axes and drag the split line to resize</source>
        <translation>为新坐标系选择数据，拖动分隔线可调整两个面板的大小</translation>
    </message>
    <message>
        <source>Chart Edit &gt; Figure Setting · The new axes start empty; the layout switches to a multi-panel arrangement automatically.</source>
        <translation>入口：图表编辑 › 绘图窗口设置 · 新坐标系初始为空，需要再选择数据；窗口布局会自动切换为多面板。</translation>
    </message>
    <message>
        <source>Apply All Charts</source>
        <translation>应用到所有绘图</translation>
    </message>
    <message>
        <source>Turn one switch instead of editing every subplot: while it is on, style and plot changes made on the current subplot are applied to every subplot of the figure.</source>
        <translation>改一次就能套用到整张图：勾选后，在当前子图上做的样式与绘图设置会同步应用到这个绘图窗口里的所有子图，不用逐个子图重复设置。</translation>
    </message>
    <message>
        <source>Use it when several subplots must stay visually consistent; untick it to style one subplot alone again.</source>
        <translation>入口：图表设置 · 这是全局开关，对所有绘图窗口生效，切换绘图窗口后勾选状态保持不变。</translation>
    </message>
    <message>
        <source>Tick this button in the figure toolbar</source>
        <translation>在绘图窗口工具栏勾选本按钮</translation>
    </message>
    <message>
        <source>Change grid, axis, line style or legend on one subplot</source>
        <translation>在任意一个子图上修改网格、坐标轴、线型或图例</translation>
    </message>
    <message>
        <source>Every other subplot updates at the same time</source>
        <translation>其余子图同时跟着变化</translation>
    </message>
    <message>
        <source>Chart Setting · A global switch: it applies to every figure and stays on when you switch figure windows.</source>
        <translation>入口：绘图样式 › 图表设置 · 只作用于当前绘图窗口内的子图，开关状态随窗口保留。</translation>
    </message>
    <message>
        <source>Fill</source>
        <translation>填充</translation>
    </message>
    <message>
        <source>Fill the whole selection from a value inside it, or open the other fill directions.</source>
        <translation>用选区里首行（或末行）的值填满整个选区，按钮主体就是向下填充；下拉箭头里还有向上填充、补空值和序列填充。</translation>
    </message>
    <message>
        <source>Select the cells to fill, including the source value</source>
        <translation>选中要填充的区域，含作为源值的单元格</translation>
    </message>
    <message>
        <source>Click Fill to copy the first row down through the selection</source>
        <translation>点击填充，用首行值向下填满选区</translation>
    </message>
    <message>
        <source>Undo with Ctrl+Z if the result is wrong</source>
        <translation>结果不对时按 Ctrl+Z 撤销</translation>
    </message>
    <message>
        <source>Table Operations &gt; Edit · Click fills down (Ctrl+D); the drop-down lists other directions.</source>
        <translation>入口：表格操作 › 编辑 · 点击按钮主体等同「向下填充」（Ctrl+D），下拉箭头里可选向上填充、向下/向上补空值和序列填充。</translation>
    </message>
    <message>
        <source>Fill Backward (bfill)</source>
        <translation>向上填充空值(bfill)</translation>
    </message>
    <message>
        <source>Carry the next valid value upward into the empty cells of the selection, leaving existing values alone.</source>
        <translation>在选区里把下一个非空值往上带，只补空单元格，已经有的值保持不动，常用于补齐每一段之前的分类标签。</translation>
    </message>
    <message>
        <source>Select a range that contains empty cells</source>
        <translation>选中含空单元格的区域</translation>
    </message>
    <message>
        <source>Click Fill Backward to carry values upward</source>
        <translation>点击向上填充空值，非空值往上带</translation>
    </message>
    <message>
        <source>Check that only the empty cells changed</source>
        <translation>确认只有空单元格被补上</translation>
    </message>
    <message>
        <source>Table Operations &gt; Edit &gt; Fill drop-down · Only blanks are filled; undo with Ctrl+Z.</source>
        <translation>入口：表格操作 › 编辑 › 填充下拉 · 与「向下填充空值」方向相反，同样只补空值；操作写入撤销栈，Ctrl+Z 可撤销。</translation>
    </message>
    <message>
        <source>Fill Down</source>
        <translation>向下填充</translation>
    </message>
    <message>
        <source>Copy the value of the first row in the selection into every row below it.</source>
        <translation>用选区首行的值把下面每一行都填满，逐行向下铺开，适合把同一个常量、标签或分类值复制到底。</translation>
    </message>
    <message>
        <source>Select a range whose first row holds the source value</source>
        <translation>选中一段区域，首行放着源值</translation>
    </message>
    <message>
        <source>Click Fill Down, or press Ctrl+D</source>
        <translation>点击向下填充，或按 Ctrl+D</translation>
    </message>
    <message>
        <source>Check the filled rows and undo if needed</source>
        <translation>检查填充结果，必要时撤销</translation>
    </message>
    <message>
        <source>Table Operations &gt; Edit &gt; Fill drop-down · Ctrl+D; the whole range is overwritten and undoable.</source>
        <translation>入口：表格操作 › 编辑 › 填充下拉 · 快捷键 Ctrl+D；选区里原有的内容会被覆盖，整次填充可以用 Ctrl+Z 撤销。</translation>
    </message>
    <message>
        <source>Fill Forward (ffill)</source>
        <translation>向下填充空值(ffill)</translation>
    </message>
    <message>
        <source>Carry the last valid value downward into the empty cells of the selection, leaving existing values alone.</source>
        <translation>在选区里把最后一个非空值往下传，只补空单元格，已经有的值保持不动，适合补齐缺失的标签或分类。</translation>
    </message>
    <message>
        <source>Click Fill Forward to carry values downward</source>
        <translation>点击向下填充空值，非空值往下传</translation>
    </message>
    <message>
        <source>Verify the gaps are filled and the original values kept</source>
        <translation>确认空值补上、原值没被改</translation>
    </message>
    <message>
        <source>Table Operations &gt; Edit &gt; Fill drop-down · Only blanks are filled, so it is safe on mixed data.</source>
        <translation>入口：表格操作 › 编辑 › 填充下拉 · 只补空值、不动已有数据，适合做缺失值填补；操作写入撤销栈，Ctrl+Z 可撤销。</translation>
    </message>
    <message>
        <source>Fill Series</source>
        <translation>序列填充</translation>
    </message>
    <message>
        <source>Generate an arithmetic or date series into the selected column instead of copying one value.</source>
        <translation>按起点和步长在选中列里生成等差序列或日期序列，数值逐行递增、递减，适合补编号、时间轴或等距刻度。</translation>
    </message>
    <message>
        <source>Select the column or cells that should hold the series</source>
        <translation>选中要生成序列的列或单元格区域</translation>
    </message>
    <message>
        <source>Click Fill Series and set the start value and step</source>
        <translation>点击序列填充，设置起始值与步长</translation>
    </message>
    <message>
        <source>Confirm to fill the whole selection</source>
        <translation>确定后填满整个选区</translation>
    </message>
    <message>
        <source>Table Operations &gt; Edit &gt; Fill drop-down · Writes values, not formulas; undo with Ctrl+Z.</source>
        <translation>入口：表格操作 › 编辑 › 填充下拉 · 生成的是具体数值（不是公式），填完仍是普通单元格；操作写入撤销栈，Ctrl+Z 可撤销。</translation>
    </message>
    <message>
        <source>Fill Up</source>
        <translation>向上填充</translation>
    </message>
    <message>
        <source>Copy the value of the last row in the selection upward into all the rows above it.</source>
        <translation>用选区末行的值向上填充，上面的每一行都会变成这个值，适合把结尾处的汇总标签或常量往上铺。</translation>
    </message>
    <message>
        <source>Select a range whose last row holds the source value</source>
        <translation>选中一段区域，末行放着源值</translation>
    </message>
    <message>
        <source>Click Fill Up to copy the value upward</source>
        <translation>点击向上填充，把源值往上铺</translation>
    </message>
    <message>
        <source>Check the result, undo with Ctrl+Z if needed</source>
        <translation>检查结果，需要时用 Ctrl+Z 撤销</translation>
    </message>
    <message>
        <source>Table Operations &gt; Edit &gt; Fill drop-down · Overwrites the whole selection and is undoable.</source>
        <translation>入口：表格操作 › 编辑 › 填充下拉 · 与「向下填充」方向相反，同样会覆盖选区原有内容，可以用 Ctrl+Z 撤销。</translation>
    </message>
    <message>
        <source>Find</source>
        <translation>查找</translation>
    </message>
    <message>
        <source>Search the table for a keyword and jump between the matching cells one by one.</source>
        <translation>在表里按关键字查找匹配的单元格，命中的格子会依次高亮并定位，可以逐个跳转，适合在大表里核对某个值。</translation>
    </message>
    <message>
        <source>Click in the table and press Ctrl+F, or click Find</source>
        <translation>在表中点击后按 Ctrl+F 或点查找</translation>
    </message>
    <message>
        <source>Type the keyword to highlight every match</source>
        <translation>输入关键字，命中的单元格高亮</translation>
    </message>
    <message>
        <source>Step through the matches and close when done</source>
        <translation>逐个查看命中项，看完关闭查找条</translation>
    </message>
    <message>
        <source>Table Operations &gt; Edit · Ctrl+F opens the find bar and Esc closes it.</source>
        <translation>入口：表格操作 › 编辑 · 快捷键 Ctrl+F；查找只定位不修改数据，Esc 关闭查找条，命中项在滚动时会保持高亮。</translation>
    </message>
    <message>
        <source>Freeze Columns</source>
        <translation>冻结列</translation>
    </message>
    <message>
        <source>Pin the columns to the left edge so they stay visible while you scroll the rest of the table.</source>
        <translation>把当前列和它左边的列钉在表格左侧，横向滚动时保持可见，长表里一边看行标签一边核对数据很方便。</translation>
    </message>
    <message>
        <source>Click inside the column that should stay visible</source>
        <translation>点击要固定住的那一列</translation>
    </message>
    <message>
        <source>Click Freeze Columns to pin everything to its left</source>
        <translation>点击冻结列，左侧各列被钉住</translation>
    </message>
    <message>
        <source>Scroll right and check the pinned area stays put</source>
        <translation>向右滚动，确认冻结区不动</translation>
    </message>
    <message>
        <source>Table Operations &gt; View · The drop-down can freeze the first column, ask for N, or unfreeze.</source>
        <translation>入口：表格操作 › 视图 · 下拉箭头里可以冻结首列、按 N 冻结或取消冻结；冻结只影响显示，不改变数据与列顺序。</translation>
    </message>
    <message>
        <source>Freeze First N Columns</source>
        <translation>冻结前 N 列</translation>
    </message>
    <message>
        <source>Choose how many leading columns to pin, for tables where two or three label columns must stay visible.</source>
        <translation>按需要填写要冻结的列数，前 N 列一起钉在左侧，适合同时要看编号和名称这类多列表头的宽表。</translation>
    </message>
    <message>
        <source>Open the drop-down arrow on Freeze Columns</source>
        <translation>展开冻结列按钮的下拉箭头</translation>
    </message>
    <message>
        <source>Choose Freeze First N Columns and set the number</source>
        <translation>选择冻结前 N 列并填写列数</translation>
    </message>
    <message>
        <source>Confirm and scroll to verify the result</source>
        <translation>确定后滚动表格验证效果</translation>
    </message>
    <message>
        <source>Table Operations &gt; View &gt; Freeze Columns drop-down · N counts from the left edge.</source>
        <translation>入口：表格操作 › 视图 › 冻结列下拉 · N 从最左侧开始计数，超过总列数时按实际列数处理；可随时在同一个菜单里取消。</translation>
    </message>
    <message>
        <source>Freeze First Column</source>
        <translation>冻结首列</translation>
    </message>
    <message>
        <source>Pin only the first column so it stays visible while scrolling horizontally through many columns.</source>
        <translation>只把第一列钉在左侧，右边再多列也能一边滚动一边看到行标签，是宽表最常用的冻结方式。</translation>
    </message>
    <message>
        <source>Choose Freeze First Column</source>
        <translation>在弹出的菜单里选择冻结首列</translation>
    </message>
    <message>
        <source>Scroll right; the first column stays in place</source>
        <translation>横向滚动，首列保持不动</translation>
    </message>
    <message>
        <source>Table Operations &gt; View &gt; Freeze Columns drop-down · Unfreeze from the same menu.</source>
        <translation>入口：表格操作 › 视图 › 冻结列下拉 · 取消冻结也在同一个菜单里；冻结只影响显示，不会改变数据或列顺序。</translation>
    </message>
    <message>
        <source>Go To</source>
        <translation>定位</translation>
    </message>
    <message>
        <source>Jump straight to a given row number, index label or column instead of scrolling to find it.</source>
        <translation>按行号、索引标签或列名直接跳到目标位置；大表里翻了几十屏，也能一步回到想看的那个单元格。</translation>
    </message>
    <message>
        <source>Click Go To to open the locate box</source>
        <translation>点击定位，打开定位框</translation>
    </message>
    <message>
        <source>Type a row number, an index label or a column name</source>
        <translation>输入行号、索引标签或列名</translation>
    </message>
    <message>
        <source>Confirm and the view jumps to that cell</source>
        <translation>确定后视图直接跳到该单元格</translation>
    </message>
    <message>
        <source>Table Operations &gt; View · Only moves the view; nothing in the data is changed.</source>
        <translation>入口：表格操作 › 视图 · 定位只移动视图、不改数据；目标不存在时状态栏会提示，可改用行号或精确的列名重试。</translation>
    </message>
    <message>
        <source>Goto Max</source>
        <translation>跳转到最大值</translation>
    </message>
    <message>
        <source>Find the maximum value in the current column and scroll straight to that cell.</source>
        <translation>在当前列里找出最大值，并自动滚动到那一格并高亮，右侧滚动条能看出它在整列里的位置，不必翻遍整表。</translation>
    </message>
    <message>
        <source>Click anywhere in the column to search</source>
        <translation>点击要查找的那一列</translation>
    </message>
    <message>
        <source>Click Goto Max; the view jumps to the biggest value</source>
        <translation>点击跳转到最大值，视图滚到该单元格</translation>
    </message>
    <message>
        <source>Edit or delete the value in place</source>
        <translation>就地修改或删除这个值</translation>
    </message>
    <message>
        <source>Table Operations &gt; Column (also in the column header menu) · NaN and text are skipped.</source>
        <translation>入口：表格操作 › 列（列标题右键菜单里也有） · 只对数值列有意义，空值（nan）与文本会被跳过；没有可比较的值时状态栏会提示。</translation>
    </message>
    <message>
        <source>Goto Min</source>
        <translation>跳转到最小值</translation>
    </message>
    <message>
        <source>Find the minimum value in the current column and scroll straight to that cell.</source>
        <translation>在当前列里找出最小值，并自动滚动到那一格并高亮，便于检查异常小值、极端值或缺失数据。</translation>
    </message>
    <message>
        <source>Click anywhere in the column to inspect</source>
        <translation>点击要检查的那一列</translation>
    </message>
    <message>
        <source>Click Goto Min; the view jumps to the smallest value</source>
        <translation>点击跳转到最小值，视图滚到该单元格</translation>
    </message>
    <message>
        <source>Check the cell and fix it if needed</source>
        <translation>检查该单元格并按需修正</translation>
    </message>
    <message>
        <source>Table Operations &gt; Column (also in the column header menu) · Works on numeric columns.</source>
        <translation>入口：表格操作 › 列（列标题右键菜单里也有） · 只对数值列有意义，文本与空值不参与比较；与「跳转到最大值」配合可快速看清数据范围。</translation>
    </message>
    <message>
        <source>Group By</source>
        <translation>分组聚合</translation>
    </message>
    <message>
        <source>Group rows by one or more key columns and aggregate the metric columns (sum / mean / count). The result is a new summary dataset; the current table is left untouched.</source>
        <translation>按一列或多列把行分组，再对指标列做求和、平均、计数等聚合，得到一张汇总表；结果是新的数据集，当前表不会被改动。</translation>
    </message>
    <message>
        <source>Choose the group key columns</source>
        <translation>选择用来分组的键列（可以多选）</translation>
    </message>
    <message>
        <source>Choose the metric columns and their aggregation</source>
        <translation>选择要聚合的指标列与算法</translation>
    </message>
    <message>
        <source>Check the group count in the preview, then create</source>
        <translation>在预览里确认分组数与结果后生成</translation>
    </message>
    <message>
        <source>Data Operations &gt; Data Transform · Produces a new dataset named *_GroupBy and leaves the current table as it is; undo with Ctrl+Z</source>
        <translation>入口：数据操作 › 数据变换 · 产出名为 *_GroupBy 的新数据集，当前表保持原样，Ctrl+Z 可撤销。</translation>
    </message>
    <message>
        <source>Hide Column</source>
        <translation>隐藏列</translation>
    </message>
    <message>
        <source>Hide the selected columns from the view without deleting any data.</source>
        <translation>把选中的列暂时从视图中隐藏，右侧列自动摊平补位；数据仍在表里，只是不显示，随时可以再放出来。</translation>
    </message>
    <message>
        <source>Select the columns to hide</source>
        <translation>选中要从视图里隐藏的列</translation>
    </message>
    <message>
        <source>Click Hide Column; the columns collapse away</source>
        <translation>点击隐藏列，选中的列收起</translation>
    </message>
    <message>
        <source>Bring them back with Show All Columns</source>
        <translation>需要时用显示所有列还原</translation>
    </message>
    <message>
        <source>Table Operations &gt; View · Hiding is a display state, nothing is deleted.</source>
        <translation>入口：表格操作 › 视图 · 隐藏只改显示，不删除数据、也不写入撤销栈；恢复用「显示所有列」，或在列管理里勾选回来。</translation>
    </message>
    <message>
        <source>Insert Column(Left)</source>
        <translation>插入列(左)</translation>
    </message>
    <message>
        <source>Insert a blank column to the left of the current column, pushing that column and the rest right.</source>
        <translation>在当前列左侧插入一整列空白数据，当前列及其后的列一起右移，适合在已有列前面补一列辅助数据或编号。</translation>
    </message>
    <message>
        <source>Put the cursor on the column that should move right</source>
        <translation>把光标放到将被右移的那一列</translation>
    </message>
    <message>
        <source>Open the drop-down arrow and pick Insert Column (Left)</source>
        <translation>展开下拉箭头，选择「插入列(左)」</translation>
    </message>
    <message>
        <source>Rename the new column and enter data</source>
        <translation>给新列改名并录入数据</translation>
    </message>
    <message>
        <source>Table Operations &gt; Rows &amp; Columns &gt; Insert Column drop-down · The new column is empty and undoable.</source>
        <translation>入口：表格操作 › 行与列 › 插入列右侧下拉箭头 · 新列整列为空值，与「插入列」只差插入位置，同样可以用 Ctrl+Z 撤销。</translation>
    </message>
    <message>
        <source>Insert Column</source>
        <translation>插入列</translation>
    </message>
    <message>
        <source>Insert a blank column to the right of the current column, and shift the following columns right.</source>
        <translation>在当前列右侧插入一整列空白数据，右侧各列依次右移，列数增加一列；插入后可以立刻给新列命名并录入数据。</translation>
    </message>
    <message>
        <source>Put the cursor on the column that is closest to the new one</source>
        <translation>先把光标放到与新列相邻的那一列上</translation>
    </message>
    <message>
        <source>Click Insert Column to add a blank column on its right</source>
        <translation>点击插入列，在该列右侧新增空白列</translation>
    </message>
    <message>
        <source>Rename the new column and fill in data</source>
        <translation>给新列改名并录入数据</translation>
    </message>
    <message>
        <source>Table Operations &gt; Rows &amp; Columns · New columns are all nan; undo with Ctrl+Z.</source>
        <translation>入口：表格操作 › 行与列 · 新列整列都是空值（nan）并写入撤销栈，Ctrl+Z 可撤销；要插到左侧请点下拉箭头选「插入列(左)」。</translation>
    </message>
    <message>
        <source>Insert Note</source>
        <translation>插入批注</translation>
    </message>
    <message>
        <source>Add a new note to the current cell, marked by a folded corner at its top right.</source>
        <translation>在当前单元格新增一条批注，格子右上角出现折角标记，鼠标悬停就能看到备注内容，单元格里的数据不受影响。</translation>
    </message>
    <message>
        <source>Select the cell that should carry a note</source>
        <translation>选中要加批注的单元格</translation>
    </message>
    <message>
        <source>Open the drop-down and choose Insert Note</source>
        <translation>展开下拉菜单，选择插入批注</translation>
    </message>
    <message>
        <source>Write the note and confirm</source>
        <translation>写好备注内容后点确定</translation>
    </message>
    <message>
        <source>Table Operations &gt; Edit &gt; Note drop-down · One note per cell; it does not change the value.</source>
        <translation>入口：表格操作 › 编辑 › 批注下拉 · 一个单元格只保留一条批注，已有批注会被覆盖；批注不影响取值，也不进导出数据。</translation>
    </message>
    <message>
        <source>Insert Row</source>
        <translation>插入行</translation>
    </message>
    <message>
        <source>Insert a blank row right below the current row and push the following rows down.</source>
        <translation>在当前行下方插入一整行空白数据，原有行依次下移，表格行数增加一行；插入后可以直接在新行里录入数据。</translation>
    </message>
    <message>
        <source>Click the table to put the cursor on a row</source>
        <translation>先在表中点击，把光标放到目标行</translation>
    </message>
    <message>
        <source>Choose Insert Row to add a blank row below it</source>
        <translation>点击插入行，在该行下方新增空白行</translation>
    </message>
    <message>
        <source>Type values into the new row</source>
        <translation>直接在新行里录入数据</translation>
    </message>
    <message>
        <source>Table Operations &gt; Rows &amp; Columns · Undo with Ctrl+Z; the drop-down can insert above instead.</source>
        <translation>入口：表格操作 › 行与列 · 新行整行为空值并写入撤销栈，Ctrl+Z 可撤销；要插到当前行上方时，点按钮右侧下拉箭头选「插入行(上)」。</translation>
    </message>
    <message>
        <source>Insert Row(Above)</source>
        <translation>插入行(上)</translation>
    </message>
    <message>
        <source>Insert a blank row above the current row, so the row you are standing on moves down.</source>
        <translation>在当前行上方插入一整行空白数据，当前行连同其后的行一起下移，用来在已有数据前面补一行而不打乱顺序。</translation>
    </message>
    <message>
        <source>Put the cursor on the row that should move down</source>
        <translation>把光标放到将被下移的那一行</translation>
    </message>
    <message>
        <source>Open the drop-down arrow and pick Insert Row (Above)</source>
        <translation>展开下拉箭头，选择「插入行(上)」</translation>
    </message>
    <message>
        <source>Enter values in the new blank row</source>
        <translation>在新空白行里录入数据</translation>
    </message>
    <message>
        <source>Table Operations &gt; Rows &amp; Columns &gt; Insert Row drop-down · Undo with Ctrl+Z.</source>
        <translation>入口：表格操作 › 行与列 › 插入行右侧下拉箭头 · 与「插入行」只差插入位置，同样写入撤销栈，Ctrl+Z 可撤销。</translation>
    </message>
    <message>
        <source>Link All Picker</source>
        <translation>联动拾取</translation>
    </message>
    <message>
        <source>Make all subplots of the figure share one picker: the vertical picking line and its read-out move together, so the same X position is compared across subplots.</source>
        <translation>让同一绘图窗口里的所有子图共用一个拾取线：在一个子图上移动拾取位置，其余子图的竖直线与读数同步移动，方便逐点比较同一横坐标下的多条曲线。</translation>
    </message>
    <message>
        <source>Typical use: stacked curves or multi-panel figures where one X position must be read across panels.</source>
        <translation>典型场景：上下叠放或多面板图，需要在同一横坐标处横向比较各面板的读数。</translation>
    </message>
    <message>
        <source>Turn picking on for the subplots you want to compare</source>
        <translation>先为要对比的子图开启拾取</translation>
    </message>
    <message>
        <source>Tick this button to link them together</source>
        <translation>勾选本按钮把各子图联动起来</translation>
    </message>
    <message>
        <source>Move the pointer in any subplot — all of them follow</source>
        <translation>在任意子图里移动光标，各子图同步跟随</translation>
    </message>
    <message>
        <source>Chart Setting · Works within the current figure window; subplots must have picking enabled to show the linked line.</source>
        <translation>入口：绘图样式 › 图表设置 · 联动范围限于当前绘图窗口；子图需先开启拾取才会显示联动线。</translation>
    </message>
    <message>
        <source>Lock Background</source>
        <translation>锁定背景</translation>
    </message>
    <message>
        <source>Pin the background image in place: once locked it ignores drag and resize, so pointing and linking on top of it never shifts the picture by accident.</source>
        <translation>把背景图钉住：锁定后拖动或缩放都不会再动到背景图，在图上点选元件、拉连线时不会再误把底图移走，对齐好的版式能一直保持。</translation>
    </message>
    <message>
        <source>Locking affects the background only — it does not lock the elements.</source>
        <translation>锁定只针对背景图，不会锁定画布上的元件。</translation>
    </message>
    <message>
        <source>Align the background image first</source>
        <translation>先调整好背景图的位置与大小</translation>
    </message>
    <message>
        <source>Tick this button to lock it</source>
        <translation>勾选本按钮锁定背景</translation>
    </message>
    <message>
        <source>Elements still move and link normally; untick to edit the picture again</source>
        <translation>元件仍可正常拖动与连线；取消勾选即可再次调整背景</translation>
    </message>
    <message>
        <source>Workflow Edit &gt; Background · Requires a background image first; the lock is a session switch and is not stored in the project file.</source>
        <translation>入口：工作流编辑 › 背景 · 需先添加背景图；锁定只在当前会话生效，不写入工程文件。</translation>
    </message>
    <message>
        <source>Manage Columns</source>
        <translation>列管理</translation>
    </message>
    <message>
        <source>Open one panel to rename, reorder, hide and freeze columns, and switch their visibility on or off.</source>
        <translation>集中管理一张表的列：改列名、调顺序、设置隐藏与冻结状态，在同一个清单里勾选就能控制某列显不显示。</translation>
    </message>
    <message>
        <source>Click Manage Columns to open the column list</source>
        <translation>点击列管理，打开列清单面板</translation>
    </message>
    <message>
        <source>Tick or untick a row to show or hide that column</source>
        <translation>勾选或取消勾选某一行，控制列的显隐</translation>
    </message>
    <message>
        <source>Drag rows to change the column order</source>
        <translation>拖动行可以调整列顺序</translation>
    </message>
    <message>
        <source>Table Operations &gt; View · Changes act on the table structure and are saved with the project.</source>
        <translation>入口：表格操作 › 视图 · 面板里的改动直接作用于表格结构，会随工程一起保存；改错了可以用 Ctrl+Z 撤销。</translation>
    </message>
    <message>
        <source>Unpivot (Melt)</source>
        <translation>宽转长（melt）</translation>
    </message>
    <message>
        <source>Reshape a wide table into a long one: keep the id columns and turn the chosen value columns into a variable column and a value column, so the result has one row per id and variable.</source>
        <translation>把宽表「展开」成长表：保留标识列，把选中的多个值列变成「变量名」和「值」两列，结果里每个对象、每个变量各占一行。</translation>
    </message>
    <message>
        <source>Choose the id columns to keep as they are</source>
        <translation>选择要原样保留的标识列</translation>
    </message>
    <message>
        <source>Choose the value columns to unfold</source>
        <translation>选择要展开成变量名的值列</translation>
    </message>
    <message>
        <source>Check the estimated row count, then confirm</source>
        <translation>确认预估行数后点确定</translation>
    </message>
    <message>
        <source>Data Operations &gt; Data Transform · Rows = source rows × value columns; over the limit you are asked first, undo with Ctrl+Z</source>
        <translation>入口：数据操作 › 数据变换 · 结果行数 = 原行数 × 展开列数，超过上限会先弹确认框，确认后可 Ctrl+Z 撤销。</translation>
    </message>
    <message>
        <source>Merge Columns</source>
        <translation>合并列</translation>
    </message>
    <message>
        <source>Join several selected columns into a single column in the order you set, with an optional separator and an option to skip empty values. The source columns are replaced by the merged one.</source>
        <translation>把选中的多列按指定顺序拼成一列，可以设置分隔符、选择是否跳过空值；合并完成后由新列取代这些源列。</translation>
    </message>
    <message>
        <source>Select the columns that should be joined</source>
        <translation>选中要合并到一起的多列</translation>
    </message>
    <message>
        <source>Adjust their order and set the separator</source>
        <translation>调整拼接顺序并设置分隔符</translation>
    </message>
    <message>
        <source>Preview the joined values, then confirm</source>
        <translation>预览拼接结果后点确定</translation>
    </message>
    <message>
        <source>Data Operations &gt; Data Transform · The source columns are replaced by the merged column and its name must be unique; undo with Ctrl+Z</source>
        <translation>入口：数据操作 › 数据变换 · 合并后源列会被结果列替换，新列名不能与现有列重名，Ctrl+Z 可撤销并恢复源列。</translation>
    </message>
    <message>
        <source>Note</source>
        <translation>批注</translation>
    </message>
    <message>
        <source>Attach a short note to the current cell, or edit the note that is already on it.</source>
        <translation>给当前单元格加一条批注；格子已有批注时直接进入编辑，右上角的折角标记提醒这一格带着备注。</translation>
    </message>
    <message>
        <source>Click the cell that needs a remark</source>
        <translation>点击需要写备注的单元格</translation>
    </message>
    <message>
        <source>Click Note to insert or edit its note</source>
        <translation>点击批注，插入或编辑这一格的备注</translation>
    </message>
    <message>
        <source>Type the text and confirm; a corner mark appears</source>
        <translation>输入内容并确定，格子右上角出现折角</translation>
    </message>
    <message>
        <source>Table Operations &gt; Edit · The drop-down has insert/edit/delete/clear; notes travel with the table.</source>
        <translation>入口：表格操作 › 编辑 · 下拉箭头里有插入、编辑、删除和清除本表批注；批注跟着表格一起保存，不影响单元格取值。</translation>
    </message>
    <message>
        <source>Quick Plot</source>
        <translation>快速绘图</translation>
    </message>
    <message>
        <source>Draw the selected columns as a floating chart inside the table for a quick look at the trend.</source>
        <translation>在表格里弹出一个浮动小图，把选中列按当前顺序画成图表，用来快速判断趋势和异常值，不用切到绘图页。</translation>
    </message>
    <message>
        <source>Select the columns you want to look at</source>
        <translation>选中要观察的一个或多个列</translation>
    </message>
    <message>
        <source>Click Quick Plot to pop the floating chart</source>
        <translation>点击快速绘图，弹出表内浮动图</translation>
    </message>
    <message>
        <source>Drag or resize it, and hand it to the chart page when useful</source>
        <translation>拖动、缩放浮动图，满意后转到绘图区</translation>
    </message>
    <message>
        <source>Table Operations &gt; Column · The floating chart is a preview; sending it to the chart area is undoable.</source>
        <translation>入口：表格操作 › 列 · 浮动图只是临时预览，关闭表格页就消失；需要长期保留时用「转到绘图区」，该操作可以撤销。</translation>
    </message>
    <message>
        <source>Recompute All</source>
        <translation>全部重算</translation>
    </message>
    <message>
        <source>Recalculate every stale or invalid computed column of the current table from its stored formula, so a batch of source edits can be caught up in one click.</source>
        <translation>把当前表里所有「待重算」和「已失效」的计算列按保存的公式重新算一遍；改过一批源数据之后，一次点击就能全部追上。</translation>
    </message>
    <message>
        <source>Click Recompute All in the Computed Column panel</source>
        <translation>在「计算列」面板里点「全部重算」</translation>
    </message>
    <message>
        <source>Watch the computed columns refresh from top to bottom</source>
        <translation>计算列会从上到下依次刷新</translation>
    </message>
    <message>
        <source>Check that no column is still marked stale</source>
        <translation>确认没有列还停在待重算状态</translation>
    </message>
    <message>
        <source>Data Operations &gt; Computed Column · Only columns that store a formula are recalculated; the whole batch is one undo step</source>
        <translation>入口：数据操作 › 计算列 · 只重算存有公式的计算列，普通列一个都不会被动到；整批重算算一条命令，Ctrl+Z 可整体撤销。</translation>
    </message>
    <message>
        <source>Clear Cells</source>
        <translation>清空单元格</translation>
    </message>
    <message>
        <source>Empty the selected cells and leave them as missing values (nan), keeping rows and columns.</source>
        <translation>把选中单元格的内容清空、置为空值（nan），行列结构完全保留；适合抹掉个别错误值又不想动整行整列。</translation>
    </message>
    <message>
        <source>Rows and columns stay; only the values become nan.</source>
        <translation>只把值置空，行列结构保留。</translation>
    </message>
    <message>
        <source>Select the cells whose content should go</source>
        <translation>选中要清空内容的那些单元格</translation>
    </message>
    <message>
        <source>Click Clear Cells to empty them</source>
        <translation>点击清空单元格，内容变成空值</translation>
    </message>
    <message>
        <source>Refill or recompute the empty cells later</source>
        <translation>需要时再补录或重新计算</translation>
    </message>
    <message>
        <source>Table Operations &gt; Edit · Undo with Ctrl+Z; it is not the same as removing a row.</source>
        <translation>入口：表格操作 › 编辑 · 与「删除行/列」不同，这里不改变表格结构，只清空选中的格子；操作写入撤销栈，Ctrl+Z 可撤销。</translation>
    </message>
    <message>
        <source>Remove Column</source>
        <translation>删除列</translation>
    </message>
    <message>
        <source>Delete the current column from the table and pull the columns on its right left to fill the gap.</source>
        <translation>把当前列整列从表中删除，右侧各列依次左移补位，列数减少一列；列名和整列数值一起移除，属于结构性删除。</translation>
    </message>
    <message>
        <source>Removes the column name and all of its values, it is not hiding.</source>
        <translation>列名和整列数值都会移除，不是隐藏。</translation>
    </message>
    <message>
        <source>Put the cursor on the column to delete</source>
        <translation>把光标放到要删除的那一列</translation>
    </message>
    <message>
        <source>Click Remove Column, or right-click the column header</source>
        <translation>点击删除列（列标题右键菜单里也有）</translation>
    </message>
    <message>
        <source>Undo with Ctrl+Z if needed</source>
        <translation>需要时按 Ctrl+Z 撤销</translation>
    </message>
    <message>
        <source>Table Operations &gt; Columns · Column count changes; undo with Ctrl+Z.</source>
        <translation>入口：表格操作 › 列（列标题右键菜单里也有） · 删除后列数减少、右侧列名整体左移；写入撤销栈，Ctrl+Z 可恢复。只想暂时不显示请用「隐藏列」。</translation>
    </message>
    <message>
        <source>Remove Row</source>
        <translation>删除行</translation>
    </message>
    <message>
        <source>Delete the current row from the table and pull the rows below up to fill the gap.</source>
        <translation>把当前行整行从表中删除，下面的行依次上移补位，行数减少一行；整行数据一起消失，是结构性删除。</translation>
    </message>
    <message>
        <source>Deletes the whole row, not just its values.</source>
        <translation>删的是整行结构，不只是清空数值。</translation>
    </message>
    <message>
        <source>Put the cursor on the row to delete</source>
        <translation>把光标放到要删除的那一行</translation>
    </message>
    <message>
        <source>Click Remove Row to drop the whole row</source>
        <translation>点击删除行，整行被移除</translation>
    </message>
    <message>
        <source>Undo with Ctrl+Z if it was a mistake</source>
        <translation>误删时按 Ctrl+Z 撤销</translation>
    </message>
    <message>
        <source>Table Operations &gt; Rows &amp; Columns · Row count changes; undo with Ctrl+Z.</source>
        <translation>入口：表格操作 › 行与列 · 删除后行数减少、下方内容整体上移；操作写入撤销栈，Ctrl+Z 可恢复。只想清空数据请用「清空单元格」。</translation>
    </message>
    <message>
        <source>Rename Column</source>
        <translation>重命名此列</translation>
    </message>
    <message>
        <source>Rename the current column in place; the new name is used everywhere the column appears.</source>
        <translation>给当前列改一个新名字，表头、数据管理面板和后续列操作里看到的列名会一起更新，列里的数据完全不受影响。</translation>
    </message>
    <message>
        <source>Click the column you want to rename</source>
        <translation>点击要改名的那一列</translation>
    </message>
    <message>
        <source>Click Rename Column to open the name editor</source>
        <translation>点击重命名此列，弹出改名输入框</translation>
    </message>
    <message>
        <source>Type the new name and press Enter</source>
        <translation>输入新列名后回车确认</translation>
    </message>
    <message>
        <source>Table Operations &gt; Column (also in the column header menu) · Undo with Ctrl+Z.</source>
        <translation>入口：表格操作 › 列（列标题右键菜单里也有） · 新列名不能与已有列重复；改名会写入撤销栈，Ctrl+Z 可撤销。</translation>
    </message>
    <message>
        <source>Replace</source>
        <translation>替换</translation>
    </message>
    <message>
        <source>Find occurrences of a value in the table and replace them with another value in one pass.</source>
        <translation>在表里查找要替换的内容并换成新值，可以逐个确认或一次全部替换，适合批量修正同一种错误写法。</translation>
    </message>
    <message>
        <source>Press Ctrl+H or click Replace to open the replace bar</source>
        <translation>按 Ctrl+H 或点替换，打开替换条</translation>
    </message>
    <message>
        <source>Enter the old value and the new one</source>
        <translation>分别填写要查找和替换成的内容</translation>
    </message>
    <message>
        <source>Replace one by one, or replace all matches</source>
        <translation>逐个替换，或一次替换全部命中</translation>
    </message>
    <message>
        <source>Table Operations &gt; Edit · Ctrl+H opens it; replace-all is undoable with Ctrl+Z.</source>
        <translation>入口：表格操作 › 编辑 · 快捷键 Ctrl+H；全部替换前建议先用「查找」确认命中数量，整次替换可以用 Ctrl+Z 撤销。</translation>
    </message>
    <message>
        <source>Run Validation</source>
        <translation>执行校验</translation>
    </message>
    <message>
        <source>Check the whole table against the enabled validation rules: violating cells are highlighted in red and a report grouped by rule is shown. It is read-only, so no cell is modified.</source>
        <translation>按已启用的校验规则扫描全表：违规单元格标红，并弹出按规则分组的结果报告；这是只读操作，不会修改任何单元格。</translation>
    </message>
    <message>
        <source>Nothing is written to the table and nothing enters the undo stack; clear the highlight when you are done.</source>
        <translation>结果只做高亮和报告，不写入表格、也不进撤销栈；处理完可以清除高亮。</translation>
    </message>
    <message>
        <source>Click Run Validation in the Data Validation panel</source>
        <translation>在「数据校验」面板里点「执行校验」</translation>
    </message>
    <message>
        <source>Click a sample row in the report to jump to the cell</source>
        <translation>在报告里点样例行可定位到对应单元格</translation>
    </message>
    <message>
        <source>Clear the highlights once you handled them</source>
        <translation>全部处理完之后清除违规高亮</translation>
    </message>
    <message>
        <source>Data Operations &gt; Data Validation · Read-only: no cell is changed and nothing enters the undo stack</source>
        <translation>入口：数据操作 › 数据校验 · 只读操作：不改动任何单元格、也不进撤销栈，报告开着时仍可点样例行跳到表格对应位置。</translation>
    </message>
    <message>
        <source>Show All Columns</source>
        <translation>显示所有列</translation>
    </message>
    <message>
        <source>Bring back every hidden column of the table at its original position.</source>
        <translation>把所有被隐藏的列按原来的顺序重新显示出来，一步恢复成完整表头，不用逐列去找是哪一个被藏了。</translation>
    </message>
    <message>
        <source>Click Show All Columns in the View panel</source>
        <translation>在视图面板点击显示所有列</translation>
    </message>
    <message>
        <source>Hidden columns grow back at their own positions</source>
        <translation>被隐藏的列在原位置重新展开</translation>
    </message>
    <message>
        <source>Check the header row is complete again</source>
        <translation>确认表头列已经齐全</translation>
    </message>
    <message>
        <source>Table Operations &gt; View · Only affects hidden columns; nothing is deleted, so no undo needed.</source>
        <translation>入口：表格操作 › 视图 · 只把被隐藏的列放出来，不改变数据与列顺序，因此不写入撤销栈；显示后仍可以再隐藏。</translation>
    </message>
    <message>
        <source>Show Statistics</source>
        <translation>显示统计信息</translation>
    </message>
    <message>
        <source>Open a statistics summary of the selected columns: count, min and max, quartiles and distribution.</source>
        <translation>在可停靠的统计窗口里查看选中列的计数、最大最小、四分位数和分布直方图，多选几列还能并排对比。</translation>
    </message>
    <message>
        <source>Select the column or columns to summarise</source>
        <translation>选中要看统计的那一列或多列</translation>
    </message>
    <message>
        <source>Click Show Statistics to open the analysis window</source>
        <translation>点击显示统计信息，打开统计窗口</translation>
    </message>
    <message>
        <source>Read counts, quartiles and the histogram</source>
        <translation>查看计数、分位数与分布直方图</translation>
    </message>
    <message>
        <source>Table Operations &gt; Column (also in the column header menu) · Read-only analysis in a dockable window.</source>
        <translation>入口：表格操作 › 列（列标题右键菜单里也有） · 只读分析，不会修改数据；统计窗口可以停靠在任意一侧，再次点击会重新计算。</translation>
    </message>
    <message>
        <source>Sort</source>
        <translation>排序</translation>
    </message>
    <message>
        <source>Sort rows by the current column, or open the custom sort dialog to sort by several conditions in the priority order you choose. Only the row order changes; every cell value stays exactly as it was.</source>
        <translation>对当前列快速排序，也可以打开「自定义排序」对话框，按多个条件、多个优先级依次排序；排序只改变行的先后顺序，不会改动任何单元格里的值。</translation>
    </message>
    <message>
        <source>Put the cursor on the column you want to sort</source>
        <translation>把光标放到要排序的那一列上</translation>
    </message>
    <message>
        <source>Click ascending / descending, or click the main button for the dialog</source>
        <translation>点升序或降序快速排序，或点主体按钮打开自定义排序</translation>
    </message>
    <message>
        <source>Add conditions in priority order and confirm</source>
        <translation>在对话框里按优先级添加多个条件后确定</translation>
    </message>
    <message>
        <source>Data Operations &gt; Sort &amp; Filter (the column header menu has it too) · Sorting reorders rows only and never rewrites data; undo with Ctrl+Z</source>
        <translation>入口：数据操作 › 排序与筛选（列头右键菜单里也有） · 排序只重排行、不改写任何单元格数据，随时可以 Ctrl+Z 撤销</translation>
    </message>
    <message>
        <source>Sort Ascending</source>
        <translation>升序排序</translation>
    </message>
    <message>
        <source>Sort all rows of the table from small to large by the current column (text is compared alphabetically). Row order changes, cell content does not.</source>
        <translation>按当前列把整张表的行从小到大排好，文字按键名或拼音排序；行的先后顺序改变，单元格里的内容一个都不会变。</translation>
    </message>
    <message>
        <source>Pick the column to sort from small to large</source>
        <translation>选中要按从小到大排序的那一列</translation>
    </message>
    <message>
        <source>Click Sort Ascending and the whole table is reordered at once</source>
        <translation>点一下「升序排序」，整表立刻按该列从小到大重排</translation>
    </message>
    <message>
        <source>Data Operations &gt; Sort &amp; Filter &gt; Sort menu · One click reorders every row of the table; data itself is untouched, undo with Ctrl+Z</source>
        <translation>入口：数据操作 › 排序与筛选 › 排序下拉（列头右键菜单里也有） · 一次点击重排整张表的全部行，数据本身不变，Ctrl+Z 可撤销。</translation>
    </message>
    <message>
        <source>Clear Sort</source>
        <translation>清除排序</translation>
    </message>
    <message>
        <source>Drop the current sort and put every row back into its original index order, exactly as it was imported. Only the display order is restored; no value is changed or deleted.</source>
        <translation>清除当前排序结果，按原始行号（索引）升序把行恢复成刚导入时的顺序；只恢复显示顺序，不会修改或删除任何数值。</translation>
    </message>
    <message>
        <source>Click Clear Sort in the sort menu</source>
        <translation>在排序下拉里点一下「清除排序」</translation>
    </message>
    <message>
        <source>The whole table returns to its original row order</source>
        <translation>整表恢复成导入时的原始行序</translation>
    </message>
    <message>
        <source>Data Operations &gt; Sort &amp; Filter · Rows go back to their original index order and no data is removed; undo with Ctrl+Z brings the sort back</source>
        <translation>入口：数据操作 › 排序与筛选 · 只按原始行号恢复行序、不删除任何数据，Ctrl+Z 撤销会把刚才的排序恢复回来。</translation>
    </message>
    <message>
        <source>Custom Sort...</source>
        <translation>自定义排序...</translation>
    </message>
    <message>
        <source>Open the custom sort dialog and sort by several columns in turn: the first condition is the main key, the following ones break ties. Move a condition up or down to change its priority.</source>
        <translation>打开「自定义排序」对话框，按多个列依次排序：第一行条件是主关键字，后面的条件用来处理相同值；行序就是优先级，可以用上移、下移调整。</translation>
    </message>
    <message>
        <source>Add one sort condition per row</source>
        <translation>每行添加一个排序条件</translation>
    </message>
    <message>
        <source>Pick a column and ascending / descending for each condition</source>
        <translation>为每个条件选择列和升序/降序</translation>
    </message>
    <message>
        <source>Reorder the conditions, then confirm</source>
        <translation>调整条件顺序后点确定</translation>
    </message>
    <message>
        <source>Data Operations &gt; Sort &amp; Filter &gt; Sort menu (or the sort button's main body) · The order of the conditions is the priority; undo with Ctrl+Z</source>
        <translation>入口：数据操作 › 排序与筛选 › 排序下拉（或点排序按钮主体） · 条件的先后顺序就是优先级，Ctrl+Z 可撤销。</translation>
    </message>
    <message>
        <source>Sort Descending</source>
        <translation>降序排序</translation>
    </message>
    <message>
        <source>Sort all rows of the table from large to small by the current column, so the maximum value comes first. Row order changes, cell content does not.</source>
        <translation>按当前列把整张表的行从大到小排好，最大值排到第一行；行的先后顺序改变，单元格里的内容一个都不会变。</translation>
    </message>
    <message>
        <source>Pick the column to sort from large to small</source>
        <translation>选中要按从大到小排序的那一列</translation>
    </message>
    <message>
        <source>Click Sort Descending and the whole table is reordered at once</source>
        <translation>点一下「降序排序」，整表立刻按该列从大到小重排</translation>
    </message>
    <message>
        <source>Data Operations &gt; Sort &amp; Filter &gt; Sort menu · One click puts the largest value on top; data itself is untouched, undo with Ctrl+Z</source>
        <translation>入口：数据操作 › 排序与筛选 › 排序下拉（列头右键菜单里也有） · 一次点击把最大值排到首行，数据本身不变，Ctrl+Z 可撤销。</translation>
    </message>
    <message>
        <source>Split Column</source>
        <translation>分列</translation>
    </message>
    <message>
        <source>Split one column into several by a delimiter, a regular expression or fixed widths; the source column is kept. Choose what happens to overflow parts, and preview the result before applying.</source>
        <translation>把选中列按分隔符、正则或固定宽度拆成多列，原列保留；可以设置结果列数超出时的处理方式，并在对话框里先预览再应用。</translation>
    </message>
    <message>
        <source>Select the single column you want to split</source>
        <translation>选中要拆分的那一列（只能单列）</translation>
    </message>
    <message>
        <source>Choose a split mode and its parameters</source>
        <translation>选择拆分方式（分隔符/正则/固定宽度）并填参数</translation>
    </message>
    <message>
        <source>Preview the result and confirm the column names</source>
        <translation>预览拆分结果并确认各个结果列名</translation>
    </message>
    <message>
        <source>Data Operations &gt; Data Transform (or table context menu) · The source column is kept and result names must be unique; undo with Ctrl+Z</source>
        <translation>入口：数据操作 › 数据变换（表体右键菜单里也有） · 源列会保留，结果列名不能与现有列重名，随时可以 Ctrl+Z 撤销。</translation>
    </message>
    <message>
        <source>Barplot</source>
        <translation>柱状图</translation>
    </message>
    <message>
        <source>Compares categories: each bar is the aggregate of a numeric column inside one category (mean by default), with an optional confidence interval on the bar top, so group differences can be read against their uncertainty.</source>
        <translation>回答「各类别之间差多少」：每根柱是某个类别内数值列的聚合值（默认均值），可在柱顶加置信区间，把组间差异和不确定性放在一起看。</translation>
    </message>
    <message>
        <source>How to read it: bar height is the chosen estimator of that category (mean/median/sum/std/count...), bar width carries no meaning, and the vertical whisker on the bar top is the confidence interval of that estimate - not the raw spread; overlapping whiskers mean the difference is weak.</source>
        <translation>柱高=该类别选定的聚合量（均值/中位数/求和/标准差/计数…），柱宽没有含义；柱顶的竖须是该估计值的置信区间，不是原始数据的波动范围，两柱的须重叠说明差异不明显。</translation>
    </message>
    <message>
        <source>Open Figure &gt; Stats Plot and click Barplot</source>
        <translation>在「统计绘图」面板点「柱状图」</translation>
    </message>
    <message>
        <source>Pick the X axis, a category column</source>
        <translation>「X 轴」选一列类别列</translation>
    </message>
    <message>
        <source>Pick the Y axis numeric column, or leave it empty for a count plot</source>
        <translation>「Y 轴」选数值列，留空则画计数图</translation>
    </message>
    <message>
        <source>Choose the estimator, for example mean or median</source>
        <translation>选聚合估计量，例如均值或中位数</translation>
    </message>
    <message>
        <source>Set a confidence level (68/95/99) to add error whiskers</source>
        <translation>需要误差须时设置信区间（68/95/99）</translation>
    </message>
    <message>
        <source>Confirm to draw it on the current chart</source>
        <translation>确定后把图加到当前图表</translation>
    </message>
    <message>
        <source>Figure &gt; Stats Plot (Statistics Chart Guide). The X column may be text; leaving the Y column empty draws a count plot.</source>
        <translation>入口：绘图 › 统计绘图（「统计图表向导」）· X 列可为文本列；Y 轴留空即按计数出图</translation>
    </message>
    <message>
        <source>Boxplot</source>
        <translation>箱线图</translation>
    </message>
    <message>
        <source>Compresses a numeric column into five numbers - median, quartiles and the whisker ends - so the level, the spread and the outliers of different columns or groups can be compared in a very small space.</source>
        <translation>把一列数值压缩成几个关键统计量（中位数、四分位、须端），在很小的空间里比较不同列或不同组的水平、离散程度和离群点。</translation>
    </message>
    <message>
        <source>How to read it: the box spans Q1 to Q3 (the middle 50% of rows), the line inside is the median, the whiskers reach the most extreme non-outlier value within 1.5 x IQR, and dots beyond the whiskers are outliers; a taller box means a wider spread.</source>
        <translation>箱体上下边=Q3 与 Q1（中间 50% 的行），箱内横线=中位数，须端=1.5×IQR 范围内最远的非离群值，须外的点=离群点；箱体越高说明数据越分散。</translation>
    </message>
    <message>
        <source>Open Figure &gt; Stats Plot and click Boxplot</source>
        <translation>在「统计绘图」面板点「箱线图」</translation>
    </message>
    <message>
        <source>In Data, pick one or more numeric columns: one box per column</source>
        <translation>「数据」里选一列或多列数值：一列一箱</translation>
    </message>
    <message>
        <source>Tick Hue to split each column by a category column</source>
        <translation>勾「分组列」按类别拆分，每组一箱</translation>
    </message>
    <message>
        <source>Adjust the whisker multiplier to change outlier detection</source>
        <translation>调「须线倍数」改变离群点的判定范围</translation>
    </message>
    <message>
        <source>Figure &gt; Stats Plot (Statistics Chart Guide). Needs at least one numeric column, and multiple columns must come from the same data table.</source>
        <translation>入口：绘图 › 统计绘图（「统计图表向导」）· 需要至少一列数值；多列必须来自同一数据表</translation>
    </message>
    <message>
        <source>ECDF</source>
        <translation>经验累积分布</translation>
    </message>
    <message>
        <source>Answers what share of rows fall at or below a value: the curve rises by one step per sorted data point, so percentiles can be read directly and two distributions compared without choosing any bin width.</source>
        <translation>回答「有多少比例的行不超过某个值」：曲线按排序后的样本逐个抬阶，可以直接读出任意分位点，而且不用选分箱宽度就能比较两组分布。</translation>
    </message>
    <message>
        <source>How to read it: each riser is one data point, the height at any X is the fraction of rows whose value is at most X, so a steep section means values are dense there and the X where the curve crosses 0.5 is the median.</source>
        <translation>每一级台阶=一个样本，纵轴在某个 X 处的取值=不超过它的行所占比例，所以曲线陡的区段说明数据密集，纵轴到 0.5 的位置就是中位数。</translation>
    </message>
    <message>
        <source>Open Figure &gt; Stats Plot and click ECDF</source>
        <translation>在「统计绘图」面板点「ECDF」</translation>
    </message>
    <message>
        <source>In Data, pick the data table and one numeric column</source>
        <translation>「数据」里选数据表与一列数值</translation>
    </message>
    <message>
        <source>Choose the statistic: proportion of rows, or raw count</source>
        <translation>选统计量：行数比例或原始计数</translation>
    </message>
    <message>
        <source>Tick Complementary CDF to draw 1 - CDF, a falling curve</source>
        <translation>需要 1-CDF 时勾「互补 CDF」，曲线改为递减</translation>
    </message>
    <message>
        <source>Figure &gt; Stats Plot (Statistics Chart Guide). Needs one numeric column; the Hue column is not split for this plot yet.</source>
        <translation>入口：绘图 › 统计绘图（「统计图表向导」）· 需要一列数值；分组列对本图暂不生效</translation>
    </message>
    <message>
        <source>Heatmap</source>
        <translation>热力图</translation>
    </message>
    <message>
        <source>Answers how a value changes across two categories: rows and columns are two category columns and every cell is the aggregated value of a third column, so the pattern across many combinations shows up as a colour map.</source>
        <translation>回答「两个类别交叉之后数值怎么变」：行和列是两个类别列，每格是第三列的聚合值，一眼就能看出各种交叉组合之间的强弱格局。</translation>
    </message>
    <message>
        <source>How to read it: one cell is the aggregation of one row x column combination (mean by default, count when no value column is chosen); colour maps that value through the chosen colour map over vmin..vmax, so equal colours mean equal values, and row or column standardisation rescales before colouring.</source>
        <translation>一格=一个「行类别×列类别」组合的聚合值（默认均值，不选值列时为计数）；颜色按所选色图在 vmin~vmax 之间映射数值，同色即同值；行/列标准化会先按行或列重新缩放再上色。</translation>
    </message>
    <message>
        <source>Open Figure &gt; Stats Plot and click Heatmap</source>
        <translation>在「统计绘图」面板点「热力图」</translation>
    </message>
    <message>
        <source>Pick the X column and the Y column; both are category columns</source>
        <translation>选 X 轴列与 Y 轴列（两个类别列）</translation>
    </message>
    <message>
        <source>Tick the value column to aggregate a numeric column</source>
        <translation>勾「值列」选一列数值列参与聚合</translation>
    </message>
    <message>
        <source>Choose the aggregation function and the colour map</source>
        <translation>选聚合函数与色图（viridis / plasma …）</translation>
    </message>
    <message>
        <source>Set vmin and vmax to fix the colour range, or keep 0 for auto</source>
        <translation>设 vmin/vmax 固定色标范围，填 0 表示自动</translation>
    </message>
    <message>
        <source>Figure &gt; Stats Plot (Statistics Chart Guide). The two axis columns decide the matrix size; with no value column the cells are counts.</source>
        <translation>入口：绘图 › 统计绘图（「统计图表向导」）· 两个轴列决定矩阵大小；不选值列时按计数着色</translation>
    </message>
    <message>
        <source>Histplot</source>
        <translation>直方图</translation>
    </message>
    <message>
        <source>Answers where one numeric column's values pile up: it splits the value range into equal-width bins and draws how many rows fall into each bin, so peaks, skew and empty gaps in the distribution become visible at a glance.</source>
        <translation>回答「这一列数值都挤在哪些区间」：把取值范围切成等宽的分箱，统计每箱落入的行数并画成柱，峰值、偏斜和空缺一眼可见。</translation>
    </message>
    <message>
        <source>How to read it: bin width is one value interval, bar height is the count inside that bin (switch the Y-axis statistic to density/percent to change what height means), so tall bars mean data are dense there; the overlaid smooth curve is the kernel density estimate of the same column.</source>
        <translation>柱宽=一个分箱的取值区间，柱高=该箱内的行数（Y 轴统计量可换成密度/百分比，柱高含义随之改变）；柱高的区间说明数据密集，叠加的平滑曲线是同一列的核密度估计。</translation>
    </message>
    <message>
        <source>Open Figure &gt; Stats Plot and click Histplot</source>
        <translation>在「绘图 › 统计绘图」面板点「直方图」</translation>
    </message>
    <message>
        <source>Tick Hue to split rows into groups that share one set of bins</source>
        <translation>勾选「分组列」按类别拆分，各组共用一套分箱</translation>
    </message>
    <message>
        <source>Set the bin count or bin width, plus the Y-axis statistic</source>
        <translation>设置分箱数量或箱宽，以及 Y 轴统计量</translation>
    </message>
    <message>
        <source>Tick Overlay KDE curve to add a smooth density line</source>
        <translation>勾选「叠加 KDE 曲线」再加一条平滑密度线</translation>
    </message>
    <message>
        <source>Figure &gt; Stats Plot; confirm in the Statistics Chart Guide and the plot lands on the current chart. Needs at least one numeric column; grouping accepts a category column only.</source>
        <translation>入口：绘图 › 统计绘图，在「统计图表向导」里确认后画到当前图表 · 需要至少一列数值，分组列只认类别列</translation>
    </message>
    <message>
        <source>KDE 1D</source>
        <translation>一维核密度</translation>
    </message>
    <message>
        <source>Draws the smoothed probability density of one numeric column as a single curve, so the overall shape of the distribution - how many peaks, how long the tails - stays readable even when samples are few or noisy.</source>
        <translation>把一列数值的概率密度画成一条平滑曲线，即使样本不多或有噪声，也能看清分布的整体形状（有几个峰、尾巴有多长）。</translation>
    </message>
    <message>
        <source>How to read it: the curve height is a density, not a count, and the area under the curve totals 1, so compare shapes rather than heights between columns; a larger bandwidth gives a flatter, smoother curve, a smaller one exposes small bumps.</source>
        <translation>曲线高度是概率密度而不是计数，曲线下总面积为 1，所以不同列之间比形状而不是比高低；带宽越大曲线越平滑、峰越少，带宽越小越容易露出小凸起。</translation>
    </message>
    <message>
        <source>Open Figure &gt; Stats Plot and click KDE 1D</source>
        <translation>在「统计绘图」面板点「一维核密度」</translation>
    </message>
    <message>
        <source>Choose the bandwidth method (scott / silverman) or a custom value</source>
        <translation>选带宽方法（scott/silverman）或自定义带宽</translation>
    </message>
    <message>
        <source>Optionally fill the area under the curve, or integrate it</source>
        <translation>需要时勾「填充曲线下方面积」或「累积分布」</translation>
    </message>
    <message>
        <source>Figure &gt; Stats Plot (Statistics Chart Guide). Needs at least 2 valid numeric values; the Hue column is not split for this plot yet.</source>
        <translation>入口：绘图 › 统计绘图（「统计图表向导」）· 需要至少 2 个有效数值；分组列对本图暂不生效</translation>
    </message>
    <message>
        <source>KDE 2D</source>
        <translation>二维核密度</translation>
    </message>
    <message>
        <source>Shows the joint distribution of two numeric columns: instead of a cloud of dots it estimates a 2-D density surface, so you can see where the two variables concentrate together and whether the data has one centre or several.</source>
        <translation>回答「两列数值一起看时数据都聚在哪里」：用二维密度面代替散点云，能看出两个变量共同的高密度区域，也能看出数据只有一个中心还是多个中心。</translation>
    </message>
    <message>
        <source>How to read it: colour depth is the joint density (same colour = same density, warmer/darker = more rows there), and each contour ring encloses one density level, so the innermost ring is the tightest concentration; cells below the threshold are left unpainted.</source>
        <translation>颜色深浅=联合密度高低（同色即同密度，越暖越深表示那一带行越多）；每一圈等高线闭合出一条等密度边界，最内圈就是最集中的区域；低于密度阈值的格子不着色。</translation>
    </message>
    <message>
        <source>Open Figure &gt; Stats Plot and click KDE 2D</source>
        <translation>在「统计绘图」面板点「二维核密度」</translation>
    </message>
    <message>
        <source>Pick the X column and the Y column, both numeric</source>
        <translation>选 X 轴列与 Y 轴列（都要数值列）</translation>
    </message>
    <message>
        <source>Set bandwidth and grid size; a finer grid looks smoother</source>
        <translation>设带宽与网格分辨率，网格越细图像越平滑</translation>
    </message>
    <message>
        <source>Tick Fill contours to overlay contour rings</source>
        <translation>勾「填充等高线」叠加一圈圈等高线</translation>
    </message>
    <message>
        <source>Tune contour levels and the density threshold</source>
        <translation>调整等高线级数与密度阈值</translation>
    </message>
    <message>
        <source>Figure &gt; Stats Plot (Statistics Chart Guide). Needs two numeric columns with at least 2 valid rows; colours are mapped from density automatically.</source>
        <translation>入口：绘图 › 统计绘图（「统计图表向导」）· 需要两列数值且有效点不少于 2 个；颜色按密度自动映射</translation>
    </message>
    <message>
        <source>Regplot</source>
        <translation>回归图</translation>
    </message>
    <message>
        <source>Fits a trend to two numeric columns and draws it over the scatter: the line is the fitted relationship and the shaded band shows how uncertain that fit is along the X range.</source>
        <translation>回答「这两列之间是什么走势、这个走势有多可靠」：在散点之上拟合一条趋势线，并用阴影带标出拟合本身的不确定程度。</translation>
    </message>
    <message>
        <source>How to read it: each dot is one row, the solid line is the polynomial fit (order 1 is a straight line, higher orders curve), and the shaded band is the bootstrap confidence interval of the fit - at a given X the real trend lies inside the band at the chosen confidence.</source>
        <translation>每个点=一行数据，实线=多项式拟合（阶数 1 是直线，阶数越高越弯）；阴影带是 bootstrap 置信区间，同一 X 处真实走势以选定置信水平落在带内，两端变宽说明那里的拟合最不可靠。</translation>
    </message>
    <message>
        <source>Open Figure &gt; Stats Plot and click Regplot</source>
        <translation>在「统计绘图」面板点「回归图」</translation>
    </message>
    <message>
        <source>Pick the X column (independent) and the Y column (dependent)</source>
        <translation>选 X 轴（自变量）与 Y 轴（因变量）</translation>
    </message>
    <message>
        <source>Set the polynomial order: 1 draws a straight line</source>
        <translation>设「多项式阶数」，填 1 即画直线</translation>
    </message>
    <message>
        <source>Choose a confidence level (68/95/99) or None to hide the band</source>
        <translation>选置信区间（68/95/99），选「无」则不画带</translation>
    </message>
    <message>
        <source>Figure &gt; Stats Plot (Statistics Chart Guide). Needs two numeric columns with at least 2 valid points; the fitted line is drawn only over the X data range.</source>
        <translation>入口：绘图 › 统计绘图（「统计图表向导」）· 需要两列数值且有效点不少于 2 个；拟合线只画在 X 数据范围内</translation>
    </message>
    <message>
        <source>Scatter</source>
        <translation>散点图</translation>
    </message>
    <message>
        <source>Plots every row as one dot from two numeric columns, so the relationship between the two variables - trend, clusters, gaps, outliers - can be judged before any model is fitted.</source>
        <translation>把每一行画成一个点（X、Y 各取一列数值），在拟合任何模型之前，先看清两个变量之间有没有趋势、有没有分群或断层。</translation>
    </message>
    <message>
        <source>How to read it: each dot is one row of the source data with no aggregation, its horizontal position is the X value and the vertical position the Y value; grouping colours rows by a category column, and a cloud leaning up-right means both columns rise together.</source>
        <translation>每个点=源数据的一行（不做聚合），横向位置=X 列的值，纵向位置=Y 列的值；按分组列着色后同色点属于同一类别，点云向右上倾斜说明两列同增。</translation>
    </message>
    <message>
        <source>Open Figure &gt; Stats Plot and click Scatter</source>
        <translation>在「统计绘图」面板点「散点图」</translation>
    </message>
    <message>
        <source>Pick the X column and the Y column</source>
        <translation>选 X 轴列与 Y 轴列</translation>
    </message>
    <message>
        <source>Tick Hue to colour points by a category column</source>
        <translation>勾「分组列」按类别给点分色</translation>
    </message>
    <message>
        <source>Figure &gt; Stats Plot (Statistics Chart Guide). Needs two numeric columns; with many rows the dots overlap heavily, so sample the data first.</source>
        <translation>入口：绘图 › 统计绘图（「统计图表向导」）· 需要两列数值；行数很多时点会重叠，可先抽样</translation>
    </message>
    <message>
        <source>Format Cells</source>
        <translation>设置单元格格式</translation>
    </message>
    <message>
        <source>Choose how the selected column shows numbers and dates, without changing the stored values.</source>
        <translation>设置选中列的数值或日期显示格式（小数位、千分位、日期样式），只改显示、不改底层数值，计算和导出仍用原值。</translation>
    </message>
    <message>
        <source>Select the column to format</source>
        <translation>选中要设置格式的列</translation>
    </message>
    <message>
        <source>Click Format Cells and pick a format in the dialog</source>
        <translation>点击设置单元格格式，在对话框中选格式</translation>
    </message>
    <message>
        <source>Confirm and check the result in the table</source>
        <translation>确定后回表中查看显示效果</translation>
    </message>
    <message>
        <source>Table Operations &gt; Type &amp; Format · Display only; pick the default format to restore.</source>
        <translation>入口：表格操作 › 类型与格式 · 格式只影响显示，不影响计算与导出；选回默认格式即可恢复原样，随时可以再改。</translation>
    </message>
    <message>
        <source>Transpose</source>
        <translation>转置</translation>
    </message>
    <message>
        <source>Swap rows and columns: every row becomes a column and every column becomes a row, with the header row turning into the first column. By default a new transposed dataset is produced and the original table is kept.</source>
        <translation>把表格的行和列互换：原来的行变成列、列变成行，表头行会变成第一列；默认产出一张新的转置数据集，原表保持不动。</translation>
    </message>
    <message>
        <source>Review the table you are about to transpose</source>
        <translation>确认要转置的整表范围</translation>
    </message>
    <message>
        <source>In the dialog, pick new dataset or replace in place</source>
        <translation>在对话框里选择产出新表或就地替换</translation>
    </message>
    <message>
        <source>Preview the transposed table, then confirm</source>
        <translation>预览转置后的表格再点确定</translation>
    </message>
    <message>
        <source>Data Operations &gt; Data Transform · A new *_Transposed dataset is created by default, the original table is untouched; undo with Ctrl+Z</source>
        <translation>入口：数据操作 › 数据变换 · 默认生成 *_Transposed 新数据集，原表保持不变，Ctrl+Z 可撤销。</translation>
    </message>
    <message>
        <source>Unfreeze All Columns</source>
        <translation>取消全部冻结</translation>
    </message>
    <message>
        <source>Release every pinned column and let the table scroll as one piece again.</source>
        <translation>解除表格里所有的列冻结，之前钉住的列重新跟随横向滚动，改列顺序、调列宽会顺手很多。</translation>
    </message>
    <message>
        <source>Choose Unfreeze All Columns</source>
        <translation>选择取消全部冻结</translation>
    </message>
    <message>
        <source>Scroll and confirm the columns move together</source>
        <translation>滚动表格，确认所有列一起移动</translation>
    </message>
    <message>
        <source>Table Operations &gt; View &gt; Freeze Columns drop-down · Display only, the data is unchanged.</source>
        <translation>入口：表格操作 › 视图 › 冻结列下拉 · 只影响显示状态，不改变数据与列顺序；取消之后可以随时重新冻结。</translation>
    </message>
    <message>
        <source>Validation Rules</source>
        <translation>校验规则</translation>
    </message>
    <message>
        <source>Manage the data validation rules of the current table: range, allowed list, not empty, unique and regular expression. Each rule targets one column and can be switched on or off individually.</source>
        <translation>管理当前表的数据校验规则，支持区间、枚举、非空、唯一、正则五类；每条规则绑定一列，可以单独启用或停用，改完一次性生效。</translation>
    </message>
    <message>
        <source>Add a rule and pick its column</source>
        <translation>新增一条规则并选择目标列</translation>
    </message>
    <message>
        <source>Pick the rule type and fill in the parameters</source>
        <translation>选择规则类型并填写参数（留空表示不限）</translation>
    </message>
    <message>
        <source>Enable the rule and confirm to save</source>
        <translation>启用这条规则后点确定保存</translation>
    </message>
    <message>
        <source>Data Operations &gt; Data Validation · Rules only define checks and never edit data; the rule set is undoable with Ctrl+Z</source>
        <translation>入口：数据操作 › 数据校验 · 规则只定义检查、不改动表格数据，规则集的改动是一条命令，随时可以 Ctrl+Z 撤销。</translation>
    </message>
    <message>
        <source>Link</source>
        <translation>连线</translation>
    </message>
    <message>
        <source>Turn connection mode on or off: while it is on you can drag from one element's port to another, and the elements stay linked so data flows along the connection.</source>
        <translation>开关工作流里的连线模式：开启后可以从一个元件的连接点拖到另一个元件，拉出带方向的连线，两个元件因此建立联动关系，运行时数据沿连线流动。</translation>
    </message>
    <message>
        <source>Existing links are kept when the switch is off — only new drag-links are blocked, so you can edit layout safely.</source>
        <translation>关闭只禁止「新拉连线」，已有连线保留，方便先排布版面再继续连线。</translation>
    </message>
    <message>
        <source>Tick this button to enter link mode</source>
        <translation>勾选本按钮进入连线模式</translation>
    </message>
    <message>
        <source>Drag from one port to another element to draw the connection</source>
        <translation>从一个元件的连接点拖到另一个元件，拉出连线</translation>
    </message>
    <message>
        <source>Release to keep the link; untick to stop drawing links</source>
        <translation>松开即建立连线；取消勾选后不再响应连线拖拽</translation>
    </message>
    <message>
        <source>Workflow Edit &gt; Item · Link direction decides data flow; delete a link by selecting it and pressing Delete.</source>
        <translation>入口：工作流编辑 › 条目 · 连线方向决定数据流向；选中连线按 Delete 可删除。</translation>
    </message>
</context>
</TS>
