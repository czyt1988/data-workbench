# 富 Tooltip 素材构建（scripts/tooltip_assets）

本目录是**富 Tooltip 的素材与文案源**：用 Python/Pillow 画出动画场景，一键生成
`src/DAGui/Common/ToolTip/resources/tooltips/<actionObjectName>/` 下的
`manifest.json` + `tooltip.html` + `anim_light.webp` + `anim_dark.webp`，并同步
`src/APP/DAAppToolTipCatalog.cpp`（tr() 文案）与 `src/i18n/da_zh_CN.ts`（中文翻译）。

规范见 [docs/zh/dev-guide/ui/rich-tooltip.md](../../../docs/zh/dev-guide/ui/rich-tooltip.md)。

## 目录

```text
scripts/tooltip_assets/
  canvas.py          绘制库：Canvas 原语 + 主题色 + 动画时间曲线 + 表格/图表/工作流等组合图元
  build_assets.py    渲染 WebP / 生成 manifest+HTML / 重写 tooltips.qrc / 预览拼图 / 完整性校验
  gen_catalog.py     生成 DAAppToolTipCatalog.cpp 并同步 da_zh_CN.ts
  scenes/<family>.py 每个 family 的动画场景（SCENES = {scene 名: draw(c, t)}）
  texts/<family>.py  每个 family 的文案（TEXTS = {action id: 条目}）
```

family 目前有：`table`（表格操作）、`data`（数据操作）、`figure`（添加绘图）、
`stats`（统计绘图）、`chart`（绘图操作/图表编辑上下文）、`workflow`（工作流编辑上下文）、
`export`（数据页导出）。

## 一条 Tooltip = 两条数据

**文案**（`texts/<family>.py`）

```python
"actionInsertRow": {
    "family": "表格操作",        # 生成到 .cpp 的分组注释
    "layout": "steps",           # steps（步骤）/ note（多一段强调说明）/ plain（无动画）
    "scene": "table_insert_row", # 场景名；None = 不生成动画
    "height": 132,               # 动画槽逻辑高度（默认 132）
    "comment": "表格操作 › 行与列：插入行",   # .cpp 里的一行中文说明
    # "literal_id": True,        # 动作是插件创建的、主程序没有 UiNames 常量时使用
    "tokens": {
        "title":   ("Insert Row", "插入行"),          # 英文源文本 + 中文翻译
        "summary": ("…", "…"),
        "step1":   ("…", "…"),
        "footer":  ("…", "…"),
    },
},
```

token 顺序固定：`title`、`summary`、`note`（可选）、`step1..step6`、`footer`。
每个 token 必须同时给英文与中文（中文进 .ts，英文是 tr() 源文本）。

**动画**（`scenes/<family>.py`）

```python
def insert_row(c: cv.Canvas, t: float):
    # t ∈ [0, 1]；28 帧、约 1.2s
    ...
SCENES = {"table_insert_row": insert_row}
```

## 常用命令（在工作树根目录执行）

```powershell
# 生成某个 family 的资源包（不动别的 family）
python scripts/tooltip_assets/build_assets.py --family table

# 只生成指定 action
python scripts/tooltip_assets/build_assets.py --only actionInsertRow actionRemoveRow

# 全量生成 + 重写 tooltips.qrc（新增/删除资源包后必须跑）
python scripts/tooltip_assets/build_assets.py --qrc

# 完整性校验：token 齐全、资源包存在、动画体积、scene 是否存在
python scripts/tooltip_assets/build_assets.py --check

# 预览：把 28 帧 + 深色版拼成一张 PNG（上半浅色、下半深色）
python scripts/tooltip_assets/build_assets.py --preview actionInsertRow build/tooltip_preview/x.png
python scripts/tooltip_assets/build_assets.py --preview table_insert_row build/tooltip_preview/x.png   # 也可直接给 scene 名

# 生成 C++ 文案注册 + 同步中文翻译（改过 texts/ 之后必须跑）
python scripts/tooltip_assets/gen_catalog.py
```

真机核对：构建后运行

```powershell
build\bin\Release\DAWorkBench.exe --tooltip-preview actionInsertRow
build\bin\Release\DAWorkBench.exe --tooltip-preview actionInsertRow --tooltip-shot out.png
```

## 画图约定（务必遵守）

- **逻辑坐标 428×132**（`height` 可调），输出 2x；场景画在透明底上，**生成时压到卡片底**：
  `render_frames()` 会把每帧合成到不透明、圆角与动画槽一致的卡片色上
  （浅色 `#F3F6FB` / 深色 `#404750`），WebP 的 alpha 平面因此几乎全不透明，体积约降到 1/3。
  场景本身照常画透明底，不需要自己铺背景。
- **禁止在素材里烘焙文字**（中英文都不行）：文案由 HTML + `.ts` 提供。
  数字、符号可以少量使用；要表达「哪一列/哪一行」请用色块、箭头、角标。
- 颜色只取官方色板：用 `c.theme.accent / success / danger / warn / neutral / soft / series[i]`，
  不要硬编码 hex（深色主题由 `Theme(True)` 自动换色）。
- 动画只播一次（渲染器播完停最后一帧），所以**最后一帧必须是完整的终态**。
- 帧数/时长由 `build_assets.py` 的 `FRAMES` / `FRAME_MS` 统一控制（当前 24 帧 × 48ms ≈ 1.15s）。
- 单包（浅+深两套）体积 ≤ 500KB，正常应 ≤ 120KB。
- 先「选中/高亮」→ 再「变形/生长」→ 最后「终态高亮」，不要一帧到位。
- 场景里 `c.line(...)`（Canvas 方法）与 `cv.line(c, ...)`（模块函数）等价，别写成 `cv.line(...)` 漏掉 `c`。

## 新增一条 Tooltip（4 步）

1. 在对应的 `texts/<family>.py` 里加条目（token 英文 + 中文）。
2. 在 `scenes/<family>.py` 里加场景函数，并在 `SCENES` 里登记。
3. `python scripts/tooltip_assets/build_assets.py --qrc`（生成资源包 + 更新 qrc）。
4. `python scripts/tooltip_assets/gen_catalog.py`（生成 .cpp + 同步 .ts）。

新增 family 时，在 `texts/`、`scenes/` 各建一个模块即可，脚本自动发现（跳过 `_` 前缀）。

## 为什么文案要生成 .cpp / .ts

一条富 Tooltip 有 5~8 个 token，全项目上百条；手写 C++ 再手抄 `.ts` 必然漂移。
`texts/*.py` 是唯一来源，`gen_catalog.py` 同时产出：

- `DAAppToolTipCatalog.cpp`：普通的 `tr("English") //cn:中文` 注册代码（lupdate/lrelease 流程不变）；
- `da_zh_CN.ts` 的 `DA::DAAppToolTipCatalog` context：中文翻译（同源文本只产生一条）。

因此**不要手工改** `src/APP/DAAppToolTipCatalog.cpp` 和该 context —— 改了会在下次生成时被覆盖。