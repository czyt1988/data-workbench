# -*- coding: utf-8 -*-
"""生成富 Tooltip 素材（HTML 模板 + manifest + WebP 动画）。

用法（在本工作树根目录执行）::

    python scripts/tooltip_assets/build_assets.py                 # 全量生成
    python scripts/tooltip_assets/build_assets.py --only actionInsertRow
    python scripts/tooltip_assets/build_assets.py --family table   # 按 family 生成
    python scripts/tooltip_assets/build_assets.py --check          # 只做完整性校验
    python scripts/tooltip_assets/build_assets.py --qrc            # 重写 tooltips.qrc
    python scripts/tooltip_assets/build_assets.py --qrc-only       # 只重写 qrc
    python scripts/tooltip_assets/build_assets.py --preview actionInsertRow out.png

数据来源：
- ``texts/<family>.py`` 里的 ``TEXTS``：每个动作的 token 文案（英文 + 中文）
- ``scenes/<family>.py`` 里的 ``SCENES``：每个动作的动画绘制函数

生成到 ``src/DAGui/Common/ToolTip/resources/tooltips/<actionObjectName>/``：
manifest.json / tooltip.html / anim_light.webp / anim_dark.webp

约定（见 docs/zh/dev-guide/ui/rich-tooltip.md）：
- 目录名 = QAction::objectName；运行时按此查资源包
- 文案不进 HTML/WebP，只在 texts 里（.ts 由 gen_catalog.py 同步）
- 动画只播一次；素材透明底、无文字
"""

from __future__ import annotations

import argparse
import importlib
import json
import os
import pkgutil
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

import canvas as cv  # noqa: E402
from PIL import Image  # noqa: E402

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
RES_ROOT = os.path.join(
    ROOT, "src", "DAGui", "Common", "ToolTip", "resources", "tooltips"
)
QRC_PATH = os.path.join(
    ROOT, "src", "DAGui", "Common", "ToolTip", "resources", "tooltips.qrc"
)
CPP_PATH = os.path.join(ROOT, "src", "APP", "DAAppToolTipCatalog.cpp")

DEFAULT_HEIGHT = 132
FRAMES = 24
FRAME_MS = 48
MAX_BYTES = 500 * 1024

TOKEN_ORDER = ["title", "summary", "note", "footer"]


# ---------------------------------------------------------------- 注册表收集


def load_registry(sub_pkg: str, var_name: str, family: str | None = None):
    """导入 texts/ 或 scenes/ 下的全部模块，合并其中的 TEXTS/SCENES 字典。"""
    merged = {}
    owner = {}
    package_dir = os.path.join(HERE, sub_pkg)
    for info in pkgutil.iter_modules([package_dir]):
        if info.name.startswith("_"):
            continue
        if family and info.name != family:
            continue
        mod = importlib.import_module(f"{sub_pkg}.{info.name}")
        data = getattr(mod, var_name, None)
        if not data:
            continue
        for key, value in data.items():
            if key in merged:
                raise SystemExit(
                    f"[build_assets] duplicate id '{key}' in {sub_pkg}.{info.name} "
                    f"(already defined in {owner.get(key)})"
                )
            merged[key] = value
            owner[key] = f"{sub_pkg}.{info.name}"
    return merged


# ---------------------------------------------------------------- HTML 模板

_STYLE = {
    "h2": 'margin:0 0 6px 0; font-size:15px; font-weight:bold; color:{{textColor}};'
    ' font-family:&quot;{{fontFamily}}&quot;;',
    "p": 'margin:0; font-size:13px; color:{{textColor}}; font-family:&quot;{{fontFamily}}&quot;;',
    "ol": 'margin:0 0 6px 0; font-size:13px; color:{{textColor}}; font-family:&quot;{{fontFamily}}&quot;;',
    "li": "margin:0 0 2px 0;",
    "li_last": "margin:0;",
    "hint": 'margin:6px 0 0 0; font-size:12px; color:{{accentColor}};'
    ' font-family:&quot;{{fontFamily}}&quot;;',
    "footer": 'margin:0; font-size:11px; color:{{mutedColor}}; font-family:&quot;{{fontFamily}}&quot;;',
}


def _steps_tokens(tokens: dict) -> list[str]:
    return [f"step{i}" for i in range(1, 7) if f"step{i}" in tokens]


