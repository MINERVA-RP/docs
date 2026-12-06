---
title: "The app keeps the Chrome extension up to date"
description: "The desktop app embeds the Chrome extension and keeps a folder of it current, and the extension reloads itself from that folder, because Chrome never updates an unpacked extension."
sidebar:
  label: "0031 The app keeps the Chrome extension up to date"
decision:
  number: "0031"
  status: "accepted"
  date: "2026-11-10"
---

## Context

The Chrome extension is installed from a zip on the download page, with **Load unpacked**. Chrome never updates an extension installed that way. The extension could only notice a newer version on the website, badge its icon, and link to the download page, after which the person had to unzip it over the old folder and reload the extension by hand. Most copies therefore stayed on whatever version was first installed.

Two facts made a better path possible, both checked in Chrome 153. An unpacked extension reads its files from disk on each request, so it can see a newer `manifest.json` in its own folder. And `chrome.runtime.reload()` loads the folder's new files under the same extension ID, as long as **Developer mode** is on, which **Load unpacked** needs anyway.

## Decision

The desktop app embeds the extension's runtime files at build time. When the person clicks **Set up** in Settings, or **Let Minerva keep this extension up to date** in the extension's popup, the app writes them to `browser-extensions/chrome/` in its settings folder, with a `minerva-managed.json` marker. At every launch it rewrites that folder if it carries a newer version, manifest last. The extension checks every 30 minutes, at browser start and when its popup opens, and reloads itself when the manifest on disk is newer than the one it runs.

The extension tells the app which copy is calling, through a header on the bridge's `/status`. Settings lists the copies, and a downloaded copy offers to remove itself once the managed copy calls in. Copies installed from the Chrome Web Store are left to Chrome.

## Alternatives considered

- **The Chrome Web Store.** Chrome updates store installs by itself, and that's the best update path there is. The extension's README describes a private store listing, but people install from the download page. The extension supports a store install without change, so this decision doesn't close that path.
- **A self-hosted `.crx` with an `update_url`.** Chrome on Windows and macOS refuses extensions from outside the store unless an administrator's policy allows them. Analysis, not built.
- **The app downloading the zip from the website into the person's own folder.** No API tells the extension, or the app, where that folder is. Analysis, not built.

## Consequences

- The extension's updates arrive with the app's, under the app's minisign signature, and the folder lags the website only until the next app release.
- A release of the app ships the extension version committed at that point, so the manifest's version must be bumped with each change to the extension.
- Moving to the managed folder means a second copy, with its own extension ID and so its own PDF dark mode settings, until the person removes the old one. The two don't both invert a PDF in the meantime.
- The folder is writable by the person's account, like any unpacked extension's folder.

## Evidence

[`browser_extension.rs`](source:src-tauri/src/commands/browser_extension.rs), [`import_server.rs`](source:src-tauri/src/commands/import_server.rs), [`updates.js`](source:chrome-extension/updates.js), [`BrowserExtensionPanel.tsx`](source:src/components/settings/BrowserExtensionPanel.tsx).
