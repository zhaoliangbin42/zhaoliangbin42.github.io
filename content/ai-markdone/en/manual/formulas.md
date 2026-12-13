---
title: "Copy and export formulas"
description: "Copy LaTeX by clicking a formula, set separate source formats for formulas and Markdown, or copy and save PNG, SVG, and MathML."
type: "ai-markdone"
amd_lang: "en"
page_kind: "manual_feature"
manual_feature: "formulas"
translation_url: "/ai-markdone/manual/formulas/"
prev_url: "/ai-markdone/en/manual/copy-markdown/"
prev_label: "Previous: Markdown copy"
next_url: "/ai-markdone/en/manual/annotations/"
next_label: "Next: annotations"
---

To edit a formula, click it and paste the LaTeX. For slides, hover over the formula and choose **Copy PNG**. Enable **Save SVG** if you’ll be enlarging the image.

## Copy one formula

Click a formula in ChatGPT or Reader. Inline math uses `$...$` by default and display math uses `$$...$$`. If nothing happens, check **Click a formula to copy its source** under **Settings → Copy & export**.

A formula inside a picture may have no LaTeX source. Try PNG if you can see an equation but can’t copy the source. You can also export a formula [from a draft](../composer/) before sending it.

## Choose delimiters

In **Settings → Copy & export**, set one format for clicking a formula and another for copying or exporting Markdown. For example, you can copy raw LaTeX on click and keep dollar signs in your notes.

| Format | Inline | Display |
|---|---|---|
| Markdown | `$x+y$` | `$$x+y$$` |
| LaTeX delimiters | `\(x+y\)` | `\[x+y\]` |
| Raw LaTeX | `x+y` | `x+y` |
| LaTeX equation | `\(x+y\)` | `\begin{equation}x+y\end{equation}` |
| LaTeX equation* | `\(x+y\)` | `\begin{equation*}x+y\end{equation*}` |

Markdown tables use inline math. If your notes app displays the source instead of rendering it, check which delimiters it expects.

## Export an image or MathML

Open **Settings → Buttons & shortcuts → Buttons → Formula buttons**. You can choose different actions for formulas in replies and previews in the composer.

| Output | Default actions | When to use it |
|---|---|---|
| PNG | Copy and save are on | Paste into a chat, document or slide. |
| SVG | Copy and save are off | Enlarge an equation while keeping the strokes sharp. |
| MathML | Copy is off | Edit the formula in an app that accepts MathML. |

**Copy & export** sets the text size for a single-formula image. It starts at 36 px and ranges from 16 to 72 px. Adjust the width of a [whole-reply image](../export/) separately.

SVG and MathML require formula source. If your browser can’t copy SVG, save the file and insert it. If MathML pastes as XML text, check whether the destination app accepts MathML.
