---
title: "Export messages and offline files"
description: "Save selected exchanges as Markdown, an offline ZIP, PDF or PNG. Edit equations, add images and adjust page settings before printing."
type: "ai-markdone"
amd_lang: "en"
page_kind: "manual_feature"
manual_feature: "export"
translation_url: "/ai-markdone/manual/export/"
prev_url: "/ai-markdone/en/manual/bookmarks/"
prev_label: "Previous: bookmarks"
next_url: "/ai-markdone/en/manual/settings/"
next_label: "Next: settings"
---

If a derivation and its correction are several replies apart, you can save just those two exchanges. For a handout, you can also remove the detours and edit the equations before printing.

## Choose the exchanges and format

1. Select **Export** below a reply or in its directory preview. **Export messages** starts with that exchange selected.
2. Click numbers to add or remove exchanges. You can also **Select all**, **Invert selection** or **Deselect all**. Each question stays with its answer, in conversation order.
3. Choose a format, review the options and select **Save**. To edit a PDF first, select **Preview & edit**.

| What you need | Format |
|---|---|
| Text you can edit in a notes app | **Markdown** downloads a `.md` file. |
| Charts you can read offline | **Markdown offline bundle (ZIP)** packages the text with available attachments. |
| A printable document | **PDF** opens the print dialog or lets you edit a draft first. |
| An image of one or more exchanges | **PNG** |

If earlier replies are missing, close the dialog, load the older messages in the [directory](../message-navigation/) and reopen Export messages. Select all covers the entries listed in this dialog.

## Edit a PDF before printing

Select at least one exchange and choose **PDF → Preview & edit**. For example, remove a repeated question, add a heading to a derivation and put the corrected equation below the original.

{{< amd-guide-image file="pdf-editor.png" alt="PDF draft showing Markdown and LaTeX on the left and the typeset preview on the right" caption="Edit the Markdown on the left and check the FFT equation and frequency table on the right. Drag the divider to resize the panes." >}}

- **Edit the text.** Write Markdown directly or use the toolbar for headings, lists, code, tables and inline or display formulas.
- **Insert image.** Choose a PNG, JPEG, WebP or GIF up to 8 MB per file. If the draft reaches its image limit, try a smaller file.
- **Page setup.** Choose Formal, Clean or Notes, then A4 or Letter. A new draft starts with Formal, A4 and 20 mm margins. You can set margins from 8 to 36 mm.
- **Save PDF.** Check the final page breaks, scale and paper size in your browser’s print preview. Choose **Save as PDF** as the destination and save.

Edits apply only to this PDF. Your original conversation stays intact. If you choose **Discard edits** when leaving, the next draft starts over. If Preview & edit is missing, check that PDF is selected and look for an extension update.

## Keep charts and images

Extract the ZIP and open `conversation.md`. If you move it, take the adjacent `assets` folder with it. An ordinary Markdown file can keep image links, but those need a connection and may expire.

PDF, PNG and offline bundles include static images when available. Interactive charts and cards still need the original site for their controls. If a visual hasn’t loaded, can’t be read or exceeds the size limit, you’ll see a text description. Choose **Use text placeholders** for a text-only version.

## Adjust links, code and image quality

- For Markdown and ZIP, change the link, code block and formula options for this export.
- Set your usual preferences under **Settings → Reading & messages → Content to keep**. By default, code blocks and link text stay, while destination URLs are removed. Choose formula formatting under **Copy & export**.
- For PNG, adjust width and pixel ratio under **Copy & export**. For a very long image, AI-MarkDone tries a lower pixel ratio first. If the result still exceeds the single-image limit, you’ll get a ZIP of numbered PNG files. If the export is too large or you need finer detail, select fewer exchanges at a time.

To paste the current reply into another app, hover over **Copy Markdown** and choose **Copy as PNG**. If the extension reports a download, look in your downloads folder.

You can cancel while the extension prepares the file. Once the print dialog opens, use the browser’s controls to cancel or save.
