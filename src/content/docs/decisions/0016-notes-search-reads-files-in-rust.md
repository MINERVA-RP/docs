---
title: "Notes stay out of the SQLite index, and search reads files in Rust"
description: "Notes aren't indexed. A single Rust command walks the notes tree, reads and ranks the files on demand, and returns only the top hits."
sidebar:
  label: "0016 Notes stay out of the SQLite index, and search reads files in Rust"
decision:
  number: "0016"
  status: "accepted"
  date: "2026-06-13"
---

## Context

`index.db` covers the paper library only. When the assistant gained a `search_notes` tool (`9e2f24d2`, 2026-06-06), it ranked notes in TypeScript. It listed the files, read each one over IPC, and scored them in the renderer. A search cost about 1,500 IPC round trips and sent every note body across the JS bridge.

## Decision

`08e2df5e` moved the whole enumerate, read and rank pipeline into [`notes_search.rs`](source:src-tauri/src/commands/notes_search.rs). It is one command call, and only the top hits come back. The ranking stayed the same. A note scores by term occurrences, with bonuses for matching every term and for matches in the filename or heading.

Notes still aren't indexed. The module's own reasoning is that reading on demand is fine for a tool invoked deliberately rather than a keystroke search.

Two limits keep the cost bounded. A search reads a capped number of notes and reports `truncated` when there are more, so the assistant knows the result may be partial. Very large notes are scored only up to a character cap.

## Alternatives considered

The source names one, a `notes_fts` table, as the way to scale up if a library outgrows the scan cap.

## Consequences

- There is no index for notes to fall out of sync with, and a saved note is searchable immediately.
- Note search has no stemming or BM25, unlike paper search, so the two rank differently.
- The cost argument assumes deliberate use, but the library finder and the folder dashboard also call this command. Watch that if note counts grow.
- "What counts as a note" has one definition, shared with the link-graph scan through `walk_notes_dir`.

## Evidence

`9e2f24d2`, `08e2df5e`. [`notes_search.rs`](source:src-tauri/src/commands/notes_search.rs), [`searchNotes.ts`](source:src/lib/ai/tools/builtin/searchNotes.ts), [`notes_scan.rs`](source:src-tauri/core/src/graph/notes_scan.rs).
