# 富 Tooltip（图文与动画）规范与落地流程

> **面向**：需要给 Ribbon 动作、菜单项、表格/图表控件补 Tooltip 的开发者与 AI Agent。
>
> **目标**：让专业操作在 3 秒内被理解；同时保证空闲零开销、动画不拖慢界面。
>
> **参考实现**：数据操作 › 数据变换 › 分列。代码见 [`DAAppToolTipCatalog.cpp`](../../../../src/APP/DAAppToolTipCatalog.cpp)、[`DATableToolTipDiagrams.h`](../../../../src/DAGui/Table/ToolTip/DATableToolTipDiagrams.h)。

## 0. 效果

![分列富 Tooltip：源列高亮 → 逗号切分线 → 结果列连续展开 → 原列保留](../../../assets/PIC/tooltip-split-column.gif)

*460×267；49 帧 / 1.6s / 30fps。GIF 仅用于文档与评审，运行时是 QPainter 程序化绘制。*

## 1. 结论先行

| # | 结论 |
|---|------|
| 1 | **原生 QToolTip 只能承载静态富文本**；图文混排 + 动画 + 精确排版必须自定义弹出层。 |
| 2 | 本项目采用 **QWidget 弹出层 + QPainter 程序化示意图 + 30fps 时间轴**；运行时**不用** GIF/APNG/QWebEngine/Qt Quick。 |
| 3 | 内容按 `QAction::objectName` 注册，**不逐个改按钮**；未注册的动作自动回退原生 Tooltip。 |
| 4 | 动画只用于「状态变化 / 空间关系」；**一次性播放**，不循环；静态示意图是默认形态。 |
| 5 | 性能预算：只重绘 428×132 的示意图区域；Tooltip 隐藏即停；空闲时没有定时器、没有轮询。 |

## 2. 能力边界与方案选择

### 2.1 原生 QToolTip 的边界

Qt 的 `QToolTip` 适合一句话说明，支持有限的富文本，但：

- 没有时间轴，无法播放动画；
- 无法精确控制尺寸、间距、图片与文字的混排；
- 样式受平台/主题限制，深色主题下外观不可控；
- 内容区不可交互（这对 Tooltip 是优点，但也意味着不能做“看完再点”的引导）。

因此 **保留原生 Tooltip 作为兜底与无障碍文本**，只在注册了富内容时拦截并替换。

### 2.2 动画载体对比

| 方案 | 表现力 | 性能 / 体积 | 高 DPI | 主题 / 国际化 | 结论 |
|------|--------|-------------|--------|---------------|------|
| 预渲染 GIF / APNG | 高（设计工具自由） | 固定像素，需多套 DPI；解码与内存随尺寸上升；文案烘焙进图片 | 差 | 差（改字/换语言要重出图） | 只用于**文档演示**，不进运行时 |
| **QPainter + 时间轴** | 中高（矢量图形、文字、过渡足够） | 极小；无图片资源；每帧只画几十个图元 | 好（逻辑坐标 + DPR 缓存） | 好（颜色取主题，文案由内容层注入） | **采用** |
| QWebEngine + CSS/SVG 动画 | 最高 | 需要独立 WebEngine 进程与上百 MB 运行时；初始化慢 | 好 | 好 | 否决（Tooltip 场景过重） |
| Qt Quick / QQuickWidget | 高 | 额外场景图与运行时；与现有 Widgets 体系割裂 | 好 | 好 | 否决（收益不抵成本） |
| SVG SMIL 动画 | 中 | QtSvg 是静态渲染器，不执行 SMIL | — | — | 不可行 |

### 2.3 可借鉴的成熟设计

