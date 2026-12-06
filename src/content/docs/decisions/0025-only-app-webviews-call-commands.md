---
title: "Only the app's own webviews can call app commands"
description: "The command handler refuses any webview that isn't one of the app's windows, by label, because embedded webviews show pages from anywhere."
sidebar:
  label: "0025 Only the app's own webviews can call app commands"
decision:
  number: "0025"
  status: "accepted"
  date: "2026-11-06"
---

## Context

Embedded webviews show pages from anywhere on the internet, and Tauri injects its IPC bridge into the top frame of every webview. App commands read and write files, reach the keychain and spawn processes.

The capability files don't cover these commands. [`build.rs`](source:src-tauri/build.rs) declares no app manifest, and in that case Tauri only checks plugin commands against them. Up to Tauri 2.11, this meant any page in an embedded webview could call any app command. A probe confirmed it on v1.1.81. A page on another origin read a file outside the universe and got a response from `secret_store_get`, while a plugin command was denied. Comments in `embedded_webview.rs` said these webviews couldn't reach commands.

Tauri 2.12 refuses app commands from non-local origins, which closed that path when `60af1169` upgraded it. The same probe on 2.12.5 showed the gap that remains. The check goes by URL, embedded webviews navigate freely, and one on an app-origin URL could still call everything.

## Decision

Wrap the generated command handler in [`ipc_guard.rs`](source:src-tauri/src/ipc_guard.rs). It allows `main`, `main-N` and `quick-entry` and refuses every other webview, whatever URL it's on. Rust sets a webview's label when it builds it, so a page can't change its own. `webview_create` refuses to give an embedded webview one of those labels.

## Alternatives considered

**An app manifest with capabilities**, Tauri's own mechanism. It would list every command in the build and again in the capability files, and it decides by window and origin. A capability on the `main` window also matches child webviews attached to it. This wasn't built. The cost named here is analysis, not experience.

**Relying on Tauri 2.12 alone.** It handles remote pages, but leaves the app-origin case above, and it's a behavior of a dependency rather than a rule this codebase owns.

## Consequences

- The check is one label comparison per call, with no round trip to the main thread.
- A new kind of app window has to be added to `is_app_webview`, or its commands fail with "app commands aren't available in embedded webviews".
- An embedded page can't use a command for anything. Signals from embedded pages have to go through Rust, as the `rp://` sentinel URLs do.
- The guard says nothing about what the host renderer can do. Script injected into the app's own windows still has full authority, which is why [rendering stays strict](../architecture/security-and-privacy.md#webviews-and-capabilities).
- Builds before the Tauri upgrade stay exposed until they update.

## Evidence

`60af1169`. [`ipc_guard.rs`](source:src-tauri/src/ipc_guard.rs), [`embedded_webview.rs`](source:src-tauri/src/commands/embedded_webview.rs). Tauri's `Webview::on_message` in 2.11.0 and 2.12.5, and the probe results above, run in the screenshot harness.
