# 富 Tooltip（资源包：HTML + WebP）规范与落地流程

> **2026-12 方案调整**：Tooltip 内容改为**资源包**驱动——前端/美工维护 HTML 模板与 WebP 动画，翻译维护 `.ts`，代码只提供通用渲染器与 token 文案。**不再为每个 action 写绘图类。**
>
> **参考实现**：数据操作 › 数据变换 › 分列。资源目录 `src/DAGui/Common/ToolTip/resources/tooltips/actionSplitColumn/`；通用渲染器 [`DAToolTipHtmlToolTip.cpp`](../../../../src/DAGui/Common/ToolTip/DAToolTipHtmlToolTip.cpp)；文案目录 [`DAAppToolTipCatalog.cpp`](../../../../src/APP/DAAppToolTipCatalog.cpp)。

## 0. 效果

![分列富 Tooltip：HTML 文案 + WebP 动画槽](../../../assets/PIC/tooltip-split-column.gif)

*460×auto；动画槽 428×132；49 帧 / 1.6s。GIF 仅用于文档/评审，运行时是 `QMovie` 播放 WebP。*

## 1. 结论先行

| # | 结论 |
|---|------|
| 1 | 一条 Tooltip = 一个资源目录（`manifest.json` + `tooltip.html` + WebP）；**没有 per-action 类**。 |
| 2 | 文案走 `.ts`：catalog 里用 `tr()` 提供 token，HTML 模板只写 `{{summary}}` 等占位符。 |
| 3 | 动画用 `QMovie` 播 WebP，固定槽位；**不用 QWebEngine**，不用 GIF/APNG 作为运行时主格式。 |
| 4 | 资源按 `QAction::objectName` 约定查找；找不到就回退原生 Tooltip，无需注册表。 |
| 5 | 一次性播放、隐藏即停、懒加载；空闲时没有动画定时器。 |
| 6 | 前端拥有 HTML/WebP；翻译拥有 `.ts`；开发只加少量 `tr()` 字符串。 |

> **⚠️ Qt 的硬限制**
>
> Qt 富文本（`QTextDocument` / `QLabel` / `QTextBrowser`）**不会播放动态 WebP**，`<img src="anim.webp">` 只显示第一帧。因此本项目采用“HTML 文案 + 独立 WebP 动画槽”的组合；要真正的 `<img>`/CSS 动画只能上 QWebEngine，本项目不使用。

## 2. 格式选择

| 格式 | Qt 5.15 实测 | 体积（本示例） | 结论 |
|------|--------------|----------------|------|
| **动态 WebP** | `QMovie` 可播放 | 93 KB | **运行时主格式** |
| GIF | `QMovie` 可播放；256 色、1-bit 透明 | 338 KB | 仅作美工交付的中间格式 |
| APNG | `QMovie` 只当静态图（`frames=0`） | 151 KB | **不用** |
| Lottie | 需引入 rlottie/lottie-qt | JSON 小 | 有 AE 流程时的二期选项，暂不引入 |
| QWebEngine + HTML/CSS | 可播任意 Web | 进程/内存重 | 否决：Tooltip 不该是小浏览器 |

- 美工可以继续出 GIF 或 PNG 序列；构建/发布前转成 WebP。
- 运行时只加载 WebP；资源体积建议 ≤ 500 KB/条（2x）。
- 深浅主题各一份素材；没有 dark 素材时回退 light。

## 3. 资源包约定

### 3.1 目录

参考（不同模块或插件根据实际情况确定）：

```text
src/DAGui/Common/ToolTip/resources/tooltips/actionSplitColumn/
  manifest.json
  tooltip.html
  anim_light.webp
  anim_dark.webp
```

qrc 前缀 `/`，即运行时路径：

```text
:/tooltips/actionSplitColumn/manifest.json
:/tooltips/actionSplitColumn/tooltip.html
:/tooltips/actionSplitColumn/anim_light.webp
:/tooltips/actionSplitColumn/anim_dark.webp
```

