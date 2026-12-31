---
title: "Import pipeline"
description: "How a paper gets into the library, through fetchers, duplicate gates, the sidecars they write, then text, references, OpenAlex, OCR and indexing."
---

An import has two halves. A **fetcher** identifies the input, checks for a duplicate, and creates a paper folder with `metadata.yaml` and usually a PDF. The **pipeline** then enriches that folder with body text, references, metadata from Crossref and OpenAlex, tags, and the index. The same pipeline runs for reprocessing from Settings or a paper's details panel.

```mermaid
flowchart TD
  Entry["Import page, AI tool,<br/>extension link"] --> Detect["detect_mode<br/>picks a fetcher"]
  File["File dropped, picked<br/>or shared"] --> Gate{"Already in<br/>the library?"}
  Detect --> Gate
  Gate -- yes --> Skip["Report the existing folder"]
  Gate -- no --> Folder["UUID folder: metadata.yaml,<br/>PDF, attachments.json"]
  Folder --> Batch["pipeline_reprocess_batch"]
  Batch --> Text["Source, arXiv HTML or PDF text"]
  Text --> Refs["references.json"]
  Refs --> Meta["Crossref, OpenAlex,<br/>backfill, auto-tag"]
  Meta --> Index["Reindex: row and FTS"]
  Index --> Conn["Rebuild connections"]
  Conn --> OCR["OCR backfill (macOS)"]
```

## Entry points

