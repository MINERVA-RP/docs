---
title: "Search and recommendations"
description: "How each search surface works, covering library full-text search with FTS5, note search, Discover's fast and deep modes with Reciprocal Rank Fusion, patent search through EPO, alphaXiv's search and feeds, and recommendations."
---

Local search is lexical, with SQLite FTS5 for the library and an on-demand scan for notes. Finding papers outside the library goes to public catalogs, either merged simply or fused with Reciprocal Rank Fusion, and patents come from EPO Open Patent Services. Recommendations come from citation data the library already holds.

| Surface | Searches | Backend | Ranking |
| --- | --- | --- | --- |
| The Library | Documents, notes, highlights, tasks, events, conversations and the other items of the universe | `papers_search_fts` over FTS5 and `notes_search`, plus matches in memory on names, metadata and highlights | Named documents first, then weighted BM25, with the kinds interleaved |
| The assistant's `search_library` | The library | `papers_search_ranked` over the same FTS5 table | Two weighted BM25 rankings, fused |
| Note search | `notes/` | `notes_search`, reading files on demand | Term occurrences plus bonuses |
| Quick surfaces | What the window has loaded of the universe | In the renderer | Fuzzy score |
| Discover, fast | Catalogs | One command per source | Round-robin by source position |
| Discover, deep | Catalogs, across query variants | `discover` | RRF, library novelty first |
| Patents | EPO Open Patent Services | `epo_search`, or `discover` with the EPO source | OPS's order, or RRF by patent family |
| alphaXiv | alphaXiv's index, through the person's account | `alphaxiv_search`, or `discover` with the alphaXiv source | alphaXiv's order, or RRF |
| Recommendations | Seeds from the library | `recommend_by_*` | Frequency and recency, with MMR diversity |

The assistant's tools use these same backends rather than an index of their own. See the [AI subsystem](ai.md) and the [tool reference](../reference/ai-tools.md).

## Library search

`papers_fts` is an FTS5 table over `title`, `abstract`, `fulltext` and `authors`, with the `porter unicode61` tokenizer, filled by `db::papers::upsert` from `metadata.yaml` and `fulltext.txt`. The author names came last, through migration `0007_papers_fts_authors`, which rebuilds the table once from its stored text. `search_fts` in [`db/papers.rs`](source:src-tauri/core/src/db/papers.rs) does the query:

- **Input is sanitized.** `fts_query_from_user_input` splits on anything that isn't a letter or digit, drops single-character tokens, and quotes each remaining one, so user text can't become an FTS5 expression. The last token gets `*` for prefix matching as you type.
- **Every word must match.** The Library asks for the documents that have all the words typed.
- **Ranking is weighted.** `bm25(0.0, 10.0, 5.0, 1.0, 10.0)` favors title and authors over abstract over full text. Authors weigh as much as the title because a name in a body is usually a citation. The weights are positional over every column, including the unindexed `id` at position zero. They are set as the table's `rank` and the query sorts by `rank`, so FTS5 sorts before it hands out rows and a snippet is built only for the rows returned.
- **Snippets** come back with `<mark>` around matches. An optional tag filter narrows the match.

The assistant's `search_library` runs `search_ranked` from the same file, through the `papers_search_ranked` command ([0064](../decisions/0064-the-assistants-library-search-ranks-by-any-word.md)). What reaches it is often a sentence, and few documents hold every word of one.

- **Any content word counts.** The tokens lose English function words (`QUERY_STOPWORDS`) and are joined with `OR`, with no prefix on the last one. A query made only of function words keeps them.
- **Two rankings are fused.** One ranks over `title`, `abstract` and `authors` and the other over `fulltext`, each by the weighted BM25 above and each kept to its best 100. Reciprocal rank fusion with a constant of 60 joins them, and a place in the first ranking counts double (`METADATA_WEIGHT`). An author's own papers therefore come before the papers that cite them, as they do in the Library. A tie goes to the better place in the first ranking, then to the lower rowid, so the order is the same on every run.
- **Snippets are built last,** for the hits returned and no others.
- **`everyWord` says whether a hit has every word ranked by.** The tool passes it on as `matched`, and the model is told to check the titles when it reads `some words`.

### The Library's results

The Library's search box finds more than documents. `useLibraryResults.ts` in `src/components/knowledge/` asks every source for the same words and makes one list, with `librarySearch.ts` beside it holding the parts that need no backend.

