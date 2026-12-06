---
title: "Hybrid semantic search over the library"
description: "Desktop library search combined FTS5 with local embeddings in sqlite-vec, and Discover re-ranked online results by embedding similarity. Later removed."
sidebar:
  label: "0015 Hybrid semantic search over the library"
decision:
  number: "0015"
  status: "superseded"
  date: "2026-06-07"
---

Superseded by [0023](0023-semantic-search-removed.md).

## Context

Local search was FTS5 only, so a query had to share words with a paper. On 2026-06-07, `33357c8a` added a local `bge-small-en-v1.5` model to re-rank Discover's online results.

An audit committed that day (the first version of `ARCHITECTURE.md`, in `1bd2c5ae`) found a vector stack for the library that was built but had no callers, and put a choice on record, "Finish it" or "Remove it." It called finishing "the intended end state."

## Decision

Finish it. The same commit wired up the stack:

- An ONNX embedding model on CPU, downloaded on request and stored outside any library.
- `sqlite-vec` compiled into the bundled SQLite, with `chunks` and `chunk_vectors` tables in `index.db`.
- A pipeline phase that chunks and embeds each paper, plus a "Build semantic index" action in Settings for the existing library.
- `papers_search_hybrid`, which fused FTS5 and nearest-neighbor results with Reciprocal Rank Fusion and fell back to plain FTS5 on any failure on the vector side.

All of this was desktop-only and opt-in. Mobile stayed on FTS5.

## Alternatives considered

Each of these is recorded in the source or the audit:

- **Removing the dormant stack.** The audit's other option, which is what eventually happened.
- **Re-ranking with the chat model.** The embedder's header calls local embeddings far cheaper and able to score the whole pool rather than a top slice.
- **`sqlite-vec` 0.1.7 and later, with a DiskANN index.** Those alpha releases shipped a broken crate that doesn't build. [`Cargo.toml`](source:src-tauri/Cargo.toml) at the time pinned 0.1.6 and judged its brute-force search right at personal-library scale.

## Consequences

The stack added a model download of about 130 MB, a pinned native dependency and a second kind of derived data in the index. It ran for about four months. See [0023](0023-semantic-search-removed.md) for what removed it and what it left behind.

## Evidence

`33357c8a`, `1bd2c5ae` (`ARCHITECTURE.md`, `Cargo.toml`, `commands/papers.rs`), `62aff946`, `18bea68f`.
