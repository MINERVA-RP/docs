---
title: "The Windows caption gets a native hit-test window for Snap Layouts"
description: "A transparent child window over the HTML maximize button answers Windows' hit-test as the maximize button, the way Windows Terminal does, so Windows 11 opens Snap Layouts from a caption drawn in the page."
sidebar:
  label: "0056 The Windows caption gets a native hit-test window for Snap Layouts"
decision:
  number: "0056"
  status: "accepted"
  date: "2026-11-25"
---

## Context

Minerva runs borderless on Windows and draws its caption buttons in the page (`WindowChrome.tsx`), so they match the app and can sit beside the tab strip. Windows 11 opens its Snap Layouts flyout when the pointer rests on a window's maximize button, and it finds that button by hit-testing. The window under the pointer must answer `WM_NCHITTEST` with `HTMAXBUTTON`. The pointer over our button is over WebView2's own window, in another process, which answers `HTCLIENT`. So a page-drawn caption never gets the flyout.

## Decision

- **A native window stands in for the button.** `windows_shell.rs` creates a child window of the Minerva window, layered with no redirection bitmap so it draws nothing and the HTML button shows through, and keeps it on top of the webview's windows over the button's rect. It answers every hit-test with `HTMAXBUTTON`. Windows Terminal does the same for its XAML caption, and Tauri lays a similar child over the webview for edge resizing on borderless windows.
- **The renderer reports the rect.** `useSnapLayoutsAnchor` sends the button's box in physical pixels (CSS pixels times `devicePixelRatio`, which folds in the display scale and the app zoom) on mount, resize and a slow poll, and `None` when the caption goes away. When two captions are mounted, the latest owns it, so a lock screen's caption replaces the workspace's.
- **The native window acts as the button.** It takes the button's mouse input, so it arms on press, sends `WM_SYSCOMMAND` maximize or restore on release (what a native caption sends), and reports hover and press to the renderer as `rp:caption-button`, which draws them. Right-clicks go to the Minerva window. The keyboard still reaches the HTML button.
- **Mica applies from the next launch.** The material shows only through a window created transparent, which can't be switched on later. The choice is a flag file in the app's config folder, read once per run, so every window of a run matches.

## Alternatives considered

- **Pressing Win+Z on hover.** Simulating the Snap Layouts key is a few lines, but it's a synthetic keystroke into the system, and the flyout's position and dismissal are the shell's guess rather than tied to the button.
- **Windows' own caption buttons.** Native decorations would bring the flyout for free, but the caption would be the system's title bar above the app's tab strip, as before the custom chrome.
- **WebView2's non-client regions** (`app-region` CSS). They report drag regions, not caption buttons, to a windowed WebView2 like the one wry hosts.

## Consequences

- The maximize button's hover and pressed looks come from Rust, a frame or so behind the pointer, while minimize and close use CSS.
- Anything drawn over the maximize button's rect, such as a menu or dialog that reaches the top-right corner, can't take a click there while the caption is mounted. That matches a native caption, which stays live above the app's content.
- A transparent window composes with alpha, which is why only windows built with Mica are created transparent.

## Evidence

[`windows_shell.rs`](source:src-tauri/src/windows_shell.rs), [`window_chrome.rs`](source:src-tauri/src/commands/window_chrome.rs), [`WindowChrome.tsx`](source:src/components/shell/WindowChrome.tsx).
