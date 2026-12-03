#ifndef DAAPPTOOLTIPCATALOG_H
#define DAAPPTOOLTIPCATALOG_H

#include <QObject>

namespace DA
{
/**
 * @brief 内置动作的富 Tooltip 内容目录
 *
 * 所有内容都按 QAction::objectName（UiNames::Action::*）注册，
 * 由 DAToolTipManager 在悬停时解析并弹出，不需要改动每个按钮。
 *
 * 约定：
 * - 每个条目一个注册块，文案用 tr("English") //cn:中文；
 * - 内容构造器内不访问 UI，只做文案与示意图组装；
 * - 新增/补全 Tooltip 时只改本文件 + 示意图类，不改 Ribbon 布局代码。
 */
class DAAppToolTipCatalog : public QObject
{
    Q_OBJECT
public:
    explicit DAAppToolTipCatalog(QObject* parent = nullptr);

    // 注册全部内置内容并安装全局分发器（在 UI 构建完成后调用一次）
    static void install();
};
}  // namespace DA

#endif  // DAAPPTOOLTIPCATALOG_H