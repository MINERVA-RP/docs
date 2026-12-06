---
title: "Sidecar files are canonical and SQLite is a rebuildable index"
description: "A paper's truth lives in files beside it, and index.db is a local query accelerator that can always be rebuilt from them."
sidebar:
  label: "0003 Sidecar files are canonical and SQLite is a rebuildable index"
decision:
  number: "0003"
  status: "accepted"
  date: "2026-05-04"
---

## Context

A universe is the folder a user opens as their library. From the first knowledge-base commits (`4a0ba0a1`, 2026-05-03), each paper had a folder of sidecar files beside its PDF, including `metadata.yaml`, `tags.yaml`, `references.json`, `fulltext.txt` and others. Loading the library meant reading every paper's files, and body search loaded full texts lazily in the renderer.

The Tauri migration added SQLite. The README gave the reason at the time. SQLite unlocks FTS5 search and drops cold load from reading every paper's sidecars to opening one file.

## Decision

Sidecars stay the source of truth. `<root>/.research-platform/index.db` is derived from them and holds nothing that can't be rebuilt. [`schema.sql`](source:src-tauri/core/src/db/schema.sql) opens by saying so. `migrate_sidecars_to_index` rebuilds it, and `reconcile_index` keeps it current from the filesystem watcher and on each library open.

[`ARCHITECTURE.md`](source:ARCHITECTURE.md) states the purpose. The library travels through git, Dropbox or a USB stick without the database.

## Alternatives considered

A second store was tried for graph queries. `62369460` added a Cozo Datalog database per universe, also derived from sidecars. It used a `sled` backend because Cozo's SQLite backend collides with `rusqlite` over the `sqlite3` link name. `107baa93` removed it under two hours later, and that commit doesn't say why. Citation graph queries run against the `connections` table in `index.db`.

## Consequences

- Deleting `index.db` is safe. It comes back on the next open.
- The autocommit loop adds `.research-platform/` to the universe's `.gitignore`. [`lock.rs`](source:src-tauri/src/universe/lock.rs) notes a related hazard for folders shared through Dropbox or iCloud. SQLite over cloud-synced storage is a known way to corrupt a database.
- Every field needs both a sidecar home and a path into the index, and those paths can diverge. `2a2c70d5` fixed a real case, where first open, reindex and sync all left `connections` empty, so the graph showed only notes.
- The index schema still needs [migrations](source:src-tauri/core/src/db/migrations.rs) even though the file is disposable.

## Evidence

`4a0ba0a1`, `7a16d044` (README diff), `62369460`, `107baa93`, `2a2c70d5`. [`ARCHITECTURE.md`](source:ARCHITECTURE.md), [`db/mod.rs`](source:src-tauri/core/src/db/mod.rs), [`lock.rs`](source:src-tauri/src/universe/lock.rs).
