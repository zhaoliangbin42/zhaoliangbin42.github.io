---
title: "Troubleshooting and common questions"
description: "Find answers about missing controls, navigation, formulas, input assistance, copying, exports, Library backups, storage, and shortcuts."
type: "ai-markdone"
amd_lang: "en"
page_kind: "manual_feature"
manual_feature: "troubleshooting"
translation_url: "/ai-markdone/manual/troubleshooting/"
aliases: ["/ai-markdone/en/faq/"]
---

If the extension just updated, save any unsent text and temporary excerpts and reload ChatGPT. [Back up Library](../privacy-storage/) before reinstalling.

## Installation and controls

### Where are the buttons?

Open a ChatGPT conversation with a completed reply. Hover over **More** below it. If nothing appears, check that your browser has enabled the extension and allowed access to ChatGPT. Then check **Settings → Buttons & shortcuts → Buttons → Message buttons**.

Click AI-MarkDone in the browser toolbar to find Library and Settings. The full-screen button at the top right of the panel keeps your current search and selection. **Feature overview** lists actions and shortcuts.

### Why does my interface look different?

Chrome and Firefox stores may get updates on different dates. Check your extension version and reload tabs that were already open. If Grouped mode or the PDF editor is missing, look for an update first. See [Installation](../install/) for requirements and store links.

The full set of reading, navigation and annotation tools runs on ChatGPT. See [Privacy](/ai-markdone/en/privacy/) for formula permissions on other sites.

## Navigation, search and Reader

### Why did the page reload when I opened a conversation?

**Automatically request full message history** is on by default under **Settings → Reading & messages**. Asking ChatGPT to load older exchanges can trigger a single reload. Turn it off if you prefer to refresh manually.

### Older replies are missing from search and Export

Check the date groups on the right first. Grouped mode only lists the latest 20 exchanges individually. Search and export both depend on loaded text. Keep a copy of your drafts, then choose **Refresh message directory** above the navigation arrows, or scroll up to the older exchange. Reopen the Export dialog to update its list.

### Why does the same sentence appear in several results?

Search lists each occurrence separately. Select a result to jump to its passage. If the answer changed or the exact position is unclear, try a longer phrase or find the exchange in the [directory](../message-navigation/). For bookmarks from other conversations, search Library.

### The arrow keys won’t switch replies

When you’re typing, the arrows move the cursor. Click the text of the reply first. Then check **Settings → Buttons & shortcuts → Keyboard shortcuts**. The refresh button and arrow buttons have separate visibility switches under **Buttons → Message directory**.

### Why is the separate Reader out of date? Where’s the outline?

Keep the original ChatGPT tab open and choose **Refresh from source** in the separate Reader. The outline needs at least two Markdown headings in the reply. Bold sentences alone don’t create an outline. See [Reader](../reader/).

## Copying, formulas and input

### Why did the URLs or code disappear?

Check **Settings → Reading & messages → Content to keep**. By default, link text and code blocks are included, but URLs are stripped. If the formatting looks wrong, paste into a plain text editor to check the source, then check your notes app’s rendering options. See [Copy Markdown](../copy-markdown/).

### What shortcut copies a few sentences?

Select the text and press `⌘ Shift C` or `Ctrl Shift C`. Selecting part of a formula may copy the whole formula. Selecting a few lines in a code block copies the selected fragment. See [Copy a passage](../partial-copy/).

### Why do clicks and whole-reply copies use different delimiters?

Set the two formats separately under **Settings → Copy & export**. If a click does nothing, check **Click a formula to copy its source** and whether the equation is part of a picture.

### MathML pasted as text or SVG didn’t copy

Check that your editor can import MathML if you need to edit the equation. For display, save an SVG or PNG file and insert it into the document. See [Formula tools](../formulas/).

### My draft equation doesn’t show a preview

Try `$x^2$`. Finish typing, clear any selection and put the text cursor beside the `x`. If the renderer can’t connect, select **Retry**. If the example works, check the braces, arguments and length of the original equation. Otherwise, check Input enhancement and cursor preview under **Settings → Writing & prompts**.

While suggestions are open, Enter accepts a suggestion. Press `Esc` to dismiss the list before editing or sending. See [Formulas in the composer](../composer/).

## Export

### I see a print dialog. Where’s the PDF?

Choose **Save as PDF** in the browser’s print dialog and confirm where to save it. To adjust equations, images or paper size first, return to Export messages and choose **PDF → Preview & edit**. Check the final page breaks in print preview.

During preparation, cancel in the extension. Once the print dialog opens, cancel there. If the preview is blank, try one short answer first. If that still fails, use the contact links below.

### The PNG is hard to read or a chart is missing

Very long images may be scaled down or split into a ZIP of numbered PNGs. Try fewer exchanges per export for finer detail. For a missing chart, check **Include images** and wait for the original to load. For Markdown with attachments, choose the [offline bundle](../export/). Keep `conversation.md` and `assets` together after extracting it.

## Saving and moving your notes

### Why did Insert include notes I filtered out?

Bulk insertion in Current conversation uses all its annotations. Search only changes the visible list. **Insert and delete** removes the notes as soon as insertion succeeds. To choose just a few, use [Copy annotations](../annotations/) in Reader.

### What can I find after a reload?

[Highlights](../highlights/) save automatically. For an [annotation](../annotations/), choose **Save annotation**. If the original has changed, look in **Library** for the saved passage. Reloading discards unsaved edits and [temporary excerpts](../sticky/). Change the annotation copy template, prompt position and order in Reader settings.

### My bookmark only contains part of the answer

Page bookmarks keep a name and URL. Message bookmarks keep an exchange, but older excerpts and items imported as excerpts only contain the saved text. Open the original to read the full reply. See [Bookmarks and Library](../bookmarks/) for folders and bulk actions.

### How do I get my highlights and annotations onto another computer?

Choose **Export all** in your old browser. In the new browser, go to **Library → Bookmarks → More → Import Library** and select the backup. A settings file or a selection of bookmarks won’t restore your highlights. See [Local backups](../privacy-storage/).

### I signed in to Drive. Why isn’t there a new backup?

Select **Back up now** to start one. If it fails, check your account and use **Test connection**. Wait for verification before switching devices. If your browser can’t authorize the connection, save a local JSON file first. See [Google Drive](../google-drive-backup/).

## Other questions

### Why does the character count differ from other tools?

Common Chinese, Japanese and Korean characters count as two. English letters, digits and underscores count as one. Spaces, other characters, recognized code and math are skipped. This gives a reading-length estimate, separate from the model’s token count.

### Does AI-MarkDone cost anything? Do I need an account?

AI-MarkDone is free and open source. You can use it without creating an account. Google Drive backup requires connecting your own Google account.

### Still stuck?

Send the browser and extension versions, steps to reproduce, what you expected and what happened through [GitHub Issues](https://github.com/zhaoliangbin42/AI-MarkDone/issues) or [email](mailto:zhaoliangbin42@gmail.com). A short example helps. Remove personal information from screenshots. There’s no need to share an entire conversation or backup.
