---
title: "Data and storage"
description: "Every place Minerva keeps data, what is canonical and what can be rebuilt, starting from the rule that sidecars are the truth and the database is derived."
---

Sidecars are canonical and the database is derived. A paper's truth lives in files in its folder, and `index.db` is a query accelerator built from those files. It's gitignored, per-device and safe to delete, because the next open rebuilds it. So the data in the index duplicates the sidecars on purpose, and a universe can move over git, a cloud folder or a USB stick without it.

```mermaid
flowchart LR
  Sidecars["Paper sidecars<br/>metadata.yaml, tags.yaml,<br/>references.json, fulltext.txt, ..."] -- "reconcile_index,<br/>migrate_sidecars_to_index" --> DB[("index.db<br/>FTS5, citations, authors")]
  DB --> Search[Library search]
  DB --> Graph[Research graph]
  DB --> Recs[Co-citation]
  DB --> Gate[Import gates]
  Sidecars -- "read directly" --> Detail[Paper page]
```

Paths below use `<root>` for the universe folder and `<paper>` for a paper's folder. `<userData>` is `research-platform` under the OS app-data directory, for example `~/Library/Application Support/research-platform` on macOS. Tauri's `app_data_dir()` is a different location, named for the bundle identifier.

## Every store

| Store | Format | Location | Status | Syncs with git |
| --- | --- | --- | --- | --- |
| Paper sidecars | YAML, JSON, text, Markdown | `<paper>/` | Canonical, see below | Yes |
| Universe documents | `.md`, `.excalidraw`, `.space`, `.kanban`, `.graph`, `.paperlink` | `<root>/notes/` | Canonical | Yes |
| Calendar | JSON | `<root>/.calendar` | Canonical | Yes |
| Workspace state | JSON | `<root>/research-platform.json` | Canonical | Yes |
| LaTeX build settings | JSON | `<folder>/.minerva/latex.json` | Canonical, written on a choice | Yes, in a universe |
| README index | Marked Markdown block | `<root>/README.md` | Derived, regenerated | Yes |
| Index | SQLite | `.research-platform/index.db` | Derived, rebuildable | No |
| Universe settings | JSON | `.research-platform/settings.json` | Canonical, per-device | No |
| Tag registry | JSON | `.research-platform/tag-registry.json` | Canonical, per-device | No |
| AI chat threads | One JSON per thread | `.research-platform/ai/threads/` | Canonical, per-device | No |
| Zotero sync cursor | JSON | `.research-platform/zotero-sync.json` | Bookkeeping | No |
| Staging areas | Files | `.research-platform/clones/`, `incoming/`, `partial/` | Transient | No |
| Deleted items that can be put back | The files, with an `about.json` for each deletion | `.research-platform/undo/` | Transient, on their way to the system's trash | No |
| Lock | JSON | `.research-platform/lock` | Transient | No |
| Analytics queue | SQLite | `<userData>/analytics.db` | Queue | No |
| OpenReview forums | One JSON per forum, plus venue names | `<userData>/openreview/<profile hash>/` | Cache, except score history, which is what this device saw. Deleted at sign-out | No, by design. See [0032](../decisions/0032-openreview-session-and-device-cache.md) |
| App state | JSON | `<userData>/settings.json` | Device | No |
| Window session, logs | JSON, text | `research-platform/` under the OS local data directory | Device, disposable | No |
| Renderer preferences | localStorage | Webview storage | Device, partly mirrored | No |
| Secrets | OS keychain | Keychain | Device | No |
| Graph and AI trace caches | IndexedDB | Webview storage | Cache | No |
| Page previews | Files | `app_cache_dir()/page-previews/` | Cache | No |
| Speech models | Files | Under `app_data_dir()`, such as `whisper-models/` | Re-downloadable | No |
| Widget snapshot | JSON | `app_data_dir()/widgets/` on macOS | Regenerated | No |
| Zotero database | SQLite | The user's Zotero folder | External, read-only | No |

`.research-platform/` sits under `<root>`. Git excludes it, but copying the folder or a cloud sync carries it along. The AI assistant's memory, research plans and routines live in `notes/AI/`, so they sync with the universe. See the [AI subsystem](ai.md).

A LaTeX project or repo node keeps its editor's doc in a hidden `.workspace.space` inside the folder. The editor's folder, its open file and the PDFs it keeps highlight overlays for are written relative to the project (`.` and `./main.tex`) by `portableFolderDoc` in [`spaceDoc.ts`](source:src/lib/spaceDoc.ts), and loading puts them back under the folder on this device, so the synced file carries no device's absolute paths. A folder picked by hand outside the universe is kept as an absolute path.