def _steps_html(tokens: dict) -> list[str]:
    steps = _steps_tokens(tokens)
    if not steps:
        return []
    items = []
    for idx, key in enumerate(steps):
        style = _STYLE["li_last"] if idx == len(steps) - 1 else _STYLE["li"]
        items.append(f'  <li style="{style}">{{{{{key}}}}}</li>')
    return [f'<ol style="{_STYLE["ol"]}">'] + items + ["</ol>"]


def build_html(tokens: dict, layout: str) -> str:
    """按 layout 生成 HTML 模板（只含结构 + token，不含任何文案）。"""
    if layout not in ("steps", "note", "plain"):
        raise SystemExit(f"[build_assets] unknown layout '{layout}'")
    parts = [
        f'<h2 style="{_STYLE["h2"]}">{{{{title}}}}</h2>',
        f'<p style="{_STYLE["p"]}">{{{{summary}}}}</p>',
    ]
    if layout in ("steps", "note"):
        parts.append("<!--ANIMATION-->")
    parts.extend(_steps_html(tokens))
    if layout == "note" and "note" in tokens:
        parts.append(f'<p style="{_STYLE["hint"]}">{{{{note}}}}</p>')
    parts.append(f'<p style="{_STYLE["footer"]}">{{{{footer}}}}</p>')
    return "\n".join(parts) + "\n"


# ---------------------------------------------------------------- 生成


def render_asset(action_id: str, entry: dict, scenes: dict) -> dict:
    """渲染一个资源的 WebP，返回统计信息。"""
    tokens = entry["tokens"]
    layout = entry.get("layout", "steps")
    height = int(entry.get("height", DEFAULT_HEIGHT))
    scene_name = entry.get("scene")
    out_dir = os.path.join(RES_ROOT, action_id)
    os.makedirs(out_dir, exist_ok=True)

    info = {"id": action_id, "bytes": 0, "frames": 0, "height": height}

    if scene_name:
        draw_fn = scenes.get(scene_name)
        if draw_fn is None:
            raise SystemExit(f"[build_assets] {action_id}: scene '{scene_name}' not found")
        for theme_name, theme in (("light", cv.Theme(False)), ("dark", cv.Theme(True))):
            frames = cv.render_frames(draw_fn, theme, FRAMES, height=height)
            path = os.path.join(out_dir, f"anim_{theme_name}.webp")
            cv.save_webp(frames, path, duration_ms=FRAME_MS)
            info["bytes"] += os.path.getsize(path)
        info["frames"] = FRAMES
        manifest = {
            "version": 1,
            "animation": {
                "height": height,
                "light": "anim_light.webp",
                "dark": "anim_dark.webp",
            },
        }
    else:
        for name in ("anim_light.webp", "anim_dark.webp"):
            stale = os.path.join(out_dir, name)
            if os.path.exists(stale):
                os.remove(stale)
        manifest = {"version": 1}

    with open(os.path.join(out_dir, "manifest.json"), "w", encoding="utf-8", newline="\n") as f:
        json.dump(manifest, f, ensure_ascii=False, indent=4)
        f.write("\n")

    with open(os.path.join(out_dir, "tooltip.html"), "w", encoding="utf-8", newline="\n") as f:
        f.write(build_html(tokens, layout))
    return info


# ---------------------------------------------------------------- qrc


def write_qrc():
    ids = sorted(
        d
        for d in os.listdir(RES_ROOT)
        if os.path.isdir(os.path.join(RES_ROOT, d))
    )
    lines = ["<RCC>", '    <qresource prefix="/">']
    for aid in ids:
        folder = os.path.join(RES_ROOT, aid)
        files = sorted(os.listdir(folder))
        for name in ("manifest.json", "tooltip.html"):
            if name not in files:
                raise SystemExit(f"[build_assets] {aid}: missing {name}")
        lines.append(f"        <file>tooltips/{aid}/manifest.json</file>")
        lines.append(f"        <file>tooltips/{aid}/tooltip.html</file>")
        for name in ("anim_light.webp", "anim_dark.webp"):
            if name in files:
                lines.append(f"        <file>tooltips/{aid}/{name}</file>")
    lines.append("    </qresource>")
    lines.append("</RCC>")
    with open(QRC_PATH, "w", encoding="utf-8", newline="\n") as f:
        f.write("\n".join(lines) + "\n")
    return len(ids)


# ---------------------------------------------------------------- 校验