- **Office Screen Tips**：短描述 + 操作路径 + 示意图/动画，渐进披露；复杂操作才配图，简单命令保持一行。
- **VS Code Hover**：延迟显示、内容按需构建、支持 Markdown/HTML 与图片；内容与触发点解耦，便于统一治理。
- **KDE `KToolTipWidget`**：无边框自定义 Tooltip，可承载任意 Widget，不抢焦点，离开即隐藏。
- **Qt Creator**：大量命令仍用一句话 Tooltip，只有需要解释流程的地方才升级为富内容。

对本项目的直接启示：**不是所有 Tooltip 都要图文并茂**；按复杂度分级，把动画留给真正需要“看见变化”的动作。

## 3. 分级模型（先分级，再动手）

| 层级 | 适用场景 | 实现方式 | 建议占比 |
|------|----------|----------|----------|
| **T0 原生一句话** | 语义自明的命令（保存、复制、删除、缩放） | 保留 `setToolTip()` | ~50% |
| **T1 富文本** | 需要 2~3 句解释、操作步骤或前置条件 | `DAToolTipContent`，无示意图 | ~25% |
| **T2 静态示意图** | 需要看到布局/前后对比/选区变化 | `DAToolTipDiagram`，`durationMs() == 0` | ~20% |
| **T3 动画示意图** | 动作本身是“变换”，静态图说不清过程 | `DAToolTipDiagram`，时间轴一次性播放 | ≤ 5%（全项目建议 ≤ 8 个） |

### 3.1 决策树

```text
这个动作用户看名字就知道结果吗？
├─ 是 → T0（保持原生）
└─ 否 → 需要解释“改成什么样”还是“怎么操作”？
   ├─ 只需文字/步骤 → T1
   └─ 需要看到表格/图表的形态变化
      ├─ 静态前后对比足够 → T2
      └─ 过程本身是关键（分列、合并、转置、宽转长、条件格式…） → T3
```

**不要**为了“看起来高级”把 T0 升级成 T3；动画越多，维护成本和视觉噪音越大。

## 4. 内容规范（写什么）

### 4.1 内容模型

```cpp
struct DAToolTipContent {
    QString title;        // 标题：与动作文本完全一致
    QString summary;      // 一句话：做什么、结果是什么
    QStringList steps;    // 2~3 步操作路径
    QString footer;       // 入口 / 快捷键 / 一个注意事项
    QIcon icon;           // 动作图标
    std::shared_ptr<DAToolTipDiagram> diagram;  // 可选
};
```

四个信息块按固定顺序出现：**标题 → 一句话 → 示意图 → 步骤 → 页脚**。没有内容的块留空，不占位。

### 4.2 写作规则

| 字段 | 规则 | 中文上限 | 英文上限 |
|------|------|----------|----------|
| `title` | 与 Ribbon/菜单动作文本一致，不加标点、不加省略号 | 12 字 | 30 字符 |
| `summary` | 一句话说明“做什么 + 结果”；不重复标题；不讲实现 | 40 字（1~2 行） | 100 字符 |
| `steps` | 2~3 步，每步以动词开头；只写用户动作，不写内部逻辑 | 每步 10 字 | 每步 24 字符 |
| `footer` | 入口路径、快捷键、一个注意事项；最多一个“·”分隔的补充 | 60 字 | 120 字符 |

**好例子（分列）**

- 标题：`分列`
- 一句话：`按分隔符、正则或固定宽度拆成多列，原列保留。`
- 步骤：`选中一列` → `选择拆分方式` → `预览并确认`
- 页脚：`入口：数据操作 > 数据变换（或表体右键） · Ctrl+Z 可撤销`

**反例与修正**

| 反例 | 问题 | 修正 |
|------|------|------|
| `该功能使用 pandas 的 str.split 实现` | 讲实现，不是用户结果 | `按分隔符把一列拆成多列` |
| `点击这里打开分列对话框` | “点击这里”没有信息量 | `选中一列后打开分列对话框` |
| 一段 120 字的说明 | Tooltip 不是文档 | 压到 2 行；详情放帮助文档 |
| 步骤写 6 步 | 阅读负担 | 合并为 3 步，或降级为帮助页 |

