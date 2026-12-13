---
title: "Partial copy"
description: "Copy a passage from ChatGPT or Reader and see how partial formulas, code and tables are handled."
type: "ai-markdone"
amd_lang: "en"
page_kind: "manual_feature"
aliases:
  - "/ai-markdone/en/manual/partial-copy-sticky/"
manual_feature: "partial-copy"
translation_url: "/ai-markdone/manual/partial-copy/"
---

Select the part of the answer you want and choose **Copy Markdown**. The default shortcut is `⌘ Shift C` on Mac or `Ctrl Shift C` on Windows and Linux, both in ChatGPT and in [Reader](../reader/).

## How much can I select?

Select a sentence or several consecutive paragraphs in one completed reply. To combine exchanges, use [Export](../export/). To copy an entire reply, use its [toolbar](../copy-markdown/).

| Selection | What you paste |
|---|---|
| Sentences, lists or quotes | The selected text and its Markdown structure where available. Start at the beginning of a list item to include numbering and indentation. |
| Part of a formula in ChatGPT | The complete formula when its source is available. Trim the source after pasting if you need just one term. |
| A few lines within one ChatGPT code block | The selected code with spaces and indentation intact, without an extra code fence. |
| Tables or code blocks in Reader | Select the whole block to keep the table structure or code fences. A few cells or lines may paste as a fragment. |

Reader also handles ordinary `⌘ C` / `Ctrl C` copying. Change the Markdown selection shortcut under **Settings → Buttons & shortcuts → Keyboard shortcuts**.

## No copy button?

Try a sentence of plain text. If the selection crosses two replies, copy them separately after generation finishes. Check the copy action under **Settings → Buttons & shortcuts → Buttons → Selection buttons**. On the ChatGPT page, also enable the page selection toolbar.

Copy sends text to the clipboard. To compare passages while reading, use the [excerpt tray](../sticky/). To find the passage again later, [highlight it](../highlights/). A highlight keeps a formula only when you select it in full.
