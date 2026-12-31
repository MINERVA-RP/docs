---
title: "Architecture overview"
description: "What Minerva is made of. The page covers the process model, a map of the code, the rules contributors must keep, and the glossary."
---

Minerva is a local-first research workspace built with Tauri 2. It is a React renderer over a Rust backend, from one codebase on macOS, Windows, Linux, iOS and Android. A user's work is ordinary files in a folder they pick, called a [universe](#glossary). The app adds an index, search, an AI assistant and background enrichment on top of those files, and the files stay readable without it.

## Process model

```mermaid
flowchart TB
  subgraph Webviews
    Main["Main windows<br/>main, main-N"]
    Quick["Quick entry bar"]
    Child["Child webviews<br/>web pages"]
  end
  Rust["Rust core<br/>commands, actors, pipeline"]
  Procs["Child processes<br/>git, latexmk, shells, applefm"]
  Servers["Loopback servers<br/>import bridge, MCP, push relay"]
  Clients["Browser and editor extensions,<br/>MCP clients"]
  Disk[("Universe folder")]
  Main -- "invoke, events" --> Rust
  Quick -- "invoke, events" --> Rust
  Rust -- "add_child, set bounds" --> Child
  Rust -- spawn --> Procs
  Rust -- "atomic writes" --> Disk
  Rust --- Servers
  Clients -- HTTP --> Servers
```