1. **Filters come first.** The filters of the page and the operators `author:`, `tag:` and `year:` narrow the loaded documents. `type:` picks one kind, such as `type:notes` or `type:highlights`, and overrides the kind chosen on the page. An operator that is still being typed asks for nothing.
2. **Documents.** `findPapers` scores title, authors, tags and identifiers with `scoreFuzzy`. The start of a title counts most, then a word in one, then an author, a tag or an id. Documents found only by their text come after those, in the order of `search_fts` and with its snippet. A query that names a paper therefore finds it before the papers that cite it.
3. **Notes and the rest of the sidebar.** `searchByName` in `src/lib/universeQuickSearch.ts` finds notes, canvases, spaces, boards, graphs, projects and lists whose own name contains the query, and a git project by its remote's owner and name. It leaves out loose matches, folders and document links, whose document is already a result. Notes found by their text through `notes_search` follow, and one found both ways is one row.
4. **Highlights.** `searchHighlights` looks in the marked text and the notes on it, over the documents that passed the filters. The highlights are read from the documents' own files and kept in memory ([0073](../decisions/0073-highlights-are-read-from-each-documents-own-file.md)).
5. **Tasks, events and conversations** also come from `searchByName`. A task or an event matches by its description too, and a conversation by its title only.

With **Relevance** as the order the kinds take turns, best first, since their scores can't be compared, and something called exactly what was typed leads whatever its kind. With another order the documents are sorted by it and the other kinds follow them. A filter on documents, or one of the operators, leaves out everything a document filter can't apply to except highlights. The list on screen stays for up to 150 ms while the answers to a new query come in, so it changes once instead of once per source.

`PaperFinder.tsx` is the smaller picker for choosing one document, used by the Document widget and by Discover's For you. It shares the same results with everything but documents left out.

There's no vector search. An earlier semantic stack (embeddings with `sqlite-vec`) was removed. Migration `0006_drop_semantic_index` drops its tables from older databases, and startup on desktop deletes the downloaded model.

## Note search

Notes aren't in the index. [`notes_search.rs`](source:src-tauri/src/commands/notes_search.rs) is the one ranker behind the search page, the assistant's `search_notes` tool, the folder dashboard, the composer's document search and the quick surfaces. It runs entirely in Rust on the blocking pool, so a search is one command call and note bodies don't cross the bridge, only the top hits.

It walks `notes/`, or a subfolder passed as `scope_path`, using `walk_notes_dir`, shared with the graph's link scan so "what counts as a note" has one definition. A note scores its total term occurrences, plus a bonus for matching every term and a bonus per term found in the filename or heading, or a smaller one for the names of its folders. Notes with no matching term are dropped. A note whose file name has every term comes ahead of the rest, however often another one says the words, and a hit is titled with that name, as the sidebar and the note's tab are.

`SCAN_CAP` bounds how many files one search reads, and the result reports `truncated` when it's hit, so a partial answer isn't silent. `MAX_SCORED_CHARS` keeps one huge note from dominating the cost. A `scope_path` outside `notes/` returns nothing rather than leaking paths through the display field.

## Quick surfaces

The command palette, the rail's search peek, the tray's quick-entry bar, the assistant's document search and the pickers rank what the window already has in memory, so they can run on every keystroke. `rankUniverse` in `src/lib/universeQuickSearch.ts` covers everything a universe holds, and `src/lib/paperQuickSearch.ts` covers documents alone. Only the text of notes comes from a backend, through `notes_search`, and the palette leaves it out. These surfaces deliberately don't use the Library's operators.

All of them, the Library included, compare names the same way, with `src/lib/fuzzy.ts`:

- `foldText` drops case and the accents of Latin, Greek, Arabic and Hebrew letters, so `Muller` finds Müller. In other scripts a mark makes a different letter, and stays. The one exception is ё, which counts as е.
- `scoreFuzzy` puts a match in a band. A title that starts with the query beats a word in it, then any other part of it, then the authors, tags or folder. An abbreviation, such as `cmdpal` for command palette, is offered only when nothing contains what was typed.
- A query with a space, hyphen or underscore in it is scored a second time with those made interchangeable, and the better score wins.

## Discover

