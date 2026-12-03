# -*- coding: utf-8 -*-
"""从 texts/*.py 生成 ``src/APP/DAAppToolTipCatalog.cpp``，并同步 ``src/i18n/da_zh_CN.ts``。

为什么生成而不是手写：
- 富 Tooltip 的 token 文案（title/summary/step/footer）动辄几百条，
  手写 C++ + 手抄 .ts 极易漂移；这里用一份 Python 文案表做单一来源，
  同时产出「C++ tr() 注册」与「.ts 中文翻译」两处，保证一一对应。
- 生成的 .cpp 仍然是普通的 tr("English") //cn:中文 写法，
  lupdate / lrelease 流程不变。

用法::

    python scripts/tooltip_assets/gen_catalog.py           # 生成 .cpp + 同步 .ts
    python scripts/tooltip_assets/gen_catalog.py --check    # 只校验（CI/评审用）

约定：
- texts/*.py 里每个 token 的值是 ``(英文源文本, 中文翻译)`` 二元组；
- 中文为空时 ``--check`` 报错（.ts 必须有中文）；
- 同一 context 内相同的英文源文本只产生一条 .ts message（翻译冲突报错）。
"""

from __future__ import annotations

import argparse
import importlib
import os
import pkgutil
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
CPP_PATH = os.path.join(ROOT, "src", "APP", "DAAppToolTipCatalog.cpp")
TS_PATHS = {
    "zh": os.path.join(ROOT, "src", "i18n", "da_zh_CN.ts"),
}
CONTEXT_NAME = "DA::DAAppToolTipCatalog"

TOKEN_ORDER = ["title", "summary", "note"] + [f"step{i}" for i in range(1, 7)] + ["footer"]
MAX_LINE = 108


# ---------------------------------------------------------------- 读取文案


def load_texts(family: str | None = None) -> dict:
    merged = {}
    package_dir = os.path.join(HERE, "texts")
    for info in sorted(pkgutil.iter_modules([package_dir]), key=lambda i: i.name):
        if info.name.startswith("_"):
            continue
        if family and info.name != family:
            continue
        mod = importlib.import_module(f"texts.{info.name}")
        data = getattr(mod, "TEXTS", None)
        if not data:
            continue
        for key, value in data.items():
            if key in merged:
                raise SystemExit(f"[gen_catalog] duplicate id '{key}'")
            merged[key] = value
    return merged


def ordered_tokens(tokens: dict) -> list[tuple[str, str, str]]:
    """按固定顺序返回 (token, en, zh)。"""
    out = []
    for key in TOKEN_ORDER:
        if key in tokens:
            en, zh = tokens[key]
            out.append((key, en, zh))
    for key in tokens:
        if key not in TOKEN_ORDER:
            raise SystemExit(f"[gen_catalog] unknown token '{key}' (allowed: {TOKEN_ORDER})")
    return out


# ---------------------------------------------------------------- 生成 C++


def cpp_id_expr(action_id: str, entry: dict) -> str:
    """action id → C++ 表达式。

    优先用 ``UiNames::Action::<常量>``（常量名 = id 去掉 action 前缀）；
    entry['literal_id'] 为真时输出字符串字面量（插件自己创建的动作）。
    """
    if entry.get("literal_id"):
        return f'QStringLiteral("{action_id}")'
    const = action_id
    if const.startswith("action"):
        const = const[6:]
    if const and const[0].isupper():
        return f"QString::fromUtf8(UiNames::Action::{const})"
    return f'QStringLiteral("{action_id}")'


def cpp_string_literal(text: str, indent: int) -> str:
    """把英文源文本包成可能跨行的 C++ 字符串字面量（lupdate 支持相邻字面量拼接）。"""
    text = text.replace("\\", "\\\\").replace('"', '\\"')
    words = text.split(" ")
    lines, cur = [], ""
    for w in words:
        candidate = (cur + " " + w).strip()
        if len(candidate) > MAX_LINE - indent and cur:
            lines.append(cur)
            cur = w
        else:
            cur = candidate
    if cur:
        lines.append(cur)
    if len(lines) == 1:
        return f'"{lines[0]}"'
    pad = " " * (indent + 4)
    # tr("a "
    #    "b")
    parts = [f'"{lines[0]} "']
    for line in lines[1:-1]:
        parts.append(f'"{line} "')
    parts.append(f'"{lines[-1]}"')
    return f"\n{pad}".join(parts)


