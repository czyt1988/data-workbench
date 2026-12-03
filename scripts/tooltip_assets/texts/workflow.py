# -*- coding: utf-8 -*-
"""工作流编辑上下文（条目 / 背景面板）的 Tooltip 文案。"""

TEXTS = {
    "actionWorkflowLinkEnable": {
        "family": "工作流编辑 › 图元",
        "layout": "note",
        "scene": "wf_link_enable",
        "height": 140,
        "comment": "工作流编辑 › 图元：连线（开启后图元之间可拉出连线，形成联动关系）",
        "tokens": {
            "title": ("Link", "连线"),
            "summary": (
                "Turn connection mode on or off: while it is on you can drag from one element's "
                "port to another, and the elements stay linked so data flows along the connection.",
                "开关工作流里的连线模式：开启后可以从一个元件的连接点拖到另一个元件，拉出带方向的连线，"
                "两个元件因此建立联动关系，运行时数据沿连线流动。",
            ),
            "step1": ("Tick this button to enter link mode", "勾选本按钮进入连线模式"),
            "step2": (
                "Drag from one port to another element to draw the connection",
                "从一个元件的连接点拖到另一个元件，拉出连线",
            ),
            "step3": (
                "Release to keep the link; untick to stop drawing links",
                "松开即建立连线；取消勾选后不再响应连线拖拽",
            ),
            "note": (
                "Existing links are kept when the switch is off — only new drag-links are blocked, so you can edit layout safely.",
                "关闭只禁止「新拉连线」，已有连线保留，方便先排布版面再继续连线。",
            ),
            "footer": (
                "Workflow Edit > Item · Link direction decides data flow; delete a link by selecting "
                "it and pressing Delete.",
                "入口：工作流编辑 › 条目 · 连线方向决定数据流向；选中连线按 Delete 可删除。",
            ),
        },
    },
    "actionAddBackgroundPixmap": {
        "family": "工作流编辑 › 背景",
        "layout": "steps",
        "scene": "wf_add_background",
        "height": 140,
        "comment": "工作流编辑 › 背景：添加背景",
        "tokens": {
            "title": ("Add Background", "添加背景"),
            "summary": (
                "Load an image onto the workflow canvas as a background, so the canvas can carry a sketch, "
                "a flow sketch taken from paper or a reference layout behind the elements.",
                "给工作流画布加一张背景图：可以把手绘流程草稿、界面截图或参考版式放到画布上，"
                "图片在元件之下，方便照着图连线。",
            ),
            "step1": ("Click this button and pick a PNG or JPG image", "点击本按钮，选择一张 PNG/JPG 图片"),
            "step2": (
                "The image is placed on the canvas at its own size and drawn behind all elements",
                "图片按自身尺寸放到画布上并置于所有元件之下",
            ),
            "step3": (
                "Drag or resize it as needed, or lock it once aligned",
                "按需拖动/缩放对齐，定稿后可用「锁定背景」固定",
            ),
            "footer": (
                "Workflow Edit > Background · Background image is stored with the project; "
                "large images slow down zoom and pan, so prefer a reasonably sized picture.",
                "入口：工作流编辑 › 背景 · 背景图随工程保存；图片过大时缩放/平移会变慢，建议用尺寸适中的图。",
            ),
        },
    },
    "actionLockBackgroundPixmap": {
        "family": "工作流编辑 › 背景",
        "layout": "note",
        "scene": "wf_lock_background",
        "height": 140,
        "comment": "工作流编辑 › 背景：锁定背景",
        "tokens": {
            "title": ("Lock Background", "锁定背景"),
            "summary": (
                "Pin the background image in place: once locked it ignores drag and resize, so "
                "pointing and linking on top of it never shifts the picture by accident.",
                "把背景图钉住：锁定后拖动或缩放都不会再动到背景图，"
                "在图上点选元件、拉连线时不会再误把底图移走，对齐好的版式能一直保持。",
            ),
            "step1": ("Align the background image first", "先调整好背景图的位置与大小"),
            "step2": ("Tick this button to lock it", "勾选本按钮锁定背景"),
            "step3": (
                "Elements still move and link normally; untick to edit the picture again",
                "元件仍可正常拖动与连线；取消勾选即可再次调整背景",
            ),
            "note": (
                "Locking affects the background only — it does not lock the elements.",
                "锁定只针对背景图，不会锁定画布上的元件。",
            ),
            "footer": (
                "Workflow Edit > Background · Requires a background image first; the lock is a "
                "session switch and is not stored in the project file.",
                "入口：工作流编辑 › 背景 · 需先添加背景图；锁定只在当前会话生效，不写入工程文件。",
            ),
        },
    },
    "actionEnableItemMoveWithBackground": {
        "family": "工作流编辑 › 背景",
        "layout": "note",
        "scene": "wf_move_with_background",
        "height": 140,
        "comment": "工作流编辑 › 背景：元件随背景移动",
        "tokens": {
            "title": ("Move With Background", "元件随背景移动"),
            "summary": (
                "Move the picture and the elements as one: dragging the background carries every "
                "element along, keeping their positions relative to the image.",
                "让元件跟着背景一起走：勾选后拖动背景图时，画布上的元件会整体跟着平移，"
                "元件相对底图的位置保持不变，相当于把整张流程图当一张图来搬。",
            ),
            "step1": ("Tick this button", "勾选本按钮"),
            "step2": ("Drag the background image", "拖动背景图"),
            "step3": (
                "The elements move with it, keeping their layout",
                "元件随背景一起移动，版面结构不变",
            ),
            "note": (
                "Useful after drawing the flow on a reference image; untick it when elements should "
                "be arranged independently again.",
                "适合照着参考图排好流程后整体挪动；需要单独调整元件位置时取消勾选。",
            ),
            "footer": (
                "Workflow Edit > Background · Requires a background image; the switch is a session "
                "state and is not stored in the project file.",
                "入口：工作流编辑 › 背景 · 需要先有背景图；开关只在当前会话生效，不写入工程文件。",
            ),
        },
    },
}