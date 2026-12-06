---
title: "A Tauri-free core crate, and a separate git-trust crate"
description: "The lower half of the backend moved into its own crate so command edits don't recompile it, and git trust got a crate small enough to test on a device."
sidebar:
  label: "0022 A Tauri-free core crate, and a separate git-trust crate"
decision:
  number: "0022"
  status: "accepted"
  date: "2026-07-25"
---

## Context

All Rust lived in one crate, so editing a command recompiled everything, including tens of thousands of lines of import pipeline and database code that had no need to change.

Later, Android's TLS and SSH host-key code needed testing on a real device, and that meant building the app crate for the NDK.

## Decision

**`core`** (`3e621b1b`). [`core/Cargo.toml`](source:src-tauri/core/Cargo.toml) holds the fetchers, pipeline, SQLite index, citation graph, reference parsing and task registry. Its header gives two reasons. Day-to-day edits in `src-tauri/src/commands/` shouldn't recompile that code, and the lower half should be honestly decoupled from the shell. It doesn't depend on Tauri, so events go through an `EventSink` trait and locations are passed in as paths rather than resolved from an `AppHandle`. The app crate re-exports its modules, so `crate::db` paths kept working.

**`git-trust`** (`04a7d6cf`, 2026-10-07). [`git-trust/Cargo.toml`](source:src-tauri/git-trust/Cargo.toml) decides which servers mobile git trusts. That covers the device's root certificates for HTTPS on Android, and SSH host keys on iOS and Android. It exists so `npm run test:android:git` can run its tests on a phone or emulator over `adb`. Doing that with the app crate would mean a full NDK build of about 1,000 crates.

## Consequences

- Command-layer edits no longer recompile the lower half.
- The compiler enforces the boundary, so `core` can't reach for an `AppHandle`. Its temporary-library fixtures live behind a `test-fixtures` feature that release builds never turn on.
- Anything in `core` that needs the app has to go through a seam, such as `EventSink`, or live on the app side, which is why the settings model is in `core` and its commands aren't.
- Use `--workspace` with `cargo test` and `cargo clippy`. Without it, a run from `src-tauri/` covers only the app crate, which is why `92d5ee50` added the flag to CI.
- `git-trust` compiles only its platform-neutral half on desktop, so the libgit2 parts are checked only by a mobile build or the device test.

## Evidence

`3e621b1b`, `92d5ee50`, `04a7d6cf`. [`core/Cargo.toml`](source:src-tauri/core/Cargo.toml), [`Cargo.toml`](source:src-tauri/Cargo.toml), [`core/src/events.rs`](source:src-tauri/core/src/events.rs), [`git-trust/Cargo.toml`](source:src-tauri/git-trust/Cargo.toml), [`test-android-git.mjs`](source:scripts/test-android-git.mjs).