**目录名必须等于 `QAction::objectName`**（如 `actionSplitColumn`）。管理器只检查 `manifest.json` 是否存在；存在即启用，不存在回退原生。插件可以在自己的 qrc 里放同结构资源，**无需改主程序代码**。

### 3.2 manifest

```json
{
  "version": 1,
  "animation": {
    "height": 132,
    "light": "anim_light.webp",
    "dark": "anim_dark.webp"
  }
}
```

`height` 是逻辑像素；动画宽度固定为内容区宽度（当前 428）。

### 3.3 HTML 模板

参考模板如下：

```html
<h2 style="margin:0 0 6px 0; font-size:15px; font-weight:bold; color:{{textColor}}; font-family:&quot;{{fontFamily}}&quot;;">{{title}}</h2>
<p style="margin:0; font-size:13px; color:{{textColor}}; font-family:&quot;{{fontFamily}}&quot;;">{{summary}}</p>
<!--ANIMATION-->
<ol style="margin:0 0 6px 0; font-size:13px; color:{{textColor}}; font-family:&quot;{{fontFamily}}&quot;;">
  <li style="margin:0 0 2px 0;">{{step1}}</li>
  <li style="margin:0 0 2px 0;">{{step2}}</li>
  <li style="margin:0;">{{step3}}</li>
</ol>
<p style="margin:0; font-size:11px; color:{{mutedColor}}; font-family:&quot;{{fontFamily}}&quot;;">{{footer}}</p>
```

- `<!--ANIMATION-->` 是固定动画槽的分割点；槽上/下各是一段 HTML。
- 模板里**只放结构和样式，不放具体文案**；文案由 `.ts` 注入。
- 支持 Qt 富文本子集：常用标签、列表、表格、粗体/斜体、内联样式；不支持 flex/grid/JS/外部字体。
- 主题/字体 token 由渲染器注入，前端不要写死颜色。

### 3.4 token 表

| token | 来源 | 说明 |
|-------|------|------|
| `{{title}}` | `.ts` | 动作标题 |
| `{{summary}}` | `.ts` | 一句话说明 |
| `{{step1}}` `{{step2}}` `{{step3}}` | `.ts` | 操作步骤 |
| `{{footer}}` | `.ts` | 入口/快捷键/注意事项 |
| `{{textColor}}` `{{mutedColor}}` | `DAToolTipStyle` | 正文/次要文字颜色 |
| `{{accentColor}}` | `DAToolTipStyle` | 强调色（可选） |
| `{{fontFamily}}` | 应用字体 | 已做中文别名回退 |

新增 token 需要开发在 catalog/loader 里加一行；**不需要改渲染器架构**。

## 4. 文案规范（`.ts`）

### 4.1 分工

| 角色 | 负责 |
|------|------|
| 前端 | `tooltip.html` 结构/排版、`<!--ANIMATION-->` 上下的内容组织 |
| 美工 | `anim_light.webp` / `anim_dark.webp` |
| 翻译 | `src/i18n/da_zh_CN.ts` / `da_en_US.ts`（Linguist 流程） |
| 开发 | catalog 里一小段 `tr()` token（**没有类**） |

### 4.2 写作规则

| 字段 | 规则 | 建议中文字符数量 | 建议英文字符数量 |
|------|------|----------|----------|
| `title` | 与 Ribbon/菜单动作文本一致，不加标点 | 12 字 | 30 字符 |
| `summary` | 一句话说明“做什么 + 结果”；不重复标题 | 40~200 字 | 100~450 字符 |
| `steps` | 2~6 步，动词开头；只写用户动作 | 每步 10~30 字 | 每步 24~70 字符 |
| `footer` | 入口、快捷键、一个注意事项 | 60~120 字 | 120~240 字符 |

**好例子（分列）**：标题「分列」；一句话「把表格某列按分隔符、正则或固定宽度拆成多列，原列保留。」；步骤「选中一列 → 选择拆分方式 → 预览并确认」；页脚「入口：数据操作 > 数据变换（或表体右键） · Ctrl+Z 可撤销」。

