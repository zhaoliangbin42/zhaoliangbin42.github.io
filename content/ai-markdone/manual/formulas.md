---
title: "复制和导出公式"
description: "点击公式复制 LaTeX，分别设置单个公式和整段 Markdown 的格式，或复制、保存 PNG、SVG、MathML。"
type: "ai-markdone"
amd_lang: "zh"
page_kind: "manual_feature"
manual_feature: "formulas"
translation_url: "/ai-markdone/en/manual/formulas/"
prev_url: "/ai-markdone/manual/copy-markdown/"
prev_label: "上一步：Markdown 复制"
next_url: "/ai-markdone/manual/annotations/"
next_label: "下一步：灵动注释"
---

要改公式，直接点它，粘贴出来的是 LaTeX。要放进幻灯片，把指针移到公式上，选**复制 PNG**。需要放大查看细节，可以启用**保存 SVG**。

## 复制一个公式

在 ChatGPT 回答或阅读器里点公式。默认行内公式带 `$...$`，行间公式带 `$$...$$`。如果没有反应，到 **设置 → 复制与导出** 检查「点击公式即可复制源码」。

图片里的算式不一定有对应的 LaTeX。能看到公式但点不出源码时，可以先试 PNG。草稿里尚未发送的公式也能导出，见[在输入框里写公式](../composer/)。

## 选哪种分隔符？

在 **设置 → 复制与导出** 中，**单击一个公式时的复制格式**管直接点击的结果。**复制 Markdown 时的公式格式**管整段复制和 Markdown 文件。比如，可以单独点击时拿到裸 LaTeX，同时在笔记中保留美元符号。

| 格式 | 行内 | 行间 |
|---|---|---|
| Markdown | `$x+y$` | `$$x+y$$` |
| LaTeX 分隔符 | `\(x+y\)` | `\[x+y\]` |
| 裸 LaTeX | `x+y` | `x+y` |
| LaTeX equation | `\(x+y\)` | `\begin{equation}x+y\end{equation}` |
| LaTeX equation* | `\(x+y\)` | `\begin{equation*}x+y\end{equation*}` |

Markdown 表格中的公式按行内处理。若笔记软件把公式显示为源码，先检查它支持哪种分隔符。

## 导出图片或 MathML

在 **设置 → 按钮与快捷键 → 按钮 → 公式按钮** 里，分别选择「回复公式」和「输入公式时的预览」。这两个地方的按钮可以分开设。

| 输出 | 默认操作 | 适合的用途 |
|---|---|---|
| PNG | 复制、保存均开启 | 直接贴进聊天窗口、文档或幻灯片 |
| SVG | 复制、保存均关闭 | 放大后仍要保留清晰的笔画 |
| MathML | 复制默认关闭 | 交给支持 MathML 的公式编辑器继续修改 |

单个公式的图片字号在**复制与导出**里调，默认 36 px，可选 16–72 px。整条回复的图片宽度在[消息导出](../export/)里另设。

SVG 和 MathML 需要公式源码。浏览器若不支持复制 SVG，请保存成文件再插入。MathML 粘贴后若只是一段 XML，检查目标软件是否支持这种输入方式。
