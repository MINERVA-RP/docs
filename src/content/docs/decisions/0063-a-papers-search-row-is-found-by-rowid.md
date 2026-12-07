---
title: "A paper's search row is found by rowid, and a rebuild writes the same citation rows"
description: "paper_search_rows records which papers_fts row holds each paper so an upsert replaces it without a scan, the cleanup of name-only author profiles looks only at the paper's own, and a title-only reference takes a paper's canonical id by rank."
sidebar:
  label: "0063 A paper's search row is found by rowid, and a rebuild writes the same citation rows"
decision:
  number: "0063"
  status: "accepted"
  date: "2026-12-07"
---

## Context

`index.db` is derived from the paper folders. [Data and storage](../architecture/data-and-storage.md) calls it safe to delete because the next open rebuilds it, so the cost of that rebuild is part of the design.

A measurement on a public corpus of 64,183 computer science papers timed it at v1.1.124. It called `db::papers::upsert` once per paper on an empty index, and it ran the app's full rebuild over generated paper folders, three times at each size. It found three defects.

- **Indexing time grew with the square of the library.** With titles, abstracts and author names, 1,000 papers took 1.07 s to upsert, 10,000 took 65.6 s and 64,183 took 36.7 min. With full text, 1,000 took 7.2 s and 10,000 took 8.2 min, and the whole corpus was not attempted. Every upsert ran `DELETE FROM papers_fts WHERE id = ?`. `id` is `UNINDEXED` in that table, so the statement reads every row, and FTS5 loads a row's stored text to hand over its id.
- **The author cleanup read every profile.** `cleanup_orphans_tx` removed name-only profiles with no paper left by comparing every profile with every byline row, once per upsert and once per delete.
- **A rebuild was not repeatable.** Three rebuilds of the same 64,183 folders wrote 340,849, 340,847 and 340,849 rows to `connections`. A reference that names a library paper by title alone borrows one of that paper's canonical ids. The lookup walked a `HashMap` and took the first entry for the paper, and the map also files each paper under its folder name, so a paper cited once by arXiv id and once by title got one row or two.

## Decision

- **`paper_search_rows` records the FTS rowid of each paper's row.** [`db/papers.rs`](source:src-tauri/core/src/db/papers.rs) writes an entry with every row it writes to `papers_fts`, in the same transaction, and replaces or deletes a row by that rowid. The delete also names the paper's id, a test that runs on the one row the rowid finds. `delete`, the UUID migration and the read-back after a reindex go through the same functions.
- **Migration `0009_paper_search_rows` fills the table for an existing index.** It reads the rowid and the id from FTS5's content table, `papers_fts_content`, which touches the head of each row and none of the stored text. Where an index holds more than one row for a paper, the newest stays and the others are deleted, since an upsert would never clear them.
- **An entry that is out of step falls back to the scan, for that one paper.** A build from before this change can open the same index and write search rows with no entry. The delete then finds no row at the recorded rowid, or finds a paper in `papers` with no entry, and looks the row up by id once. The paper has an entry again after that upsert.
- **The author cleanup takes the profiles to look at.** `paper_profile_ids_tx` reads the profiles a paper's byline rows point at before those rows go, and `cleanup_orphans_tx` checks only those, through the indexes on `author_profiles.id` and `authors.author_id`. The UUID migration drops a paper's byline around a reindex, so it hands its profiles to the pipeline, which checks them once the reindex has run.
- **A title-only reference takes one canonical id per paper, chosen by rank.** The library index in [`connections.rs`](source:src-tauri/core/src/db/connections.rs) keeps a real arXiv id first, then a DOI, then the folder name, and looks it up directly.

The search table's tokenizer, columns and ranking are unchanged. FTS5 still hands out the rowids, so equally ranked results keep the order they had.

## Alternatives considered

None of these was built, so their costs are analysis.

- **Index the `id` column in FTS5.** A row could then be found with `MATCH`. The ids would enter the full-text index, a search could match them, and every existing index would have to be rebuilt from its stored text to change the table's definition.
- **Give each search row a rowid chosen by the app.** A rowid derived from the paper would need no second table. FTS5 breaks ties between equally ranked rows by rowid, so the order of results would change for every library, and a hash of the id can collide.
- **Run the old author cleanup less often,** for example once per batch. A single upsert outside a batch would leave an orphan until the next one, and the statement would still read both tables whole.
- **Sort the map before walking it.** The citation rows would come out the same each time, but which id a paper lends would depend on string order and not on which id is the better one.

## Consequences

- Upserting 64,183 papers with titles, abstracts and author names takes 54 s where it took 36.7 min, and 10,000 take 6.4 s where they took 65.6 s. With full text, 10,000 papers take 24 s where they took 8.2 min, and the whole corpus takes 3.0 min.
- A full rebuild of the 64,183 folders without full text takes 86 s where it took 37.8 min. About a quarter of that is reading and parsing the folders.
- The cost per paper still rises a little with the library. The last 1,000 upserts of the 64,183 average 0.95 ms each, against 0.39 ms for a library of 1,000. Ten times the papers take 13 to 17 times as long between 1,000 and 10,000, where they took 62 to 69.
- Three rebuilds of the same folders write the same 340,847 rows to `connections`.
- The new table and its index add 6.1 MB to a 408 MB index of 64,183 papers.
- A rebuilt index can still return papers with equal scores in another order. They come back in rowid order, and a rebuild indexes the folders in the order it reads them. On the whole corpus, 582 of 597 questions kept the order of their first 8 results across a rebuild and 595 kept the same 8.
- An index last written by an older build is slower for the papers that build touched, once each, and logs a warning for each.
- Anything that rebuilds `papers_fts` outside `db::papers` has to refill `paper_search_rows`. The migrations are the only such code.

## Evidence

[`db/papers.rs`](source:src-tauri/core/src/db/papers.rs), [`db/migrations.rs`](source:src-tauri/core/src/db/migrations.rs), [`db/authors.rs`](source:src-tauri/core/src/db/authors.rs), [`db/connections.rs`](source:src-tauri/core/src/db/connections.rs), [`pipeline/migrate_uuid.rs`](source:src-tauri/core/src/pipeline/migrate_uuid.rs), and the measurement described above, run at v1.1.124 and again on this change. The tests beside `db::papers::upsert` count the pages a statement fetches, so they tell a lookup by rowid from a scan without a clock.