- **Main windows.** Each window runs the full React bundle from `index.html` with its own in-memory stores. The first is labeled `main`, and further desktop windows `main-N`. All of them share one localStorage origin, so per-window keys are namespaced by label.
- **Quick entry bar.** The tray's floating search and ask bar is its own window (`quick-entry`) running `quick-entry.html`, a small separate React entry. It's built hidden at launch and kept alive so opening it is instant.
- **Child webviews.** Web pages (the Web Browser widget, the AI panel's browser) are native webviews added to a window with Tauri's `add_child` and positioned over a placeholder element. They paint above the DOM, which shapes a lot of the [frontend](frontend.md#embedded-webviews).
- **Rust core.** One process hosts every command, the per-universe background tasks, the import pipeline and the SQLite connections. On desktop, local speech models also run in this process (whisper.cpp for dictation, Kokoro through ONNX Runtime for read-aloud), and PDFium is a dynamic library it loads.
- **Child processes.** On desktop, the core shells out to the system `git`, runs `latexmk`, and hosts terminals through a PTY. On macOS it spawns `applefm`, a Swift helper for Apple's on-device models. Web page snapshots can fall back to a headless Chromium-family browser.
- **Loopback servers.** The import bridge lets browser extensions hand a link to the app, the MCP server exposes the assistant's tools to local clients and stays off until enabled, and a relay carries large git pushes to the sync backend. See [security and privacy](security-and-privacy.md).
- **OS widget extensions.** Home screen and desktop widgets are separate sandboxed processes that link no Rust and read one snapshot file the app writes. See [macOS widgets](macos-widgets.md) and [iOS widgets](../mobile/widgets.md).

Tauri's documentation uses "sidecar" for a bundled helper binary. In the app's codebase it means a data file that sits beside a paper or document, and `applefm` is a bundle resource rather than a Tauri sidecar.

:::note[Mobile]
iOS and Android run a single window, with no child webviews, file watcher, terminal or local LaTeX. `app_capabilities` in [`shell_ops.rs`](source:src-tauri/src/commands/shell_ops.rs) reports what the current build can do, and the renderer reads it from `rp.capabilities`.
:::

## How data moves

Files are the source of truth, whichever path changed them. The index catches up from the files.

```mermaid
flowchart LR
  UI[Renderer] -- "fs commands" --> Files[(Universe files)]
  Pipeline[Import pipeline] -- "atomic writes" --> Files
  Pull[git pull] --> Files
  Files -- "notify events" --> Watcher
  Watcher -- "workspace:changed" --> UI
  UI -- reconcile_index --> Reconcile
  Files -- "read sidecars" --> Reconcile
  Reconcile -- upsert --> DB[(index.db)]
  Pipeline -- upsert --> DB
  DB -- "FTS, citations" --> UI
```

[Data and storage](data-and-storage.md) lists every store and what can be rebuilt. [Universes and workspace state](workspace.md) covers what happens when a universe opens.

## What's in a universe

```text
<root>/
  README.md                generated index in a marked block; other text is kept
  research-platform.json   document lists and shortcuts (workspace actor)
  .calendar                the universe's calendar
  .gitignore               excludes .research-platform/ when the folder is a git repo
  <paper-id>/              one folder per paper: metadata.yaml, PDF, other sidecars
  notes/                   the Universe tree: notes, canvases, spaces, boards, graphs
  .research-platform/      per-device: index.db, settings.json, lock, chat threads, deleted items that can be put back
```

## Code map

| Path | What's there |
| --- | --- |
| `src/` | The renderer. `components/` holds the UI, `stores/` the Zustand stores, `lib/` non-visual logic including IPC and the AI runtime, `modules/` widget registration, `i18n/` translations, `workers/` the markdown worker, `quickEntry/` the tray bar, `agent/` and `demo/` dev-only drivers. |
| `src-tauri/src/` | The app crate, with Tauri setup in `lib.rs`, `commands/`, `workspace/` (state actor), `universe/` (lock, git autocommit, README index, close), `watcher/`, `layout/` (graph solver), `vision/` (macOS OCR), `share/`, and platform shims. |
| `src-tauri/core/` | The Tauri-free crate, with `db/`, `fetch/`, `pipeline/`, `pdf/`, `graph/`, `references/`, `doctext.rs`, `docprops.rs`, `tasks.rs`, `readme_index.rs` and `universe_settings.rs`. |
| `src-tauri/git-trust/` | Which servers mobile git trusts, through root CAs for HTTPS on Android, and through SSH host keys. A separate crate so its tests can run on a device. |
| `src-tauri/plugins/` | Local Tauri plugins, each a Rust front for Swift or Kotlin code on iOS and Android. |
| `src-tauri/applefm/` | The Swift helper for Apple Foundation Models on macOS. |
| `src-tauri/gen/` | The generated Xcode and Android Studio projects, plus the WidgetKit extensions. |
| `vendor/pdf.js/` | Our fork of pdf.js (the MINERVA-RP/minerva.pdf.js submodule), built into `vendor/pdfjs-dist/`. See [`vendor/README.md`](source:vendor/README.md). |
| `chrome-extension/`, `firefox-extension/`, `vscode-extension/` | The browser and editor extensions, each a submodule of its own public repository. |
| `scripts/` | Build, release, screenshot and docs tooling, and the Vite half of the agent bridge. |
| `tests/` | Fixtures (a sample Obsidian vault and a Zotero data folder). |
| `docker/`, `build/`, `public/` | The Linux build image, macOS entitlements and icons, and static web assets. |

Generated reference pages list the [commands](../reference/commands.md), [widgets](../reference/modules.md), [database tables](../reference/database.md) and [AI tools](../reference/ai-tools.md), so these pages don't repeat them.

## Rules a contributor must not break

**Data**

- **Sidecars are canonical, the index is derived.** Durable paper data goes in a file, and `parse_paper_folder` in [`reindex.rs`](source:src-tauri/core/src/pipeline/reindex.rs) folds it into the index. Add a sidecar that feeds a row to `INDEX_SIDECARS` in [`migrate_index.rs`](source:src-tauri/src/commands/migrate_index.rs) too, or `reconcile_index` won't notice edits to it.
- **Write through the atomic helper.** `write_atomic` in [`atomic.rs`](source:src-tauri/core/src/pipeline/atomic.rs) writes a temp file, syncs and renames, so a crash can't leave a torn file. The `fs_write_text` and `fs_write_binary` commands already use it. Copy a user's file into the universe with `copy_atomic`, which builds the copy in `.research-platform/partial/` and renames it into place, so a sync pass during a long import never commits half a PDF.
- **Write `metadata.yaml` through `metadata_writer`.** The renderer's small YAML reader only understands snake_case keys and double-quoted values, and silently drops anything else.
- **Don't overwrite what a newer app wrote.** `research-platform.json` opens read-only when its `schemaVersion` is ahead of ours, `UniverseSettings::save` keeps keys it doesn't know, and `metadata_writer` keeps unknown fields. Follow the same pattern in anything versioned.
- **`.research-platform/` is per-device.** Git autocommit forces it into `.gitignore`. Anything meant to sync has to live outside it.
- **Schema migrations are append-only and idempotent.** An index on a column a migration adds belongs in that migration, not in `schema.sql`, which runs first. See [`migrations.rs`](source:src-tauri/core/src/db/migrations.rs).

**Code boundaries**

- **`core` names no Tauri type.** Events go through `events::EventSink`, and locations are passed in as paths.
- **Keep a command's three registrations in step.** A command gated in `commands/mod.rs` needs the same gate in `generate_handler!` in `lib.rs`, and a listing in [`specta_bindings.rs`](source:src-tauri/src/specta_bindings.rs). Run `npm run bindings` after changing a signature, and don't edit `src/lib/bindings.ts` by hand.
- **Call libpdfium only through `with_pdfium`.** It has process-global state and crashes when called concurrently, so that function serializes every use behind a mutex.

**Persisted names**

- **Widget `type` strings are stored in `.space` files.** Never rename one. Retire a type with `hidden: true`, as the `latex` module does.
- **localStorage keys live in `src/lib/storageKeys.ts`.** Never rename a key or bump its `.vN` suffix without a migration, and keep that file free of imports, because it runs before the stores hydrate.

**Interaction**

- **Spaces are read-only on phones and compact layouts.** `spacesReadOnly()` in [`spaceDocs.ts`](source:src/stores/spaceDocs.ts) stops any write of a `.space` file there, except the `compact` arrangement field, so opening a space on a phone can't change the desktop layout.
- **Anything drawn over a native webview must hide it.** Child webviews ignore z-index. Hold an overlay through `useOverlayWhileMounted` in [`uiOverlay.ts`](source:src/stores/uiOverlay.ts) while your surface is up.
- **One opener per universe.** `universe_lock_acquire` runs before a universe loads. Two writers would clobber each other's state saves and risk corrupting the index.

## Glossary

| Term | Meaning |
| --- | --- |
| **Universe** | The top-level folder a user opens. Everything is scoped to it. Often called the "root" or `rootPath` in code. |
| **Library** | The papers in a universe, meaning every direct child folder containing `metadata.yaml`. |
| **Paper** or **document** | One library entry. The UI says "document" because an entry can be a PDF, an office file or a web link. Its id is its folder name, which is a UUID, apart from older folders the pipeline hasn't migrated. |
| **Sidecar** | A data file in a paper's folder, such as `metadata.yaml` or `references.json`. Also used for dotfiles beside universe documents, such as `.universe-order.json`. |
| **Index** | `index.db`, the per-universe SQLite database derived from sidecars. |
| **Universe tree** | The sidebar's view of `notes/`, showing notes, canvases, spaces, boards, graphs, projects, repositories and document links. |
| **Space** | A saved layout of widgets, stored as a `.space` JSON file in the tree. |
| **Widget** | A tile inside a space, such as a terminal or a pinned document. See [modules and widgets](modules.md). |
| **Module** | A first-party group of widget registrations in `src/modules/builtin/`. Not a plugin, and not every feature is one. |
| **Panel** | A docked surface outside the tab content. The AI panel and the pinned-space pane are mounted directly by `Layout`, and the panel registry is empty. |
| **Workspace** | An overloaded word in code. The UI says "space". In code it can mean a space (`WorkspaceDTO`, `WorkspaceView`), the universe root (`workspace_watch`, `workspace:changed`), or the state in `research-platform.json` (the workspace actor). |
| **Tab** | An entry in the library tab strip, of one `LibraryTabKind`, such as a paper, a note, a space, the dashboard or the calendar. |
| **List** | A user-made ordered set of papers, stored in `research-platform.json`. |
| **Canvas**, **board**, **graph** | Documents in the tree. They are an Excalidraw `.excalidraw`, a Kanban `.kanban`, and a concept map `.graph`. The research graph is different, and is computed from citations and note links. |
| **Repo node** | A tree folder standing for a git repository that each device clones for itself. Only its own files sync, never the clone. |
| **Pipeline** or **reprocess** | The per-paper enrichment batch that runs after import or on demand. See the [import pipeline](import-pipeline.md). |
| **Actor** | A Tokio task that owns a piece of state and serves messages, such as the workspace state actor. |
| **Capability** | A flag in `rp.capabilities` saying what this build can do, such as `terminalLocal`. |
| **Layer** | Anything that opens over the app, from a dialog to a menu or a message, on one stack that decides who gets Escape and the keyboard. See [the frontend](frontend.md#layers). |
| **Passage** | A quote or a figure of a paper with its place in the PDF, on a canvas or as a link in a note. |
| **Compact layout** | The phone-style UI, chosen by viewport rather than by platform. See [the frontend](frontend.md#layout). |
| **Discover** | The tab for finding papers outside the library. See [search](search.md). |

## Why it's built this way

Local-first means a universe has to survive without the app, a particular machine or a server. So plain files hold the truth, the database can be thrown away, and git or a folder copy can move a universe. Using each platform's webview rather than a bundled browser engine brings the z-order and platform work the [frontend](frontend.md) and [backend](backend.md) pages describe. The reasoning behind specific choices is in the [decision records](../decisions/index.md).

## Where to look

- [`lib.rs`](source:src-tauri/src/lib.rs) for the Tauri builder, plugins, window creation, command registration and shutdown.
- [`commands/mod.rs`](source:src-tauri/src/commands/mod.rs) for every command module and its platform gate.
- [`src/main.tsx`](source:src/main.tsx) and [`src/appBoot.tsx`](source:src/appBoot.tsx) for renderer startup.
- [`src/components/Layout.tsx`](source:src/components/Layout.tsx) for the app shell.
- [`src/components/Bootstrap.tsx`](source:src/components/Bootstrap.tsx) for the universe picker and open flow.
