---
title: "Voice turns get their own tool cap, and library search forgives an extra word"
description: "A voice turn may make six tool calls instead of Low effort's two, with an effort line that asks it to finish the job. Library search indexes author names and falls back to the documents with the most of the words, and importing a document the library has opens the user's copy."
sidebar:
  label: "0051 Voice turns get their own tool cap, and library search forgives an extra word"
decision:
  number: "0051"
  status: "partly superseded"
  date: "2026-11-24"
---

[0064](0064-the-assistants-library-search-ranks-by-any-word.md) supersedes the fallback to some of the words.

## Context

Asked by voice to find "Attention Is All You Need", Ultraresearch said it couldn't, and asked to import it, said the import failed. The paper was in the library the whole time. Three things combined:

- **Two tool calls per turn.** Ultraresearch ran at Low effort ([0043](0043-ultraresearch-voice-mode.md)), which caps a turn at two calls and tells the model to "keep to one or two calls". A search that missed and one retry left no call to open the result, and checking the library before finding and importing a paper took three.
- **Search needed every word.** `search_fts` matches documents that have all the words, and the index had no author names. A query with one word the paper lacks, such as "paper", a year, or "Vaswani" before the full text was extracted, found nothing.
- **"Already imported" was an error.** The import pipeline answers a document the library has with `ok: false` and the code `already-imported` or `duplicate-title`. The Import dialog lists those as skipped, but `import_paper` threw on them, so the model reported a failure.

## Decision

- **A voice turn has its own cap.** `makeAiSdkAdapter` takes `maxToolPasses` and `effortHint` in place of the effort's. Ultraresearch passes six calls (`VOICE_TOOL_PASSES` in [`voiceProfile.ts`](source:src/lib/ultra/voiceProfile.ts)) and a line asking it to finish what was asked, chaining calls when one depends on another and retrying a search that found nothing once. Everything else stays at Low, which means no push rounds, and the narrow paper-discovery budget.
- **Author names are indexed.** `papers_fts` gains an `authors` column, filled by `db::papers::upsert`. Migration `0007_papers_fts_authors` rebuilds the table once from its own stored text and the `authors` table. Authors weigh as much as the title in `bm25`, because most of a field cites its best-known papers, so a name in a byline has to rank above the same name in a reference list.
- **A fallback to some of the words.** `search_fts_any_words` joins the same tokens with `OR` and ranks by BM25, so documents with more of the words, and rarer ones, come first. The command takes `anyWords`. `search_library` and the on-device model's copy of it try every word first, use the fallback only when that finds nothing, and say `matched: "some words"` so the model checks the titles.
- **A document the library has is a success.** `import_paper` returns `alreadyInLibrary` with the existing copy's id, and opens it when asked to open the import.
- **A spoken number names the option that carries it.** When the options carry numbers ("Chapter 2", "Top 5 papers"), a lone number in the answer picks the option that has it, or is left to the model when none or several do. Ordinals ("the second one") are still positions.

## Alternatives considered

- **Running Ultraresearch at a higher effort.** Medium and above add push rounds, extra passes that run on every turn, and wider web searches with re-ranking. Each costs a model call and seconds of silence by voice. The cap is the only part a voice turn needs raised, and a higher cap costs nothing on a request that needs one call.
- **The user's own effort setting.** It would carry a typed chat's choices, such as Mad Hatter's twenty calls and three push rounds, into a conversation where every pass is heard as a pause.
- **Always matching any word.** The library's search box and other callers want documents with every word typed, and an `OR` query over common words matches most of a library. Falling back only on an empty result keeps the strict search where it works.
- **Matching authors outside FTS.** A `LIKE` over the `authors` table can't rank against title and body matches in one query.

## Consequences

- The first open after updating rebuilds the search index's table once, in time proportional to the library's extracted text.
- The library's own search box also finds documents by author names through the body hits, below the metadata matches it already ranks first.
- A model that loops can make up to six calls in a voice turn before it's told to finish.
- A lone number answering options that carry other numbers ("two" for "Top 3 papers" or "Top 5 papers") is no longer read as a position. The model gets the words.

## Evidence

[`voiceProfile.ts`](source:src/lib/ultra/voiceProfile.ts), [`UltraHost.tsx`](source:src/components/ultra/UltraHost.tsx), [`adapter.ts`](source:src/lib/ai/adapter.ts), [`papers.rs`](source:src-tauri/core/src/db/papers.rs), [`migrations.rs`](source:src-tauri/core/src/db/migrations.rs), [`searchLibrary.ts`](source:src/lib/ai/tools/builtin/searchLibrary.ts), [`importPaper.ts`](source:src/lib/ai/tools/builtin/importPaper.ts), [`questionMatch.ts`](source:src/lib/ai/questionMatch.ts).