### 4.3 术语与 i18n

- 使用与对话框、菜单一致的术语（“分隔符”“溢出策略”“结果列名”）。
- 源码中**禁止硬编码中文 UI 文本**：一律 `tr("English") //cn:中文`，翻译写进 `src/i18n/da_zh_CN.ts`。
- 示意图中的文字也要走 `tr()`，但**不要**在示意图类里写死文案：通过 `Data` 结构注入（见 §5.3），保证换语言/换示例数据不用改图。
- 新增字符串后**不要**对整棵源码树跑 `lupdate`；手工把条目加到对应 context（如 `DA::DAAppToolTipCatalog`）。

> **⚠️ 示例数据**
>
> 示意图里的示例值（如“浙江,杭州,西湖”）也要翻译：中文界面展示中文示例，英文界面展示英文示例。它们属于内容层，不属于示意图层。

## 5. 视觉规范（长什么样）

### 5.1 面板尺寸与排版

| 元素 | 规格 |
|------|------|
| 面板宽度 | 460 逻辑像素（固定） |
| 内边距 | 左右 16，上 13，下 11 |
| 标题行 | 高 22；图标 20×20；标题 10.5pt 加粗 |
| 一句话 | 9pt，行高约 17，最多 2 行 |
| 示意图 | 428×132（宽随内容区，高由 `sizeHint()` 决定） |
| 步骤行 | 高 22；序号圆 18；步骤文字 8.5pt；可折成两行 |
| 页脚 | 高 15；8.5pt；上方 1px 分隔线 |
| 面板圆角 | 7px；示意图底板圆角 5px |
| 阴影 | **无**（DESIGN.md：扁平化，禁用阴影/渐变） |

### 5.2 配色（只从官方色板取色）

浅色主题直接使用 [DESIGN.md](../../../../DESIGN.md) §2 色板；深色主题从 `QPalette` 推导，不引入新的固定色值。

| 用途 | 浅色 | 深色 |
|------|------|------|
| 面板底 / 边框 | `#FFFFFF` / `#B2B2B2` | 调色板 Window 提亮 / 提亮边框 |
| 标题 / 正文 | `#5D6D7E` | 调色板 Text |
| 次要文字 | `#727272` | Text 70% 透明度 |
| 强调（主操作/切分线） | `#5280C1` | `#6E9BD8` |
| 浅蓝底（源列/序号） | `#BDCDE8` | `#5280C1` 半透明 |
| 成功（结果/保留） | `#669E8B` | `#7FB6A4` |
| 危险/错误 | `#CE6043` | `#E1866B` |

规则：

- 绿色只表达“成功/保留”，不要用它做普通强调；
- 红色只表达“危险/错误”，不要用红色画分隔符（本实现用主蓝）；
- 图表系列色（紫/青蓝）不要用于 Tooltip 的通用元素。

### 5.3 示意图规范

- 画布 428×132，四周留白；表格最多 **3 行 ×（1 源列 + 3 结果列）**。
- 表头 21px，数据行 21px；单元格左右 padding 8；结果列宽 62；源列宽 168。
- 字体比正文小一号（约 7.8pt）；表头加粗。
- 统一用「浅蓝源列 + 主蓝结果列 + 绿色结果徽标」表达“源 → 结果”。
- 超过 3 个结果列时**不要**继续画：用徽标写“结果 N 列”，或改用静态的总览图。
- 文案/示例数据通过结构体注入：

```cpp
struct DASplitColumnDiagramData {
    QString sourceCaption;       // 源列：地区
    QString sourceHeaderName;    // 地区
    QString delimiterHint;       // 按「,」拆分
    QString resultHint;          // 结果 %1 列
    QString keepHint;            // 原列保留
    QStringList resultHeaders;   // 省/市/区
    QStringList sampleRows;      // 浙江,杭州,西湖 ...
};
```

### 5.4 主题与 DPI

