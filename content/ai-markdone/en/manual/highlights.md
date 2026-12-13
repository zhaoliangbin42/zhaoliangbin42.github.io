---
title: "Highlights"
description: "Save highlights in three colors on the ChatGPT page or in Reader, with supported selection types, paragraph rules, and Library management."
type: "ai-markdone"
amd_lang: "en"
page_kind: "manual_feature"
manual_feature: "highlights"
translation_url: "/ai-markdone/manual/highlights/"
---

To come back to a sentence later, select it and choose blue, yellow or coral. The highlight saves automatically in this browser. To leave a question beside the passage, add an [annotation](../annotations/).

## Can a highlight span paragraphs and tables?

Yes, within **one completed answer**. Try selecting from the paragraph before a table to the conclusion after it. If there’s a picture in between, the highlight keeps the selected sentences and table text and skips the picture. They appear as one record in Library.

| Selection | What gets saved |
|---|---|
| Paragraphs, lists and tables | A few words in a cell, several cells, whole rows or a passage spanning the table. The saved record contains the selected text. |
| Inline code | The part you selected. |
| A complete formula | The whole formula if its source is available, alone or with the surrounding text. |
| Part of a formula | The surrounding text only. Selecting part of a formula alone creates no highlight. |
| Code blocks, images, chart cards, citation buttons, controls or editable areas | These are skipped. Selecting only these items creates no highlight. |
| Parts of two replies | Highlight each reply separately. |

For Markdown table structure or the source of a partly selected equation, see [Copy a passage](../partial-copy/).

## Review highlights in Sticky

Hover over AI-MarkDone at the bottom right of ChatGPT and choose the highlighter icon to open **Highlights**. The panel lists marks from this conversation. Filter by color, choose **Locate source** to return to the passage, or change a color or delete an item directly.

Dock the panel on the right to read the reply beside your marks. In floating mode, drag or resize it. Narrow windows switch it back to floating mode. Closing the panel or changing the filter keeps your saved highlights.

For a temporary comparison of two equations, use the [excerpt tray](../sticky/) in Reader. Reloading clears those excerpts.

## Recolor a passage or find an old mark

- Select the same passage and choose another color. You can also open the colored marker beside the original reply to change or remove it.
- In **Library → Highlights**, browse across conversations, recolor several items or delete them. Highlights and annotations share conversation folders.
- After a reload, the extension looks for the passage and nearby text again. If the reply changed or several passages look alike, a mark may no longer appear in place. Check Library for the saved text.

To keep the full exchange, save a [message bookmark](../bookmarks/). [Back up Library](../privacy-storage/) before switching browsers.

## Missing color buttons?

Try a short sentence in a completed reply. If that works, check whether the original selection crossed replies or contained only code blocks and partial formulas. Split very long selections into sections.

Enable highlight colors under **Settings → Buttons & shortcuts → Buttons → Selection buttons**. On ChatGPT, also enable the page selection toolbar. The selection tint disappears when you click away. Pick a color to save the passage.
