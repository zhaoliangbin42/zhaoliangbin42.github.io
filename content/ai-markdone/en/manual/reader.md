---
title: "Reader"
description: "Move between replies, jump to headings, compare excerpts and refresh a separate Reader tab."
type: "ai-markdone"
amd_lang: "en"
page_kind: "manual_feature"
aliases: ["/ai-markdone/en/guide/reader/"]
manual_feature: "reader"
translation_url: "/ai-markdone/manual/reader/"
---

If a derivation refers back to its first assumption, put those lines in the excerpt tray and keep reading. Use the page numbers at the bottom to switch replies without closing Reader.

## Open Reader and change replies

1. Wait for ChatGPT to finish. Hover over **More** below the reply and select **Reader**.
2. Reader opens full screen by default. Use the top-right full-screen control to switch to a panel you can move and resize.
3. Enter a number at the bottom to jump directly, or hover over the collapsed pager to preview replies. While reading, `←` and `→` change replies. `↑` and `↓` scroll the text.

The page count reflects the replies already loaded. Check the [message directory](../message-navigation/) if earlier ones are missing. Use the locate button at the bottom to return to the source. The in-page Reader closes after a successful jump.

{{< amd-manual-media >}}

## Jump to a section

The outline on the right appears when the reply has at least two Markdown headings. Select one to jump to its section. Bold lines may look like headings without being marked up as headings. Also check the outline switch under **Settings** at the top right of Reader.

## Adjust text, themes and images

Use [Reader settings](../settings/#reader-settings) to adjust type size and column width. The six reading themes are GitHub Light, Solarized Light, GitHub Dark, Solarized Dark, Nord and Dracula. For a long code block, switch line wrapping on or copy the block separately.

Images are on by default. Supported SVG diagrams stay sharp when you zoom in. Interactive cards may appear as snapshots, with a description if a snapshot isn’t available. Open the original answer to use the card’s controls.

## Take notes as you read

| What you want to do | How |
|---|---|
| Compare an earlier assumption or reply | Select it and choose [Keep excerpt](../sticky/). It stays when you change replies and clears on reload. |
| Return to a sentence later | Pick a [highlight color](../highlights/). The highlight saves in this browser. |
| Record a question | Select a passage, [annotate it](../annotations/) and choose Save annotation. |
| Keep the entire exchange | Use the [bookmark button](../bookmarks/) at the top. Opening a reply alone won’t save a copy. |
| Take Markdown to another editor | Use the top copy button for the whole answer or [select just a passage](../partial-copy/). |
| Ask a follow-up | Open the composer at the bottom left. Write your question or insert annotations, then review and send. |

## Read in a separate tab

Choose **Open separate Reader** from the toolbar at the bottom right of ChatGPT. Move the tabs into separate windows to keep the original conversation beside a long answer.

When a new reply arrives, choose **Refresh from source** to bring it into the separate Reader. Keep the ChatGPT tab open for refresh, follow-up questions and jumps to the source. Reloading the page resets remembered reading positions.
