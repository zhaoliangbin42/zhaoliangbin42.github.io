---
title: "Back up, import, and move your Library"
description: "Distinguish full Library backups, selected-bookmark exports, message files, and settings files when moving saved bookmarks, highlights, annotations, and folders."
type: "ai-markdone"
amd_lang: "en"
page_kind: "manual_feature"
manual_feature: "privacy-storage"
translation_url: "/ai-markdone/manual/privacy-storage/"
---

Moving to a new computer? Export **Library** to take your highlights and annotations along with your bookmarks. Export **Settings** separately to keep your shortcuts, toolbar choices and reading preferences.

| What to take with you | Where to start |
|---|---|
| Bookmarks, highlights, saved annotations and folders | Settings → Data & backup → Local backup → Export all |
| A few bookmarks | Library → Bookmarks → Select the items → Export selected |
| Extension preferences | Settings → Data & backup → Settings file → Export settings |
| An exchange someone else can read | [Export](../export/) below the reply, then choose Markdown, an offline ZIP, PDF or PNG. |

## Move a whole Library

1. In the original browser, choose **Export all** and copy the downloaded JSON to your new computer. **Library → Bookmarks → More → Export Library** also produces a full backup.
2. If the new browser already has saved items, export them separately first.
3. In the new browser, open **Library → Bookmarks → More → Import Library**. Selecting the original JSON starts the merge.
4. Review the import result. Open a few bookmarks and highlights and check your notes and folders.

The merge adds new items, keeps local-only items, skips duplicates and keeps the local version of a conflict. Older bookmark files restore bookmarks alone. A saved excerpt stays an excerpt after import.

## What else should I keep?

A full Library backup includes empty bookmark folders and the conversation details stored with highlights and annotations. Copy any temporary excerpts, page-only annotations and unsaved edits you need before reloading or uninstalling.

In the new browser, choose **Import settings** under **Settings file** and review the changes by category. Use **Restore previous settings** to undo that import. Keep a separate copy of any saved prompts or custom annotation templates you rely on. Neither JSON file includes those texts or account credentials.

## Where do my notes live?

Library belongs to the current browser profile. Signing in to the same ChatGPT account on another computer won’t bring those notes across. You can also back up and restore manually with [Google Drive](../google-drive-backup/). Keep backups private because they can contain your notes and original passages.
