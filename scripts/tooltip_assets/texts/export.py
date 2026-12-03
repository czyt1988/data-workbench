# -*- coding: utf-8 -*-
"""数据页「导出」两个动作的 Tooltip 文案。

注意：这两个动作由 DataAnalysis 插件创建（objectName 不在 UiNames::Action 契约里），
所以条目带 ``literal_id: True``，生成的 C++ 用字符串字面量登记文案。
"""

TEXTS = {
    "actionExportIndividualData": {
        "family": "数据 › 数据集",
        "layout": "note",
        "scene": "export_single",
        "height": 140,
        "literal_id": True,
        "comment": "数据 › 数据集：导出单个数据（DataAnalysis 插件创建的动作）",
        "tokens": {
            "title": (
                "Export Individual Data",
                "导出单个数据",
            ),
            "summary": (
                "Save the dataset you selected in the data manager as one file. "
                "The save dialog picks the path and the format (CSV, Excel, Parquet, Pickle, Feather, JSON or HTML).",
                "把数据管理区里选中的那一份数据另存成一个文件：在保存对话框中选择路径与格式"
                "（CSV、Excel、Parquet、Pickle、Feather、JSON 或 HTML），确认后立即写盘。",
            ),
            "step1": (
                "Select one dataset in the data manager",
                "在数据管理区选中要导出的数据",
            ),
            "step2": (
                "Choose a path and a file format in the dialog",
                "在对话框里选择保存路径与文件格式",
            ),
            "step3": (
                "Confirm, and the dataset becomes one file",
                "确认后该数据写入一个文件",
            ),
            "note": (
                "If several datasets are selected, only the first one is exported.",
                "同时选中多份数据时，只导出选中的第一份。",
            ),
            "footer": (
                "Data > Dataset (provided by the Data Analysis plugin) · "
                "A file export cannot be undone; the source data stays unchanged.",
                "入口：数据 › 数据集（由 DataAnalysis 插件提供） · "
                "导出只写文件、不改动表格，不进入撤销栈。",
            ),
        },
    },
    "actionExportMultipleData": {
        "family": "数据 › 数据集",
        "layout": "note",
        "scene": "export_multiple",
        "height": 140,
        "literal_id": True,
        "comment": "数据 › 数据集：导出多个数据（DataAnalysis 插件创建的动作）",
        "tokens": {
            "title": (
                "Export Multiple Data",
                "导出多个数据",
            ),
            "summary": (
                "Batch-export the datasets in the data manager into one folder: "
                "every dataset becomes its own file, all in the same format.",
                "把数据管理区里的多份数据批量导到同一个文件夹：每份数据一个文件、统一格式，"
                "适合整批交付或备份。",
            ),
            "step1": (
                "Open the export settings from this button",
                "点击本按钮，打开导出设置",
            ),
            "step2": (
                "Pick the target folder and format, and choose all data or only the selected ones",
                "选择目标文件夹与文件格式，并选择导出全部数据还是仅选中的数据",
            ),
            "step3": (
                "Confirm, then each dataset is written as its own file",
                "确认后逐份写入，每份数据一个文件",
            ),
            "note": (
                "Progress is shown in the status bar; a large batch keeps running in the background.",
                "进度显示在状态栏；数据很多时在后台逐份写入，界面仍可继续操作。",
            ),
            "footer": (
                "Data > Dataset (provided by the Data Analysis plugin) · "
                "For one workbook with a sheet per dataset, use Export to Excel instead.",
                "入口：数据 › 数据集（由 DataAnalysis 插件提供） · "
                "想要「每个数据一个 sheet」的单个工作簿，请改用导出 Excel。",
            ),
        },
    },
}