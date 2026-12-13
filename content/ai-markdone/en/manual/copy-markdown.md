---
title: "Copy a reply as Markdown"
description: "Copy a complete ChatGPT reply or its question and reply, preserving Markdown structure with configurable links, code, and formula output."
type: "ai-markdone"
amd_lang: "en"
page_kind: "manual_feature"
manual_feature: "copy-markdown"
translation_url: "/ai-markdone/manual/copy-markdown/"
prev_url: "/ai-markdone/en/manual/reader/"
prev_label: "Previous: Reader"
next_url: "/ai-markdone/en/manual/formulas/"
next_label: "Next: formulas"
---

Choose **Copy Markdown** below a reply to keep editing it in your notes. Paste into a plain text editor to see the `#` before headings, list markers and formula source. A Markdown app may render the same text immediately.

## Do you want the question too?

- **Just the reply.** Wait for ChatGPT to finish, expand the reply toolbar and choose **Copy Markdown**. You’ll find the same action at the top of [Reader](../reader/).
- **Question and reply.** Hover over **Copy Markdown** and choose **Copy question + reply**. The pasted text labels the two speakers separately.
- **Just a passage.** Select the text in ChatGPT or Reader and [copy the selection](../partial-copy/).

**Copy as PNG** in the same menu puts the reply into an image. To combine several exchanges in a file, use [Export](../export/).

## Why did the URLs disappear?

By default, the copy keeps the link text. To open the references from your notes, go to **Settings → Reading & messages → Content to keep**. Enable the link option, save and copy again.

Code blocks are included by default. Turn them off to omit them in Reader, whole-reply Markdown copies and message exports. Previously saved bookmarks and passages you explicitly select keep their own contents.

## Equations, tables and charts

- Click-to-copy and whole-reply copies use separate formula preferences. For a whole reply, open **Settings → Copy & export → Formula format when copying Markdown**. See [the five formats](../formulas/).
- Code blocks keep their language, indentation and blank lines where possible. Complex tables with merged cells may need editing after conversion to Markdown.
- A chart or interactive card may appear as a title, a description or data. Use a [Markdown offline bundle (ZIP)](../export/) to include available static images.

If an equation appears as plain text, paste it into a text editor to check the LaTeX. If the source is complete, check your notes app’s math rendering and delimiter settings.