Discover is a tab that fans a query out to arXiv, OpenAlex, Crossref and Semantic Scholar, each a command in [`commands/search.rs`](source:src-tauri/src/commands/search.rs) returning a uniform `SearchHit`, and to EPO for patents when that source is on. Per-tab state comes from a [scoped store](frontend.md#state). Users can switch sources on and off. A new search starts with the four paper catalogs (`DEFAULT_SEARCH_SOURCES` in `src/lib/searchApis.ts`).

### Fast

`SearchTab.tsx` calls each enabled source in parallel and shows results as they land. `mergeHits` then merges round-robin by position, deduplicating with `dedupKey`, so one source can't fill the top. Each result's library status comes from `paperIdentifiers.ts`.

### Deep

A deep search does two more things.

**Query expansion** in `src/lib/discover/queryExpansion.ts` turns one query into several (the original, a quoted-phrase form for multi-word queries, and alternative phrasings from the configured AI model when there is one). Failures fall back to the rule-based set silently, and `MAX_VARIANTS` caps the total. The model call stays in the caller, so `discover` itself needs no model.

**Fusion** happens in the `discover` command in [`commands/discover.rs`](source:src-tauri/src/commands/discover.rs), a single call replacing `queries × sources` round-trips:

1. Run every query and source pair through a semaphore. Results are awaited in spawn order, so ties stay deterministic.
2. Fuse with RRF. Each list adds `1 / (60 + position)` to every paper it ranks, with position counted from 0. A paper several queries or sources surface near the top rises. The constant `RRF_K` keeps one first-place hit from outranking broad agreement.
3. Merge duplicates by `dedup_key`, keeping provenance and filling missing fields from the richer copy. Patents key on their EPO family id, so the EP and US filings of one invention merge.
4. Break ties by source breadth, then recency.
5. Flag papers already in the library, against the index, and move them behind the unseen ones. A patent is never matched to a library paper by title.

A failing pair contributes no hits and shows up in `source_errors`, so one catalog being down doesn't sink the call. Canceling drains the queued jobs and still fuses what finished.

### Patents

[`commands/epo.rs`](source:src-tauri/src/commands/epo.rs) searches EPO Open Patent Services, which covers patent publications worldwide. OPS has no anonymous access, so it uses the consumer key and secret saved in the universe settings (`epo`). Without them, every EPO search fails with a message pointing at Settings, and `discover` reports that in `source_errors`.

1. **Sign-in.** A client-credentials request to `/3.2/auth/accesstoken` returns a token that lasts about 20 minutes. One token is cached in the process, behind a lock, so the lists of one deep search share a sign-in. An `invalid_access_token` answer fetches a fresh token and retries once.
2. **Query.** `to_cql` passes a query that's already in CQL, OPS's query language, through unchanged. A fully quoted query becomes a title-or-abstract phrase search (`ta="…"`), and anything else must match all its words in the title or abstract (`ta all "…"`), capped at ten words.
3. **Search.** `published-data/search/biblio` returns bibliographic data with abstracts, in XML, up to 100 results per request. A hit carries the inventors as its authors, and a `PatentInfo` with the publication number, family id, applicants and publication date. Its URL is the Espacenet page.

OPS answers no matches with a 404 `SERVER.EntityNotFound`, which reads as an empty list. A 403 with `X-Rejection-Reason` means the hourly or weekly allowance is spent, and the message says which. Patents can't be imported, because the import pipeline routes by DOI and arXiv id.

### alphaXiv

With alphaXiv connected, `alphaxiv` is a fifth paper source, off until the person turns it on for a search. [`alphaxiv_search`](source:src-tauri/src/commands/alphaxiv.rs) calls alphaXiv's `discover_papers` tool, which runs its own keyword and embedding search. `keyword_terms` passes it the person's own terms (quoted phrases, or the query split at commas and "and"), since the tool asks for terms as stated. Its reply is a numbered list in text, which `parse_discover_list` reads. Authors and full abstracts come from one batched arXiv lookup.

Each search spends one unit of the account's alphaXiv quota, so `fan_out` in `discover` sends alphaXiv only the first query of a deep search. A paper alphaXiv hosts itself has no arXiv id. Its hit has `kind: "alphaxiv"` and imports through its PDF, the alphaXiv page address plus `.pdf`.

### Author works

The reader's author card (`PdfAuthorPopover`) lists one person's works from OpenAlex through [`openalex_author_works`](source:src-tauri/src/commands/search.rs). The person is pinned down by a work the reader already knows they wrote. The card passes the DOIs of their library papers, the open paper and the references that list them, with arXiv papers as `10.48550/arXiv.<id>`. One filter call fetches those works' authorships, and `author_id_on_works` picks the author whose name has the same key as the resolver's (`family|initial`). Only when none of them is on OpenAlex does it run an author search, the priciest call, and take the first candidate with a matching name key (`pick_author_candidate`). A third call lists the author's works, most cited or newest first. `src/lib/authorDiscovery.ts` caches each answer for the session.

Which names the reader marks is decided in the renderer, with no network. `src/lib/authorNames.ts` indexes the authors of the library, the open paper and its references, and the text-layer decorator in `src/lib/pdfAuthorMentions.ts` marks a name only with given-name evidence beside the surname, or as an "et al." or "and" citation of one known author.

### Feeds

Discover also shows feeds. [`feeds.rs`](source:src-tauri/src/commands/feeds.rs) serves trending, new and rising papers from Hugging Face, Hacker News, arXiv, OpenAlex and Europe PMC, cached in-process. [`topics.rs`](source:src-tauri/src/commands/topics.rs) builds the library's topic list from `openalex.json` sidecars with no network.

`alphaxiv_feed` in [`alphaxiv.rs`](source:src-tauri/src/commands/alphaxiv.rs) adds alphaXiv's lists through the same cache. They are Hot over 30 days, the person's For you, recent papers by the researchers they follow (`get_researcher_papers`, newest first, with `via` naming the author), and any of their alphaXiv folders. The feeds return ids only, so `hydrate` fills them in from arXiv, and papers alphaXiv hosts from the `citation_*` meta tags on their alphaXiv page. The Following list spends quota and is cached for three hours. Folder lists are cached for two minutes and dropped when a save changes them. Signing in or out drops every cached alphaXiv list.

## Recommendations

[`commands/recommendations.rs`](source:src-tauri/src/commands/recommendations.rs) takes seed paper ids, which can be the whole library, a topic or a manual pick, and aggregates candidates:

- **Co-citation** (`recommend_by_cocitation`) is SQL over `connections`. It lists every external target the seeds cite, counted by how many seeds cite it. It needs no network for the counts. Abstracts and authors for the top rows come from the seeds' `openalex.json` reference lists.
- **Related works** (`recommend_by_related_works`) aggregates OpenAlex's precomputed `related_works` from each seed's sidecar. With `enrich` on, it looks up missing titles over the network. Seeds with no sidecar don't contribute.

They answer different questions. The first reflects the structure of this library, and the second global similarity. Both pass through `mmr_order`, which blends normalized frequency with a small recency weight (`RECENCY_WEIGHT`), then selects greedily with Maximal Marginal Relevance. Similarity is the Jaccard overlap of supporting seeds, so the top results aren't all one citation cluster. `MMR_LAMBDA` sets the balance.

A third command, `recommend_by_citation_chasing`, fetches forward citations from OpenAlex and shares the same ranking. It has a typed wrapper in `src/lib/recommendationsApi.ts`, but nothing in the renderer calls it.

## Why it's built this way

FTS5 needs nothing beyond the SQLite index the app already keeps, and works on every platform with no model download. Fan-out and fusion moved to Rust so a search is one command and the novelty check can query the index directly, while the AI steps stay outside so the fusion stays deterministic. See the [decision records](../decisions/index.md).

## Where to look

- [`commands/epo.rs`](source:src-tauri/src/commands/epo.rs) for EPO sign-in, CQL, XML parsing and error messages.
- [`commands/alphaxiv.rs`](source:src-tauri/src/commands/alphaxiv.rs) for alphaXiv's search, feeds and the parsers for its replies.
- [`db/papers.rs`](source:src-tauri/core/src/db/papers.rs) for `search_fts`, `search_ranked` and query sanitizing.
- [`commands/notes_search.rs`](source:src-tauri/src/commands/notes_search.rs) is the note ranker.
- [`commands/discover.rs`](source:src-tauri/src/commands/discover.rs) for fan-out, RRF and novelty.
- `src/lib/searchAggregate.ts` is the renderer's wrapper around `discover`.
- `src/components/library/SearchTab.tsx` for fast and deep flows, and sorting.
- `src/components/knowledge/useLibraryResults.ts` and `librarySearch.ts` beside it for what the Library's search finds and in which order.
- `src/lib/fuzzy.ts` for how names are compared and scored.
- `src/lib/libraryHighlights.ts` for the highlights of every document.
