---
title: "Settings reference"
description: "Find the defaults and ranges for ChatGPT, Reader and PDF drafts, including search shortcuts and backup options."
type: "ai-markdone"
amd_lang: "en"
page_kind: "manual_feature"
manual_feature: "settings"
translation_url: "/ai-markdone/manual/settings/"
prev_url: "/ai-markdone/en/manual/export/"
prev_label: "Previous: export"
---

Select AI-MarkDone in the browser toolbar or at the bottom right of ChatGPT, then open **Settings**. Search for a word like “formula”, “directory” or “backup” to find a control.

The tables show defaults for a new installation. Updates keep your preferences. For text size, reading width, themes and annotation templates, use [Settings inside Reader](#reader-settings).

## Appearance & layout

| Setting | Default | Options or range | What it does |
|---|---|---|---|
| Theme | Follow page | Follow page, Light, Dark | Follow page matches the theme you use in ChatGPT. |
| Interface text size | 16 px | 12–20 px, in 1 px steps | Changes extension interface text. Reader body text has a separate setting. |
| Accent color | Default blue | Default blue, Emerald, Violet, Rose, Amber, Cherry pink, Bay blue, Light pink, or custom | Changes the extension accent. For Custom RGB color, enter a six-digit hexadecimal value such as `FF6699`, with or without `#`. |
| Language | Automatic (browser language) | Automatic (browser language), English, 简体中文 | Automatic uses Simplified Chinese for Chinese browser languages and English otherwise. Reload if an already open interface still uses the previous language. |
| Width of the conversation and input box | 100% | 50%–500%, with 25% steps using the buttons | Changes ChatGPT body and composer width. Reader body width is separate. |

## Reading & messages {#chatgpt-page-behavior}

New installations show the directory on the right. Open a date group to find older exchanges.

| Setting | Default | Options or range | What it does |
|---|---|---|---|
| Show the message directory on the right | On | On, Off | Browse exchanges, preview a reply or jump to the original. |
| Automatically request full message history | On | On, Off | Ask ChatGPT for the full history when opening a conversation. The page may reload once. Coverage depends on what ChatGPT returns. |
| Directory display mode | Grouped | Grouped, Expanded | Grouped keeps the latest 20 exchanges separate and groups earlier ones by date. Expanded shows individual exchanges. |
| Show both ends of long message titles | Off | On, Off | When expanded, long titles show both their start and end. Off favors the beginning. |
| Message directory space from the right edge | 0 px | 0–40 px, in 4 px steps | Moves the directory inward. Increase it if the directory overlaps the page scrollbar. |
| Directory preview length | 600 characters | 200–2,000, in steps of 200 | Limits the question and reply preview text separately. |
| Directory preview text size | 13 px | 10–24 px, in 1 px steps | Changes the text inside directory previews. |
| Show AI replies in directory previews | On | On, Off | Shows the question and reply together. Turn off for questions only. |
| Page directory scale | 100% | 50%–200%, in 10% steps | Sizes the directory on the right. |
| Reply outline | On | On, Off | Lists the current reply’s headings on the left. |
| Reply outline scale | 100% | 50%–200%, in 10% steps | Sizes the page outline independently. |
| Hide ChatGPT navigation when the directory is shown | On | On, Off | Hide ChatGPT’s own navigation while the AI-MarkDone directory is visible. |
| Keep reading position after sending | On | On, Off | Tries to keep the same older content in view after you send a new message. |
| Content to keep | Opens a configuration dialog | Keep links and URLs, Include code blocks | Change the two options below, then choose Save. Cancel discards that dialog's changes. |
| Content to keep → Keep links and URLs | Off | On, Off | Keeps body links and URLs in Reader, Markdown copy, and exports. |
| Content to keep → Include code blocks | On | On, Off | Keeps code blocks in Reader, whole-content Markdown copy, and exports. Manual text selections still copy what you selected. |

Show or hide the arrows under **Buttons & shortcuts → Buttons → Message directory**. Rebind message navigation and search under **Keyboard shortcuts**. See [Directory and search](../message-navigation/).

## Writing & prompts

| Setting | Default | Options or range | What it does |
|---|---|---|---|
| Enable input enhancement | On | On, Off | Master switch for Enter, bold, list, and formula assistance. The Input enhancement page button also opens quick settings. |
| Enter inserts a new line | Off | On, Off | With input enhancement enabled, Enter inserts a newline. Send with the button or Cmd/Ctrl + Enter. |
| Bold shortcut | On | On, Off | With input enhancement enabled, Cmd/Ctrl + B inserts or removes visible `**` markers. |
| Continue lists while typing | On | On, Off | Enables list continuation. Numbered and bullet lists can also be switched separately below. |
| Continue numbered lists | On | On, Off | Continues lists such as `1.` when both input enhancement and list continuation are enabled. |
| Continue bullet lists | On | On, Off | Continues lists such as `-` when both input enhancement and list continuation are enabled. |
| Suggest formula commands while typing | On | On, Off | With input enhancement enabled, type a backslash `\` inside a formula to see LaTeX commands. |
| Preview the formula at the cursor | On | On, Off | With input enhancement enabled, placing the text cursor inside an inline or display formula opens its preview. Mouse hover alone does not open it. |
| Syntax and shortcuts | Help | Open instructions | Explains bold, lists, formulas, and assistance shortcuts without changing preferences. |
| Suggest saved prompts while typing | On | On, Off | Type `\` outside a formula in ChatGPT or Reader to match saved prompts. This is independent of the input enhancement master switch. The prompt list remains available manually when off. |
| Manage saved prompts | Open list | Open prompt list | Manages the shared prompts used in ChatGPT and Reader. Its contents depend on what you have saved. |

For formula suggestions, Up/Down chooses a candidate, Enter/Tab accepts it, and Esc dismisses it. Preview image actions are configured separately under Buttons → Formula buttons → Preview while entering formulas. See [Input enhancement and prompts](/ai-markdone/en/manual/composer/).

{{< amd-manual-media >}}

## Highlights & annotations

| Setting | Default | Options or range | What it does |
|---|---|---|---|
| Show annotations on ChatGPT replies | On | On, Off | Shows saved annotation marks and allows new page annotations. Turning it off does not delete saved annotations or disable annotations inside Reader. |

Choose the actions to show on selections under **Buttons & shortcuts**. Choose Save annotation in an identifiable conversation and reply to keep the note in Library. See [Annotations](../annotations/).

## Copy & export

| Setting | Default | Options or range | What it does |
|---|---|---|---|
| Click a formula to copy its source | On | On, Off | Clicking a reply formula copies editable source. This is independent of formula image button visibility. |
| Format when clicking one formula | `$...$ / $$...$$` | Five formula formats listed below | Only changes copying by clicking one reply formula. Requires click-to-copy to be enabled. |
| Formula format when copying Markdown | `$...$ / $$...$$` | Five formula formats listed below | Changes formula output in Reader, selections, bookmarks, and Markdown exports, without changing page rendering. |
| Text size in a single-formula image | 36 px | 16–72 px, in 1 px steps | Used when copying or saving one formula as PNG/SVG. Does not change reply text or full-message images. |
| Message PNG width | Desktop, 800 px | Mobile 390 px, Tablet 640 px, Desktop 800 px, Custom | Sets the layout width for a full-message PNG, independently of single-formula images. |
| Message PNG width → Custom width | 800 px | 360–1,200 px, in 20 px steps | Editable and used only after choosing Custom. |
| Message PNG resolution | 1× | 1×–3×, in 0.5× steps | Sets raster scale. Very long images may use a lower effective scale so export can finish. |

Both formula format menus offer `$...$ / $$...$$`, `\(...\) / \[...\]`, Raw LaTeX, LaTeX equation, and LaTeX equation*. The last two wrap display math in the corresponding environment; inline formulas still use `\(...\)`, and formulas in tables use inline formatting. See [Formula actions](/ai-markdone/en/manual/formulas/) for formats and [Export](/ai-markdone/en/manual/export/) for message output.

## Buttons & shortcuts

Keep a button visible if you need it while the toolbar is collapsed. The preview shows you the layout. Use the toolbar below a reply to copy or export it.

### Page buttons

By default, these five buttons appear when the page toolbar is open. Hiding a button preserves its pin setting for the next time you show it.

| Setting | Default | Options or range | What it does |
|---|---|---|---|
| Highlights panel | Shown, unpinned | Show, hide or pin | Browse this conversation’s saved highlights, filter by color and locate the source. |
| Bookmark current page | Shown, unpinned | Show, hide or pin | Shows the page entry for bookmarking the current ChatGPT conversation. |
| Open separate Reader | Shown, unpinned | Show, hide or pin | Opens this conversation in Reader in a separate browser tab. |
| Prompts | Shown, unpinned | Show, hide or pin | Opens the shared saved prompt list. |
| Input enhancement | Shown, unpinned | Show, hide or pin | Opens quick settings for input enhancement. |

The magnifying glass for conversation search appears in the open toolbar. Look under Message directory for the refresh button.

### Message buttons

| Setting | Default | Options or range | What it does |
|---|---|---|---|
| Show reply action buttons | On | On, Off | Show or hide the toolbar below replies. |
| Bookmark | Shown, unpinned | Show, hide or pin | Saves or removes a message bookmark. Requires the reply action bar. |
| Copy Markdown | Shown, unpinned | Show, hide or pin | Copies the current reply. The next two additional actions depend on this button. |
| Copy as PNG | On | On, Off | Shows the additional action to copy the full reply as PNG. Requires Copy Markdown. |
| Copy question + reply | On | On, Off | Shows the additional action to include the corresponding question. Requires Copy Markdown. |
| Reader | Shown, unpinned | Show, hide or pin | Opens Reader from this reply. Requires the reply action bar. |
| Export | Shown, unpinned | Show, hide or pin | Shows the message export entry. Requires the reply action bar. |
| Message time | On | On, Off | Controls message time visibility. Available information depends on the current message data. |
| Show character count | On | On, Off | Displays reply character counts, rather than English word counts. |

Only the four primary message buttons—Bookmark, Copy Markdown, Reader, and Export—can be kept visible when collapsed. None are kept visible by default. Copy as PNG and Copy question + reply are additional actions without separate pin controls.

### Formula buttons

Choose In replies or Preview while entering formulas first. They store independent preferences. The preview example can switch between an inline formula, a display formula, and completion; choosing an example does not change your saved feature preferences.

| Setting | In replies default | Preview while entering formulas default | What it does |
|---|---|---|---|
| Show Copy PNG button | On | On | Copies the formula image to the clipboard, subject to browser write support. |
| Show Copy SVG button | Off | Off | Copies the formula as SVG, subject to the current browser's capabilities. |
| Show Copy MathML button | Off | Off | Copies the formula's MathML representation. |
| Show Save PNG button | On | On | Downloads a PNG of one formula. |
| Show Save SVG button | Off | Off | Downloads an SVG of one formula. |

Reply formula actions appear on hover. Input previews additionally require Enable input enhancement and Preview the formula at the cursor, plus a formula that can be previewed. Turning previews off preserves action preferences. Single-formula image size is set under Copy & export.

### Selection buttons

| Setting | Default | Options or range | What it does |
|---|---|---|---|
| Show selection buttons on ChatGPT | On | On, Off | Show the selection toolbar when you select text in a ChatGPT reply. |
| Show Copy Markdown button | On | On, Off | Controls selection copying. The preference applies to ChatGPT and Reader. |
| Show Annotate button | On | On, Off | Show Annotate in Reader and ChatGPT. Enable annotations on ChatGPT replies for the page button to work. |
| Show the three highlight colors | On | On, Off | Shows blue, yellow, and red highlight actions in ChatGPT and Reader. |

Turn on the ChatGPT selection buttons to edit the three actions above. Reader keeps your last choices even when the page toolbar is off.

### Message directory

| Setting | Default | Options | What it does |
|---|---|---|---|
| Refresh message directory | Shown | Show, Hide | Displays a refresh button above the arrow controls. It reloads the page, so keep a copy of unsent text and temporary excerpts first. |
| Show navigation arrows at bottom right | On | On, Off | Shows Previous and Next. Set the arrow keys separately under Keyboard shortcuts. |

### Keyboard shortcuts

Open **Buttons & shortcuts → Keyboard shortcuts**. Select a command and record a new combination, disable a command, clear its binding or reset to the default. Turning off all shortcuts keeps your assignments. Review any overlapping command before replacing its binding.

| Command | Mac default | Windows / Linux default | Where it applies |
|---|---|---|---|
| Enable shortcuts | On | On | Global. Automatic prompt suggestions have their own preference. |
| Copy selected Markdown | Command Shift C | Ctrl Shift C | Select reply text. |
| Add annotation | Control Shift N | Shift N | Select a passage to annotate. |
| Highlight in default color (yellow) | Control Shift H | Shift H | Select a passage that can be saved. |
| Blue / yellow / red highlight | Control Shift B / Y / R | Shift B / Y / R | Select a passage that can be saved. |
| Previous / next message | ← / → | ← / → | Browse messages. These commands pause while typing. |
| Search this conversation | Command Shift F | Ctrl Shift F | Find each occurrence in questions and replies that have loaded. |
| Open prompt suggestions | Control Shift P | Alt Shift P | In the composer, filter the list by title or trigger. |
| Open prompt library | Unassigned | Unassigned | Record your own shortcut if desired. |

**Suggest prompts after a backslash** under Automatic suggestions controls the same preference as Writing & prompts. Turning it off still lets you open suggestions with a shortcut.

## Data & backup

| Setting or action | Default | Options or range | What it does |
|---|---|---|---|
| Default order in Library | Title A–Z | Newest first, Oldest first, Title A–Z, Title Z–A | Currently applies to bookmarks. Highlight and annotation lists use updated time and do not follow this setting. |
| Save only bookmark excerpts | Off | On, Off | When importing bookmarks, keep the first and last 250 characters of each question or reply longer than 500 characters. Existing bookmarks stay intact. Bookmarking a reply directly still saves the full text. |
| Export settings | Action | Export JSON file | Exports button visibility and pins, shortcut bindings, appearance, reading and export preferences. A scope notice appears before export. |
| Import settings | Action | Select settings JSON, preview, apply by category | Review differences and choose categories before applying. The limit is 128 KiB. Invalid, unknown-format, or newer-version configurations are rejected. |
| Restore previous settings | Available after an import changes settings | Preview and restore | Restores preferences saved before the latest settings import. This is not a factory reset and is unavailable without a recovery record. |
| Local backup → Export all | Action | Download Library JSON | Backs up saved bookmarks, highlights, annotations, and folders, separately from settings files. |
| Google Drive → Sign in to Google Drive | Not connected | Sign in | Connects your Google Drive. This feature is experimental; signing in does not start a backup. |
| Google Drive → Back up now | Available when connected | Manual backup | Uploads a snapshot of saved Library data. There is currently no automatic or scheduled backup switch. |
| Google Drive → Preview restore | Available when connected | Select snapshot, review, restore | Lets you inspect a cloud snapshot before confirming restoration. Opening the page does not automatically synchronize data. |
| Google Drive → Sign out | Available when connected | Disconnect | Disconnects the current backup account. |
| Google Drive backup settings | Action | Test connection, Manage cloud backups | Checks the connection and manages snapshots. Trashing a cloud snapshot does not delete your local Library. |
| Storage used | Read-only information | Current usage | Shows local extension storage usage. Storage capacity cannot be changed here. |

**Settings files exclude Library content, conversations, prompts, custom templates, account details, and credentials.** Import applies only selected categories and preserves custom templates and saved content. If settings change after the preview, select the file again to review it before applying.

If your browser or extension build can’t sign in to [Google Drive](../google-drive-backup/), use a [local backup](../privacy-storage/).

## Advanced

| Setting or action | Default | Options or range | What it does |
|---|---|---|---|
| Enable extension on ChatGPT | On | On, Off | Pause or resume AI-MarkDone in ChatGPT. |
| Step size when finding unloaded messages | 3,000 px | 1,000–5,000 px, slider steps of 400 px | How far the page scrolls at a time to find an older message. |
| Conversation reading status | Read-only information | View status, Copy diagnostics | Helps investigate missing directory, Reader, or export content. Pages without diagnostic support show it as unavailable. Copied diagnostics describe reading status, not full message bodies. |

## Settings inside Reader {#reader-settings}

Open Settings at the top right of Reader. Look under Reading display, Annotations and prompts, or Other.

| Setting or action | Default | Options or range | What it does |
|---|---|---|---|
| Reading theme | GitHub Light | GitHub Light, Solarized Light, GitHub Dark, Solarized Dark, Nord, Dracula | Changes Reader and its page preview colors. |
| Show images in replies | On | On, Off | Displays captured images and charts alongside replies. |
| How Reader opens | Full screen | Full screen, Window | Chooses how the in-page Reader opens. Window is centered inside ChatGPT; it does not mean a separate browser tab. |
| Reader font size | 16 px | 12–22 px, in 1 px steps | Changes Reader body text, with headings and code scaled proportionally. |
| Reader content width | 1,000 px | 480–1,600 px, in 20 px steps | Sets maximum body width. Content still shrinks to fit the current panel. |
| Syntax highlighting for code | On | On, Off | Adds syntax colors to existing code blocks. Turning it off still shows the code. Global Content to keep controls whether code blocks are included. |
| Show the heading outline in Reader | On | On, Off | Shows an outline on the right when a reply has at least two Markdown headings. |
| Place the prompt after copied annotations | Off | On, Off | By default, the selected prompt precedes annotations. On places it after the annotation list. |
| Annotation order | Sort by creation time | Sort by creation time, Sort by text position | Controls both annotation list order and copied annotation order. |
| Manage saved prompts | Open list | Open shared prompt list | Manages the same prompts as the entry under global Writing & prompts. |
| Annotation copy format | Built-in template | Edit text, insert selected text/annotation placeholders, Preview, Restore default | Defines how selected text and annotations are combined. The built-in template wraps both parts in English instructions and tags. Custom templates are excluded from Export settings. |
| Separate Reader notice | Shown on first opening | Reset notice | Shows the usage notice again the next time you open a separate Reader from the page buttons. |

Drag or resize Reader in window mode. Its content width setting still applies.

See [Reader](/ai-markdone/en/manual/reader/) for step-by-step instructions and [Annotations](/ai-markdone/en/manual/annotations/) to learn how to save, copy, and restore annotations.

## Page setup in PDF drafts {#pdf-draft-settings}

In [Export messages](../export/), choose **PDF → Preview & edit → Page setup**. These choices apply to the current draft.

| Setting | Default | Options |
|---|---|---|
| Theme | Formal | Formal, Clean, Notes |
| Paper | A4 | A4, Letter |
| Margins | 20 mm | 8–36 mm in 1 mm steps |

Check final pagination and scaling in your browser’s print preview.
