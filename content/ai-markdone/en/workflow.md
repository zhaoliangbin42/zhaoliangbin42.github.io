---
title: "Workflows"
description: "Follow an FFT discussion from the first question to a PDF handout. Find a passage, check the math, and ask about the steps you want explained."
type: "ai-markdone"
amd_lang: "en"
page_kind: "workflow"
translation_url: "/ai-markdone/workflow/"
---

## Find an answer from a few days ago {#find-a-conclusion-in-a-long-conversation}

You remember discussing the FFT, but was that before or after the question about spectral leakage? Open the ChatGPT conversation.

- **If you remember a phrase,** press `⌘ + Shift + F` on a Mac or `Ctrl + Shift + F` on Windows or Linux. Search for “spectral leakage.” If the phrase appears three times in one answer, you can compare all three excerpts. Select the one you want to jump to that passage.
- **If you remember the date,** use the message directory on the right. In Grouped mode, the latest 20 exchanges appear individually. Open a date group to see older messages. Hover to preview an exchange, then select it to open the original.

{{< amd-guide-image file="directory.png" alt="The November 16 group lists seven exchanges. A preview shows the fourth question and answer about the FFT and DFT." caption="Hover over the 10:18 question to check the beginning of the answer before leaving your place." >}}

**Missing an exchange?** Search and the directory can only use messages that ChatGPT has loaded. By default, the extension requests the full history when you open a conversation. The page may reload once. Save any unsent text before using Refresh message directory. See [Directory and search](/ai-markdone/en/manual/message-navigation/) to turn off the automatic request or switch to an expanded list.

## Read a table alongside its equations {#read-a-long-answer-and-take-notes}

Start with an answer that gives the DFT equation and compares operation counts for the direct DFT and the FFT.

1. Expand the toolbar below the answer and select **Reader**. If the answer has headings, use the outline on the right to jump to the equation.
2. Select the equation and the definitions of its symbols. Choose **Keep excerpt** to open the tray beside the answer.
3. Scroll down to the comparison table. The excerpt stays in view, even if you use the page numbers at the bottom to switch answers.
4. To take the derivation into your notes, select it and choose **Copy Markdown** or press `⌘/Ctrl + Shift + C`.

{{< amd-guide-image file="reader.png" alt="Reader shows the DFT equation, definitions of its symbols, and a table of complex multiplication counts for a direct DFT and a radix-2 FFT." caption="The last row compares 1,024 samples. Keep the two expressions above the table in the tray to check how the counts were calculated." >}}

The [excerpt tray](/ai-markdone/en/manual/sticky/) clears when you refresh the page. Bookmark the answer if you want to read it again later.

## Ask about several steps at once {#add-questions-to-source-text-and-prepare-a-follow-up}

The table says 5,120 complex multiplications. Does that include multiplying by 1? Leave the question beside that number.

1. Select the relevant text in ChatGPT or Reader. Choose **Annotate** and type your question.
2. Select **Save annotation** or press `⌘/Ctrl + Enter`. The annotation goes into your local Library when the extension can identify the conversation and reply. If the editor says it’s kept for this page session only, copy the note before leaving.
3. Add your other questions. How you gather them depends on which notes you want to include.

**A few notes from one answer.** In Reader, choose **Copy annotations**. Select the notes you want, add a saved prompt if it helps, then copy and paste the result into ChatGPT.

**Every note in this chat.** Open **Annotations** beside the ChatGPT input box. Under **Current conversation**, choose **Insert to input**. This includes every annotation in the conversation, even those hidden by a search. **Insert and delete** also removes those notes after insertion succeeds. Review the draft before sending.

### Highlight a passage to find it again {#revisit-the-highlights-from-this-chat}

Select the passage and pick a color. Highlights save automatically. Open the toolbar at the lower right of ChatGPT and select the highlighter icon. Filter by color, then choose **Locate source** to see a passage in context.

Within one answer, a highlight can span paragraphs and table cells. Select an entire equation to include it when its LaTeX source is available. Selecting only part of an equation skips that equation and keeps the surrounding selected text. See [Highlights](/ai-markdone/en/manual/highlights/) and [Annotations](/ai-markdone/en/manual/annotations/).

## Keep the comparison table in Library {#save-an-answer-and-find-it-in-library}

1. Choose **Bookmark** below the answer. Give it a title you’ll remember, like “FFT vs. DFT operation counts.” Pick a folder and save.
2. Next time, select the AI-MarkDone icon in your browser toolbar. Open **Library → Bookmarks**, search for `FFT`, then select the title to read the saved exchange.
3. To ask another question, open the original conversation from the bookmark. You can still read the snapshot if the chat was deleted or is no longer available to your account.

