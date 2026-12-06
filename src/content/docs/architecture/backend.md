---
title: "Rust backend"
description: "The Cargo workspace, the command layer and platform gating, background work, the watcher, graph layout, PDF and OCR, HTTP, and error handling."
---

The backend is one Rust process that owns everything the renderer can't do from a webview (filesystem access, SQLite, networking without CORS, native APIs, and long-running work). The renderer calls it through Tauri commands and hears back through events.

## Cargo workspace

```mermaid
flowchart TD
  App["research-platform<br/>src-tauri/"] --> Core["research-platform-core<br/>src-tauri/core/"]
  App --> Trust["research-platform-git-trust<br/>src-tauri/git-trust/"]
  App --> Plugins["Local plugins<br/>src-tauri/plugins/"]
  App --> Tauri[Tauri 2]
  Core -. "EventSink trait" .-> App
```

- **`research-platform`** is the app crate. It holds the Tauri builder, commands, windows and menus, the workspace actor, universe lifecycle, watcher and graph solver.
- **`research-platform-core`** is the lower half. Its modules are `db`, `fetch`, `pipeline`, `pdf`, `graph`, `references`, `doctext`, `docprops`, `tasks`, `readme_index` and `universe_settings`. It names no Tauri type. Renderer events go through its `events::EventSink` trait, implemented on `AppHandle` in [`events.rs`](source:src-tauri/src/events.rs), and locations are passed in as paths. `lib.rs` re-exports its modules under the app crate's root, so `crate::db` works everywhere. Keeping it separate means editing a command doesn't recompile it, and it can be tested headlessly through `events::NullSink`.
- **`research-platform-git-trust`** decides which servers mobile git trusts. It's separate so `npm run test:android:git` can cross-compile its tests and run them on a device, which would be impractical with the full app crate.
- **Local plugins** are path dependencies, which Cargo adds to the workspace implicitly. Each is a Rust front for Swift or Kotlin code on iOS or Android.

## Commands and platform gating

Commands live in `src-tauri/src/commands/`, one module per area, as `#[tauri::command]` functions with `#[specta::specta]`. They're meant to be thin. They parse arguments, call into `core` or a sibling module, and convert the error. The full list is in the [command reference](../reference/commands.md).

A command is registered twice, at runtime in `generate_handler!` in `lib.rs`, and for type export in [`specta_bindings.rs`](source:src-tauri/src/specta_bindings.rs). The second is a test (`export_bindings`) that writes `src/lib/bindings.ts`, run by `npm run bindings`. Commands that exchange raw bytes and the dev-only demo commands are left out of the export.

Platform differences use one of these mechanisms, documented in [`commands/mod.rs`](source:src-tauri/src/commands/mod.rs):

| Mechanism | Example | Effect |
| --- | --- | --- |
| Absent module | `#[cfg(desktop)] pub mod pty` | Not compiled on mobile. Its entries in `generate_handler!` carry the same gate. |
| Module swap | `git` with `git_ios.rs`, `stt` with `stt_ios.rs` or `stt_android.rs`, `universe::git_autocommit` with `git_autocommit_ios.rs` | The same command surface from a different engine, so callers don't branch. |
| Inert body | `ocr`, `widgets`, `tts_system`, `universe_picker` | The command exists everywhere so its binding always generates, and the renderer gates on a capability. |
| Stub helpers | `embedded_webview` on mobile | No commands, but cross-cutting callers like zoom still compile. |
| Capability flag | `app_capabilities` in [`shell_ops.rs`](source:src-tauri/src/commands/shell_ops.rs) | Tells the renderer what this build can do. These flags have to match what's actually registered. |

Android differs from iOS in places. Read aloud, for example, needs `tts_system` on Android, whose WebView has no speech synthesis, while iOS speaks through the webview.

## Long-running work

`core::tasks` is a registry for user-facing operations such as reprocess batches, Discover and reconcile. A command opens one with `TaskBuilder`, and gets a `TaskHandle` that isn't `Clone`. If the command returns early, `Drop` finishes the task, so nothing can stay stuck as running. Workers hold a `TaskCtx` for progress and for polling `cancelled()`. Cancellation is cooperative, checked between work items. State changes emit the full snapshot as `task:update` to all windows, with progress ticks throttled, and a window that missed events rehydrates with `task_list`.

