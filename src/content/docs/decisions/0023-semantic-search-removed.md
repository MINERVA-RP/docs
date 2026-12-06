---
title: "Semantic search was removed"
description: "The embedding model, the sqlite-vec index, hybrid library search and the Discover re-rank were all removed, and local search went back to FTS5 only."
sidebar:
  label: "0023 Semantic search was removed"
decision:
  number: "0023"
  status: "accepted"
  date: "2026-10-03"
---

Supersedes [0015](0015-hybrid-semantic-search.md).

## Context

The reason wasn't recorded. The removal is part of `18bea68f`, titled `buttons-remove-embedding-and-ux-ui-mobile-settings-git-remote`, with no body and alongside unrelated UI work. The code comments, and `ARCHITECTURE.md` as that commit left it, state that it was removed, not why.

The code suggests some likely drivers. These are inference, and none is confirmed:

- **It took effort to turn on.** It was opt-in on desktop. The user had to download a model of about 130 MB, then run "Build semantic index." Without those steps, search fell back to FTS5 anyway.
- **It split behavior by platform.** Mobile never had a model, so one synced universe gave different search results on a phone and a laptop.
- **It cost a lot to carry.** It held `tokenizers` and a pinned `sqlite-vec` in the tree, and `ort` in the `core` crate ([0022](0022-core-and-git-trust-crates.md)). The removal took about 250 lines out of `Cargo.lock`.

No usage data or evaluation of result quality appears in the app's repository. If you know the real reason, correct this record.

## Decision

Remove all of it, which means the embedder, the `chunks` and `chunk_vectors` tables, the pipeline's embed phase, `papers_search_hybrid`, the Discover re-rank and the Settings section. The library search bar and the assistant's `search_library` tool both use `papers_search_fts`, on every platform.

## Consequences

- Search is lexical again, so a paper that discusses an idea in other words won't match. The `search_library` tool description was rewritten to say "by keyword."
- Search behaves the same on every platform.
- `ort` stays in the app crate for Kokoro text-to-speech.
- Cleanup code stays behind for databases that ran the feature. Migration `0006_drop_semantic_index` removes the vector table with `writable_schema`, because `DROP TABLE` fails with the `vec0` module gone. Startup deletes the model directory from the app's data folder.

## Evidence

`18bea68f` (`migrations.rs`, `lib.rs`, `Cargo.toml`, `searchLibrary.ts`, `PaperFinder.tsx`, `AiSettingsPanel.tsx`). [`migrations.rs`](source:src-tauri/core/src/db/migrations.rs), [`lib.rs`](source:src-tauri/src/lib.rs).
