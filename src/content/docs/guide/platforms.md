---
title: "Platforms"
description: "Which Minerva features work on macOS, Windows, Linux, iOS and Android, and what to know when installing on each."
---

Minerva runs on macOS, Windows and Linux, with beta apps for iOS and Android. Your library, reader, notes and assistant work everywhere. Tools that need a local shell, a browser engine you can embed, or files outside the app's sandbox stay on desktop.

<Screen id="devices" alt="The Minerva dashboard on a Mac laptop and on an iPhone, the same workspace laid out for each screen" />

## Reading and writing

| Feature | macOS | Windows | Linux | iOS | Android |
| --- | --- | --- | --- | --- | --- |
| Library, PDF reader, notes, canvases | Yes | Yes | Yes | Yes | Yes |
| Boards, calendar, Dashboard, network graph | Yes | Yes | Yes | Yes | Yes |
| Spaces | Yes | Yes | Yes | One pane, can't add widgets | One pane, can't add widgets |
| Full code editor (Monaco) | Yes | Yes | Yes | No | No |
| LaTeX compile | Yes | Yes | Yes | No | No |
| Terminal widget | Yes | Yes | Yes | No | No |
| Web pages inside a widget | Yes | Yes | Yes | Opens in a browser sheet | Opens in a browser sheet |
| Several windows, torn-off tabs, popped-out widgets | Yes | Yes | Yes | No | No |
| Tray icon and [quick entry](quick-entry.md) | Yes | Yes | Yes | No | No |
| OCR for scanned PDFs | Yes | No | No | No | No |

LaTeX compile needs `latexmk` and a TeX distribution on your computer, and it isn't bundled with Minerva. Phones and tablets use a lighter editor in place of Monaco.

Search text comes from PDFium on desktop and PDFKit on iOS. Android uses a smaller extractor with lower fidelity on complex or CJK layouts. A scanned PDF has no text to find unless OCR has run on it, which only macOS offers.

## AI assistant and voice

| Feature | macOS | Windows | Linux | iOS | Android |
| --- | --- | --- | --- | --- | --- |
| Anthropic, OpenAI, OpenRouter, Ollama providers | Yes | Yes | Yes | Yes | Yes |
| Command-line providers (Claude Code, Codex, opencode, Cursor, OpenClaw) | Yes | Yes | Yes | No | No |
| Apple Foundation Models | Yes | No | No | Yes | No |
| [Routines](routines.md) and outside tools | Yes | Yes | Yes | No | No |
| Dictation | Yes | Yes | Yes | Yes | Yes |
| Read aloud with the system voice | Yes | Yes | See below | Yes | Yes |
| Read aloud with the Kokoro voice | Apple Silicon | Yes | Yes | No | No |

Desktop dictation runs a Whisper model you download once. iOS uses Apple's built-in recognizer and Android the phone's speech recognition service, so there's nothing to download. Android asks for the microphone the first time you dictate. Linux's web engine often has no speech backend. When the system voice can't speak, Minerva falls back to Kokoro if it's installed and otherwise tells you how to get a voice. Intel Macs have no Kokoro voice and no voice engine, because the runtime both depend on has no Intel Mac version. There, read aloud uses the macOS system voice, a conversation pauses the microphone while Minerva speaks, and [Ultraresearch](ultraresearch.md) and "Hey Minerva" aren't available. See [Models and privacy](models-and-privacy.md).

## Sync, sharing and importing

| Feature | macOS | Windows | Linux | iOS | Android |
| --- | --- | --- | --- | --- | --- |
| Git sync | Yes | Yes | Yes | Yes | Yes |
| Cloud workspaces, **Send in Minerva**, web links | Yes | Yes | Yes | Yes | Yes |
| Universe in any folder you pick | Yes | Yes | Yes | Yes | App's own folder only |
| OS share sheet | Yes | Yes | No | Yes | Yes |
| Share from other apps into Minerva | No | No | No | Yes | Yes |
| Import by link, identifier or file | Yes | Yes | Yes | Yes | Yes |
| Import from Zotero, Obsidian and Notion | Yes | Yes | Yes | No | No |
| Obsidian literature notes | Yes | Yes | Yes | No | No |
| [Browser extensions, VS Code extension, MCP server](integrations.md) | Yes | Yes | Yes | No | No |

Desktop git uses the `git` installed on your computer, so install it first. Without it, a new universe can't start a repository. iOS and Android carry their own git and need nothing extra. See [Sync and sharing](sync-and-sharing.md).

On mobile, the Import page offers **Documents** only, and the first-run setup skips its voice and import steps. The Zotero panels under **Settings → Integrations** still show there, but they depend on a source you can only choose under **Import → Zotero** on desktop.

## The system around the app

| Feature | macOS | Windows | Linux | iOS | Android |
| --- | --- | --- | --- | --- | --- |
| [System widgets](widgets.md) | Yes | No | No | Yes | Yes |
| [Extensions](extensions.md) | Yes | Not yet | Yes | No | No |
| Quick actions on the app icon | No | No | No | Yes | Yes |
| Siri, Shortcuts and Spotlight | No | No | No | Yes | No |
| Control Center and Lock Screen controls | No | No | No | Yes | No |
| Menu bar | Yes | Yes | Yes | iPad | No |
| Text size for the whole app | Yes | No | Yes | No | No |
| App lock with a passcode | Yes | Yes | Yes | Yes | Yes |
| Biometric unlock | Touch ID | Windows Hello | No | Face ID or Touch ID | Fingerprint or face |
| Calendar reminders while the app is closed | No | No | No | Yes | Yes |
| Updates | In the app | In the app | In the app | TestFlight | Google Play |