CPU-bound work such as PDF parsing, the layout solver and note search goes through `spawn_blocking`. SQLite goes through `tokio_rusqlite`. `db::open` hands out clones of one cached connection per universe, backed by a dedicated thread, so writes serialize there.

## Pipeline permits

The [import pipeline](import-pipeline.md) runs a batch of papers. Sub-steps run sequentially within a paper, and papers fan out through one `tokio::sync::Semaphore` sized by the `concurrency` argument. `pipeline_reprocess_batch` clamps it to between 1 and 32, and the Settings store offers a smaller range.

There are no separate pools for I/O and CPU. Tighter limits come from specific resources:

- `compress_gate` in [`compress.rs`](source:src-tauri/core/src/pdf/compress.rs) allows at most two PDF rewrites at once, because one can hold hundreds of megabytes.
- `PDFIUM_LOCK` in [`pdf/mod.rs`](source:src-tauri/core/src/pdf/mod.rs) serializes every PDFium call in the process.
- `migration_lock` in [`migrate_uuid.rs`](source:src-tauri/core/src/pipeline/migrate_uuid.rs) serializes the cross-paper rewrite during UUID migration.

## Watcher

[`watcher/mod.rs`](source:src-tauri/src/watcher/mod.rs) watches the universe root recursively with `notify-debouncer-full` at a 250 ms debounce. Each window calling `workspace_watch` gets its own watcher. `classify_path` sorts every event path:

- **Ignored.** These are `.git`, `.research-platform`, `research-platform.json`, `.obsidian`, `.trash`, the links sidecar, the README index, and anything inside a repo node's clone.
- **Ignored unless structural.** These are content writes to `.space`, `.excalidraw` and `.graph` files. The renderer rewrites those on a debounce, and reacting would loop a refresh on every drag. A `.space` being created or removed forces a full reload.
- **Bucketed.** This is anything else, by its top-level folder.

The result is one `workspace:changed` event carrying the folder names, or an empty list meaning "reload everything". The renderer waits a further 1.5 s (`ENTRIES_RELOAD_DEBOUNCE_MS` in `src/App.tsx`) to ride out write bursts, patches the named papers, and runs `reconcile_index`. The watcher also signals the README index separately, because a different set of paths matters to it.

:::note[Desktop only]
The watcher isn't compiled on mobile. There, the index catches up each time a universe opens, and the README index refreshes during autocommit passes. The git sync is the one thing that rewrites a phone's universe behind the app's back, so `subscribeWorkspaceChanges` in [`rp-shim.ts`](source:src/lib/rp-shim.ts) stands in for the watcher. On a host without `nativeWatcher`, a `pulled` or `hardResetToRemote` autocommit event reaches the renderer as a change that reloads everything. Pulling down on the phone's Library runs `reconcile_index` too.
:::

## Graph data and layout

The research graph has two halves in different crates. `core::graph` assembles nodes and edges from the `connections` table and a scan of note links, memoized on `input_fingerprint`, a cheap hash of paper briefs plus the size and mtime of the database and every note. The `graph_fingerprint` command lets the renderer ask "did anything change?" without paying to serialize the graph.

`src-tauri/src/layout/` is a native force-directed solver, called through `layout_graph` on the blocking pool. It applies link, charge, collide and center forces, with a Barnes-Hut quadtree for charge. The call returns final positions in one shot, so the renderer paints a settled graph rather than animating a simulation on the main thread.

## PDF and OCR

The renderer draws PDFs with [vendored pdf.js](source:vendor/README.md). Rust handles text extraction and integrity checks, with a different backend per platform:

| Platform | Text extraction |
| --- | --- |
| Desktop | PDFium through `pdfium-render`, loaded dynamically |
| iOS | Apple PDFKit through objc2, since the sandbox forbids dynamic loading |
| Android | `pdf-extract`, a pure-Rust extractor at lower fidelity |

[`pdf/mod.rs`](source:src-tauri/core/src/pdf/mod.rs) documents PDFium's lookup order, starting beside the executable so a production build never binds a stale system copy. An image-only PDF yields an empty string rather than an error on every backend. If PDFium can't be bound at all, `is_loadable` reports files as fine, because treating that as corruption once made the redownload step discard good PDFs.