### 4.3 `.ts` 约定

- 源码只写英文源文本 + `//cn:` 注释；中文进 `da_zh_CN.ts`。
- HTML 里的 token 不要包含 HTML 标签；翻译值按纯文本转义，格式由模板控制。
- 采用脚本流程（§8.4）时，`src/APP/DAAppToolTipCatalog.cpp` 与 `da_zh_CN.ts` 里
  `DA::DAAppToolTipCatalog` context 由 `scripts/tooltip_assets/gen_catalog.py` 生成，
  文案写在 `scripts/tooltip_assets/texts/<family>.py`（每条 token 给英文 + 中文），**不要手改生成物**。
- 走手工路径新增 token 时，需**手工**在 ts 对应 context（如 `DA::DAAppToolTipCatalog`）加条目；
  不要为了两条文案全树跑 lupdate。
- 缺翻译时 Qt 回退英文源文本；资源包本身不存文案。

### 4.4 多语言与素材

- 文案统一 `.ts`；**素材里最好不要有文字（可显示一些中性的示例文字）**，否则中英文要各出一套，绕过 `.ts`。
- 如果某张示意图必须有文字（如表格表头），两个选择：
  - 推荐：动画做成无文字示意（色块/列/箭头），文字交给 HTML + `.ts`；
  - 退而求其次：按语言出多套 WebP（`anim_light_zh.webp` 等），在 manifest 声明；这是资源维护点，需在评审中明确。
- 同一份 HTML 默认中英文共用；英文明显更长时，可增加 `tooltip.en_US.html` **只改布局**，文案仍走 token/`.ts`。

## 5. 视觉规范

| 元素 | 规格 |
|------|------|
| 面板宽度 | 460 逻辑像素 |
| 内边距 | 左右 16，上 13，下 11 |
| 面板圆角 | 7px；无阴影/渐变 |
| 标题 | 15px 加粗，`{{textColor}}` |
| 正文 | 13px，行高约 20 |
| 步骤 | `<ol>`，13px；步骤文字由 `.ts` 提供 |
| 页脚 | 11px，`{{mutedColor}}` |
| 动画槽 | 建议为：428×132（由 manifest 的 `height` 决定），具体情况具体调整 |
| 动画槽间距 | 上下各 14px |

- 颜色只从 [DESIGN.md](../../../../DESIGN.md) 官方色板取；深色主题由 `DAToolTipStyle::fromPalette` 推导。
- 字体跟随应用字体（`QApplication::font()`），不引入新字体族。
- 高 DPI：文案由 Qt 绘制，清晰；WebP 至少出 2x；3x/4x 会略糊，这是位图素材的固有代价。

## 6. 动画规范

### 6.1 素材规格

| 项 | 值 |
|----|----|
| 格式 | WebP |
| 逻辑尺寸 | 建议为：428×132（或按 manifest 的高度），具体情况具体调整 |
| 素材倍率 | 2x（856×264，根据逻辑尺寸确定） |
| 帧率 | 24–30fps |
| 时长 | ≤ 2s |
| 体积 | ≤ 500KB/条（2x） |
| 循环 | 一次性；素材即使带 loop，渲染器也会在第一轮结束停住 |
| 背景 | 透明或与 Tooltip 内容区一致的浅色底；不要带页面边框/阴影 |
| 文字 | 不烘焙；必须带文字时按语言出多套 |

### 6.2 运行时行为

- `QMovie` 加载当前主题素材；`start()` 后按素材帧率播放。
- 渲染器统计帧数，满一轮后 `stop()` 并定位到最后一帧；**不循环**。
- Tooltip 隐藏（`hideEvent`）立即 `stop()`；再次悬停从头播放。
- 关闭动画（设置或 `DA_TOOLTIP_ANIMATION=0`）时直接显示最后一帧。
- 素材缺失/加载失败：隐藏动画槽，文本仍完整显示。

### 6.3 为什么不用 GIF 作为主格式

