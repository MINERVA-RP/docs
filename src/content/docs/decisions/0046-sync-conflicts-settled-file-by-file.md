---
title: "A sync conflict is settled file by file, never by discarding a device's work"
description: "When git can't merge a sync pass, the app works out each conflicted file itself (a format-aware merge, a rule for files it writes on every device, or keeping both versions) and commits the merge. The reset prompt is left for histories that share nothing."
sidebar:
  label: "0046 A sync conflict is settled file by file, never by discarding a device's work"
decision:
  number: "0046"
  status: "accepted"
  date: "2026-11-23"
---

## Context

The sync pass merges the remote into the local branch in memory, and a merge that conflicts changes nothing ([`git_autocommit.rs`](source:src-tauri/src/universe/git_autocommit.rs), [`git2_net.rs`](source:src-tauri/src/git2_net.rs)). Until now the pass then paused and asked **Reset to the remote?**, which discards everything this device committed since the two diverged. On a phone that was the only way forward.

An audit on 2026-11-23 showed how ordinary this was. Two devices editing different cards on one board conflicted, because every save rewrote a document-level `updatedAt` line (since removed). Reading the same paper on two devices conflicted on `reading-state.json`. Adding a paper on each device conflicted on the generated README index. Two assistants learning something conflicted on `notes/AI/Memory.md`. None of these needs a person to decide anything.

The app already knows how to merge its own formats. The open-document stores merge a board, calendar, space, graph or a paper's highlights by item id when a file changes under them ([`docDiskSync.ts`](source:src/lib/docDiskSync.ts)). That logic lives in the renderer.

## Decision

- **Two commands per engine, one contract.** `universe_git_merge_preview` returns the base, local and remote version of every path git couldn't merge, without changing the folder, the index or a ref. `universe_git_merge_resolved` takes one resolution per conflicted path (keep local, keep remote, delete, or merged text) plus optional copies of either side, checks the preview still holds, and commits the merge with both parents. The types are in [`sync_status.rs`](source:src-tauri/src/universe/sync_status.rs). Desktop builds the tree with `git merge-tree` and a temporary index, the phone with libgit2's merge index ([`git2_net/merge.rs`](source:src-tauri/src/git2_net/merge.rs)), and both apply it the way they apply a clean merge.
- **The renderer decides, by file** ([`syncConflictResolver.ts`](source:src/lib/syncConflictResolver.ts)):
  - Boards, the calendar, spaces, graphs, saved connections and a paper's `annotations.json` merge by id with the same functions the open documents use.
  - `reading-state.json` keeps the newer position. The page now records when it was written.
  - A README's generated index block is taken from this device and regenerated, and the text around it merges by line.
  - `notes/AI/Memory.md` keeps both devices' lines.
  - Anything else keeps this device's version in place and the other's beside it as `<name> (conflicted copy <date>).<ext>`, byte for byte. A file deleted on one side and edited on the other keeps the edit.
- **The reset prompt is for unrelated histories only**, and for a git too old for `merge-tree --write-tree` (before 2.38) on desktop.
- **A merge never writes over an uncommitted edit.** If the folder has changes the merge would touch, nothing happens and the next pass commits them and tries again.

## Alternatives considered

- **Git merge drivers in `.gitattributes`.** Each format's merge would need a command git can run, so a copy of the merge logic outside the app, and libgit2 has no way to call it on a phone.
- **Merging in Rust.** It works without a renderer, but duplicates the TypeScript merge functions the open documents already use, and the two copies would drift.
- **Asking the person per file.** Most conflicts are machine-written files nobody could decide sensibly, and the rest lose nothing with a conflicted copy, which the person can compare when they like.

## Consequences

- Sync no longer stops for ordinary two-device use, and no automatic path discards a commit.
- A conflict is settled only while a window is open, since the renderer does the work. A phone in the background waits.
- Conflicted copies can pile up when the same file is edited on two devices repeatedly between syncs, and when two devices settle the same conflict before seeing each other's merge (each keeps its own version in place, so the next sync adds another copy). It converges and loses nothing.
- Every format the app adds that two devices write should get a rule in the resolver, or it falls back to conflicted copies.

## Evidence

[`syncConflictResolver.ts`](source:src/lib/syncConflictResolver.ts) and its tests, [`git_autocommit.rs`](source:src-tauri/src/universe/git_autocommit.rs) (`universe_git_merge_preview`, `universe_git_merge_resolved` and their tests), [`git2_net/merge.rs`](source:src-tauri/src/git2_net/merge.rs), [`merge_resolve.rs`](source:src-tauri/src/universe/merge_resolve.rs).