def check(all_texts: dict, scenes: dict) -> int:
    problems = []
    total_bytes = 0
    animated = 0
    theme_tokens = {"textColor", "mutedColor", "accentColor", "fontFamily"}
    placeholder_re = re.compile(r"\{\{(\w+)\}\}")
    for aid, entry in sorted(all_texts.items()):
        tokens = entry.get("tokens", {})
        for key in ("title", "summary", "footer"):
            if key not in tokens:
                problems.append(f"{aid}: missing token '{key}'")
        if "title" not in tokens or "summary" not in tokens:
            continue
        steps = [k for k in tokens if k.startswith("step")]
        if len(steps) > 6:
            problems.append(f"{aid}: too many steps ({len(steps)})")
        if len(steps) < 2:
            problems.append(f"{aid}: needs at least 2 steps")
        for key, value in tokens.items():
            if not isinstance(value, tuple) or len(value) != 2:
                problems.append(f"{aid}: token '{key}' must be (english, chinese)")
                continue
            if len(value[0].strip()) < 2:
                problems.append(f"{aid}: token '{key}' has empty english text")
            if len(value[1].strip()) < 2:
                problems.append(f"{aid}: token '{key}' has empty chinese text")
        scene_name = entry.get("scene")
        if scene_name and scene_name not in scenes:
            problems.append(f"{aid}: scene '{scene_name}' not found")
        folder = os.path.join(RES_ROOT, aid)
        if not os.path.isdir(folder):
            problems.append(f"{aid}: resource folder missing (run build_assets.py)")
            continue
        for name in ("manifest.json", "tooltip.html"):
            if not os.path.exists(os.path.join(folder, name)):
                problems.append(f"{aid}: missing {name}")
        html_path = os.path.join(folder, "tooltip.html")
        if os.path.exists(html_path):
            with open(html_path, encoding="utf-8") as f:
                html = f.read()
            used = {m.group(1) for m in placeholder_re.finditer(html)}
            unknown = used - set(tokens) - theme_tokens
            if unknown:
                problems.append(f"{aid}: html uses undefined token(s): {sorted(unknown)}")
            unused = set(tokens) - used
            if unused:
                problems.append(f"{aid}: token(s) not used by template: {sorted(unused)}")
        manifest_path = os.path.join(folder, "manifest.json")
        if os.path.exists(manifest_path):
            with open(manifest_path, encoding="utf-8") as f:
                manifest = json.load(f)
            slot = manifest.get("animation") or {}
            if scene_name and not slot:
                problems.append(f"{aid}: has scene but manifest has no animation slot")
            if not scene_name and slot:
                problems.append(f"{aid}: no scene but manifest declares an animation")
            if slot and int(slot.get("height", 0)) != int(entry.get("height", DEFAULT_HEIGHT)):
                problems.append(f"{aid}: manifest height != texts height")
        size = 0
        for name in ("anim_light.webp", "anim_dark.webp"):
            path = os.path.join(folder, name)
            if os.path.exists(path):
                size += os.path.getsize(path)
                if size > MAX_BYTES:
                    problems.append(f"{aid}: animation > {MAX_BYTES // 1024}KB")
        if scene_name:
            animated += 1
        total_bytes += size
    print(
        f"[check] tooltips={len(all_texts)} animated={animated} "
        f"total_animation={total_bytes / 1024:.0f}KB"
    )
    # qrc 覆盖：资源目录必须都在 tooltips.qrc 里，否则运行时找不到资源包
    if os.path.exists(QRC_PATH):
        with open(QRC_PATH, encoding="utf-8") as f:
            qrc_text = f.read()
        missing_in_qrc = [d for d in sorted(all_texts) if f"tooltips/{d}/manifest.json" not in qrc_text]
        if missing_in_qrc:
            problems.append(
                "not in tooltips.qrc (run --qrc): " + ", ".join(missing_in_qrc[:8])
                + (" ..." if len(missing_in_qrc) > 8 else "")
            )
    # 0 字节素材：并发重建时可能出现，不能打进 qrc
    for root, _dirs, files in os.walk(RES_ROOT):
        for name in files:
            path = os.path.join(root, name)
            if os.path.getsize(path) == 0:
                problems.append(f"empty file: {os.path.relpath(path, RES_ROOT)}")
    # 资源目录与文案表要一一对应（有资源没文案 = 弹不出来；有文案没资源 = 白占目录）
    if os.path.isdir(RES_ROOT):
        dirs = {d for d in os.listdir(RES_ROOT) if os.path.isdir(os.path.join(RES_ROOT, d))}
        only_dir = sorted(dirs - set(all_texts))
        only_text = sorted(set(all_texts) - dirs)
        if only_dir:
            problems.append("resource dir without texts entry: " + ", ".join(only_dir[:8]))
        if only_text:
            problems.append("texts entry without resource dir: " + ", ".join(only_text[:8]))
    # 生成的 catalog 要与文案表同步（忘记跑 gen_catalog.py 时会漏文案）
    if os.path.exists(CPP_PATH):
        with open(CPP_PATH, encoding="utf-8") as f:
            registered = f.read().count("manager.registerTexts(")
        if registered != len(all_texts):
            problems.append(
                f"DAAppToolTipCatalog.cpp registers {registered} tooltips but texts define "
                f"{len(all_texts)} (run gen_catalog.py)"
            )
    if problems:
        print("[check] problems:")
        for p in problems:
            print("  -", p)
        return 1
    print("[check] OK")
    return 0