- GIF 只有 256 色和 1-bit 透明，深色主题/渐变边缘容易发脏；
- 同一段素材 GIF 338KB、WebP 93KB；
- WebP 支持 Alpha 与更好的压缩；Qt 5.15 的 `QMovie` 已支持动态 WebP（本项目实测）。

## 7. 性能预算

| 指标 | 预算 | 说明 |
|------|------|------|
| 首次显示（读资源 + HTML 排版） | ≤ 5 ms | qrc 读取 + QTextDocument 排版 |
| 动画 | 素材帧率（≤30fps） | 小画布，`QMovie` GUI 线程解码 |
| 空闲 CPU | 0% | 隐藏即 `QMovie::stop()`；无轮询/无逐帧 QPainter |
| 常驻内存 | 单实例 + 当前帧 | `QMovie::CacheNone`；不预载全部素材 |
| 资源加载 | 按需 | 悬停命中才读；内容/贴图缓存按语言与主题失效 |

## 8. 代码结构与接入

| 文件 | 职责 |
|------|------|
| `DAToolTipResource.h/.cpp` | 资源包查找、manifest 解析、token 替换 |
| `DAToolTipHtmlToolTip.h/.cpp` | 通用渲染器：QTextDocument 上/下段 + QMovie 固定槽 |
| `DAToolTipManager.h/.cpp` | 全局 ToolTip 事件、ID 解析、资源/旧内容路由、缓存 |
| `DAToolTipStyle.h/.cpp` | 主题色/字体 token |
| `DAAppToolTipCatalog.h/.cpp` | **只注册 `.ts` token**（每个 action 一小段，不是类） |
| `resources/tooltips/<id>/...` | HTML/manifest/WebP 资源包 |

### 8.1 查找与回退

```text
悬停控件 → QAction objectName（或 daToolTipId 属性）
  → :/tooltips/<id>/manifest.json 存在？
      ├─ 是：catalog 有该 id 的 token → 资源渲染器显示
      └─ 否：旧 registerContent → 原生 Tooltip
```

- 资源存在但缺 token/资源损坏：回退旧内容/原生，并记录 warning。
- 插件只需在自己的 qrc 放 `:/tooltips/<actionId>/...`，并在 `initialize()` 里 `registerTexts`；主程序无需改动。

### 8.2 新增一条资源型 Tooltip（3 步）

1. **复制资源目录**：`resources/tooltips/<actionObjectName>/`，填 `manifest.json`、`tooltip.html`、WebP。
2. **加 ts token**：在 `DAAppToolTipCatalog.cpp` 加一小段：
   ```cpp
   manager.registerTexts(QString::fromUtf8(UiNames::Action::SplitColumn), [] {
       DAToolTipTextMap texts;
       texts.insert("title",   tr("Split Column"));
       texts.insert("summary", tr("Split one column ..."));
       texts.insert("step1",   tr("Select one column"));
       texts.insert("step2",   tr("Choose a split mode"));
       texts.insert("step3",   tr("Preview and confirm"));
       texts.insert("footer",  tr("Data Operations > Data Transform · Undo with Ctrl+Z"));
       return texts;
   });
   ```
3. **加翻译**：手工在 `src/i18n/da_zh_CN.ts` 的 `DA::DAAppToolTipCatalog` context 加条目；构建后确认 `.qm` 重新生成。

无需注册资源、无需写类、无需改 Ribbon/菜单代码。

### 8.3 预览

- 真机：导入数据后悬停动作（推荐走真实路径）。
- 开发预览：`DAWorkBench.exe --tooltip-preview actionSplitColumn`；`--tooltip-shot out.png` 可抓取 Tooltip 窗口（开发用）。
- 资源校验：建议随 B1 加一个脚本/测试，检查每个资源包的 manifest、HTML、WebP、`locales` token 是否齐全。

### 8.4 批量落地：`scripts/tooltip_assets`（本项目实际采用）

