---
title: "复制一条回复的 Markdown"
description: "复制完整 ChatGPT 回复或提问与回复，保留 Markdown 结构，并按需要调整链接、代码和公式输出格式。"
type: "ai-markdone"
amd_lang: "zh"
page_kind: "manual_feature"
manual_feature: "copy-markdown"
translation_url: "/ai-markdone/en/manual/copy-markdown/"
prev_url: "/ai-markdone/manual/reader/"
prev_label: "上一步：Reader"
next_url: "/ai-markdone/manual/formulas/"
next_label: "下一步：公式"
---

要把回答放进笔记里继续改，在回复下方点**复制 Markdown**。粘贴到纯文本编辑器里，可以看到标题前的 `#`、列表标记和公式源码。粘到支持 Markdown 的笔记软件里，则可能直接显示排好的内容。

## 只要回答，还是连问题一起？

- **只要回答**：等 ChatGPT 写完，展开回复下方的工具栏，点**复制 Markdown**。[阅读器](../reader/)顶部也有这个按钮。
- **连同问题一起**：将指针移到**复制 Markdown**上，选**复制提问＋回复**。粘贴后，问题和回答会分开标明。
- **只要一小段**：选中文字，点[复制 Markdown](../partial-copy/)。可以在 ChatGPT 页面直接选。

同一菜单里的**复制为 PNG**适合把回答当作图片发送。要把几轮问答合到一个文件里，用[导出](../export/)。

## 为什么网址不见了？

默认只保留链接文字。如果你要在笔记里继续点开参考资料，到 **设置 → 阅读与消息 → 内容保留规则**，勾选**保留链接和网址**并保存，再复制一次。

**包含代码块**默认开启。关闭后，阅读器、整条 Markdown 复制和消息导出都会省去代码块。手动选中的片段和已经存好的书签不随之改动。

## 公式、表格和图表

- 单独点公式和整条复制有各自的格式设置。要改整条回答中的公式，去 **设置 → 复制与导出 → 复制 Markdown 时的公式格式**。见[五种公式格式](../formulas/)。
- 代码块尽量保留语言、缩进和空行。表格会转成 Markdown，合并单元格等复杂布局可能需要手动调整。
- 图表或交互卡片可能以标题、说明或数据的形式出现。想连同静态图一起保存，选择 [Markdown 离线包（ZIP）](../export/)。

如果粘贴后公式还是一串字符，先看纯文本里有没有完整的 LaTeX。源码完整时，在笔记软件里检查数学渲染和分隔符设置。
