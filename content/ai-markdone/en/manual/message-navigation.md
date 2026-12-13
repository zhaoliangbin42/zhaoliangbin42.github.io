---
title: "Move through a long conversation"
description: "Browse older exchanges by date, search for a phrase or jump to a section of a reply."
type: "ai-markdone"
amd_lang: "en"
page_kind: "manual_feature"
aliases:
  - "/ai-markdone/en/manual/directory/"
manual_feature: "message-position"
translation_url: "/ai-markdone/manual/message-navigation/"
---

Remember when you asked the question? Start with the **message directory** on the right. Remember a phrase? Use **Search this conversation**. If you already have the right reply, the **reply outline** on the left takes you straight to a section.

## Find an earlier exchange

1. Move the pointer to the right edge of ChatGPT. The most recent 20 exchanges appear individually. Earlier ones are grouped by date.
2. Open a date to see times and two-line summaries. Hover over an entry to preview the question and reply.
3. Select an entry to jump to the original. You can also copy, bookmark, read or export a reply straight from its preview.

{{< amd-guide-image file="directory.png" alt="The ChatGPT message directory with a date group open and summaries of earlier turns" caption="The November 16 group has seven exchanges. Preview the fourth to find the discussion of FFT and DFT." >}}

Each group holds up to 15 older exchanges, so you may see the same date more than once. Hover over a time. If the tooltip says **Prompt time**, that’s when you sent the question. If no date is available, use the range of turn numbers.

Prefer a single list? Choose **Settings → Reading & messages → Directory display mode → Expanded**. New installations start in **Grouped** mode. If you previously selected Expanded, your choice carries over. Here you can also adjust spacing, scale, preview length and text size, or hide replies in previews.

## Find the exact words

Open the toolbar at the bottom right and select **Search this conversation**, or press `⌘ Shift F` on Mac or `Ctrl Shift F` on Windows or Linux.

Each occurrence in a question or reply gets its own result. If “sample rate” appears three times in one paragraph, you’ll see three matches. Click a result, or select it with `↑` and `↓` and press `Enter`. A brief highlight marks the match when the wording can still be located. If the text has changed, use the surrounding exchange to find your place.

Results appear in batches of 100. Choose **Show more results** to continue. At 10,000 matches, narrow your query. To find something you saved from another conversation, search [Library](../bookmarks/).

## Missing older messages?

Check the date groups first. ChatGPT may have loaded only part of a long conversation. Search checks the text that’s already available.

- **Settings → Reading & messages → Automatically request full message history** is on by default. When you open a conversation, the extension asks ChatGPT for its history. The page may reload once. Turn the setting off if you prefer to refresh manually.
- To try again, keep a copy of any unsent text and temporary excerpts, then select **Refresh message directory** above the navigation arrows at the bottom right. You can show or hide it under **Buttons & shortcuts → Buttons → Message directory**.

What appears depends on what ChatGPT returns. You can also scroll up until an older reply loads, then repeat the search. If you don’t see Grouped or the new history setting, check your extension version. Browser stores can receive updates at different times.

## Move between replies and sections

Use the previous and next buttons at the bottom right or press `←` and `→` while reading. When you type, the arrow keys move the cursor. If you send a question while reading an earlier reply, the reading-position setting helps you return to that passage.

The outline on the left follows the current reply. Select a heading to jump to its section. Bold text alone may leave the outline empty. The page outline and the outline inside [Reader](../reader/) have separate controls. See [Reading & messages](../settings/#chatgpt-page-behavior).