单个 Tooltip 手工放资源 + 手抄 `.ts` 在数量上来后必然漂移（一条有 5~8 个 token，
全项目上百条）。因此本项目的素材与文案改由脚本生成，**资源包仍是普通文件（照常提交）**，
只是不再手工维护：

| 位置 | 作用 |
|------|------|
| `scripts/tooltip_assets/canvas.py` | 绘制库：Canvas 原语 + 官方色板语义色 + 动画时间曲线 + 表格/图表/工作流组合图元 |
| `scripts/tooltip_assets/scenes/<family>.py` | 每个功能域的动画场景（`SCENES = {scene 名: draw(c, t)}`，`t ∈ [0,1]`） |
| `scripts/tooltip_assets/texts/<family>.py` | 每个动作的 token 文案（英文源 + 中文），`TEXTS = {action id: 条目}` |
| `scripts/tooltip_assets/build_assets.py` | 渲染 WebP、生成 `manifest.json`/`tooltip.html`、重写 `tooltips.qrc`、预览、完整性校验 |
| `scripts/tooltip_assets/gen_catalog.py` | 生成 `src/APP/DAAppToolTipCatalog.cpp` 并同步 `da_zh_CN.ts` 的 catalog context |

```powershell
python scripts/tooltip_assets/build_assets.py --family table    # 生成某功能域的素材
python scripts/tooltip_assets/build_assets.py --qrc             # 重写 tooltips.qrc（增删资源包后必跑）
python scripts/tooltip_assets/build_assets.py --check           # 完整性校验（token/资源/体积/scene）
python scripts/tooltip_assets/build_assets.py --preview actionInsertRow out.png   # 24 帧拼图（浅色+深色）
python scripts/tooltip_assets/gen_catalog.py                    # 生成 C++ 文案 + 同步 .ts
```

约定与取舍：

- **文案单一来源**是 `texts/*.py`：`DAAppToolTipCatalog.cpp` 与该 `.ts` context 由脚本生成，
  **不要手改**这两处（下次生成会覆盖）。生成出的代码就是普通的 `tr("English") //cn:中文`，
  lupdate/lrelease 流程完全不变。
- **动画单一来源**是 `scenes/*.py`：素材仍是 2x WebP（无文字），由 Pillow 绘制并在生成时压到
  与动画槽一致的卡片底上（体积约为透明底的 1/3），改一版重跑脚本即可，不需要美工返工。
- 新增一条 Tooltip = 加 texts 条目 + 加 scene + 跑两条命令；新增功能域时在 `texts/`、`scenes/`
  各建一个模块（脚本自动发现，`_` 前缀跳过）。
- 详细用法与画图约定见 [scripts/tooltip_assets/README.md](../../../../scripts/tooltip_assets/README.md)。
- 手工路径（§8.2）仍然有效：直接用外部美术素材（WebP）时不必走脚本。

## 9. 全量补全流程

### 9.1 分级

| 层级 | 适用 | 实现 |
|------|------|------|
| T0 | 语义自明的简单命令 | 保留原生 `setToolTip` |
| T1 | 需要 2~3 句解释/步骤 | 资源包 HTML，无动画 |
| T2 | 需要看布局/前后对比 | 资源包 HTML + 静态 WebP |
| T3 | 过程是关键（分列/合并/转置/宽转长） | 资源包 HTML + WebP 动画 |

**动画不是默认**；只有静态图说不清“怎么变”时才用 T3。

### 9.2 批次

| 批次 | 范围 | 预计 |
|------|------|------|
| B1 | 数据操作（分列/合并/分组/转置/宽转长/计算列/填充/校验） | ~20 |
| B2 | 表格样式（条件格式/边框/行高/冻结/隐藏列） | ~20 |
| B3 | 图表（添加图元/坐标轴/图例/统计图） | ~40 |
| B4 | 工作流（节点/连接/运行/参数） | ~30 |
| B5 | 智能体/设置/工程 | ~20 |

### 9.3 每条验收

