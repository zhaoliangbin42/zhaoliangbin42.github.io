# Liangbin Zhao · Academic homepage

The site is Liangbin Zhao’s bilingual academic homepage. Introduce his research first and give publications, software, notes and a printable CV their own destinations. Preserve the author’s personal voice in the blog and About page. The drawing, type, and color rules below apply across the site.

## Architecture and boundaries

- Keep Hugo static generation, Markdown page bundles, and `publishDir = "docs"`.
- Production templates live in root `layouts/`. Hugoplate, Tailwind, and external Hugo module dependencies have been removed.
- Personal pages use native Hugo Chinese/English translations (`index.md` / `index.en.md`). Chinese URLs stay unchanged; English lives under `/en/`.
- AI-MarkDone is an independent product site at `/ai-markdone/`, with its existing English URLs under `/ai-markdone/en/`. Its `amd_lang` and `translation_url` fields are the language source of truth. Keep its own header/footer and one return-to-blog entry.
- Mappamory / 好友迹 is a portfolio entry linking to `https://mappamory.com` in a new tab. Its Chinese positioning is exactly “你的好友地图通讯录”. No local Mappamory product site.
- Build real HTML for every route. JavaScript enhances motion, filters, copying and reading aids; it must not be required to read the content or follow navigation.

## Tokens and type

Shared tokens live in `assets/css/signal.css`. Product and reading surfaces consume them.

| Token | Value | Purpose |
| --- | --- | --- |
| `--paper`, `--page` | `#ffffff` | Page background |
| `--brand-ink` | `#161c30` | Name and headings |
| `--ink` | `#1b2131` | Body text and titles |
| `--secondary` | `#485269` | Summaries |
| `--muted` | `#606a80` | Dates and metadata |
| `--link`, `--accent` | `#354abd`, `#495de5` | Text links and button fills, graphic accents and focus |
| `--accent-rule` | `#a4b0ef` | Accent rules |
| `--rule`, `--soft`, `--tint` | `#e3e7f2`, `#f5f7fc`, `#edf1ff` | Fine rules, code surfaces and selected controls |
| `--gutter` | `clamp(20px, 5vw, 72px)` | Shared page edge spacing |
| `--container-prose` | `720px` | Reading measure |

The root uses `system-ui` for Chinese and Latin text. Display headings and navigation inherit this native sans family. Use weight, size, spacing and grouping to convey hierarchy. Keep Chinese tracking natural. Code uses a system monospace face. Equations and original scientific illustrations retain their mathematical notation.

- Pair the circular Z with the author’s name in the masthead. Keep the PhD suffix legible beside the name. Use relative font sizes and test the English and Chinese layouts at enlarged text sizes.
- Keep index mastheads sparse. Give the blog and bibliography a common typographic rhythm. Group entries by publication year. Article titles open with a short summary by default. A compact view hides summaries and illustrations. Use reading_summary first, summary second and the Hugo excerpt as fallback. Choose archive_image only when an illustration helps identify the story. Paper titles, authors and venues stay visible while abstracts and figures expand in place. Keep research figures with the work they illustrate.
- Article heading: 32–50px desktop, 29–36px mobile, balanced wrapping. Long titles must not end with an isolated one- or two-character line.
- Article body: 18px / 1.85 desktop and tablet; 17px / 1.85 on phones.
- Code: system monospace with readable syntax contrast.

## Layout and interaction

- Group short, independent items in cards. Use shared insets, responsive corners and two soft shadow layers on the white canvas. Featured notes have a pale indigo wash. Whole-card links lift slightly with a fine pointer. A visible keyboard outline, increased-contrast edges and forced-color system outlines keep entry points discoverable. Use one link surface for single destinations and separate links for papers with multiple resources. Long articles and printable CVs retain document flow.
- The main navigation links to publications, the blog, software projects and the academic CV. The footer links to the personal About page. Both language versions use matching destinations.
- Language switching goes to the corresponding page and preserves the topic. Do not present an untranslated body as an English article.
- One continuous wave flows beneath the profile links and rises to the right of the author’s name. On smaller screens it spans the width below the introduction. Keep text, links and controls clear as the layout reflows. Provide a pause button and a static frame. Stop the clock off screen or when the tab is hidden. Reduced motion starts paused.
- Place the CV and blog entrances below the name and research introduction, with external profiles on a quieter line. Show the two selected papers as paired figure cards on desktop and in reading order on phones. Keep the homepage figures static and uncropped. Readers follow the paper title or the resource links below the caption.
- The personal masthead gains slight material separation after a reader scrolls. Its native menu and touch targets adapt to available space and larger text. Reduced transparency uses an opaque surface. Reduced motion suppresses transforms and starts the cover at rest. Readers control their own scroll position.
- All interaction must work with keyboard focus, meaningful labels, and a visible focus outline. Mobile menus must fit the screen and close with Escape.

## Reading

- Keep article titles, summaries and bylines together above the first section. The date, author and translation link sit in the margin on wide screens and return to the text flow on narrow screens.
- Prose width is 720px. Use a separate sticky table of contents on wide screens and native collapsible contents on mobile.
- Keep original article URLs and Giscus `pathname` mapping so existing Chinese discussion threads remain associated.
- Preserve authored formulas, code, images and references when translating. Fix research-content errors only in a separately requested editorial change.
- MathJax loads only for math pages; Goldmark passthrough preserves TeX. Both display and unusually long inline math scroll within the formula, never the page.
- Tables, code blocks and Mermaid diagrams are contained. Images preserve aspect ratio and link to actual page resources in both languages.
- Keep a chronological blog index in static HTML with one raised surface per year and the site’s page size. Readers can browse without scripts. Preserve topic, year, keyword and summary preferences through result navigation.
- Build one search index per language from the published Hugo content. Fetch it when a reader searches or filters. Site search is available from the personal masthead and with Command/Control + K. Keep paper metadata, research code, software, profile information and the matching product guide language searchable.
- Provide copy feedback for code, reading progress, keyboard navigation and an actionable empty state.
- Print output hides navigation and reading controls.

