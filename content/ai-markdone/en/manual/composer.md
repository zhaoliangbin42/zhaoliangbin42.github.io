---
description: "Preview LaTeX, complete commands and save a formula from a draft. Adjust line breaks, lists and saved prompts."
title: "Write formulas in the input box"

type: "ai-markdone"
amd_lang: "en"
page_kind: "manual_feature"
manual_feature: "composer"
translation_url: "/ai-markdone/manual/composer/"
---

Want to check the numerator and denominator before you send a question? Type the line below into the ChatGPT composer and put the text cursor between the dollar signs. The preview opens while the message is still a draft.

```latex
$\frac{f_s}{N}$
```

## Write and preview an equation

Use `$...$` for inline math and `$$...$$` for a display formula. Here’s a discrete Fourier transform to try:

```latex
$$
X[k] = \sum_{n=0}^{N-1} x[n]e^{-j2\pi kn/N}
$$
```

Click inside the formula or move into it with the arrow keys. The preview follows the text cursor. If you’re hovering, selecting text or composing a word with an input method, finish typing and click where you want to edit.

Input enhancement is on by default. Check **Enable input enhancement**, **Suggest formula commands while typing** and **Preview the formula at the cursor** under **Settings → Writing & prompts**. You can also open Input enhancement from the toolbar at the bottom right.

## Complete a command

Inside a formula, type `\fra`. Use `↑` and `↓` to choose `\frac`, then press `Tab` or `Enter`, or click the suggestion. If the command inserts placeholders, use `Tab` and `Shift Tab` to move between them. Press `Esc` to close suggestions.

While the list is open, Enter accepts the current suggestion. Fill in the placeholders before sending your question.

{{< amd-manual-media >}}

## Save a formula from a draft

Wait for the preview to finish updating. Choose **Copy PNG** to paste into a document or **Save PNG** to download a file. The previous preview’s export buttons pause while you edit.

For SVG and MathML, go to **Settings → Buttons & shortcuts → Buttons → Formula buttons** and select the typing-preview context. Enable Copy SVG, Save SVG or Copy MathML there. Reply formulas have separate controls. See [Formula tools](../formulas/) for image size and clipboard support.

## No preview?

- If the renderer can’t connect, choose **Retry** to preview the same formula again. You can also move the cursor away and back.
- If the formula won’t render, check the braces and command arguments. Try `$x^2$` first.
- Empty formulas and formulas over 4,000 source characters are skipped. Break a long derivation into smaller steps.

## Line breaks, bold and lists

| Key | With the corresponding feature enabled |
|---|---|
| `Enter` | Enter inserts a new line is off by default. Turn it on to start a new line with Enter. Send with the button or `⌘ Enter` / `Ctrl Enter`. |
| `Shift Enter` | Keeps ChatGPT’s usual line break. |
| `⌘ B` / `Ctrl B` | Adds or removes `**` around selected text. The Markdown markers remain visible as you edit. |
| `Enter` in a list | Continues numbering or bullets. An empty item can end the list. |
| `Backspace` at the start of an item | Removes the marker or reduces the indent, depending on cursor position. |

## Use a saved prompt outside a formula

If you often ask “Check each step in my derivation,” save that instruction under **Settings → Writing & prompts → Manage saved prompts** and assign a trigger. Outside a formula in ChatGPT or Reader, type `\` followed by the trigger and choose the prompt. You can also select **Insert** in the prompt manager.

Forgot the trigger? Press `Control Shift P` on Mac or `Alt Shift P` on Windows or Linux. Search by title or trigger, then press `Enter` or `Tab` to insert. `Esc` closes the list. This shortcut works even when automatic suggestions are off. Change it in [Settings](../settings/).
