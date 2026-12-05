#include "Common/ToolTip/DAToolTipResource.h"

#include <QApplication>
#include <QFile>
#include <QFont>
#include <QFontDatabase>
#include <QFontInfo>
#include <QJsonDocument>
#include <QJsonObject>

namespace DA
{
namespace
{
QString readTextFile(const QString& path)
{
    QFile file(path);
    if (!file.open(QIODevice::ReadOnly)) {
        return QString();
    }
    return QString::fromUtf8(file.readAll());
}

QString resourceDir(const QString& id)
{
    return QStringLiteral(":/tooltips/") + id + QLatin1Char('/');
}

QString htmlEscaped(const QString& text)
{
    return text.toHtmlEscaped();
}
}  // namespace

/**
 * @brief 判断某个动作是否存在资源包
 */
bool DAToolTipResourceLoader::exists(const QString& id)
{
    if (id.isEmpty()) {
        return false;
    }
    return QFile::exists(resourceDir(id) + QStringLiteral("manifest.json"));
}

/**
 * @brief 当前 UI 字体族
 *
 * QApplication 里可能存的是“微软雅黑”这类中文别名，QTextDocument 的 CSS
 * 对别名解析不稳定；优先用字体库确认过的名字，失败时回退 Microsoft YaHei。
 */
QString DAToolTipResourceLoader::uiFontFamily()
{
    // 字体库枚举较重，缓存结果；应用字体变更通常需要重启
    static const QString s_family = [] {
        const QString resolved = QFontInfo(QApplication::font()).family();
        const QStringList families = QFontDatabase().families();
        if (families.contains(resolved, Qt::CaseInsensitive)) {
            return resolved;
        }
        if (families.contains(QStringLiteral("Microsoft YaHei"), Qt::CaseInsensitive)) {
            return QStringLiteral("Microsoft YaHei");
        }
        return resolved;
    }();
    return s_family;
}

/**
 * @brief 加载资源包并替换文案/主题 token
 *
 * 文案 token 来自 .ts（catalog 的 tr()），HTML 模板只负责结构与排版。
 * 主题 token 保证同一份模板在浅色/深色主题下都可读。
 */
DAToolTipResourceContent DAToolTipResourceLoader::load(const QString& id,
                                                       const DAToolTipTextMap& texts,
                                                       const DAToolTipStyle& style)
{
    DAToolTipResourceContent result;
    const QString base = resourceDir(id);

    const QByteArray manifestBytes = [&] {
        QFile file(base + QStringLiteral("manifest.json"));
        if (!file.open(QIODevice::ReadOnly)) {
            return QByteArray();
        }
        return file.readAll();
    }();
    if (manifestBytes.isEmpty()) {
        return result;
    }

    const QJsonDocument manifest = QJsonDocument::fromJson(manifestBytes);
    if (!manifest.isObject()) {
        return result;
    }
    const QJsonObject root  = manifest.object();
    const QJsonObject slot  = root.value(QStringLiteral("animation")).toObject();
    const int slotHeight    = slot.value(QStringLiteral("height")).toInt(0);
    const QString lightFile = slot.value(QStringLiteral("light")).toString();
    const QString darkFile  = slot.value(QStringLiteral("dark")).toString();

    QString html = readTextFile(base + QStringLiteral("tooltip.html"));
    if (html.isEmpty()) {
        return result;
    }

    // .ts 文案 token
    for (auto it = texts.constBegin(); it != texts.constEnd(); ++it) {
        html.replace(QStringLiteral("{{") + it.key() + QStringLiteral("}}"), htmlEscaped(it.value()));
    }

    // 主题/字体 token
    html.replace(QStringLiteral("{{textColor}}"), style.text.name());
    html.replace(QStringLiteral("{{mutedColor}}"), style.muted.name());
    html.replace(QStringLiteral("{{accentColor}}"), style.accent.name());
    html.replace(QStringLiteral("{{fontFamily}}"), uiFontFamily().toHtmlEscaped());

    result.html = html;
    if (slotHeight > 0 && !lightFile.isEmpty()) {
        const QString lightPath = base + lightFile;
        if (QFile::exists(lightPath)) {
            result.slotHeight    = slotHeight;
            result.animationLight = lightPath;
            const QString darkPath = darkFile.isEmpty() ? lightPath : base + darkFile;
            result.animationDark   = QFile::exists(darkPath) ? darkPath : lightPath;
        }
    }
    return result;
}
}  // namespace DA