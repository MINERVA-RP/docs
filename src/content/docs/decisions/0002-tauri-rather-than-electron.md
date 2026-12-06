---
title: "Tauri 2 rather than Electron"
description: "The desktop app moved from Electron to Tauri 2 two days into the project, with native work rewritten in Rust and the React renderer kept."
sidebar:
  label: "0002 Tauri 2 rather than Electron"
decision:
  number: "0002"
  status: "accepted"
  date: "2026-05-04"
---

## Context

The project started on 2026-05-02 as an Electron 33 app, with a React renderer over a Node main process, reached through a `window.rp` preload bridge. On 2026-05-04, `7a16d044` added a Rust backend beside it, and the README described two parallel desktop builds with a phased cutover. `93f0a9a4` deleted the Electron code under an hour later.

The reason for leaving Electron wasn't recorded. The README linked to a migration plan, but that file was never committed, and neither commit has a body. One benefit is stated. Tauri doesn't need `node-pty` rebuilt against Electron's ABI, because `portable-pty` is a plain Rust crate, which the README says removes the old build's biggest CI maintenance source.

The likely driver, from the code, is the Rust backend itself. The same commit brings SQLite with FTS5, PDFium, a Tokio job queue with separate I/O and CPU permits, and a filesystem watcher. iOS and Android scaffolding followed on 2026-05-11 (`3fed02aa`), which Electron can't target, but nothing says mobile motivated the move. Both points are inference.

## Decision

Native work lives in Rust commands, and the renderer runs in the operating system's webview. The renderer's contract didn't change. [`rp-shim.ts`](source:src/lib/rp-shim.ts) fills the same `window.rp` API that the Electron preload did. Tauri's `unstable` feature provides the multi-webview APIs that replace Electron's `<webview>` tag.

## Alternatives considered

No comparison was recorded. As analysis rather than history, staying on Electron would mean one Chromium everywhere and no webview differences to work around, at the cost of bundling Chromium, rebuilding native modules per ABI, and having no route to iOS or Android from the same backend.

## Consequences

- Minerva runs on several webview engines (WKWebView, WebView2, WebKitGTK and Android's WebView). Many fixes exist only because of this, such as [0009](0009-chat-requests-run-in-rust.md) and much of [0024](0024-vendored-pdfjs.md).
- Embedded web pages depend on a Tauri feature flagged `unstable`.
- Rust compile time became a daily cost, which led to [0022](0022-core-and-git-trust-crates.md).
- Electron's traces remain. They are `dist-electron` in `.gitignore`, Electron wording in some comments, and a data directory kept at the Electron path so upgrading users kept their recent libraries ([`app_settings.rs`](source:src-tauri/src/commands/app_settings.rs)).

## Evidence

`7a16d044` (README and `Cargo.toml` diffs), `93f0a9a4`, `3fed02aa`. [`rp-shim.ts`](source:src/lib/rp-shim.ts).