- 颜色从 `DAToolTipStyle::fromPalette(QApplication::palette())` 取；切换主题时重排版并重建静态缓存。
- 静态层按 `devicePixelRatioF()` 缓存；125% / 150% / 200% 下文字必须清晰（不允许位图放大）。
- 多屏：按 `QGuiApplication::screenAt(cursor)` 选择屏幕，贴边时左右/上下翻转，始终留 8px 安全边距。

## 6. 动画规范（什么时候动、怎么动）

### 6.1 原则

1. **一次性**：显示后播放一次，结束停在最终态；不循环、不自动重播。
2. **只动示意图**：标题、正文、步骤、页脚在静态层，不参与逐帧重绘。
3. **过程可见**：动画必须让“从什么变成什么”更清楚；纯装饰性的位移/闪烁不做。
4. **可关闭**：动画关闭（设置或 `DA_TOOLTIP_ANIMATION=0`）时直接显示最终态。
5. **不抢焦点**：Tooltip 窗口 `WA_ShowWithoutActivating` + `WA_TransparentForMouseEvents`。

### 6.2 时间轴模板（以分列为例，总时长 1600ms）

| 阶段 | 归一化进度 | 内容 | 缓动 |
|------|-----------|------|------|
| 淡入 | 0.00–0.10 | 表格整体出现 | smoothstep |
| 源列高亮 | 0.06–0.16 | 源列描边 | smoothstep |
| 切分线 | 0.14–0.24 | 逗号位置出现虚线，提示“按此切分” | smoothstep |
| 结果列展开 | 0.36–0.78 | 结果列连续向右生长（每列跟随前一列当前宽度） | smoothstep + 每列 40ms 错峰 |
| 文字淡入 | 0.48–0.84 | 结果列文字随列宽足够后淡入 | smoothstep |
| 结果徽标 | 0.70–0.86 | 顶部“✓ 结果 N 列” | smoothstep |
| 保留说明 | 0.74–0.90 | 底部“✓ 原列保留” | smoothstep |

### 6.3 实现约定

- 用 `qreal progress ∈ [0,1]` 驱动 `paint()`；阶段内部用 `smoothStep(edge0, edge1, p)`，不要在 `paint()` 里起定时器。
- 用 `QTimer` 33ms（30fps）驱动，`QElapsedTimer` 计时；到 1.0 立即 `stop()`，并绘制最终帧。
- 每帧只 `update(diagramRect)`，不要 `update()` 整个 Tooltip。
- `paint()` 内避免 O(N) 计算与内存分配；示例数据在构造时解析/缓存，字体度量按需计算。
- 动画期间不要读取磁盘、不要加载图片、不要访问 Python。

### 6.4 录制演示 GIF（只用于文档/评审）

运行时不需要 GIF；但评审和文档需要动图。推荐做法：

1. 用离屏渲染接口 `DARichToolTip::renderPreview(content, progress)` 按 30fps 导出 49 帧 PNG；
2. 用 Pillow 合成 GIF（33ms/帧，末帧停留 900ms）；
3. GIF 只进 `docs/assets/` 或 PR 说明，不进 `qrc`。

```python
from PIL import Image
frames = [Image.open(f"frames/frame_{i:03d}.png").convert("RGBA") for i in range(49)]
bg = Image.new("RGBA", frames[0].size, (247, 249, 252, 255))
composited = []
for frame in frames:
    canvas = bg.copy()
    canvas.alpha_composite(frame)
    composited.append(canvas.convert("P", palette=Image.ADAPTIVE, colors=256))
composited[0].save("tooltip_split_column.gif", save_all=True,
                   append_images=composited[1:], duration=[33] * 48 + [900],
                   loop=0, disposal=2, optimize=True)
```

## 7. 性能预算与实测口径

