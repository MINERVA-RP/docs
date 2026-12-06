---
title: "Online search is fused with Reciprocal Rank Fusion, in Rust"
description: "Results from several queries and catalogues merge through Reciprocal Rank Fusion, a step that started in TypeScript and moved to Rust two days later."
sidebar:
  label: "0014 Online search is fused with Reciprocal Rank Fusion, in Rust"
decision:
  number: "0014"
  status: "accepted"
  date: "2026-06-07"
---

## Context

Deep search in Discover, and the assistant's `find_papers_online` tool, send several queries to four catalogues (arXiv, OpenAlex, Crossref and Semantic Scholar). The results have to become one ranked, de-duplicated list.

`33357c8a` implemented this in TypeScript. `307712ec` moved it to Rust on 2026-06-09.

## Decision

The `discover` command in [`discover.rs`](source:src-tauri/src/commands/discover.rs) fans out the queries, fuses the lists with Reciprocal Rank Fusion at k=60, de-duplicates by DOI, then arXiv id, then title, and flags papers already in the library so that new ones lead.

**Why RRF.** The source's stated reason is that k≈60 keeps a single top hit from dominating papers that rank respectably across many lists. In its words, "it's the agreement we reward." RRF also uses only ranks, so it doesn't need the catalogues' relevance scores to be comparable. That second point is inference.

**Why Rust.** The per-source searches were already Rust commands, so the renderer was paying a round trip per query and source just to ship raw hits back and merge them. The library join also goes straight to SQLite from there.

Query expansion and AI re-ranking deliberately stay outside, in the callers. Search's Deep toggle wants the deterministic step with no model call, and `find_papers_online` wraps expansion and re-ranking around it.

## Consequences

- The fast path in Discover still merges four parallel searches in the renderer, so the identity rule exists twice. `dedupKey` in [`searchAggregate.ts`](source:src/lib/searchAggregate.ts) mirrors `dedup_key` in Rust.
- The renderer's `aggregateDiscovery` is a thin wrapper around the command.
- A local embedding re-rank sat on top of this until 2026-10-03 ([0023](0023-semantic-search-removed.md)). Re-ranking by the assistant remains opt-in, because it costs a model call ([`rerankPapers.ts`](source:src/lib/ai/rerankPapers.ts)).

## Evidence

`33357c8a`, `307712ec`. [`discover.rs`](source:src-tauri/src/commands/discover.rs), [`searchAggregate.ts`](source:src/lib/searchAggregate.ts), [`findPapersOnline.ts`](source:src/lib/ai/tools/builtin/findPapersOnline.ts).