Desktop reminders fire while Minerva is running, and any you missed appear when it next opens.

## Install

The [download page](https://aboutminerva.com/download) has every build, and [Getting started](getting-started.md) has the one-line installers.

### macOS

Minerva runs on Apple Silicon and Intel Macs with macOS 11 or later. Each has its own build, and the one-line installer picks the right one. The Intel build has no Kokoro voice and no voice engine, so no Ultraresearch. See [AI assistant and voice](#ai-assistant-and-voice).

The app is signed with a Developer ID but isn't notarized by Apple. The one-line installer sets it up with no prompts. If you install from the disk image and macOS won't open the app, or it bounces in the Dock without opening, clear the quarantine flag once:

```bash
xattr -dr com.apple.quarantine "/Applications/Minerva.app"
```

### Windows

Minerva needs 64-bit Windows 10 or 11. It installs per user, with no admin rights. The installer isn't code-signed, so a copy downloaded in a browser may trigger a SmartScreen warning. The one-line installer doesn't.

Minerva draws its own title bar, which works the way a Windows title bar does:

- **Caption buttons.** Minimize, maximize and close sit in the top-right corner. With the window maximized, a click in the screen's corner closes it. On Windows 11, resting the pointer on the maximize button opens Snap Layouts.
- **The Menu button** at the left of the title bar holds the menus. Press **Alt** or **F10** to open it from the keyboard.
- **Right-click and tray menus** follow Minerva's theme, so a dark Minerva gets dark menus on a light desktop.
- **Scrollbars** follow **Always show scrollbars** in Windows Settings, under **Accessibility → Visual effects**. With it off, they're thin and fade when you stop scrolling, as in Windows 11's own apps. With it on, they stay.
- **Mica.** On Windows 11, **Settings → Appearance → Mica** lets your desktop's colors tint the window around your work. It's off by default and takes effect the next time Minerva opens.

In the terminal, **Ctrl+Shift+C** and **Ctrl+Shift+V** copy and paste. As in Windows Terminal, **Ctrl+C** copies while text is selected and interrupts the running program otherwise, and **Ctrl+V** pastes. Windows paths with a line number, such as `src\main.py:12`, open with Ctrl+click. In code editors, **Ctrl+H** opens find and replace.

Where Minerva mentions the system's keychain, on Windows that's Windows Credential Manager, and files it deletes go to the Recycle Bin.

### Linux

Minerva needs x86_64 with glibc 2.39 or newer (Ubuntu 24.04 or later), plus FUSE 2 for the AppImage:

```bash
sudo apt install libfuse2t64
```

The one-line installer saves the AppImage as `~/Applications/Minerva.AppImage`, where the in-app updater can replace it, and adds a launcher to your applications menu.

Git tokens and the app-lock passcode are kept through the Secret Service, so you need a desktop keyring running, such as GNOME Keyring or KWallet.

### iOS and Android

Both are betas, iOS through TestFlight and Android through Google Play's testing track. The links are on the download page.

An Android universe lives in the app's own folder. To add a second one, clone a git repository into a subfolder of it.

:::caution[Uninstalling deletes an Android universe]
Android removes an app's own folder when the app is uninstalled, and the universe is in it. Anything you haven't pushed to a git remote is gone with it. Set up sync under [Sync and sharing](sync-and-sharing.md) before you uninstall or move to a new phone.
:::

On iOS and Android, **Save as…** actions (a note as Markdown, a citation, the calendar's `.ics`, a canvas image) open the share sheet instead of a save dialog. Pick **Save to Files**, Drive or any other app there. **Export PDF** for notes is desktop only.

On Android 13 and later, calendar reminders can arrive a few minutes late until you allow exact alarms. **Settings → Calendar → Exact reminder times** opens the system page for it.

## Updates on desktop

Minerva checks for a new version every 30 minutes and downloads it in the background. It never restarts on its own, because a restart closes running terminals and anything mid-task. When a version is ready, a prompt in the corner asks you:

- **Restart now** installs it and relaunches Minerva.
- **Later** hides the prompt until you next open Minerva, or until a newer version arrives.
- **Skip this version** stops the prompt, the download and the sidebar badge for that version. A newer version asks again.

**Settings → About & Updates** has **Check for updates** and **Download updates automatically** (on by default). With downloads off, the prompt offers **Download** first. A skipped version is still listed there, with **Install & restart**, if you change your mind.

If Minerva opens to **Something went wrong**, that screen also has **Check for updates** and, once a newer version is found, **Install update**.

## Related

- [Getting started](getting-started.md) to install, sign in and open a universe.
- [Sync and sharing](sync-and-sharing.md) to move a universe between devices.
- [Home screen widgets](widgets.md) for widgets on Mac, iPhone and Android.
- [Mobile widget design notes](../mobile/widgets.md) for how the widgets work on iOS.
- [iOS system integration](../mobile/ios-system-integration.md) for how Siri, Spotlight, the share extension and the iPad menu bar are built.
- [Online services](../architecture/services.md) for what each platform needs from the Minerva server.