| 指标 | 预算 | 说明 |
|------|------|------|
| 首次显示（构建内容 + 排版 + 静态缓存） | ≤ 5 ms | 内容构造器只拼字符串/对象；不做 IO |
| 单帧绘制（示意图区域） | ≤ 1 ms | 428×132，几十个图元 |
| 动画帧率 | 30 fps | 33ms 定时器；到终点立即停 |
| 空闲 CPU | 0% | 隐藏时无定时器；无轮询 |
| 常驻内存 | 单实例 + 单份缓存 | 1x 约 0.5 MB；2x 约 2 MB |
| 内容缓存 | 每 ID 一份 | 语言/主题变化时整体失效 |

**测量方法**：

- 空闲：`QTimer::activeCount()` 无增长；隐藏后 `frameTimer->isActive() == false`。
- 绘制：在 `paintAll()` 外包 `QElapsedTimer`（仅 Debug/分析构建），统计 49 帧平均耗时。
- 内存：`QPixmap::sizeInBytes()` 与 `QWidget` 数量；确认没有为每个动作创建窗口。

## 8. 代码结构与接入方式

### 8.1 分层

| 层 | 位置 | 职责 |
|----|------|------|
| 内容模型 | `src/DAGui/Common/ToolTip/DAToolTipContent.h` | `DAToolTipContent` / `DAToolTipDiagram` 抽象 |
| 视觉 | `src/DAGui/Common/ToolTip/DAToolTipStyle.h` | 浅色/深色配色 |
| 弹出层 | `src/DAGui/Common/ToolTip/DARichToolTip.*` | 排版、静态缓存、动画、定位、DPI |
| 分发 | `src/DAGui/Common/ToolTip/DAToolTipManager.*` | 全局 `ToolTip` 事件、ID 解析、内容缓存 |
| 业务示意图 | `src/DAGui/Table/ToolTip/DATableToolTipDiagrams.*` | 分列示意图（可扩展 merge/transpose） |
| 内容目录 | `src/APP/DAAppToolTipCatalog.*` | 按 action objectName 注册所有内置内容 |

> **⚠️ 关于放置层级**
>
> `DARichToolTip` / `DAToolTipManager` 只依赖 Qt，按“通用控件优先”原则更适合下沉到 `src/3rdparty/DAWidgets`。本轮为了不动共享的预编译第三方库，先放在 DAGui；后续迁移时只需移动 4 个类 + 更新 include，接口不变。迁移步骤见 §12。

### 8.2 ID 解析顺序

```text
QToolButton::defaultAction()->objectName()
  → QAction 动态属性 daToolTipId
  → 悬停控件动态属性 daToolTipId
  → 父控件动态属性 daToolTipId
  → 未命中：交回 Qt 原生 Tooltip
```

- `QMenu`：用 `QMenu::actionAt(globalPos)` 解析当前高亮项；局部创建的菜单动作没有 objectName 时，用 `setProperty("daToolTipId", "...")`。
- 插件动作：用 `DAActionsInterface::createAction()` 创建时天然带 objectName，可直接在插件里注册内容（接口待补，见 §12）。

### 8.3 注册一条内容（T1/T2/T3 通用）

```cpp
// src/APP/DAAppToolTipCatalog.cpp
manager.registerContent(QString::fromUtf8(UiNames::Action::SplitColumn), [] {
    DAToolTipContent c;
    c.title   = tr("Split Column");                       // cn:分列
    c.summary = tr("Split one column into several ...");  // cn:按分隔符…拆成多列
    c.steps   = { tr("Select one column"), tr("Choose a split mode"), tr("Preview and confirm") };
    c.footer  = tr("Data Operations > Data Transform · Undo with Ctrl+Z");
    c.icon    = QIcon(QStringLiteral(":/DAGui/icon/split-column.svg"));

    // T2/T3：挂示意图（T1 省略这一行）
    c.diagram = std::make_shared<DASplitColumnDiagram>(makeSplitData());
    return c;
});
```

