---
title: "IPC bindings are generated with tauri-specta"
description: "TypeScript types and a typed command client are generated from the Rust command signatures, so a renamed command breaks the renderer at compile time."
sidebar:
  label: "0011 IPC bindings are generated with tauri-specta"
decision:
  number: "0011"
  status: "accepted"
  date: "2026-06-06"
---

## Context

The renderer called Rust commands by string name with hand-written types, so a changed signature only failed at runtime. `7af7541e` introduced `tauri-specta`. The commit is titled `types+skills`, and the reasoning is in the header of [`specta_bindings.rs`](source:src-tauri/src/specta_bindings.rs). The renderer's type contract should be generated, not hand-synced, so that renaming a command or changing its signature breaks the renderer at compile time.

## Decision

Generation is export-only. A test, `export_bindings`, collects the commands and writes [`bindings.ts`](source:src/lib/bindings.ts), and `npm run bindings` runs it. Runtime dispatch stays on `tauri::generate_handler!`, so generation can't change what runs.

Some things stay hand-written on purpose:

- Commands that exchange raw bytes through `tauri::ipc`, which specta can't express.
- Event subscriptions such as `pty:data`. Only request and response shapes are generated.
- Renderer-owned blobs such as the dockview layout, which export as `unknown` through `specta_opaque`. The command name and surrounding arguments are still checked.

## Consequences

- Adding a command means registering it in `lib.rs` and listing it in `specta_bindings.rs`, since runtime dispatch and generation are separate lists.
- `bindings.ts` is committed, so a Rust change that alters a signature includes a generated diff.
- The toolchain is pre-release. `specta` and `tauri-specta` are pinned to exact release candidates in [`Cargo.toml`](source:src-tauri/Cargo.toml), and upgrades need care.
- Nothing enforces freshness automatically. `npm run check:bindings` regenerates and diffs, and the header of `specta_bindings.rs` says CI runs it, but `check:bindings` never appeared in any workflow file, and the workflows are gone ([0017](0017-auto-release-watcher-replaces-github-actions.md)). Run it by hand. It isn't part of `npm test`.

## Evidence

`7af7541e`, `fe9b0014` (the deleted `ci.yml`, which never references it). [`specta_bindings.rs`](source:src-tauri/src/specta_bindings.rs), [`package.json`](source:package.json).
