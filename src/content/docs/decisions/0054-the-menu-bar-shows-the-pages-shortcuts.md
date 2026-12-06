---
title: "The menu bar shows the page's shortcuts, and the burger menu draws the native bar"
description: "macOS gives renderer-owned shortcuts native key equivalents, relying on WKWebView handing command keys to the page first. Windows and Linux only draw them, in a burger menu built from Rust's own bar."
sidebar:
  label: "0054 The menu bar shows the page's shortcuts, and the burger menu draws the native bar"
decision:
  number: "0054"
  status: "accepted"
  date: "2026-11-24"
---

## Context

The menu bar had grown from a File menu, and much of what the app can do wasn't in it. Edit had only Cut, Copy and Paste. Undo, Redo and Select All were taken out in `d7f7abf8` because AppKit's predefined items sent `undo:` and `selectAll:` to WKWebView's own editing, behind the code editor's back, and the code editor's keys appeared dead. Most items showed no shortcut, because the renderer's shortcut registry owns those keys so that the user can rebind them, and a native accelerator would compete with it.

The Windows and Linux burger menu was a second, hand-written copy of the bar in `Layout.tsx`, with its own copy of the Open Recent labels in `recentLabel.ts`. Every item had to be added twice, and the two had drifted before ([`menu.rs`](source:src-tauri/src/menu.rs) records an earlier drift that left Windows and Linux with no Edit or Help menu).

## Decision

- **One builder for every platform.** `build_app_menu` lays out File, Edit, View, Go, Tools, Window and Help, and the app menu on macOS, following each platform's conventions. Every item declares who owns its keys. The owner is the OS (`Native`), the page (`Shown`), or the registry under an id (`Registry`).
- **macOS shows the page's keys as native key equivalents.** WKWebView claims a command key, gives it to the page, and passes it to the menu bar only when the page leaves it unhandled. That was measured in the agent bridge for Cmd+W, and it's what `install_close_tab_key_monitor` in `lib.rs` is built around. So the registry's handler still runs first, and an editor that uses the same key still takes it, so Cmd+Shift+L stays the code editor's select-all-occurrences. The item catches only a keystroke nothing in the page took, such as Cmd+T while an embedded web page has focus. Each window reports its live bindings, and the focused window's are shown.
- **Windows and Linux never set them natively.** Windows keeps the hidden bar's accelerators live, and they fire as well as the page's own handler, so every action would run twice. The Linux bar is removed, and `linux_gestures.rs` matches only the `Native` keys. The burger menu draws the keys instead.
- **Undo, Redo and Select All are custom items run by the renderer.** `editCommands.ts` replays the key at the focused element, so an editor with its own history does what its key does, and falls back to the browser's command when nothing takes it. On macOS that also gives a plain text field an undo, which it lacked without a menu item.
- **The burger draws Rust's bar.** `menu_snapshot` returns the bar with every item's state and keys, and picks run through `menu_invoke`. Only the Edit commands run in the page, inside the click, because a browser allows cut and copy only during a user gesture.
- **AppKit's own Edit items are added after the build.** Tauri can't create Paste and Match Style or the Spelling and Grammar, Substitutions, Transformations and Speech submenus, so `add_appkit_edit_items` adds them as plain `NSMenuItem`s with a nil target. AppKit sends them to whatever has focus, and WKWebView implements each one.

## Alternatives considered

- **Shortcut text without a key equivalent.** A title with a tab stop can draw a shortcut on macOS without registering it, but it doesn't match the system's own rendering, and it can't follow the system's key-equivalent behavior in a menu that's open.
- **AppKit's predefined Undo and Redo.** They work in plain text fields and embedded pages, but a click on them would run WKWebView's undo inside the code editor, the note editor or the canvas, behind their own histories.
- **Building the bar in the renderer**, with Tauri's JavaScript menu API. One definition would then sit beside the registry, but the focus tracking, Open Recent, the Linux key hook and the Cmd+W monitor all live in Rust and would have to move or be bridged.

## Consequences

- A registry shortcut's default lives in two places, its `useShortcut` call and the `Keys::Registry` default in `menu.rs`. The menu shows the Rust default only until a window reports its bindings, which every window with a universe open does at once, so a stale default shows only on the universe picker.
- An item whose shortcut's `when` is about yielding the key to an editor, rather than about whether it can run, needs a handler of its own. Run through its shortcut, a click on it would yield too. The laser pointer keeps its own event for this reason.
- Each window reports its state whenever its tabs, panels or bindings change. The reports are coalesced, and Rust only touches the items that changed.
- On Linux, Cut and Copy from the burger depend on WebKitGTK allowing `execCommand` in a click. When it refuses, they copy plain text through Rust.

## Evidence

[`menu.rs`](source:src-tauri/src/menu.rs), [`app_menu.rs`](source:src-tauri/src/commands/app_menu.rs), [`menuSync.ts`](source:src/lib/menuSync.ts), [`menuActions.ts`](source:src/lib/menuActions.ts), [`menuBar.ts`](source:src/lib/menuBar.ts), [`editCommands.ts`](source:src/lib/editCommands.ts), `d7f7abf8`.