- 构造器在**首次命中**时调用并缓存；语言变化自动清缓存。
- 构造器内不做 IO、不访问耗时数据、不创建 Widget。
- 一个动作只注册一次；ID 与 `UiNames::Action::*` 常量一致。

### 8.4 安装

在 UI 构建完成后安装一次（当前在 `DAAppUI::createUi()` 末尾）：

```cpp
DAAppToolTipCatalog::install();   // 注册内容 + manager.install()
```

`install()` 内部只安装一个全局事件过滤器；未注册 ID 的 ToolTip 事件原样放行。

### 8.5 预览与截图

- **开发时**：运行程序，悬停动作即可；`DAAppToolTipCatalog` 的构造器是唯一内容来源。
- **程序内置预览**：`DAWorkBench.exe --tooltip-preview actionSplitColumn [--tooltip-shot out.png]`（开发用，不进入正式发布说明）。
- **无鼠标预览**（自动化/截图）：调用 `DAToolTipManager::instance().preview(id, anchorWidget)`；或像参考实现一样用 `QHelpEvent(QEvent::ToolTip, ...)` 触发真实分发路径。
- **文档动图**：见 §6.4 的离屏渲染 + Pillow。

## 9. 全量补全流程（Batch Rollout）

> 目标：把「补全所有 Tooltip」拆成可并行、可验收的批次，而不是一次性改 179 处。

### 9.1 第 0 步：盘点与分级清单

1. 从 `DAActionsInterface::actions()` 导出全部动作（objectName + 文本 + 所属 Ribbon 页/面板）。
2. 输出 CSV/表格，字段建议：

   `actionId | 所在页/面板 | 动作文本 | 分级(T0-T3) | 是否已注册 | 示意图场景 | 中文文案 | 英文文案 | 状态`

3. 先标 T0（保持原生）与 T1/T2/T3；只把 T1+ 纳入本轮工作量。
4. 建议把清单放进 issue/看板；完成一条勾一条。

### 9.2 第 1 步：写内容（T1 优先）

- 用 §4.2 的模板写 4 个字段；
- 先写中文，再写英文源文本（英文源文本进 `tr()`，中文进 `.ts`）；
- 同组动作保持句式一致（如“数据变换”组统一用“把 X 变成 Y”）。

### 9.3 第 2 步：选示意图（T2/T3）

优先复用已有场景，不要为每个动作画新图：

| 场景 | 适用动作 | 复用方式 |
|------|----------|----------|
| 单列 → 多列 | 分列 | `DASplitColumnDiagram`（已实现） |
| 多列 → 单列 | 合并列 | 反向时间轴，复用同一套表格图元 |
| 宽表 ↔ 长表 | 转置、宽转长 | 行列互换/展开收拢 |
| 选区 + 结果 | 计算列、分组聚合 | 高亮选区 → 结果表 |
| 对话框预览 | 校验、条件格式 | 静态截图式小图（代码画） |

新增场景的门槛：至少 2 个动作可复用，或该动作是高频核心功能；否则先用 T1。

### 9.4 第 3 步：注册 + 翻译

1. 在 `DAAppToolTipCatalog.cpp` 增加注册块（按 Ribbon 页分组，注释标动作名/需求号）；
2. 手工在 `src/i18n/da_zh_CN.ts` 增加 `DA::DAAppToolTipCatalog` 条目；
3. 右键菜单等局部动作：设置 `daToolTipId` 动态属性（值必须与动作 objectName 一致）；
4. 构建后确认 `.qm` 重新生成（`build/bin/translations/da_zh_CN.qm` 时间戳更新）。

### 9.5 第 4 步：验收（每条都过）