def generate_cpp(all_texts: dict) -> str:
    by_family: dict[str, list[str]] = {}
    for aid in sorted(all_texts):
        family = all_texts[aid].get("family", "其它")
        by_family.setdefault(family, []).append(aid)

    body = []
    for family in sorted(by_family):
        body.append("")
        body.append(f"    // ===== {family} =====")
        body.append("")
        for aid in by_family[family]:
            entry = all_texts[aid]
            tokens = ordered_tokens(entry["tokens"])
            comment = entry.get("comment")
            if comment:
                body.append(f"    // {comment}")
            body.append(f"    manager.registerTexts({cpp_id_expr(aid, entry)}, [] {{")
            body.append("        DAToolTipTextMap texts;")
            for key, en, zh in tokens:
                literal = cpp_string_literal(en, indent=8)
                body.append(
                    f'        texts.insert(QStringLiteral("{key}"), tr({literal}));  // cn:{zh}'
                )
            body.append("        return texts;")
            body.append("    });")
            body.append("")

    return (
        '#include "DAAppToolTipCatalog.h"\n'
        "\n"
        '#include "Common/ToolTip/DAToolTipManager.h"\n'
        '#include "Common/ToolTip/DAToolTipResource.h"\n'
        '#include "DAUiObjectNames.h"\n'
        "\n"
        "namespace DA\n"
        "{\n"
        "// ====================================================\n"
        "// 本文件由 scripts/tooltip_assets/gen_catalog.py 生成，请勿手工编辑。\n"
        "//\n"
        "// 富 Tooltip 的文案与素材都来自 scripts/tooltip_assets/：\n"
        "//   texts/<family>.py   每个动作的 token 文案（英文源 + 中文）\n"
        "//   scenes/<family>.py  动画场景（生成 WebP）\n"
        "// 改完文案/素材后重新运行：\n"
        "//   python scripts/tooltip_assets/build_assets.py --qrc\n"
        "//   python scripts/tooltip_assets/gen_catalog.py\n"
        "// 规范见 docs/zh/dev-guide/ui/rich-tooltip.md\n"
        "// ====================================================\n"
        "\n"
        "DAAppToolTipCatalog::DAAppToolTipCatalog(QObject* parent) : QObject(parent) {}\n"
        "\n"
        "/**\n"
        " * @brief 注册资源型 Tooltip 的 .ts 文案 token\n"
        " *\n"
        " * 资源包（HTML/WebP）按 action objectName 约定放在 :/tooltips/<id>/，\n"
        " * 这里只提供翻译字符串；没有 per-action 绘图类，也不需要逐个申请注册。\n"
        " */\n"
        "void DAAppToolTipCatalog::install()\n"
        "{\n"
        "    DAToolTipManager& manager = DAToolTipManager::instance();\n"
        + "\n".join(body)
        + "\n    manager.install();\n"
        "}\n"
        "}  // namespace DA\n"
    )


# ---------------------------------------------------------------- 同步 .ts


def build_ts_messages(all_texts: dict) -> list[tuple[str, str]]:
    """收集 (英文源, 中文翻译)，按首次出现顺序去重。"""
    pairs: list[tuple[str, str]] = []
    seen: dict[str, str] = {}
    for aid in sorted(all_texts):
        for _key, en, zh in ordered_tokens(all_texts[aid]["tokens"]):
            if not zh:
                raise SystemExit(f"[gen_catalog] {aid}: token without Chinese translation: {en[:50]}")
            if en in seen:
                if seen[en] != zh:
                    raise SystemExit(
                        f"[gen_catalog] conflicting zh translation for source '{en[:50]}':\n"
                        f"  {seen[en]}\n  {zh}"
                    )
                continue
            seen[en] = zh
            pairs.append((en, zh))
    return pairs


def xml_escape(text: str) -> str:
    return (
        text.replace("&", "&amp;")
        .replace("<", "&lt;")
        .replace(">", "&gt;")
    )


def build_context_xml(pairs: list[tuple[str, str]]) -> str:
    lines = ["<context>", f"    <name>{CONTEXT_NAME}</name>"]
    for en, zh in pairs:
        lines.append("    <message>")
        lines.append(f"        <source>{xml_escape(en)}</source>")
        lines.append(f"        <translation>{xml_escape(zh)}</translation>")
        lines.append("    </message>")
    lines.append("</context>")
    return "\n".join(lines)


_CONTEXT_RE = re.compile(
    r"<context>\s*<name>" + re.escape(CONTEXT_NAME) + r"</name>.*?</context>",
    re.DOTALL,
)


def sync_ts(all_texts: dict, write: bool) -> int:
    pairs = build_ts_messages(all_texts)
    context_xml = build_context_xml(pairs)
    changed = 0
    for _lang, path in TS_PATHS.items():
        with open(path, encoding="utf-8") as f:
            text = f.read()
        if CONTEXT_NAME not in text:
            raise SystemExit(f"[gen_catalog] {path}: context '{CONTEXT_NAME}' not found")
        new_text, n = _CONTEXT_RE.subn(lambda _m: context_xml, text, count=1)
        if n != 1:
            raise SystemExit(f"[gen_catalog] {path}: failed to replace context")
        if new_text != text:
            changed += 1
            if write:
                with open(path, "w", encoding="utf-8", newline="") as f:
                    f.write(new_text)
    print(f"[gen_catalog] ts messages: {len(pairs)}; files changed: {changed}")
    return 0


# ---------------------------------------------------------------- main


def main(argv=None):
    parser = argparse.ArgumentParser(description="生成 Tooltip 文案注册与 .ts 翻译")
    parser.add_argument("--check", action="store_true", help="只校验，不写文件")
    parser.add_argument("--family", help="只处理某个 family（调试用，正常应全量生成）")
    args = parser.parse_args(argv)

    all_texts = load_texts(args.family)
    cpp = generate_cpp(all_texts)
    if args.check:
        with open(CPP_PATH, encoding="utf-8") as f:
            current = f.read()
        if current != cpp:
            print("[gen_catalog] DAAppToolTipCatalog.cpp is out of date")
            return 1
        print("[gen_catalog] DAAppToolTipCatalog.cpp OK")
        return sync_ts(all_texts, write=False) or 0

    with open(CPP_PATH, "w", encoding="utf-8", newline="\n") as f:
        f.write(cpp)
    print(f"[gen_catalog] wrote {CPP_PATH} ({len(all_texts)} tooltips)")
    return sync_ts(all_texts, write=True)


if __name__ == "__main__":
    sys.exit(main())