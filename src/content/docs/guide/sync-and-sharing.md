---
title: "Sync and sharing"
description: "Keep a universe in step across devices with git, see whether your devices are in sync, and send documents, notes and canvases to other people."
---

A universe syncs through git. Minerva commits your changes on a schedule, then pulls and pushes them to a remote you choose. To give someone a copy of a single document, note or canvas, send it to them in Minerva or publish it as a web link.

Sync is off until you turn it on, and a universe with no remote stays on your device.

## Turn on sync

1. Open **Settings → Universe** and find **Git autocommit**.
2. Switch on **Enable autocommit**. **Also push when a remote is configured** and **Also pull from remote** are on by default.
3. Set **Check every** (5 minutes unless you change it) and, if you like, a **Default commit message**.
4. Click **Save**.

Each pass commits what changed, pulls, then pushes. What a pull, or a [reset to the remote](#when-the-histories-are-unrelated), brings in shows up in the library, search and notes without reopening the universe, and in anything you have open. That covers notes, boards, canvases, spaces, graphs, the calendar and a document's highlights. **Sync now** runs a pass straight away with the saved settings and says how it ended. Below the remote, the panel shows when sync last reached it and any error it's stuck on. A network failure raises one notification and stays quiet until the error changes, so working offline doesn't fill your notifications.

If your changes can't be committed, a notification says why. On a computer, sync stops there, with `Sync stopped: changes not committed`. It means a git hook or commit signing refused the commit, or a merge or rebase you started in the folder isn't finished. Nothing is pulled or pushed until you fix it, so a half-finished merge never reaches your other devices. On a phone or tablet, where it usually means a file couldn't be read, the pass still pulls and pushes what was already committed.

A universe made with **New universe…** already has a git repository, and so does a cloned one. If the panel says **Not a git repository**, run `git init` in the folder.

## Choose where it syncs

In **Settings → Universe**, the **Location** row shows the universe's remote, or **None. Commits stay local.** Use **Add remote** or **Change** to enter any git URL.

A **cloud workspace** is a git remote hosted on the Minerva website. It authenticates with your Minerva account, so there's no token to set up. Workspaces are created on the website, grouped by organization, and **Manage** opens that page. Once a universe's remote is a cloud workspace, its name, organization and your role appear under the remote.

Cloud workspaces and organizations are turned on for each account by the Minerva team. Until they are, the universe picker and Settings don't show cloud workspaces, and the website doesn't show organizations. Minerva notices the change within 15 minutes, without signing in again. Any other git remote works either way.

| Role | Can |
| --- | --- |
| Owner, Admin | Pull, push and manage members |
| Collaborator | Pull and push |
| Viewer | Pull, but not push |

:::caution[Cloud workspaces aren't encrypted]
A cloud workspace is an ordinary git repository on the Minerva server. Minerva doesn't encrypt it first. Only web links are encrypted on your device.
:::

## Set up another device

On the **Open a universe** screen, either:

- pick a workspace under **Cloud workspaces**, which fills in the **New universe** form for you, or
- choose **New universe…** and enter a **Name**, a **Location** and the repository's URL under **Clone from a Git repo (optional)**.

With a URL entered, two more options appear. **Shallow clone (faster, no history)** downloads only the latest snapshot, which suits a big repository. **Use a different remote (optional)** points `origin` at another repository after cloning, for when you can only read the source. Then click **Clone & open**. A cloud workspace opens with sync already on.

To connect a universe you already have, copy the clone URL from the workspace's page on the website and paste it into **Add remote**. The first push sets the upstream. If the remote already has commits, the next sync merges them in. If the two share no history, sync pauses and asks [**Reset to the remote?**](#when-the-histories-are-unrelated).

:::note[Android]
An Android universe lives in the app's own folder, so a second universe has to be a clone into a subfolder of it. See [Platforms](platforms.md).
:::

## Your devices

With **device awareness** on, your devices signed in to the same Minerva account know about each other. They know which are online, whether each has your universe in sync, and which one runs [Ultraresearch](ultraresearch.md). You can also open something on another device from this one.

1. Open **Settings → Devices**. To choose what this device is called before anything is shared, fill in **This device's name** first. Left empty, a Mac uses its computer name, other computers their host name, and a phone or tablet its kind, such as **iPad**. You can change the name at any time.
2. Switch on **Device awareness**. Do the same on each device you want in the list.

The switch belongs to the computer you turned it on at. A computer set up from another one's settings starts with it off, and so does one you rename.

**Your devices** lists every device with its kind, app version, and **Online** or when it was last seen. **This device** marks the one you're on, and **Running Ultraresearch** the one the voice assistant runs on. Each other device shows where it stands against the universe open here:

| Badge | Means |
| --- | --- |
| **In sync** | It's on the same commit, with nothing uncommitted |
| **2 behind** | It hasn't pulled this device's latest commits yet |
| **2 ahead** | It has commits this device hasn't pulled yet |
| **Diverged** | Both have changed since they last synced. The next sync merges them |
| **Uncommitted changes** | It's on the same commit but has edits it hasn't committed |
| **Different universe** | It has another universe open |

**Sync now** syncs this device, asks every other online device with the universe to sync, then syncs here once more to bring in what they pushed. A device that couldn't sync is named with the reason, such as a conflict that needs you or a push that failed. **Refresh** asks the server for the latest state. The bin icon forgets a device. A device that still has awareness on comes back the next time it's online, so turn it off there to keep it away.

The same view is on the Dashboard as **Devices**, once another device has reported.

### Ask the assistant

The [AI assistant](research-assistant.md) can use your devices too:

- "Are my devices in sync?" or "Is my iPad on?"
- "Open this on my iPad." It opens what's on screen, or a document, note, page or search you name. A device that's asleep gets it when it next opens Minerva, within 2 minutes.
- "Sync my devices."

A document or note only opens on a device that has the same universe open. A page such as the calendar opens anywhere.

### What it shares

Each device sends your Minerva account its name, kind and app version, whether its window is in front, and for the open universe only a fingerprint of its git remote, its branch name, its commit ids and counts, and whether the last sync failed. No titles, paths, contents or remote addresses leave the device that way. A request to open something on another device carries the document's id, the note's path or the search text. It waits up to two minutes for that device, and the server deletes it ten minutes after it was sent. The answer says only whether it worked, or a short code for why not. Turning device awareness off removes this device from the list.

:::note[Phones and tablets]
iOS and Android only check in while Minerva is open in front, so a phone in your pocket reads as asleep. **Sync now** and "open this on my phone" reach it the next time you open Minerva there.
:::

## When a document changed on two devices

An open document is never saved over a version it didn't load. When a board, the calendar, a graph, your saved connections or a document's highlights changed on another device while you were editing here, the two are combined. Cards, events, connections and highlights added or removed on either device are kept that way, and an edit wins over a deletion. If the same detail of a card, event or highlight changed differently on each, such as two different titles, both versions are kept, one after the other, so you can keep either.

A note you have unsaved edits in says that it changed, with **Use the version on disk**, **Keep my version** and **Save mine as a copy**. A file open in a project's editor asks the same. Where two versions can't be combined, such as a canvas or a board column renamed on both devices, the other device's stays in the file and yours is saved beside it as a `(conflicted copy)`.

A file that exists but can't be read, for example after a hand edit, opens with an error instead of empty, and is left as it is. Changes you make meanwhile are saved to a conflicted copy.

When a file can't be saved, for example because the disk is full, a message says why. Your changes are kept for as long as Minerva stays open.

## When both sides changed the same lines

Sync merges remote changes by itself, also when this device and another changed the same lines of a file. Each such file is settled this way:

- **Boards, the calendar, spaces, graphs and a document's highlights** are combined item by item, as [an open document](#when-a-document-changed-on-two-devices) is. A board whose column, tag, view or name changed differently on each device keeps the other device's in the file, and this device's whole board is saved beside it as a conflicted copy.
- **A document's reading position**, and whether it's marked as read, keep the one set later.
- **The universe's `README.md`** keeps both devices' edits to your own text. The index Minerva writes into it is rebuilt anyway.
- **The assistant's memory** keeps what either device added.
- **Any other file**, such as a note or a PDF, keeps this device's version, and the other device's is saved beside it as `<name> (conflicted copy <date>)`, numbered when that name is taken. You can keep either and delete the other.

A file deleted on one device and edited on the other keeps the edit. Nothing either device committed is lost. When a file was kept twice, a **Kept both versions** notification names the copies. If you have unsaved changes to one of those files at that moment, sync leaves everything as it is and settles it on its next pass.

### When the histories are unrelated

Two universes started separately share no history, so they can't be combined file by file. Sync pauses and you get a `Sync paused: local and remote conflict` notification. The same happens if settling fails, for example on a computer whose git is older than 2.38. It leads to **Reset to the remote?**, which says how many commits and files a reset would discard on this device, counted when it opens:

- **Reset to remote** discards those commits. A copy stays in git under `refs/minerva/before-reset/`, named for the moment of the reset, and `git merge` with that name brings them back. If you edited something while the prompt was open, nothing is reset and it asks again with new counts.
- **Keep local** leaves everything as it is. Sync stays paused until you resolve the conflict yourself in git.

## Connect a private git host

Open **Settings → Git accounts**, click **Add account**, and paste any repository URL on that host. Use `https://` for a personal access token, and `ssh://` or `git@` for a key. The **New universe** form walks you through the same steps when a clone fails for lack of credentials. Secrets stay in your device's keychain. Removing an account deletes its token or key from the device, so it asks first and can't be undone.

:::note[Desktop and mobile differ]
**iOS and Android** run git inside the app. They use your token for HTTPS, and for SSH they generate a key on the device for you to add to your provider. GitHub, GitLab, Bitbucket and Codeberg host keys are built in. Any other server's key is shown once for you to check, then listed under **Trusted SSH hosts**.

**macOS, Windows and Linux** run your system's `git`, which has to be installed. A token saved in **Git accounts** is used for every HTTPS clone, pull and push to its host, sync included. SSH uses your own ssh keys and `known_hosts`.
:::

## Use a folder sync tool instead

A universe is a normal folder, so Dropbox, iCloud Drive or a USB stick can carry it. Close it on one device before opening it on another. Minerva keeps a lock file in the folder, and if it finds the universe in use it asks **This universe looks open elsewhere** before **Open anyway**.

On iPhone and iPad, a universe in iCloud Drive can use git sync too. When iCloud has removed a file from the device to save space, sync doesn't commit until the file is downloaded again. The notification names the file, and nothing is recorded as deleted.

:::caution[Open a universe in one place at a time]
Opening a universe in two places at once can lose workspace changes and corrupt the search index. A folder sync tool also copies `.research-platform/`, which holds that index and any API keys you saved for this universe.
:::

## Send a copy to people

**Send in Minerva** gives people in your organizations a copy of a document, note or canvas. Organizations and their members are managed on the website. It appears once organizations are turned on for your account, like [cloud workspaces](#choose-where-it-syncs), and people without them aren't offered as recipients.

1. Open the item's details panel. On the **Info** tab, the **Share** section has **Send in Minerva**. A canvas also has **Send to people…** in its toolbar menu.
2. For a document, choose what goes along under **Include**, which offers **My notes**, **Highlights** and **Tags**. Its details and files always go.
3. Under **Send to**, tick people, or a whole organization. Anyone who joins later doesn't get it.
4. Click the send button, which says how many people it reaches.

Each person gets an email and a notification, and the item waits under **Shared with you** at the top of their notifications panel, with **Accept…** and **Decline**. Accepting asks where it goes:

- A document joins their Library, with **Also add to folder** for placing a link to it among their folders. If they already have it, they can choose **Add their notes, highlights and tags to my copy** or **Keep it as a separate copy**.
- A note or canvas goes in the folder they pick under **Put it in**.

The two copies are independent from then on. Use a cloud workspace for ongoing collaboration. The files wait on the Minerva server without being encrypted first, and a share nobody answers expires.

## Publish a web link

A web link puts an encrypted copy at a private address on the Minerva website, for people who don't use Minerva.

1. Click **Web link** in the **Share** section, or **Share as web link…** in the item's right-click menu.
2. For a document, choose its notes and canvases under **Include with the PDF**. A note publishes its text and images. A canvas publishes an exported picture.
3. Under **Who can open it**, choose **Anyone with the link**, or **Only people with a password** and enter a **Password** of at least 8 characters, or click **Generate**.
4. Set **Link expires after**, from 1 to 30 days. The default is 7.
5. Click **Create link**, then **Copy link**.

To stop while the link is being made, click **Cancel** or close the dialog. Nothing is left on the website.

The copy is encrypted on your device and decrypted in the viewer's browser, so the server never sees the contents.

- **Anyone with the link.** The key that decrypts it is the part of the link after the `#`, which browsers never send to the server. Send the whole link. Anyone it's forwarded to can open it too. With **Show the title in link previews** on, apps such as Teams, Slack and Messages show the title when the link is pasted, and for a document its authors, venue and year. Those are then stored unencrypted on the server. Turn it off and previews say only that it's a shared paper, note or canvas.
- **Only people with a password.** Send the password separately from the link. It can't be recovered, and without it the link shows nothing. The server never sees the password or the title, and previews say only that it's a shared paper, note or canvas.

See [0038](../decisions/0038-web-links-without-a-password.md) for why links work this way.

To end a link early, reopen the dialog and use **Take down** under its live links, or take it down from your dashboard on the website. Expired links are deleted.

## Hand a file to another app

**Share** in the same section opens your operating system's share sheet with the item's file. Which apps appear is up to the OS. The **Files** section of the **Info** tab has **Save a copy…** and **Reveal** on desktop.

:::note[Linux]
Linux has no share sheet, so **Share** doesn't appear. The **Files** section offers **Email…** instead, which attaches the file through `xdg-email`.
:::

## Export a citation

On a document's **Info** tab, **Export citation** shows its **BibTeX** or **RIS**, ready to copy or save. To send documents to Zotero, see [Extensions and integrations](integrations.md).

## What uses your account

Cloud workspaces, **Send in Minerva**, web links and device awareness go through your Minerva account and the Minerva server. Git remotes on other hosts, folder sync tools, the share sheet and citation export don't. See [Getting started](getting-started.md) for signing in, and [Online services](../architecture/services.md) for what each service does.

## Where it's stored

- **Commits and history.** They are in the `.git` folder inside the universe.
- **Settings for this universe**, including API keys for OpenAlex, Semantic Scholar, EPO and Zotero, are in `.research-platform/settings.json`. Autocommit keeps `.research-platform/` out of commits, so it stays on each device and you enter those keys again on the next one. It also keeps out the files Finder and Windows Explorer leave in folders, such as `.DS_Store`.
- **Git tokens and keys.** They are in your device's keychain.
- **Links you published.** They are remembered on this device, so the dialog can list them against the item.

## Related

- [Platforms](platforms.md) covers what differs on each operating system.
- [Extensions and integrations](integrations.md) covers Zotero, Obsidian and Notion.
- [Online services](../architecture/services.md) covers the boundary between the app and the server.
- [Security and privacy](../architecture/security-and-privacy.md) explains how credentials are handled and what leaves your device.