Files that point at other items in the universe hold paths relative to `<root>`, joined with `/`, such as `notes/Reading/ideas.md`. That covers the nodes of a `.graph`, the links in `.kanban`, `.calendar` and `notes/.universe-links.json`, the cards on an `.excalidraw`, and what the widgets of a `.space` show. A widget's settings are its own, so [`widgetPaths.ts`](source:src/lib/widgetPaths.ts) lists which of them hold a path for each widget type, and a new one has to be added there. In memory the same field holds this device's absolute path, and [`storedRefs.ts`](source:src/lib/storedRefs.ts) converts on every load and save. Files from older versions hold absolute paths, sometimes another device's. Loading finds those items again under this device's folder, and the file is rewritten at its next real change. See [0069](../decisions/0069-synced-files-name-items-relative-to-the-universe.md).

A file is named after its title, and a title can hold characters that a file name can't have on every system. [`fileNames.ts`](source:src/lib/fileNames.ts) puts a character that looks the same in the name for each of them, and reads the name back as it was typed wherever the app shows it. The Rust note search has the same list. See [0075](../decisions/0075-file-names-use-look-alike-characters.md).

A path is an item's identity, so a rename or a move rewrites every reference to it. `rebindRenamedNode` in [`notes.ts`](source:src/stores/notes.ts) moves the tabs and documents open at or inside the renamed path, then has each store change the references it holds (connections, open graphs, boards, spaces and splits, and the calendar). [`repointFiles.ts`](source:src/lib/repointFiles.ts) makes one pass over the universe for the files no store has open, and for the cards on canvases. A name kept with a reference changes too, unless it was different from the file's. Links in Markdown notes are rewritten by `repointInboundRefs`.

A card on a canvas is an Excalidraw embed with the item's reference in `customData.minervaItem`, so another app opens the file and shows a box with the item's name ([0068](../decisions/0068-library-items-on-a-canvas-are-excalidraw-embeds.md)). A passage or a figure of a paper is that paper's card with `customData.minervaPassage` beside the reference. It says where in the PDF the passage is and holds the quoted words or the figure's caption, never a picture ([0070](../decisions/0070-a-passage-on-a-canvas-is-a-papers-card-with-a-place.md)). [`passage.ts`](source:src/lib/passage.ts) reads it and ignores parts it doesn't understand.

What a LaTeX folder builds is the folder's, not the editor's. The document to build, its engine, and whether the folder builds at all are in `.minerva/latex.json` inside it, read and written by [`latexProjectSettings.ts`](source:src/lib/latexProjectSettings.ts), and every editor open on the folder shares them. It also holds `outDir`, the build folder relative to the document, and `recipe`, the name of a build recipe. The file is written only when someone makes one of these choices in the Compile menu, **Don't compile this folder** included. Keys it doesn't know are kept when it's rewritten. A recipe's commands aren't in the folder. They're in the person's own settings, under `research-platform.latex-recipes.v1`, synced with the rest, so a folder can only name a recipe its reader already has. See [0066](../decisions/0066-latex-recipes-are-the-persons-own.md). The editor's doc keeps a copy of the document to build, which is also where a document the editor found by itself is remembered. The engine follows a `% !TEX program` line first, then the file, then an engine an editor saved before the file existed, then the default in Settings. See [0065](../decisions/0065-latex-build-settings-live-in-the-folder.md).

## Paper sidecars

