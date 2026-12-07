---
title: "The assistant's library search ranks by any word and fuses two rankings"
description: "search_library drops function words, matches any word that is left, ranks once over title, abstract and authors and once over the full text, and joins the two with reciprocal rank fusion. The every-word search stays for the library page."
sidebar:
  label: "0064 The assistant's library search ranks by any word and fuses two rankings"
decision:
  number: "0064"
  status: "accepted"
  date: "2026-12-07"
---

## Context

[0051](0051-voice-turns-finish-and-library-search-forgives.md) gave `search_library` two searches. It asked for the documents with every word of the query, and fell back to the documents with any of the words when that found nothing. The fallback was meant for a title said with one extra word.

What reaches the tool is often a whole sentence. A measurement on a public benchmark of literature search put 597 such questions to the tool's search at v1.1.124, over the benchmark's 64,183 computer science papers, each question with the papers that answer it. It reports the share of those papers found in the first 5 results for the 442 questions with a specific answer, and in the first 20 for the 155 broad ones.

- **On titles and abstracts the search was at the level of plain BM25.** It found 48.4% and 37.1%, where the benchmark's authors report 50.0% and 39.9% for BM25. Almost no document holds every word of a sentence, so nearly every question went to the fallback.
- **With full text in the index it found far less,** 31.8% and 11.5%. A long document often does hold every word of a sentence. The first search found something for 514 of the 597 questions, so the fallback never ran for them, and what it found was worse than what any word would have found for the same questions, 23.4% against 34.4% in the first 5.
- **The fallback was slow.** On the whole corpus with full text, one question in twenty took 4.5 s or longer. The slow ones were those that fell back.
- **Snippets were built for rows that were then thrown away.** The query sorted by a `bm25()` expression, so SQLite built every matching row, snippet included, before it sorted them. The same ranking without the snippet took 8 ms where the search took 117 ms, on 1,000 papers with full text.

## Decision

- **`search_library` runs `search_ranked`,** in [`db/papers.rs`](source:src-tauri/core/src/db/papers.rs), through the `papers_search_ranked` command. The on-device model's copy of the tool and the web demo call the same command.
- **Function words are dropped and any word that is left counts.** The query is split as `search_fts` splits it. Tokens in `QUERY_STOPWORDS`, 141 English function words, are left out, and the others are joined with `OR`. The last token gets no prefix. A query made only of function words keeps them.
- **Two rankings are fused.** One query matches in `title`, `abstract` and `authors`, the other in `fulltext`. Each ranks by the weighted BM25 the library page uses and keeps its best 100. Reciprocal rank fusion with a constant of 60 joins them.
- **A place in the first ranking counts double** (`METADATA_WEIGHT`). With equal weights the two rankings interleave, so a paper that only cites an author came before one of that author's own papers. At double, the first 60 documents of the first ranking all come before a document found by its full text alone. The weight was chosen on the even-numbered half of the questions and checked once on the other half.
- **The order is the same on every run.** A tie goes to the better place in the first ranking, then to the lower rowid.
- **The result says whether a hit has every word.** `everyWord` is true when at least one returned document holds every word that was ranked by. The tool reports it as `matched`, and its description tells the model to check the titles on `some words`.
- **Snippets are built for the rows returned and no others.** The weights are set as the table's `rank` and both searches sort by `rank`, so FTS5 sorts before it hands out rows.
- **`search_fts` stays the library page's search.** It still asks for every word, with a prefix on the last one, and returns the same documents in the same order with the same snippets. `search_fts_any_words` and the command's `anyWords` argument are removed.

## Alternatives considered

The first four were measured on the benchmark with full text in the index. The figures are the share found in the first 5 for specific questions and in the first 20 for broad ones.

- **Any word from the start, in one ranking.** 42.2% and 22.2% on all the questions. A long body that repeats common words outranks a paper whose title and abstract are about the question.
- **Every word first, with function words dropped.** 37.2% and 17.7%. A long document still holds every content word of most questions.
- **One of the two rankings alone.** On the even-numbered half, the ranking over title, abstract and authors found 47.1% and 36.5% and the one over full text 45.5% and 26.9%. Fused they found 54.9% and 42.5%.
- **Other weights for the first ranking.** On the same half, equal weights found 54.2% and 40.9% and put the paper first for 83.7% of title lookups. One and a half times found 55.6% and 42.5%, with 84.3% of titles first. Double found 54.9% and 42.5%, with 85.3%. Three times found 52.9% of the specific answers and five times 51.3%, with more titles first. Double gives up 0.7 of a point on the specific questions against one and a half, for a point on title lookups.
- **Bringing embeddings back.** The best dense retriever reported with the benchmark finds 74.8% and 70.8%. [0023](0023-semantic-search-removed.md) removed that stack, which needed a model download and a built index and ran on desktop alone. That gap is the first measure of what lexical search gives up on questions like these. Nothing was built or measured for this alternative.

## Consequences

- With full text in the index, the tool finds 54.0% of the specific answers in its first 5 results where it found 31.8%, and 37.8% of the broad ones in its first 20 where it found 11.5%. On the half of the questions the weight was not chosen on, it finds 53.0% and 33.3%, where the retired rule found 34.9% and 12.1%.
- On titles, abstracts and authors it finds 50.1% and 40.0% where it found 48.4% and 37.8%.
- Looking a paper up by its exact title, with full text in the index, puts it first for 84.1% of 567 titles where it was 80.6%, and in the first 8 for 98.2% where it was 93.1%. Without full text it is first for 96.8% where it was 97.2%, which is two lookups.
- The slow tail is gone. On the whole corpus with full text, over the 100 questions timed both times, one in twenty takes 0.78 s or longer where it took 4.5 s, and the slowest takes 1.2 s where it took 14 s. The median question is slower there, 0.38 s where it was 0.19 s, and 73 of the 100 are slower, because each ranking scores every document that has any of the words. On 10,000 papers with full text the median is 66 ms where it was 122 ms, and on 1,000 it is 15 ms where it was 117 ms.
- The search is still lexical and sits well below dense retrieval on these questions.
- `matched` reads `some words` for most questions, since few documents hold every word of one. It reads `all words` for a title or a name.
- The list of function words is English. A query in another language keeps all its words, and BM25 gives the common ones little weight.
- The broad questions do a little worse with full text in the index than without it, 37.8% against 40.0%.

## Evidence

[`db/papers.rs`](source:src-tauri/core/src/db/papers.rs), [`commands/papers.rs`](source:src-tauri/src/commands/papers.rs), [`commands/ai_chat.rs`](source:src-tauri/src/commands/ai_chat.rs), [`searchLibrary.ts`](source:src/lib/ai/tools/builtin/searchLibrary.ts), and the measurement described above, run at v1.1.124 and again on this change. The tests beside `search_ranked` cover a question the every-word search gets wrong, the `everyWord` flag, an author's own papers coming before the papers that cite them, the tag filter and the fixed order.