- [ ] 悬停 0.7s 内出现；移开立即消失；点击/滚轮/Esc/切换窗口会收起。
- [ ] 浅色、深色主题下都可读；无刺眼白块、无低对比文字。
- [ ] 100% / 125% / 150% / 200% 缩放下文字不糊、不裁切。
- [ ] 主屏/副屏、屏幕顶部/底部/右侧边缘都能完整显示（自动翻转/夹取）。
- [ ] 关闭动画时直接显示最终态；动画结束后不再重绘（CPU 回落）。
- [ ] 文案无错别字、术语与对话框一致；英文/中文都能完整显示（不依赖固定宽度）。
- [ ] 未注册的动作仍然显示原生 Tooltip（没有被全局吞掉）。
- [ ] 不与 `QAction::setToolTip` 的原生提示同时出现（事件被正确拦截）。

### 9.6 第 5 步：提交

- 一个批次一个提交：`feat(ui): 补全数据变换组富 Tooltip`；
- 同步更新 `changelog.md`「未发布」；
- 更新覆盖清单状态；
- 运行相关测试套件（表格域改动跑 `test.ps1 -Suite table`）。

### 9.7 建议批次

| 批次 | 范围 | 预计动作数 | 说明 |
|------|------|-----------|------|
| B1 | 数据操作（分列/合并/分组/转置/宽转长/计算列/填充/校验） | ~20 | 最高频、最需要图示 |
| B2 | 表格样式（条件格式/边框/行高/冻结/隐藏列） | ~20 | 多为 T1/T2 |
| B3 | 图表（添加图元/坐标轴/图例/统计图） | ~40 | 以 T1 为主，少量 T2 |
| B4 | 工作流（节点/连接/运行/参数） | ~30 | T1 + 节点参数面板的字段级提示 |
| B5 | 智能体/设置/工程 | ~20 | T0/T1 为主 |

## 10. 测试与质量门

### 10.1 自动化（建议随 B1 落地）

| 测试 | 断言 |
|------|------|
| 内容完整性 | 每个已注册 ID 的 `title`/`summary` 非空；`steps ≤ 3`；无重复 ID |
| 渲染冒烟 | `renderPreview(content, 1.0)` 非空、尺寸在 460×400 内；四角透明、中心不透明 |
| 动画终态 | `renderPreview(content, 1.0)` 与关闭动画时的画面一致 |
| 空闲 | Tooltip 隐藏时 `frameTimer` 不活跃；无新增 `QTimer` |
| i18n | 源码无中文 UI 字面量；`.ts` 无 unfinished 条目 |

### 10.2 手工回归矩阵

| 维度 | 取值 |
|------|------|
| 主题 | 浅色 / 深色（SARibbon 主题切换） |
| DPI | 100% / 125% / 150% / 200% |
| 屏幕 | 主屏 / 副屏；顶部 Ribbon / 屏幕底部菜单 |
| 状态 | 动作可用 / 禁用（禁用态是否仍能触发，见 §12） |
| 交互 | 快速划过 / 停留阅读 / 悬停中点击 / 滚轮 / Esc / 切窗口 |
| 语言 | 中文 / 英文 |

## 11. 反模式（禁止）

- ❌ 用 `QWebEngineView` 或 `QQuickWidget` 做 Tooltip。
- ❌ 运行时加载 GIF/APNG/大图；每帧读磁盘。
- ❌ 为每个动作创建一个常驻 QWidget；Tooltip 必须是单实例复用。
- ❌ 动画循环播放、闪烁、无限重播。
- ❌ 在 Tooltip 里放按钮/输入框/可点击链接（需要交互请用帮助面板）。
- ❌ 在 `paint()` 里做 O(N) 计算、查数据库、调 Python。
- ❌ 硬编码颜色/中文；绕过 `DAToolTipStyle` 与 `.ts`。
- ❌ 把长文档塞进 Tooltip；超过 2 行说明 + 3 步就该写帮助页。
- ❌ 只给 Ribbon 按钮加，不管菜单/表头/图表设置里的同义入口（同一 ID 复用）。

## 12. 已知边界与后续项

