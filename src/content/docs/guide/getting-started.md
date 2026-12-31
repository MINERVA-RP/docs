---
title: "Getting started"
description: "Install Minerva, sign in, open your first universe and bring in your papers."
---

Install the app, sign in, and point it at a folder. Setup takes a few minutes, and you can skip any optional step and come back to it in Settings.

## Install

Get the latest build from the [download page](https://aboutminerva.com/download), or use a one-line installer:

```bash title="macOS and Linux"
curl -fsSL https://aboutminerva.com/install.sh | sh
```

```powershell title="Windows"
irm https://aboutminerva.com/install.ps1 | iex
```

| Platform | Needs |
| --- | --- |
| macOS | An Apple Silicon or Intel Mac on macOS 11 or later. On an Intel Mac, use the one-line installer. |
| Windows | Windows 10 or 11, 64-bit. Installs per user, no admin rights needed. |
| Linux | x86_64 with glibc 2.39 or newer (Ubuntu 24.04 or later), plus FUSE 2. Install it with `sudo apt install libfuse2t64`. |

Once installed, Minerva updates itself. See [Platforms](platforms.md) for the iOS and Android betas and for what each platform supports.

:::caution[If the macOS app never opens]
If the app bounces in the Dock and nothing appears after you install from a downloaded disk image, macOS has quarantined it. Clear the flag once:

```bash
xattr -dr com.apple.quarantine "/Applications/Minerva.app"
```
:::

## Sign in

Minerva asks you to sign in to a Minerva account, with a verified email address, before it opens. You create the account on the [website](https://aboutminerva.com/register), which asks for an invite code. Once you're signed in the app works offline, and your library stays in your own folder. See [Models and privacy](models-and-privacy.md) for what's sent where.

There are two ways to sign in:

- **Sign in with your browser** opens the website. Sign in there, then choose **Continue to Minerva**, and the app is signed in. On a Mac or PC the browser tab then says you can close it, and a phone asks to open Minerva.
- **Use email and password instead** signs in inside the app.

Every sign-in with a password also asks for a 6-digit code that the website emails you, and there's no way to turn that off. If the email doesn't arrive, choose **Send a new code**. A code works for 10 minutes.

To skip the password and the code, add a passkey on the website, under **sign-in & passkeys** in your dashboard. A passkey signs in with Face ID, Touch ID, Windows Hello, your phone or a security key. Use it on the website, or through **Sign in with your browser**.

Resetting your password signs you out of every device, so each one asks you to sign in again.

The sun and moon button under the sign-in card switches the theme. Each click moves on, from light to dark, then to **Auto**, which follows your system. The same button sits under the universe picker, and in **Settings → Appearance**.

## Open a universe

A [universe](index.md#the-words-youll-see) is the folder that holds your work. On the **Open a universe** screen, choose one:

- **New universe…** asks for a **Name** and a **Location**, then makes a folder of that name there and starts a git repository in it. To bring down a universe you keep in a git repository instead, from GitHub, GitLab, Bitbucket or any Git URL, also fill in **Clone from a Git repo (optional)**.
- **Open existing universe…** opens a folder that's already a universe.

On Android the universe lives in the app's own folder, so **New universe…** makes it there straight away, and **Clone from Git repo…** brings down another one.

## Run through the setup

A new universe opens a short **Welcome to Minerva** setup. Each step applies straight away, and **Skip setup** leaves at any point:

1. **Appearance.** Set your theme and editor preferences.
2. **Voices.** On a computer, these are optional downloads for dictation and reading aloud.
3. **AI.** Connect a provider you have access to. See [Models and privacy](models-and-privacy.md) for the options, including fully local ones.
4. **Import.** On a computer, bring in a library from Zotero, Obsidian or Notion.
5. **Privacy.** Choose whether to share anonymous usage data.

Everything here is also in Settings, so you can change it later.

## Bring in your first papers

Click the **Import** icon in the icon rail on the left and paste an arXiv link, a DOI or a PDF link. You can also drop files anywhere in the window. On a phone, tap **+** at the top of **Home** or **Library**, or **Save** on any paper in the Home feed. Minerva fetches the details, files the paper in your library and makes its text searchable. [Library and import](library-and-import.md) covers every source, including batches and whole libraries.

Then open a paper in the [reader](reader.md) and put your [notes](notes-and-writing.md) beside it.

## Learn your way around

- <kbd>Cmd/Ctrl</kbd> <kbd>/</kbd> lists the [keyboard shortcuts](../reference/shortcuts.md), and you can rebind most of them in **Settings → Keyboard shortcuts**.
- The [Dashboard](dashboard.md) shows what you were working on, what's due and what to read next.
- <kbd>Cmd/Ctrl</kbd> <kbd>Z</kbd> takes back what you did last, including deleting a document, a note or a folder. See [Undo a change](workspace.md#undo-a-change).
- [Spaces](workspace.md) keep a separate layout for each project.
- On a phone, the tab bar along the bottom has **Home**, **Library**, **Assistant** and **You**. See [On a phone or tablet](workspace.md#on-a-phone-or-tablet).
