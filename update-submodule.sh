#!/usr/bin/env bash
# 递归下载缺失的第三方库子模块，并把已有子模块快进到上游最新提交。
# 已有子模块保留当前分支；处于分离 HEAD 状态的子模块跟随远端默认分支（或 .gitmodules 中指定的分支）。
# 在交互式终端中运行结束后会暂停，方便双击运行时查看结果；设置 UPDATE_SUBMODULE_NO_PAUSE=1 可跳过暂停。
set -euo pipefail

SCRIPT_DIR="$(CDPATH= cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT=""
ERROR_REPORTED=0

pause_on_exit() {
    local status=$?

    trap - EXIT
    set +e
    if [ "$status" -ne 0 ] && [ "$ERROR_REPORTED" -eq 0 ]; then
        printf '\n[错误] 子模块更新未完成（退出码 %s）。\n' "$status" >&2
    fi
    # 非交互环境（例如 CI、管道）不等待输入；双击打开 Git Bash 时会暂停。
    if [ "${UPDATE_SUBMODULE_NO_PAUSE:-0}" != "1" ] && [ -t 0 ] && [ -t 1 ]; then
        printf '\n按回车键关闭窗口...'
        read -r _
    fi
    exit "$status"
}
trap pause_on_exit EXIT

fail() {
    printf '[错误] %s\n' "$*" >&2
    ERROR_REPORTED=1
    exit 1
}

require_git() {
    if ! command -v git >/dev/null 2>&1; then
        fail "未找到 Git，请先安装 Git for Windows。"
    fi
    if ! git -C "$SCRIPT_DIR" rev-parse --is-inside-work-tree >/dev/null 2>&1; then
        fail "脚本必须放在 Git 仓库中：$SCRIPT_DIR"
    fi
    REPO_ROOT="$(git -C "$SCRIPT_DIR" rev-parse --show-toplevel)" || {
        fail "无法定位仓库根目录：$SCRIPT_DIR"
    }
}

update_existing_submodule() {
    local repo="$1"
    local rel="$2"
    local display_path="$3"
    local path="$repo/$rel"
    local branch

    branch="$(git -C "$path" symbolic-ref --quiet --short HEAD 2>/dev/null || true)"
    if [ -n "$branch" ]; then
        printf '  [更新] %s（分支：%s）\n' "$display_path" "$branch"
        if git -C "$path" rev-parse --verify --quiet '@{upstream}' >/dev/null 2>&1; then
            if ! git -C "$path" -c submodule.recurse=false pull --ff-only --no-rebase --no-recurse-submodules; then
                fail "更新分支失败：$display_path（分支：$branch）"
            fi
        else
            # 当前分支尚未设置上游分支时，直接尝试与 origin 的同名分支快进。
            if ! git -C "$path" -c submodule.recurse=false pull --ff-only --no-rebase --no-recurse-submodules origin "$branch"; then
                fail "更新分支失败：$display_path（分支：$branch）"
            fi
        fi
    else
        printf '  [更新] %s（远端默认分支）\n' "$display_path"
        # 分离 HEAD 原本没有可保留的本地分支，使用 Git 的 remote 逻辑选择最新提交。
        if ! git -C "$repo" -c submodule.recurse=false submodule update --remote --checkout -- "$rel"; then
            fail "更新子模块失败：$display_path"
        fi
    fi
}

process_repository() {
    local repo="$1"
    local parent_display="$2"
    local entry mode rel path display_path

    if ! git -C "$repo" ls-files --stage >/dev/null 2>&1; then
        fail "无法读取子模块列表：$repo"
    fi

    # 用索引中的 gitlink 列表获取原始路径；`submodule status` 会在路径后追加分支信息。
    while IFS= read -r -d '' entry; do
        mode="${entry%% *}"
        [ "$mode" = "160000" ] || continue
        rel="${entry#*$'\t'}"
        [ -n "$rel" ] || fail "无法解析子模块路径：$entry"
        path="$repo/$rel"
        if [ -n "$parent_display" ]; then
            display_path="$parent_display/$rel"
        else
            display_path="$rel"
        fi

        if ! git -C "$repo" submodule sync -- "$rel"; then
            fail "同步子模块地址失败：$display_path"
        fi

        if [ ! -e "$path/.git" ]; then
            # 仅初始化这个缺失的子模块；递归交给下面显式处理，避免重置已有子模块的分支。
            printf '  [下载] %s\n' "$display_path"
            if ! git -C "$repo" -c submodule.recurse=false submodule update --init -- "$rel"; then
                fail "下载子模块失败：$display_path"
            fi
        fi

        update_existing_submodule "$repo" "$rel" "$display_path"
        process_repository "$path" "$display_path"
    done < <(git -C "$repo" ls-files --stage -z)
}

require_git
cd "$REPO_ROOT"
printf '仓库：%s\n' "$REPO_ROOT"
printf '正在检查并更新所有子模块...\n\n'
process_repository "$REPO_ROOT" ""
printf '\n全部完成：缺失的子模块已下载，现有子模块已更新。\n'
printf '如果第三方库有更新，请按 AGENTS.md 重新构建相关目标。\n'