{{< amd-guide-image file="library.png" alt="The Research folder in Library shows four saved exchanges with the Messages filter selected." caption="Choose Research, then Messages. Open the second bookmark, “FFT and DFT: operation counts,” to reread the exchange." >}}

**Is the table halfway down a long reply?** Message bookmarks keep the full exchange by default. With **Save only bookmark excerpts** enabled, the extension keeps the first and last 250 characters of each question or reply longer than 500 characters. Turn the option off before [saving the bookmark](/ai-markdone/en/manual/bookmarks/) if you need the middle.

## Check an equation before using it in a document {#write-a-formula-check-it-and-copy-it-into-a-document}

Try the expression for FFT bin spacing in the ChatGPT input box. Type `$\Delta f = \frac{f_s}{N}$` and move the cursor into the equation to check the subscript and denominator.

1. Inside `$…$` or `$$…$$`, type a backslash and the start of a command. Use the arrow keys to choose a suggestion, then press `Tab` or `Enter`. If the snippet has placeholders, use `Tab` and `Shift + Tab` to move between them.
2. When the preview appears, select **PNG** beside the copy icon to paste the image into a document. Use **PNG** beside the download icon to save the file.
3. If the preview says it can’t connect to the formula renderer, select **Retry**. If only one formula fails, check the braces and the dollar signs at both ends.

{{< amd-guide-image file="composer.png" alt="The ChatGPT input box suggests a square root after a backslash and sqrt." caption="Accept the square-root suggestion and fill in the expression under the radical." >}}

To copy or save SVG, or to copy MathML, go to **Settings → Buttons & shortcuts → Buttons → Formula buttons**. Select **Preview while entering formulas** and enable the actions you need. To copy LaTeX from an existing answer, click the equation itself.

If the preview never appears, check input enhancement and formula preview under **Settings → Writing & prompts**. See [Formulas in the composer](/ai-markdone/en/manual/composer/) and [Formulas in answers](/ai-markdone/en/manual/formulas/).

## Save editable notes, offline charts or images {#take-answers-into-markdown-pdf-or-images}

Choose **Export** below a reply or in its directory preview. The current exchange is selected. Add the other exchanges you want, then choose the format.

- **To keep editing in Obsidian,** choose Markdown. Under **Advanced options**, check the settings for links, code blocks, formulas and image links.
- **To read charts offline,** choose **Markdown offline bundle (ZIP)** and include images. After unzipping, keep `conversation.md` and the `assets` folder together. Supported charts and cards become static images. If an image can’t be captured, the text description stays in the file.
- **To share an image,** choose PNG. You’ll usually get a single image. For very long discussions, the extension may reduce the scale or bundle several PNG files in a ZIP. Export fewer exchanges at a time to keep more detail.

If you only need a few lines of code, select those lines and copy them directly. See [Copy a passage](/ai-markdone/en/manual/partial-copy/) and [Export messages](/ai-markdone/en/manual/export/).

## Turn a discussion into a PDF handout

Several replies may repeat the same calculation. Before printing, cut the duplicates and put the final equation next to the table it explains.

1. In **Export messages**, select the exchanges, choose PDF and select **Preview & edit**. To skip the editor and go straight to printing, choose **Save** instead.
2. Edit the Markdown and LaTeX on the left or insert an image from your computer. Check the layout on the right. These changes apply only to this PDF draft.
3. Open **Page setup** to choose the Formal, Clean or Notes theme. Set the paper size and margins.
4. Select **Save PDF**. Check the final page breaks in your browser’s print preview, then choose **Save as PDF**.

{{< amd-guide-image file="pdf-editor.png" alt="The PDF draft editor shows Markdown and LaTeX on the left, with an FFT equation and a frequency table in the layout on the right." caption="Edit the equation on the left and check its position above the table on the right. Print preview shows the final page breaks." >}}

Missing date groups or **Preview & edit**? Both are available from version 6.5. If your browser’s store still offers an earlier version, you can print directly to PDF.

## Move bookmarks and annotations to a new computer {#back-up-library-before-moving-to-another-device}

1. On the old computer, open **Library → Bookmarks → More → Export Library** and save the file. You can also use **Settings → Data & backup → Local backup → Export all**.
2. Install the extension on your new computer. In **Library → Bookmarks → More**, choose **Import Library** and select the file. Review duplicates and conflicts before confirming the merge.
3. To transfer your buttons, shortcuts and reading preferences, export and import a separate file under **Settings → Data & backup → Settings files**. Keep your own copies of prompts and custom annotation templates.

A [Library backup](/ai-markdone/en/manual/privacy-storage/) includes bookmarks, folders, highlights and saved annotations. To use your own [Google Drive](/ai-markdone/en/manual/google-drive-backup/) instead, connect your account and choose **Back up now**. Check the merge preview before restoring.