A paper is a direct child folder of the universe root containing `metadata.yaml`. Its id is the folder name. Every sidecar write goes through an [atomic write](index.md#rules-a-contributor-must-not-break).

Files split by how replaceable they are. Losing a user-authored file loses work. Losing a fetched file costs a network call, because a reprocess recreates it.

**User-authored or imported**

| File | Holds | Feeds |
| --- | --- | --- |
| `metadata.yaml` | Title, authors, identifiers, venue, abstract, categories, `published` | `papers`, `authors`, `author_profiles`, `categories`, FTS |
| `tags.yaml` | Tags, including auto-tags | `tags` |
| `attachments.json` | Every attached file or URL, one marked main | `pdf_path`, `main_attachment_kind`, `added_at` |
| `<id>.pdf` or other attachment | The document | Text extraction |
| `annotations.json` | Highlights and free-text notes | Not indexed |
| `reading-status.json` | Whether the person marked it unread, reading or read, and when | `reading_status` in `papers` |
| `reading-state.json` | The last page read | Not indexed |
| `notes.md`, `artefacts/` | The pinned note, and further notes and canvases | The research graph's link scan |
| `links.yaml` | Manual links to other papers | See below |
| `zotero.json` | The link to a Zotero item | Not indexed |

**Fetched or extracted**

| File | Holds | Feeds |
| --- | --- | --- |
| `fulltext.txt` | Body text from arXiv HTML, a PDF, an office file or OCR | `fulltext`, FTS |
| `fulltext.ocr.json` | Per-line OCR boxes. Its presence records that OCR was attempted. | Not indexed |
| `references.json` | The full parsed bibliography, the canonical display form | `connections`, the resolved subset |
| `openalex.json` | The OpenAlex Work and its hydrated references | Author resolver, recommendations, topics |
| `crossref.json` | The Crossref record | Metadata backfill |
| `source/` | The unpacked LaTeX source | `.bib` enrichment of references |

`metadata.yaml` must go through [`metadata_writer.rs`](source:src-tauri/core/src/fetch/metadata_writer.rs). Its `parse` reads a file that isn't valid YAML as an empty record, which is fine for display and indexing. Anything that writes the result back uses `try_parse`, which refuses such a file, so the reformat migration, the sidecar backfill, attach and Zotero sync skip it rather than replace it with an empty title. The renderer's field edits patch the file's text, and refuse when it can't be read. The attachment list falls back to synthesizing one in memory from the first PDF or the metadata `url` when `attachments.json` is missing.

`reading-status.json` holds `{ "status": …, "at": … }`, and only the person sets it. Opening a paper doesn't. A status that is taken back is written as `null` rather than deleting the file, so that when two devices disagree the later one wins. It's a file of its own because `reading-state.json` is written whole at every page turn, by older versions too, which would drop a field they don't know.

`annotations.json` is the source of truth for highlights and free-text notes. The Highlights page and the Library's search read these files when they are asked and keep what they read in memory, so there is no index of highlights to keep in step ([0073](../decisions/0073-highlights-are-read-from-each-documents-own-file.md)).

A change to them is also written into the PDF, for other readers of the file. The viewer does it while the paper is open. For one that isn't open, such as a highlight recolored from the Highlights page or an undo after the tab was closed, `changePaperAnnotations` in [`paperAnnotationEdits.ts`](source:src/components/knowledge/paperDetails/paperAnnotationEdits.ts) changes the file and `bakeUnlessOpen` in [`pdfAnnotationFile.ts`](source:src/components/widgets/types/shared/pdfAnnotationFile.ts) the PDF. That one takes out only the annotations the app knew of and leaves any others the PDF holds. The writes to one PDF take turns, a viewer waits for one that is under way before it reads the file, and the result is checked by reading it back before the old file is replaced. Opening a paper, or reloading after a sync, never rewrites the PDF. The comparison between the PDF's own annotations and `annotations.json` (`syncKey` in [`pdfAnnotationTypes.ts`](source:src/components/widgets/types/shared/pdfAnnotationTypes.ts)) ignores what a PDF can't carry, such as `createdAt`, and rounds positions, so the two key the same after a bake. Without that, every open rewrote the PDF, a new full-size copy in git each time.

`links.yaml` and the `links` table don't line up. The renderer reads and writes `links.yaml`, but `parse_paper_folder` populates the table from `links.json`, which nothing in the app writes. The code that finds inbound links through that table (paper delete and UUID migration) therefore won't find links created in the app. Relationships in the universe links store (`notes/.universe-links.json`) don't depend on any of this.

## The index database

[`db/mod.rs`](source:src-tauri/core/src/db/mod.rs) opens `index.db` once per universe and caches the connection. One database backs library search, the citation graph, co-citation recommendations, the import gates and author management, with no separate store for any of them. The tables are in the [schema reference](../reference/database.md).

- **Citation edges.** `references.json` keeps the whole bibliography. `connections` indexes only the entries that resolve to a canonical id, in both directions, which is what answers "who cites this paper?". A row with `dst_paper_id` NULL is a citation of something outside the library.
- **Citing sentences.** [`references/contexts.rs`](source:src-tauri/core/src/references/contexts.rs) answers "what do they say about it?" on request, with nothing stored. `connections` names the citing papers, then each one's `fulltext.txt` and `references.json` give the sentences. A numbered citation's number is read off the citing paper's printed bibliography, found by the cited work's title or identifier under its References heading. `references.json` order can't stand in for it, because entries from `.bib` files and OpenAlex aren't in printed order, so position is only trusted for arXiv HTML entries when the text has no bibliography. Author-year citations match on first-author surname and year, and a pair another entry of the same bibliography shares is skipped.
- **Authors.** `authors` keeps the raw name per position. `author_profiles` holds deduplicated identities, resolved by ORCID, then OpenAlex id, then a normalized name key. A name-only profile whose last paper leaves is removed in the same transaction. `cleanup_orphans_tx` looks only at the profiles that paper was attached to, so the cost follows the length of one byline.
- **Search rows.** `papers_fts` holds each paper's searchable text. Its `id` column is unindexed, so asking it for a paper's row by id reads the whole table, stored text included. `paper_search_rows` records the FTS rowid of each paper's row, and `db::papers` replaces and deletes a row through it ([0063](../decisions/0063-a-papers-search-row-is-found-by-rowid.md)). Migration `0009_paper_search_rows` fills the table for an existing index from FTS5's content table, without reading any text.
- **Journaling.** WAL on the internal disk. On macOS, a volume that can be force-unmounted (anything under `/Volumes`, or a network filesystem) uses a rollback journal instead, because WAL's memory-mapped `-shm` file would raise SIGBUS when the volume drops, which can't be caught. Other platforms always use WAL.
- **Migrations.** `schema.sql` runs first with `IF NOT EXISTS`, then the append-only list in [`migrations.rs`](source:src-tauri/core/src/db/migrations.rs).

## Keeping the index in step

- **`reconcile_index`** in [`migrate_index.rs`](source:src-tauri/src/commands/migrate_index.rs) is the incremental path. It runs when a library opens and after the watcher reports changes. iOS and Android have no watcher, so there it runs after a git pull or a reset to the remote instead (see [the watcher](backend.md#watcher)). It compares each paper's newest sidecar mtime against the row's `updated_at`, reindexes what changed, and drops rows whose folder is gone. A folder with a `reading-status.json` that its row knows nothing of is read as well, since an older version may have indexed it after the file was synced in. It parses only changed folders, and a pass with nothing to do opens no task and emits nothing. It also fills in `added_at` on rows indexed before that column existed, reading only their `attachments.json`.
- **`migrate_sidecars_to_index`** walks everything. It runs when a library opens with an empty index, and with `clean: true` from Settings, which deletes the file first.
- **`rebuild_from_disk`** in [`connections.rs`](source:src-tauri/core/src/db/connections.rs) rebuilds citation edges from every `references.json`. Reconcile triggers it for a paper not yet indexed, a rewritten `references.json`, a changed arXiv id, DOI or title, or a table with no `connections_rebuilt_at` marker. A batch that will rebuild anyway registers `PendingConnectionRebuild`, so reconcile passes during it don't each repeat the work. A pass that can't pay the debt calls `mark_stale`, and the next one does. A reference that names a library paper by title alone takes one of that paper's canonical ids, chosen by rank (an arXiv id, then a DOI, then the folder name), so the same folders give the same rows on every rebuild.

:::caution[A rebuild isn't lossless]
Author merges from Settings exist only in `index.db`, because `merge_authors` writes no sidecar, so a clean rebuild or a new device undoes them. A clean rebuild also resets `imported_at`, since the row is recreated.
:::

`imported_at` is when this machine first indexed the paper. `added_at` is when the paper joined the library. It is the earliest `addedAt` in its `attachments.json`, which travels with the folder, so every device agrees and a rebuild keeps it. It's 0 when the sidecar carries no date and NULL when the paper has no sidecar. **Recently imported** and the library's **Recently added** sort read `added_at`, merged with the device's own import log (`importTimes` in [`recentPapers.ts`](source:src/lib/recentPapers.ts)).

## Deleted items

Deleting a file, a folder or a document moves it to `.research-platform/undo/<n>/<k>/<name>` first, where the tree, the watcher and git don't look ([`setAside.ts`](source:src/lib/setAside.ts)). Undo moves it back, so it's the same file with its dates, however large it is, and it works on phones, which have no trash. `<n>` is one deletion. The `about.json` in it says when it happened, on which device, in which window, and where each item was. `<k>` tells apart items of the same name.

Once the deletion can't be undone any more, the items go on to the system's trash, from the place they were deleted from when that is free, so the trash can restore them there. That happens when the step leaves the undo list. The rest is swept when a universe opens and every ten minutes after that. A sweep trashes what belongs to a window that has closed or started again, and leaves what another open window or another device deleted for an hour, since that one may still undo it. See [0071](../decisions/0071-one-undo-for-the-app.md).

## Paper identity

Several resolvers decide whether two records are the same paper. They serve different layers, so separating them is reasonable, but they don't agree on rules, and drift here shows up as one paper treated as two.

| Resolver | Used for | Precedence |
| --- | --- | --- |
| `dedup_key` in [`discover.rs`](source:src-tauri/src/commands/discover.rs), `dedupKey` in `src/lib/searchAggregate.ts` | Merging search hits across catalogs | DOI, arXiv id, lowercased title, then source and value |
| [`fetch/dedup.rs`](source:src-tauri/core/src/fetch/dedup.rs) | Import gate | Exact match on one external id column, then normalized title with first-author surname. For a local file, the same bytes, then the identifiers on its first page |
| `canonicalize` in [`connections.rs`](source:src-tauri/core/src/db/connections.rs) | Citation edges | arXiv id, DOI, then a strong title match against the library |
| `LibraryIndex` in `discover.rs`, `src/components/knowledge/paperIdentifiers.ts` | "Already in library" badges | arXiv id, DOI, then a strong title match |

The points to watch are that Discover prefers a DOI where citations prefer an arXiv id, and that titles are normalized three ways. The three are `crossref::normalize_title` in the import gate, `bib::normalize_title_for_match` for citations and library checks, and plain lowercasing in `dedup_key`. The Rust and TypeScript pairs are mirrored by hand. `canonical_ref_key` in [`pipeline/mod.rs`](source:src-tauri/core/src/pipeline/mod.rs) shows the way to avoid drift. It delegates to the `connections` functions rather than reimplementing them. A change to identity rules should check all of these.

## Other SQLite

- **Analytics queue.** [`commands/analytics.rs`](source:src-tauri/src/commands/analytics.rs) keeps its own database, independent of any universe, so it works with no library open. It's capped at `QUEUE_CAP` rows and drained on `FLUSH_INTERVAL`. Nothing enters it without telemetry consent. See [security and privacy](security-and-privacy.md).
- **Zotero.** [`local_sqlite.rs`](source:src-tauri/core/src/fetch/zotero/local_sqlite.rs) opens the user's `zotero.sqlite` read-only and immutable, so a running Zotero causes no lock conflict. It's never written, and it isn't one of the app's stores. Linked files are found through the Zotero profile's `profiles.ini` and `prefs.js`, which [`linked.rs`](source:src-tauri/core/src/fetch/zotero/linked.rs) only reads.

## Device and app-level state

Three scopes hold preferences, and they differ by what they follow:

- **Universe scope.** This is `settings.json` under `.research-platform/`. See [settings](workspace.md#settings).
- **Device scope.** This is localStorage, read through the renderer's stores. Every key is registered in `src/lib/storageKeys.ts`. Per-window keys append the window label.
- **App state in Rust.** `<userData>/settings.json` holds recent universes, the last root, iOS folder bookmarks, the MCP token, and the preferences mirror.

localStorage can vanish. On Windows it's part of the WebView2 folder, which an uninstall or antivirus can wipe. So `src/lib/durableState.ts` mirrors an allow-list of keys out and restores them at boot, before any store loads. The login session goes to the OS keychain through [`secret_store.rs`](source:src-tauri/src/commands/secret_store.rs). Other allow-listed keys go to the plaintext settings file, with provider API keys stripped from the AI settings first, so those keys stay only in localStorage. The keychain also holds the app-lock passcode hash and git credentials.

IndexedDB is used through one fail-soft key-value wrapper, `src/lib/idbCache.ts`. It holds the research graph's topology and solved positions (`src/lib/graphCache.ts`), keyed on the backend's input fingerprint, and the AI trace's request and response payloads (`src/stores/aiProviderEvents.ts`), which outgrew localStorage's quota. Every operation degrades to a miss on failure, so nothing depends on it.

## Why it's built this way

Files outlive the app, can be read and edited by anything, and merge through git, while a binary database would conflict on every sync. Making the database disposable also keeps schema changes cheap. The cost is keeping the index in step, which is what reconcile exists for, and the exceptions above are where the principle hasn't been fully applied. See the [decision records](../decisions/index.md).

## Where to look

- [`pipeline/reindex.rs`](source:src-tauri/core/src/pipeline/reindex.rs) turns sidecars into a row, in `parse_paper_folder`.
- [`commands/migrate_index.rs`](source:src-tauri/src/commands/migrate_index.rs) for reconcile and full rebuild.
- [`db/papers.rs`](source:src-tauri/core/src/db/papers.rs) for upsert and FTS.
- [`db/connections.rs`](source:src-tauri/core/src/db/connections.rs) for citation edges.
- [`references/contexts.rs`](source:src-tauri/core/src/references/contexts.rs) for citing sentences.
- [`db/authors.rs`](source:src-tauri/core/src/db/authors.rs) is the author resolver.
- [`setAside.ts`](source:src/lib/setAside.ts) for deleted items that can be put back.
- `src/lib/durableState.ts` and `src/lib/storageKeys.ts` for localStorage and its backup.
