---
title: "A Rust actor owns workspace state per universe"
description: "One Tokio task per universe holds the canonical workspace state, and every window subscribes to it rather than writing the file itself."
sidebar:
  label: "0004 A Rust actor owns workspace state per universe"
decision:
  number: "0004"
  status: "accepted"
  date: "2026-05-04"
---

## Context

Workspace state (spaces, widgets, layouts) lives in `research-platform.json` at the root of a universe, the folder a user opens as their library. Several windows can show one universe. The Electron main process already held this state per root (`a762d986`), and its comment gives the reason. Renderers subscribe and receive snapshots whenever any window mutates, which "is what makes two windows on the same root stay in sync without racing on the file."

The Tauri migration ported that design to Rust as an actor (`7a16d044`), and the Electron copy went with the rest of `electron/`.

## Decision

[`workspace/state.rs`](source:src-tauri/src/workspace/state.rs) runs one Tokio task per root path, and that task owns the `RootStateDTO`. Everything else talks to it by message, such as subscribe, unsubscribe, mutate and flush. A mutation applies a `WorkspaceAction` and broadcasts the result. Saves are debounced by 250 ms.

The renderer also applies each action to its own copy straight away, so an edit feels synchronous, then accepts the snapshot that comes back.

## Consequences

- The reducer exists twice and has to change in both places, [`workspace-actions.ts`](source:src/lib/workspace-actions.ts) and [`actions.rs`](source:src-tauri/src/workspace/actions.rs). The Rust file started as a port of the TypeScript one.
- Anything that reads the file needs the latest state. The autocommit loop sends `Flush` before staging, so a commit doesn't capture state 250 ms old.
- State written by a newer app version is served read-only and saves are dropped, which is why the workspace store carries a `readOnly` flag and a warning banner.
- The actor only protects a single process. A second instance, or another machine sharing the folder, would run a second actor, so [`lock.rs`](source:src-tauri/src/universe/lock.rs) adds an advisory per-universe lock on top.

## Evidence

`a762d986` (`electron/windows.ts`), `7a16d044`. [`state.rs`](source:src-tauri/src/workspace/state.rs), [`actions.rs`](source:src-tauri/src/workspace/actions.rs), [`workspace.ts`](source:src/stores/workspace.ts), [`lock.rs`](source:src-tauri/src/universe/lock.rs).