| 项 | 现状 | 后续 |
|----|------|------|
| 禁用态动作 | 依赖 Qt 是否向禁用控件派发 `ToolTip` 事件；未验证前按“可能不显示”处理 | 如需覆盖，在 Ribbon 面板上装 hover 监听，按 `QApplication::widgetAt()` 解析 |
| 菜单 Tooltip | `QMenu` 默认不显示工具提示；表体右键菜单的分列已用 `daToolTipId` 接入 | 其他菜单按需 `setToolTipsVisible(true)`，并给局部 QAction 设 `daToolTipId` |
| 插件动作 | 内容目录目前只覆盖内置动作 | 在 `DAInterface` 增加 Tooltip 内容注册接口，插件 `initialize()` 时注册 |
| 通用控件下沉 | 暂放 DAGui，避免本轮改动共享的预编译 DAWidgets | 按 DAWidgets 变更流程迁移 4 个类；接口不变，只改 include |
| 无障碍 | 保留原生 `setToolTip` 文本；富内容不替代它 | 为关键动作补 `accessibleDescription`；键盘用户走帮助/F1 |
| 动画偏好 | 支持 `DA_TOOLTIP_ANIMATION=0` | 设置页增加“界面动画”开关，与系统“减少动态效果”对齐 |

## 13. 附录：分列参考实现

### 13.1 文件

| 文件 | 作用 |
|------|------|
| `src/DAGui/Common/ToolTip/DAToolTipContent.h` | 内容模型 + 示意图基类 |
| `src/DAGui/Common/ToolTip/DAToolTipStyle.h/.cpp` | 浅色/深色配色 |
| `src/DAGui/Common/ToolTip/DARichToolTip.h/.cpp` | 弹出层、排版、缓存、动画、定位 |
| `src/DAGui/Common/ToolTip/DAToolTipManager.h/.cpp` | 全局分发、ID 解析、缓存 |
| `src/DAGui/Table/ToolTip/DATableToolTipDiagrams.h/.cpp` | 分列示意图 + 时间轴 |
| `src/APP/DAAppToolTipCatalog.h/.cpp` | 分列内容注册（tr + 示例数据） |
| `src/APP/DAAppUI.cpp` | `createUi()` 末尾安装 |
| `src/DAGui/Table/Views/DADataTableView.cpp` | 右键菜单项复用同一内容 ID |
| `src/i18n/da_zh_CN.ts` | `DA::DAAppToolTipCatalog` 翻译条目 |

### 13.2 内容

| 字段 | 值 |
|------|-----|
| 标题 | 分列 |
| 一句话 | 按分隔符、正则或固定宽度拆成多列，原列保留。 |
| 步骤 | 选中一列 → 选择拆分方式 → 预览并确认 |
| 页脚 | 入口：数据操作 > 数据变换（或表体右键） · Ctrl+Z 可撤销 |
| 示意图 | 3 行示例数据；源列高亮 → 逗号切分线 → 3 个结果列连续展开 → “✓ 结果 3 列” + “✓ 原列保留” |

### 13.3 验收记录

- 真机（Windows / Qt 5.15 / 100%）：悬停 Ribbon「分列」与表体右键「分列...」均显示富 Tooltip；移开即隐藏。
- 渲染：最终帧 460×267；示意图 428×132；动画 49 帧 / 1600ms / 30fps。
- 主题：浅色/深色切换后重绘，颜色取调色板。
- 动画关闭：直接显示最终态。
- 空闲：Tooltip 隐藏后无定时器运行。

### 13.4 新增一条 T3 的检查清单

- [ ] 先有 T2 静态终态图，再叠动画（终态是“唯一事实”）；
- [ ] 时间轴分段表写进类注释；
- [ ] 每段有明确的 `smoothStep` 区间，不依赖魔法数字散落；
- [ ] 动画结束停表；`durationMs()` 返回真实时长；
- [ ] 关闭动画时 `progress = 1.0`；
- [ ] 提供 `renderPreview` 出图，附在 PR 说明里。