- **The Import page.** `src/components/knowledge/ImportPaperDialog.tsx` takes links and identifiers. It checks the store first, paces its batch, then runs the pipeline.
- **Files.** Whatever way a file comes in (dropped on the window, a list, a folder, a note or a canvas, picked on the Import page, or shared from another app), it goes through [`addFiles.ts`](source:src/lib/addFiles.ts) and [`fileImports.ts`](source:src/lib/fileImports.ts). See [files](#files).
- **The assistant's `import_paper` tool** in `src/lib/ai/tools/builtin/importPaper.ts` calls the same fetchers and starts the pipeline without waiting for it.
- **Browser and editor extensions.** The import bridge in [`import_server.rs`](source:src-tauri/src/commands/import_server.rs) listens on loopback, and the `research-platform://import` deep link covers a cold start. Both emit `import-bridge:request`, which opens the Import page prefilled, so the user still confirms. A link shared to the phone app waits there the same way.

## Fetchers

`detect_mode` in [`fetch/manual.rs`](source:src-tauri/core/src/fetch/manual.rs) classifies the input, trying arXiv, OpenReview, NeurIPS, PMLR, DOI, direct PDF URL, then generic web URL, in that order. NeurIPS and PMLR come before the PDF check so a `.pdf` link to a proceedings paper still gets full metadata. A DOI of the form `10.48550/arXiv.*` routes to arXiv. Digits inside another publisher's DOI aren't taken for an arXiv id, though those of CVPR and ICCV papers are shaped like one. On the Import page, `doi_resolve` can also lift DOIs to arXiv ids through OpenAlex before the batch starts.

| Source | Metadata | Document | Duplicate gate |
| --- | --- | --- | --- |
| [`arxiv.rs`](source:src-tauri/core/src/fetch/arxiv.rs) | Export API, falling back to scraping the abs page | PDF | External id, then title and author |
| [`openreview.rs`](source:src-tauri/core/src/fetch/openreview.rs) | OpenReview API | PDF | External id, then title and author |
| [`pmlr.rs`](source:src-tauri/core/src/fetch/pmlr.rs) | Proceedings page | PDF | Title and author |
| [`neurips.rs`](source:src-tauri/core/src/fetch/neurips.rs) | Proceedings page | PDF | None |
| DOI, in `manual.rs` | A stub titled `Untitled (doi:…)`, filled in later | None | External id |
| Direct PDF URL, in `manual.rs` | The user's title, or one derived from the URL | PDF | None |
| Web URL, in `manual.rs` | The page's `<title>` | Optional PDF snapshot, otherwise a link | None |
| Local file, `import_local_pdf` | The user's title and authors, or ones recovered from the file by [`docprops.rs`](source:src-tauri/core/src/docprops.rs) | PDF, office, ebook or text file | The same bytes, then the first page of a PDF. See [duplicates](#duplicates) |

The arXiv and OpenReview fetchers go through per-host limiters. See [HTTP and rate limiting](backend.md#http-and-rate-limiting). A folder is named with a fresh UUID rather than the external id, so the paper's id stays stable if an identifier changes, and the PDF is named `<uuid>.pdf`. Downloaded PDFs pass through [`pdf::compress`](source:src-tauri/core/src/pdf/compress.rs) on the way in. If the PDF download fails, the fetcher leaves no folder behind.

Web snapshots in [`fetch/web_snapshot/`](source:src-tauri/core/src/fetch/web_snapshot/mod.rs) try the platform's own webview engine first, then a headless Chromium-family browser. If both fail, the page imports as a plain link and the user is told why.

### Files

`importFiles` keeps two lines side by side. One copies the files in, one after another, and a paper is there to open as soon as its file is. The other runs the pipeline on what has been copied, which takes longer, in batches of papers with a PDF and papers without. Each file has a state of its own on the Import page, so one that can't be read says so and the rest go on, and one that failed can be tried again. A copy is written whole or not at all, so a sync that runs meanwhile never commits half a file.

What a file was dropped on is remembered by reference rather than by path, because a list or a folder can be renamed or deleted while hundreds of files are on their way.

## Duplicates

Checks run in layers:

1. **Renderer.** The Import page looks for a matching arXiv or OpenReview entry in the loaded store, before any network call.
2. **External id.** `find_paper_by_external_id` in [`fetch/dedup.rs`](source:src-tauri/core/src/fetch/dedup.rs) compares against the `arxiv_id`, `openreview_id` or `doi` column.
3. **Title and author.** `find_paper_by_title_author` runs once the real title is known, to catch the same work arriving under a different identifier. It's deliberately strict. It uses normalized title equality, never fuzzy, ignoring placeholder and very short titles, and requiring matching first-author surnames when both sides know them.

A local file goes through `import_local_pdf` instead, which leaves a file out only when it's certain that the library has it. That is when the main file of a paper has the same bytes, when arXiv's stamp on the first page of a PDF or the name of the file gives the number of a paper in the library, or when the first page has that paper's DOI together with its title. The DOI doesn't count on the first page of a supplement, which carries that of the paper it belongs to, or on a page that names more than one. A file that only resembles a paper is added, and the result names that paper in `similarFolder`, so the page can point at it. `allowDuplicate` adds a file the library has already, when the person asks for a second copy.

A gate that matches returns `ok: false` with the code `already-imported` or `duplicate-title` and the existing folder path. The gates look at the index, so they find nothing in a library that hasn't been indexed. Settings offers a review of what slipped through, using the same rule, in [`duplicates.rs`](source:src-tauri/src/commands/duplicates.rs). For how the identity rules vary across the app, see [paper identity](data-and-storage.md#paper-identity).

## The batch

`pipeline_reprocess_batch` in [`commands/pipeline.rs`](source:src-tauri/src/commands/pipeline.rs) resolves paper ids from the index, falling back to disk for folders not yet indexed, and calls `run_batch` in [`pipeline/mod.rs`](source:src-tauri/core/src/pipeline/mod.rs). Papers fan out through a semaphore, and steps run in this order within each paper:

| Step | Runs when | Writes |
| --- | --- | --- |
| UUID migration | The paper's id isn't a UUID | Renames the folder and PDF, rebinds the index |
| PDF redownload | There's an arXiv id and the PDF is missing or won't load | The PDF, setting a corrupt copy aside |
| Source archive | `downloadSource` | `source/`, from arXiv and then OpenReview |
| arXiv HTML | `preferArxivHtml` (default on), text or references wanted, an arXiv id | `fulltext.txt`, plus references held in memory |
| PDF text | `text`, HTML gave none, a PDF exists | `fulltext.txt` |
| Document text | `text`, no PDF, the main attachment is a Word file, EPUB, slides, spreadsheet or text | `fulltext.txt` |
| References | `references` | `references.json`, plus this paper's `connections` rows |
| Crossref | `crossref` | `crossref.json` |
| OpenAlex | `openalex` | `openalex.json`, merged into `references.json` when `references` is on |
| Metadata backfill | `crossref` or `openalex` | Gaps in `metadata.yaml` |
| Auto-tag | `autoTag` and a non-empty tag registry | `tags.yaml` |
| Compress | `compress` (off for imports) | The PDF, if smaller |
| Reindex | Always | The index row, child rows and FTS |

After every paper finishes, the batch rebuilds the `connections` table when `rebuildExternals` is on, which is the default. Per-paper edges use a library snapshot taken at the start of the batch, so only the closing rebuild can resolve citations between papers in the same batch. The `figures` option is a no-op kept for callers that still pass it, because nothing extracts figures.

The Import page splits its batch by whether a paper has a PDF, because web links and DOI stubs have nothing to extract. Those run with `text` and `references` off, so a DOI stub gets its metadata filled in on import but no `references.json` until a later reprocess requests references.

The page's progress bar spans fetching, this batch and the closing rebuild, as three weighted stages. The arithmetic is in `src/components/knowledge/importProgress.ts`. It follows the batch on `pipeline:progress`. That stream carries a `batchId`, but `pipeline_reprocess_batch` returns the id only when the batch ends, so the page adopts the batch of the first event that names one of its papers. Events advance once per phase per paper, and the bar places each phase at a fixed share of a paper's run. Between events it creeps toward the end of the phase in flight, without reaching it.

### Text

`fulltext.txt` is the single input to body search. For arXiv papers the HTML version is tried first, since it's cleaner than PDF text. Otherwise [`pdf::text`](source:src-tauri/core/src/pdf/text.rs) extracts it, with a [different backend per platform](backend.md#pdf-and-ocr). A paper with no PDF whose main attachment is a document gets its text from [`doctext.rs`](source:src-tauri/core/src/doctext.rs). That happens inline during a local-file or Zotero import, because an import runs no text step for a paper without a PDF, and from the text step on a reprocess.

### References

The list starts from the structured arXiv HTML bibliography, and starts empty without one, because the pipeline doesn't regex PDF text, which misattributed authors. Any `.bib` and `.bbl` files in `source/` are then parsed and merged by `merge_refs_with_bib`, matching by DOI, arXiv id and title. A match takes the `.bib` values over the extracted ones, and unmatched `.bib` entries are appended. OpenAlex's resolved references come last, and `merge_openalex_into_references` appends only those not already present. `source` on each entry records where it came from.

The file is written even when empty, so a degraded reprocess clears stale references rather than leaving them feeding the citation index.

### Crossref and OpenAlex

Both look up by DOI first and can fall back to a fuzzy search by title and first author, accepted only if title bigram similarity reaches 0.92, a surname overlaps, and the year is within one. OpenAlex also tries the arXiv id, and a DOI from `crossref.json`, which is why it runs second.

[`pipeline/openalex.rs`](source:src-tauri/core/src/pipeline/openalex.rs) stores the full Work record, and hydrates `referenced_works` into full records in batches of `REF_BATCH_SIZE`. A `WorkCache` lives for the batch, so papers that cite the same work don't refetch it. OpenAlex meters a daily budget priced by call type, which makes `search=` calls the ones to be careful with.

[`pipeline/backfill.rs`](source:src-tauri/core/src/pipeline/backfill.rs) copies fetched values back into `metadata.yaml`, which is how a DOI stub gets a real title. It only fills gaps and replaces the placeholder title, so it can't overwrite a real value or a hand edit.

### Indexing

`reindex_paper_inner` in [`pipeline/reindex.rs`](source:src-tauri/core/src/pipeline/reindex.rs) parses the folder with `parse_paper_folder` and calls `db::papers::upsert`, which replaces every child row in one transaction, resolving authors along the way. It reads the counts back and logs a warning if they disagree with what it wrote. This step always runs, even after a cancel, so partially written sidecars still reach the index.

## OCR

An image-only PDF extracts to an empty string, not an error, and so stays unsearchable. After an import's batch, `refreshAfterReprocess` in `src/components/knowledge/paperLoaders.ts` starts `ocr_backfill` without waiting for it, if the `ocr_scanned_pdfs` setting is on and the build has the capability.

[`commands/ocr.rs`](source:src-tauri/src/commands/ocr.rs) picks PDFs with no indexed text, skipping any that already have `fulltext.ocr.json`. It rasterizes pages, runs Apple Vision, always writes the sidecar so a blank scan isn't retried, and on success writes `fulltext.txt` and reindexes. Users can also run it on one paper from its details panel.

:::note[macOS only]
OCR runs only on macOS. Other platforms leave scanned PDFs without body text.
:::

## Failure and cancellation

- **Fetcher errors** come back as `{ ok: false, code, error }`, for example `network` or `not-found`, and the Import page lists them per item.
- **A failed step** is logged, counted in `ReprocessCounts`, and the paper carries on with its other steps. The first `MAX_FAILURE_DETAILS` reach the UI.
- **Retry.** A paper that finished with failures gets one whole-pipeline retry after a short pause, keeping whichever pass failed less. Every step is idempotent, so this is safe, and progress advances once per paper. Compression failures don't count, because retrying would repeat the whole paper's network traffic to redo an optional optimization.
- **Cancel** is cooperative through the task registry. Papers still queued drain without starting, and network phases are skipped, while auto-tag and reindex still run. The references step is skipped entirely on cancel, so a truncated extraction can't overwrite a good file. A canceled batch calls `connections::mark_stale`, and the next reconcile does the rebuild it missed.

## Other routes into a universe

- **Zotero.** [`fetch/zotero/`](source:src-tauri/core/src/fetch/zotero/mod.rs) reads the Web API or a local `zotero.sqlite`, deduplicates, and routes items with an arXiv id or OpenReview URL through those fetchers. [`files.rs`](source:src-tauri/core/src/fetch/zotero/files.rs) brings every attachment into the paper folder. The first PDF comes in as `<id>.pdf`, the file Zotero reader annotations are placed on. Other files come in as extra attachments, with a Word file or other document as the main file when there's no PDF. Linked URLs come in as web links. Linked files are found through the Zotero profile's base directory by [`linked.rs`](source:src-tauri/core/src/fetch/zotero/linked.rs). Web page snapshots come across only for an item with no other document. A standalone attachment imports as a document of its own, titled from [`docprops.rs`](source:src-tauri/core/src/docprops.rs) when its Zotero title is just the filename. The paper's `zotero.json` records which attachments it holds, so a re-import or sync copies nothing twice and doesn't bring back a file the user removed. `sync.rs` keeps a library in step afterwards, applying the same rules when an item's attachments change.
- **Obsidian and Notion.** These copy notes into the `notes/` tree. With "merge into papers" on, `import_match.rs` appends a matching note to that paper's `notes.md`.

## Why it's built this way

Separating the fetcher from the pipeline makes each stage rerunnable. A reprocess needs no re-import, and an interrupted import leaves a valid paper to enrich later. Enrichment writes to sidecars rather than the database, so it survives a rebuild. The decisions are in the [decision records](../decisions/index.md).

## Where to look

- [`fetch/manual.rs`](source:src-tauri/core/src/fetch/manual.rs) for input detection and the generic importers.
- [`fetch/dedup.rs`](source:src-tauri/core/src/fetch/dedup.rs) for the import gates.
- [`pipeline/mod.rs`](source:src-tauri/core/src/pipeline/mod.rs) for `run_batch`, `run_one_paper` and reference merging.
- [`pipeline/bib.rs`](source:src-tauri/core/src/pipeline/bib.rs), [`pipeline/bbl.rs`](source:src-tauri/core/src/pipeline/bbl.rs) and [`pipeline/arxiv_html.rs`](source:src-tauri/core/src/pipeline/arxiv_html.rs) for reference and text extraction.
- [`fileImports.ts`](source:src/lib/fileImports.ts) and [`addFiles.ts`](source:src/lib/addFiles.ts) for files.
- `src/components/knowledge/ImportPaperDialog.tsx` for the Import page's box and its pacing, and `importProgress.ts` beside it for its progress bar.
- [Data and storage](data-and-storage.md) for what each sidecar holds.