## Assets and content

Page surfaces are pure white at every breakpoint. Use graphite for text, iris blue for graphic accents, and a deeper indigo for links. The wave shifts from cyan to indigo and violet, finishing in a trace of rose. Reserve light neutral surfaces for controls, tables and code. Use original scientific figures for research and real product screenshots for software. Keep plots uncropped with the original axes and colors; preserve screenshot proportions. Use the author’s original workbench illustration on the personal About page. The canvas renderer lives in `assets/js/academic-figure.js`. Its static frame is `assets/brand/particles.webp`. The homepage share image `static/images/signal/signal-particles.png` pairs that frame with the author’s name on white. Other personal pages keep the optical share image. Publication pages retain the original axes, labels and color scales of research figures.

The author illustration and portfolio media live under `static/images/signal/`; AI-MarkDone assets remain under `assets/ai-markdone/`. Use the real logos. AI-MarkDone imagery uses real extension components with safe example data. The directory, PDF editor, library and settings views use the extension’s local component harness.

`data/signal/research.json` is the publication metadata source of truth. Home copy is in `data/signal/home.json`. Product manual navigation is in `data/ai_markdone/manual_nav.toml`. Do not reproduce these inventories in JavaScript.

Keep the About page concise. The CV lists documented education, publications, software and public contact information; omit unsupported titles and dates. Historical author backups and theme demo pages stay as drafts.

## Validation and publishing

For source-only work, build with `npm run build -- --environment preview`; output goes to `/tmp/liangbin-site-preview` and build statistics are disabled. Run product and whole-site verification against that output, then inspect desktop and phone layouts, navigation, languages, article formulas, code copying, menus and reduced motion.

The normal `npm run build` still creates `docs/` for an explicitly requested release. Never hand-edit it. Do not commit, push, or publish unless the user asks.

## Author voice and hierarchy

- Preserve the personal blog's author voice and approved copy (Git baseline `44411eb`). AI-MarkDone copy follows the October 15 product-site brief: explain current actions and outcomes in plain language, based on the plugin source. Use Apple writing guidance for clear hierarchy, consistent control names, useful context, and complete instructions; avoid slogans and internal design-process wording. Keep the earlier removals of advisor details, detailed biography and production notes.
- H1, section H2 and item H3 must form a consistent descending type scale. A featured item must never visually outrank its containing section.
- Keep parallel entries distinct with consistent depth and space between items; keep their metadata, titles and descriptions close together. Manual links retain the group structure from their navigation data.

## Product content

- The product homepage offers switchable previews of the PDF draft, directory and library. It explains features with examples; workflows teach complete tasks; the manual is a feature and settings reference. FAQ is integrated into the manual, with old URLs redirected.
- Product navigation includes Workflows, Manual and Contact. Preserve a privacy policy link in the footer.
- Show the actual extension UI with non-sensitive example content. Keep images unframed at a readable scale; no private chats, accounts, or decorative collage effects.
- State persistence and selection conditions explicitly. Distinguish temporary excerpts, session annotations, saved annotations, highlights, bookmarks, and manual backups.

## Product layout and capture quality

- Product marks retain the original wide aspect ratio; never resize them to a square.
- Workflows and manuals share the same navigation rail and article shell, with a 24px desktop column gap.
- Homepage feature explanations use text beside screenshots on desktop. Do not stretch reading or Library screenshots across the whole page.
- Use educational prompts for ChatGPT captures. Capture the extension’s live components with local sample data for panels that display saved or historical information. Capture at high pixel density, crop out unrelated UI, and keep lossless responsive images with an original-size viewing link. Remove added gray picture frames.
- Both Chinese and English product pages share English-interface screenshots: `reader.png`, `library.png`, `composer.png`, `settings.png`, `directory.png` and `pdf-editor.png` under `assets/ai-markdone/images/guide/`. Localize alt text and captions, not screenshot files; do not add language suffixes.

## Markdown articles

- Research paper details, code notes, and blog posts share the same Markdown article layout. Keep paper explanations in their bilingual content files; publication metadata and BibTeX remain in `data/signal/research.json`, rendered as ordinary lists and fenced code with the `publication` shortcode.
- The visible navigation name is 博客 / Blog; retain `/writing/` and existing article URLs.
- Body text stays 18px on desktop and 17px on phones. Code and tables retain readable sizes and scroll within focusable regions; figures open the original image without decorative frames.

- Research entry pages must show the complete simulation article, including parameter blocks, result figures, repository structure, and presentation instructions. Use `content_source` to share the corresponding bilingual `content/codes/` Markdown body and table of contents; never replace it with a shorter overview behind another link.


## Personal mark

The personal masthead pairs Liangbin Zhao’s name with a circular Z. The space between two identical shapes, rotated 180° apart, forms the letter. The upper half is muted plum (`#654063`), the lower half is aubergine (`#39283e`), and the cap is nearly black (`#302037`). Reserve copper (`#ab7639`) for the tassel. Align the center of the circle with the name. Keep the square artwork proportional.

`assets/brand/z-signal.svg` is the editable master. `assets/brand/z-signal-tab.svg` widens the letter, simplifies the cap and uses lighter colors on dark tabs. `assets/brand/z-signal-touch.png` is the 180px home-screen icon on white.