# ---------------------------------------------------------------- 预览（PNG 拼图）


def preview(target: str, out_path: str, all_texts: dict, scenes: dict, height: int | None = None):
    """导出预览拼图（4 列），target 可以是 action id 或 scene 名。"""
    if target in all_texts and all_texts[target].get("scene"):
        entry = all_texts[target]
        scene_name = entry["scene"]
        height = int(entry.get("height", DEFAULT_HEIGHT)) if height is None else height
    else:
        scene_name = target
        height = height or DEFAULT_HEIGHT
    if scene_name not in scenes:
        raise SystemExit(f"[preview] unknown action id or scene '{target}'")
    frames = cv.render_frames(scenes[scene_name], cv.Theme(False), FRAMES, height=height)
    dark = cv.render_frames(scenes[scene_name], cv.Theme(True), FRAMES, height=height)
    # 拼成 4 列缩略图（上：浅色，下：深色），每帧加 4px 间隔，方便肉眼检查
    cols = 4
    rows = (len(frames) + cols - 1) // cols
    w, h = frames[0].size
    sheet = Image.new(
        "RGBA",
        (cols * w + (cols - 1) * 4, 2 * rows * h + (2 * rows - 1) * 4),
        (238, 238, 238, 255),
    )
    for i, im in enumerate(frames):
        r, c = divmod(i, cols)
        sheet.alpha_composite(im, (c * (w + 4), r * (h + 4)))
    for i, im in enumerate(dark):
        r, c = divmod(i, cols)
        sheet.alpha_composite(im, (c * (w + 4), (rows + r) * (h + 4)))
    sheet.save(out_path)
    print(f"[preview] {target} -> {out_path} ({sheet.width}x{sheet.height})")


def main(argv=None):
    parser = argparse.ArgumentParser(description="生成富 Tooltip 资源包")
    parser.add_argument("--only", nargs="*", help="只处理这些 action id")
    parser.add_argument("--family", help="只处理某个 family（texts/scenes 模块名）")
    parser.add_argument("--check", action="store_true", help="只校验不生成")
    parser.add_argument("--qrc", action="store_true", help="重写 tooltips.qrc")
    parser.add_argument(
        "--qrc-only",
        action="store_true",
        help="只按现有资源目录重写 tooltips.qrc（不加载 texts/scenes）",
    )
    parser.add_argument("--preview", nargs=2, metavar=("ID", "PNG"), help="导出预览 PNG")
    args = parser.parse_args(argv)

    if args.qrc_only:
        n = write_qrc()
        print(f"[build_assets] tooltips.qrc rewritten ({n} packages)")
        return 0

    texts = load_registry("texts", "TEXTS", args.family)
    scenes = load_registry("scenes", "SCENES", args.family)

    unknown = [i for i in (args.only or []) if i not in texts]
    if unknown:
        raise SystemExit(f"[build_assets] unknown id(s): {', '.join(unknown)}")

    if args.preview:
        preview(args.preview[0], args.preview[1], texts, scenes)
        return 0

    if args.check:
        return check(texts, scenes)

    ids = args.only or sorted(texts)
    total = 0
    for aid in ids:
        info = render_asset(aid, texts[aid], scenes)
        total += info["bytes"]
        kind = f"{info['frames']}f/{info['bytes'] / 1024:.0f}KB" if info["frames"] else "static"
        print(f"  {aid:<44} {kind}")
    print(f"[build_assets] {len(ids)} packages, animation total {total / 1024:.0f}KB")
    if args.qrc:
        n = write_qrc()
        print(f"[build_assets] tooltips.qrc rewritten ({n} packages)")
    return 0


if __name__ == "__main__":
    sys.exit(main())