- [ ] 悬停 0.7s 内出现；移开立即消失；点击/滚轮/Esc/切窗口收起。
- [ ] 浅色/深色主题可读；素材有对应主题或回退正确。
- [ ] 100% / 125% / 150% / 200% 缩放下文案不裁切、动画不糊。
- [ ] 主屏/副屏、顶部/底部/右侧边缘完整显示。
- [ ] 动画只播一次；结束后停止重绘；关闭动画显示终态。
- [ ] 文案无错别字、术语与对话框一致；中英文完整显示。
- [ ] 未注册动作仍显示原生 Tooltip（没有被全局吞掉）。
- [ ] 资源缺失/损坏时回退正常，不崩溃、不空白。

## 10. 测试与质量门

| 测试 | 断言 |
|------|------|
| 资源完整性 | 每个 `manifest.json` 有 HTML、主题 WebP；HTML 的 token 在 catalog 中均有定义 |
| 文案完整性 | `title`/`summary` 非空；`steps ≤ 3`；`.ts` 无 unfinished |
| 渲染冒烟 | 资源型 Tooltip 可显示；动画槽尺寸 = manifest；无裁切 |
| 动画 | 一次播放后停止；关闭动画显示最后一帧 |
| 空闲 | 隐藏后 `QMovie` 不处于 Running；无新增定时器 |

## 11. 反模式（禁止）

- ❌ 为每个 action 写一个 `DASplitColumnDiagram` 之类的绘图类。
- ❌ 在 HTML 里直接写中英文句子（文案必须 `.ts` token）。
- ❌ 在 WebP 里烘焙文字（除非按语言出多套并在 manifest 声明）。
- ❌ 在 `QTextDocument` 里期待 `<img src="anim.webp">` 自动播放。
- ❌ 用 QWebEngine 做 Tooltip。
- ❌ 用 GIF/APNG 作为运行时主格式；APNG Qt5 不支持动画。
- ❌ 动画循环、隐藏后继续解码、为每条 Tooltip 预载全部素材。
- ❌ 硬编码主题颜色；必须走 `{{textColor}}` 等 token。
- ❌ 把长帮助文档塞进 Tooltip；超过 2 行说明 + 3 步请写帮助页。

## 12. 附录：分列参考实现

### 12.1 资源

```text
src/DAGui/Common/ToolTip/resources/tooltips/actionSplitColumn/
  manifest.json          # animation.height=132, light/dark 文件
  tooltip.html           # 标题/摘要 + <!--ANIMATION--> + 步骤/页脚
  anim_light.webp        # 428×132，24 帧，2x，无文字
  anim_dark.webp
```

### 12.2 文案

| token | 中文 |
|-------|------|
| title | 分列 |
| summary | 按分隔符、正则或固定宽度拆成多列，原列保留。 |
| step1/2/3 | 选中一列 / 选择拆分方式 / 预览并确认 |
| footer | 入口：数据操作 > 数据变换（或表体右键） · Ctrl+Z 可撤销 |

### 12.3 现状说明

- 该素材现已由 `scripts/tooltip_assets`（见 §8.4）生成，源码在
  `scenes/data.py` 的 `data_split_column` 与 `texts/data.py` 的 `actionSplitColumn`：
  2x、无文字、浅/深两套，改一版重跑脚本即可。
- 早期手工样例会烘焙中文表头、且只有 1x，已不再使用；新素材统一无文字，文案全部走 `.ts`。
- 旧的 `DASplitColumnDiagram` 类已删除；代码绘制路径仅保留为特殊数据驱动场景的扩展点，不再作为常规方案。

### 12.4 新增一条 T3 的检查清单

- [ ] 先做静态终态图，再叠动画；
- [ ] WebP 无文字（或按语言齐全）；
- [ ] 时长 ≤2s、≤500KB、2x；
- [ ] `manifest.json` 的 height 与素材一致；
- [ ] HTML 模板只用 token，不写文案；
- [ ] `.ts` 条目已加；
- [ ] 真机浅色/深色/高 DPI 验收。