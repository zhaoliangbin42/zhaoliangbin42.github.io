---
title: "Back up your Library to Google Drive"
description: "Manually back up saved bookmarks, highlights, annotations, and folders to your own Google Drive, then preview a safe merge before restoring."
type: "ai-markdone"
amd_lang: "en"
page_kind: "manual_feature"
manual_feature: "google-drive-backup"
translation_url: "/ai-markdone/manual/google-drive-backup/"
---

After signing in to Google Drive, choose **Back up now** to save a snapshot of Library to your own account. New bookmarks and highlights go into the next backup you start. This feature is experimental.

## Connect and back up

1. Go to **Settings → Data & backup → Cloud backup** and select **Sign in to Google Drive**.
2. Review the permission request and choose your account. Check the account when you return. Use **Test connection** in backup settings if needed.
3. Select **Back up now**. Wait for both upload and verification to finish, then check the time shown in the backup list.

If this build shows Google Drive as unavailable, make a [local JSON backup](../privacy-storage/) first.

Look in `AI-MarkDone/Backups/bookmarks`. Despite the folder name, a full backup also contains highlights, saved annotations and folders. Drafts, temporary excerpts, prompts, extension preferences and authorization credentials are excluded.

## Restore on another computer

Choose **Preview restore** and select a backup by date. Review new items, duplicates and conflicts before choosing **Merge into local Library**. If you already have notes in this browser, export a local copy first.

- Items unique to this browser stay. New items from the backup are added.
- Duplicates are skipped. The local version wins a conflict.
- An older file that contains only bookmarks restores only those bookmarks.

## Delete files, sign out or retry

Moving a backup to Drive trash leaves your local Library intact. Deleting items locally leaves earlier snapshots intact. Signing out disconnects the account. Uploaded files stay in Drive.

An interrupted upload can leave a file in Drive. Look for the verification message before relying on that file. If verification fails, the extension tries to remove the incomplete upload. If cleanup fails too, check the file’s time before removing it yourself. Keep the local data, test the connection and start a fresh backup.

See [Privacy](/ai-markdone/en/privacy/) for details about authorization.
