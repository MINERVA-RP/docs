---
title: "Extensions run in sandboxed frames"
description: "Extensions are packages installed on each device, whose code runs in sandboxed srcdoc frames and reaches the app only through a message port the host checks."
sidebar:
  label: "0067 Extensions run in sandboxed frames"
decision:
  number: "0067"
  status: "accepted"
  date: "2026-12-18"
---

## Context

People wanted to add their own widgets to Minerva, starting with one for Weights & Biases runs, without waiting for a release. An earlier plugin system, removed in July 2026, showed what to avoid. Plugins were found at build time, so none could be installed. They imported the app's components and stores, so every internal became an API and any plugin could call any command. Its W&B widget kept its API key in the widget's settings, which sync with the space to every device and collaborator.

Minerva's commands are open to any script in the main window that has Tauri's per-launch key ([0025](0025-only-app-webviews-call-commands.md)). Code that runs in the main document has the key.

## Decision

An extension is a package of JavaScript with a manifest, installed from a zip or loaded from a folder in **Settings → Extensions**.

- **Each widget and settings page runs in an `<iframe sandbox="allow-scripts">`** whose document is a `srcdoc` string the host writes, with a Content Security Policy that blocks every network connection. The extension's code is inlined, run from a `blob:` URL inside the frame.
- **The frame talks to the app only through a `MessagePort`** the host posts into it. The host knows which extension each frame belongs to. It checks each call's method, frame kind and arguments, and limits how often an extension can notify, ask and open pages.
- **Rust does the work that touches the outside.** It fetches from the origins the manifest names and any the person allowed, keeps device storage in the app's data folder, keeps secrets in the keychain, and reads package files for the frame.
- **Installs are per device.** Universes sync to collaborators, so code kept there would run on their computers after a pull. Only an extension's data may go in the universe.
- **macOS and Linux first.** On Windows, extensions stay in development builds until a probe settles whether a frame there can reach Tauri's commands.

## Alternatives considered

- **Plugins in the main document,** as before and as in most editors. The simplest for authors, but a plugin would hold Tauri's key, and nothing could be checked or taken back.
- **Frames on a custom URI scheme,** serving package files by URL. On macOS such frames didn't load in the dev window at all, and Tauri counts a registered scheme as the app's own origin, so it would accept commands from it.
- **A separate webview per extension,** which [`ipc_guard.rs`](source:src-tauri/src/ipc_guard.rs) refuses by label. Stronger isolation, but menus and dialogs can't draw over a native child webview. It's the fallback if the Windows probe fails.
- **Workers only.** Isolated and off the main thread, but a Worker has no DOM, so it can't draw a widget.
- **Syncing installed extensions with the universe.** Convenient across devices, but it would run a collaborator's choice of code on your computer.

## Consequences

- An extension's frames share the window's thread, so a busy loop freezes the window. The next launch after a crash offers to start without extensions, and holding Shift at launch pauses them.
- A frame's own navigation reaches the main window's navigation handler, which can't tell frames apart. The renderer now opens a passed address only right after a click in the app while extension frames are open, and release builds no longer count loopback pages as the app's own.
- Everything an extension can do is in one API, [`src/extensions/api.ts`](source:src/extensions/api.ts), and the [Extension API](../reference/extension-api.md) page is generated from it. Adding to it keeps `apiVersion`, and any other change raises it.
- Data an extension can see can still leave through the servers it's allowed to reach. The install sheet lists them, and the guide tells people to install only extensions they trust.

## Evidence

A probe on macOS (the app's dev build) and Linux (WebKitGTK 2.52) before the build, and the app itself after it, on macOS.

| Check | macOS | Linux |
| --- | --- | --- |
| Tauri's script and key in a sandboxed frame | Absent | Absent |
| A valid command from a `srcdoc` frame given the real key | Refused, as a remote origin | Not run, since the key never reaches the frame |
| `fetch` and images to outside hosts, from the frame | Blocked by the CSP | Blocked by the CSP |
| Parent document, `localStorage`, `window.open`, `top.location` | Blocked | Blocked |
| A frame on a custom scheme | Didn't load | Loaded |
| A busy loop in a frame | Froze the window for its 2 seconds | Froze the window for its 1.5 seconds |
| A frame navigating itself to an outside address, before the fix | Refused, then opened in the system browser | Reached the same handler |
| The same, in the app with the fix | Refused, and nothing opened | Not run |

[`commands/extensions`](source:src-tauri/src/commands/extensions/mod.rs), [`src/extensions/host`](source:src/extensions/host/router.ts), [`externalUrlGuard.ts`](source:src/lib/externalUrlGuard.ts).
