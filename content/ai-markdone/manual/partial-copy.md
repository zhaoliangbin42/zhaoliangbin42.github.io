---
title: "局部复制"
description: "在 ChatGPT 和阅读器中复制选中的段落，了解半个公式、几行代码和表格怎么处理。"
type: "ai-markdone"
amd_lang: "zh"
page_kind: "manual_feature"
aliases:
  - "/ai-markdone/manual/partial-copy-sticky/"
manual_feature: "partial-copy"
translation_url: "/ai-markdone/en/manual/partial-copy/"
---

选中一段推导，点**复制 Markdown**。在 ChatGPT 原页面和[阅读器](../reader/)里，默认快捷键都是 `⌘ Shift C`（Mac）或 `Ctrl Shift C`（Windows 和 Linux）。

## 一次选多少？

在同一条已经生成完的回答里，可以只选一句，也可以连续选几段。想把两轮问答放进同一份文件，改用[导出](../export/)。整条回答用[工具栏复制](../copy-markdown/)即可。

| 选中什么 | 粘贴出来的内容 |
|---|---|
| 句子、列表或引用 | 选中的文字和能保留的 Markdown 结构。要带上编号和缩进，尽量从列表项开头选。 |
| 原页面里的半个公式 | 有源码时，复制会带上完整公式。若只需要其中一项，粘贴后再删。 |
| 原页面里同一代码块的几行 | 保留选中部分的空格和缩进，外面不会多一层代码围栏。 |
| 阅读器里的表格或代码块 | 要保住整张表格或代码围栏，选中完整内容。只选几格或几行时，得到的可能只是片段。 |

阅读器也支持普通的 `⌘ C` / `Ctrl C` 复制。要调整选区的 Markdown 快捷键，到 **设置 → 按钮与快捷键 → 快捷键**。

## 选中了，为什么没看到按钮？

先试一段普通文字。如果刚好跨了两条回答，或回复还在生成，等它写完再分开复制。在 **设置 → 按钮与快捷键 → 按钮 → 选区按钮** 检查复制按钮。原页面还要开启「在 ChatGPT 页面显示选区按钮」。

复制后，内容在剪贴板里。想边读边对照，点[暂存摘录](../sticky/)；想在下次打开时看到标记，用[高亮](../highlights/)。高亮只保留完整选中的公式，和这里复制半个公式的处理方式不同。
