---
title: "Extensions"
description: "How Minerva runs extension code in sandboxed frames, checks every call it makes over a message port, and keeps it away from Tauri's commands, outside servers and the system browser."
---

An extension is a package of JavaScript that adds widgets and a settings page. Its code runs inside the main window, in sandboxed frames, and reaches the app only through a message port the host gives each frame. The host checks every call against the extension that made it, and the Rust side does the work that touches the network, the disk and the keychain. Extensions run on macOS and Linux. Why it's built this way is in [decision 0067](../decisions/0067-extensions-run-in-sandboxed-frames.md).

```mermaid
flowchart LR
  Frame["Extension frame<br/>sandbox=allow-scripts, srcdoc"] -- "MessagePort<br/>call, result, event" --> Router["Router<br/>src/extensions/host"]
  Router -- checked calls --> Cmd["extension_* commands<br/>commands/extensions"]
  Cmd --> Net["fetch to allowed origins"]
  Cmd --> Data[("device and universe storage")]
  Cmd --> Key[("keychain")]
  Router --> UI["menus, questions,<br/>notifications, pages"]
```

## Packages and installs

[`commands/extensions/`](source:src-tauri/src/commands/extensions/mod.rs) installs a zip or loads a folder, after checking the manifest ([`manifest.rs`](source:src-tauri/src/commands/extensions/manifest.rs)) and every path in the package ([`package.rs`](source:src-tauri/src/commands/extensions/package.rs)). Links, paths outside the package and oversized files are refused. Installs live in the app's data folder on each device. Each extension gets:

- **Device storage,** a JSON file per extension, removed with it.
- **Universe storage,** in `.minerva/extensions/<id>.json` in the open universe, synced with it and readable by collaborators. It stays when the extension is removed.
- **Secrets,** in the operating system's keychain under the extension's id, removed with it.
- **Network access** to the origins its manifest names and any the person allowed later. `extension_fetch` makes the request from Rust and follows redirects only to allowed origins.

The renderer side is [`src/stores/extensions.ts`](source:src/stores/extensions.ts) and **Settings → Extensions** ([`ExtensionsPage.tsx`](source:src/components/settings/ExtensionsPage.tsx)).

## The frame

Each widget and settings page is an `<iframe sandbox="allow-scripts">` whose document is a `srcdoc` string the host writes ([`frameDocument.ts`](source:src/extensions/host/frameDocument.ts)). The page holds a Content Security Policy, the theme stylesheet and the runtime that defines `minerva`. The extension's code travels as JSON in the runtime's start call, and the runtime runs it from a `blob:` URL, so nothing in it can end the script element.

```
default-src 'none'; script-src 'unsafe-inline' blob:; style-src 'unsafe-inline' blob:;
img-src data: blob:; font-src data: blob:; media-src blob:; worker-src blob:;
connect-src 'none'; frame-src 'none'; form-action 'none'; base-uri 'none'
```

The policy keeps the frame off the network. Package files reach it as bytes over the port and become `blob:` URLs inside the frame. Without `allow-same-origin`, the frame has an opaque origin. It can't read the main document, `localStorage` throws, and cookies don't stick. Without `allow-popups` and `allow-top-navigation`, it can't open windows or move the main page.

A settings frame takes its content's height. The page forces `height: auto` on its `html` and `body`, the runtime reports the body's height, and the host sizes the frame to it. A widget frame fills its tile.

## Tauri's commands stay out of reach

Two things keep a frame from calling Minerva's commands. Tauri drops any IPC message without its per-launch key, and WebKit and WebKitGTK add the script that holds the key to the main frame only. Tauri also refuses commands from a page that isn't the app's own. On macOS that's checked against the sending frame's address, and a `srcdoc` frame's is `about:srcdoc`.

On Linux the second check sees the main page's address whichever frame sent the message, so the key is what stops a frame there. WebView2 on Windows adds the key's script to every frame, so extensions don't run on Windows yet. A probe there decides whether the origin check is enough, or whether each extension needs a separate webview that [`ipc_guard.rs`](source:src-tauri/src/ipc_guard.rs) refuses by label.

## The bridge

When a frame loads, [`ExtensionFrame.tsx`](source:src/extensions/host/ExtensionFrame.tsx) makes a `MessageChannel` and posts one port into the frame. The runtime ([`runtime.js`](source:src/extensions/host/runtime.js)) takes the first port its parent sends and turns calls into messages and results into promises.

[`router.ts`](source:src/extensions/host/router.ts) handles each call.

- The extension is the one the host made the frame for, never what a message claims. A call fails if the extension was removed or turned off.
- The method must exist, the frame kind must allow it (`minerva.widget` is for widget frames), and the arguments must have the right shape and size.
- A refused call rejects with a plain message.
- Each extension may send 5 notifications in 10 seconds, ask one question at a time, and open 3 pages in 10 seconds. A page opens only while the frame has focus or within 5 seconds of the person answering the extension's menu or question.

Menus, questions and notifications can't leave a frame, so the host draws them. Key presses with Cmd, Ctrl or Alt, and Escape, are passed to the host unless the extension handled them, so the app's shortcuts work while a frame has focus. The theme's colors are CSS variables in the frame, updated when the theme changes.

## Navigation

The main window's navigation handler in [`lib.rs`](source:src-tauri/src/lib.rs) refuses any address that isn't the app's own and passes it to the renderer, which opens it in the browser. It runs for frames too, and it gets only the address, not which frame asked. So [`externalUrlGuard.ts`](source:src/lib/externalUrlGuard.ts) decides. While extension frames are open, a passed address opens only within a second of a click, a drop, or Enter or Space in the main document, and not while an extension frame has focus. Dropping one blocks the next for 10 seconds. A frame that sets `location.href` is refused and nothing opens. Release builds count only `*.localhost` pages as the app's own, so a frame can't load a page from another program's loopback port.

## Recovery

An extension's frames share the window's thread, so one can freeze or crash the window. The renderer tells Rust while extension frames run, and the crash watch keeps that in its session file. When the next launch finds the last session ended without a clean exit while frames ran, it asks whether to start without extensions. Holding Shift at launch pauses them without asking. Rust reads Shift at startup ([`recovery.rs`](source:src-tauri/src/commands/extensions/recovery.rs)) and hands the answer out once. No frame starts until that's settled.

## Phones and the web demo

There are no extension frames on phones, in the web demo, or on Windows in release builds. A widget from an extension shows a card naming the extension and why it doesn't run there.

## Related

- [Extensions](../guide/extensions.md) and [Write an extension](../guide/write-an-extension.md) in the guide.
- [Extension API](../reference/extension-api.md), generated from [`api.ts`](source:src/extensions/api.ts).
- [Security and privacy](security-and-privacy.md).