`pdf::compress` re-encodes Flate images stored without a PNG predictor, a transform that leaves pixels bit-exact. It verifies every image, reparses the document, and on desktop opens it with PDFium before replacing anything, and it discards a rewrite that isn't smaller. `doctext.rs` handles the non-PDF formats.

:::note[macOS only]
OCR uses Apple Vision through `src-tauri/src/vision/`, reached through the `ocr_document` and `ocr_backfill` commands. The `vision` module is gated to macOS because iOS has no PDF page rasterizer, so the `appleVisionOcr` capability is false there, and the commands are inert stubs on every other platform.
:::

## HTTP and rate limiting

[`fetch/mod.rs`](source:src-tauri/core/src/fetch/mod.rs) provides `http_client()`, one shared client with a generic User-Agent, and `build_client(source, mailto, timeout)` for clients that identify themselves with `mailto:`, which puts Crossref requests in its polite pool. `commands/http.rs` is a separate generic fetch for the renderer.

Rate limits are per host, enforced with `governor`:

- `arxiv_limiter()` allows one request every 5 seconds, stricter than arXiv's published 1 in 3. Metadata fetches and the feeds wait on it.
- `openreview_limiter()` allows one per second.

The limiters don't cover everything. `arxiv_search`, the arXiv HTML and source fetches, and PDF downloads don't wait on them. The Import dialog also paces its own batch (`ARXIV_INTERVAL_MS`, `OPENREVIEW_INTERVAL_MS`), and Discover bounds its catalogue requests with a semaphore.

OpenAlex meters a daily budget, not a request rate. The app makes no local attempt to limit it. A 429 becomes an error whose message says whether the budget ran out, rather than reading as "no match".

## Error handling

`core` returns [`Result<T>`](source:src-tauri/core/src/error.rs) with a `thiserror` enum. Leaf errors convert through `#[from]`, and everything else arrives through the `Context` trait, which keeps the source chain:

```rust
let raw = std::fs::read_to_string(&path).context("read metadata.yaml")?;
```

Text happens once. Commands return `Result<T, String>`, and `From<Error> for String` converts at the boundary through `?`. Code inside `core` shouldn't call `.to_string()` on an error. Variants that callers branch on stay distinct. `is_not_found()` lets a caller treat "absent" differently from "broken", and `PdfiumUnavailable` marks a broken install rather than a bad file.

Some operations return structured results instead, because the renderer switches on them:

- **Importers** return `{ ok, code, error }` with a stable `code` such as `already-imported` or `not-found`. `FetchMetaError` and `SnapshotError` carry their own codes for the same reason.
- **Pipeline batches** isolate failures per paper and report them in `ReprocessCounts`.
- **Multi-source calls** such as `discover` return partial results with `source_errors`.

Release builds set `panic = "abort"`, and `.cargo/config.toml` overrides that to unwind on Apple targets, because wry's guard around WebKit exceptions needs unwinding. A panic hook writes location and backtrace to `panic.log` first. Logs go through `tracing` to a daily file on desktop, in `research-platform/logs/` under the OS local data directory, and the newest 14 days are kept. [`crash_watch.rs`](source:src-tauri/src/crash_watch.rs) detects an unclean previous session on desktop Unix and works out what it can about why.

## Why it's built this way

A Tauri-free `core` keeps incremental builds short and forces the lower half to stay testable without a window. Cooperative cancellation keeps sidecars consistent, because a paper mid-step finishes writing and still reindexes rather than being killed. The decisions behind these are in the [decision records](../decisions/index.md).

## Where to look

- [`lib.rs`](source:src-tauri/src/lib.rs) for the builder, plugins, `generate_handler!`, window events and shutdown order.
- [`commands/mod.rs`](source:src-tauri/src/commands/mod.rs) for modules and gates.
- [`core/src/tasks.rs`](source:src-tauri/core/src/tasks.rs) for the task registry.
- [`core/src/pipeline/mod.rs`](source:src-tauri/core/src/pipeline/mod.rs) for the batch runner.
- [`core/src/fetch/mod.rs`](source:src-tauri/core/src/fetch/mod.rs) for clients and limiters.
- [`core/src/error.rs`](source:src-tauri/core/src/error.rs) for the error type and its rules.
