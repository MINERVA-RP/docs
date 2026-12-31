---
title: "Database schema"
description: "The tables in a universe’s index.db. Everything here is derived from files on disk and can be rebuilt."
editUrl: false
---

The tables in a universe’s `index.db`. Everything here is derived from files on disk and can be rebuilt. This page is generated from the app's source, so it always matches the code.

The schema is read from [`schema.sql`](source:src-tauri/core/src/db/schema.sql) and [`migrations.rs`](source:src-tauri/core/src/db/migrations.rs). See [data and storage](../architecture/data-and-storage.md) for what's canonical.

## `papers`

| Column | Definition |
| --- | --- |
| `id` | `TEXT PRIMARY KEY` |
| `folder_path` | `TEXT NOT NULL` |
| `pdf_path` | `TEXT` |
| `arxiv_id` | `TEXT` |
| `openreview_id` | `TEXT` |
| `doi` | `TEXT` |
| `title` | `TEXT` |
| `year` | `INTEGER` |
| `published` | `TEXT` |
| `primary_category` | `TEXT` |
| `venue` | `TEXT` |
| `venue_id` | `TEXT` |
| `abstract` | `TEXT` |
| `imported_at` | `INTEGER` |
| `updated_at` | `INTEGER` |

## `authors`

Per-paper author appearance. `author_id` and `source` are added by the migration step in db/mod.rs for libraries created before the author management feature; the CREATE here covers fresh databases. `name` stays as the raw, on-paper string (preserves order, capitalization, diacritics) — the canonical/preferred form lives on author_profiles.display_name.

| Column | Definition |
| --- | --- |
| `paper_id` | `TEXT NOT NULL` |
| `position` | `INTEGER NOT NULL` |
| `name` | `TEXT NOT NULL` |
| `author_id` | `TEXT` |
| `source` | `TEXT NOT NULL DEFAULT 'arxiv'` |

Its constraints are `PRIMARY KEY(paper_id, position)`.

## `author_profiles`

Author identity table. One row per "person" we believe is distinct. identity_tier records how confident we are that two papers attributed to this row really are the same person: 'orcid' — pinned by ORCID (strongest) 'openalex' — pinned by OpenAlex Author ID 'name' — name-only cluster; may be merged accidentally with a namesake until a DOI surfaces ORCID/OpenAlex data on a paper, at which point we split (see authors.rs). name_key = lowercased "family\|given_initial"; matches "Last, First", "First Last", "J. Smith", "Smith, J.A." into the same bucket. aliases_json is a JSON array of every raw display string we've seen, so a later OpenAlex match can attribute to this row via name + position even when the format differs from what arXiv shipped.

| Column | Definition |
| --- | --- |
| `id` | `TEXT PRIMARY KEY` |
| `display_name` | `TEXT NOT NULL` |
| `name_key` | `TEXT NOT NULL` |
| `identity_tier` | `TEXT NOT NULL` |
| `orcid` | `TEXT` |
| `openalex_id` | `TEXT` |
| `family_name` | `TEXT` |
| `given_names` | `TEXT` |
| `aliases_json` | `TEXT NOT NULL DEFAULT '[]'` |
| `affiliations_json` | `TEXT` |
| `homepage` | `TEXT` |
| `works_count` | `INTEGER` |
| `cited_by_count` | `INTEGER` |
| `last_known_year` | `INTEGER` |
| `openalex_json` | `TEXT` |
| `created_at` | `INTEGER` |
| `updated_at` | `INTEGER` |

## `tags`

| Column | Definition |
| --- | --- |
| `paper_id` | `TEXT NOT NULL` |
| `tag` | `TEXT NOT NULL` |

Its constraints are `PRIMARY KEY(paper_id, tag)`.

## `links`

| Column | Definition |
| --- | --- |
| `paper_id` | `TEXT NOT NULL` |
| `link` | `TEXT NOT NULL` |

Its constraints are `PRIMARY KEY(paper_id, link)`.

## `categories`

| Column | Definition |
| --- | --- |
| `paper_id` | `TEXT NOT NULL` |
| `category` | `TEXT NOT NULL` |

Its constraints are `PRIMARY KEY(paper_id, category)`.

## `connections`

Per-paper raw reference text lives on disk in &lt;folder&gt;/references.json (rewritten by the pipeline's references step) and is kept as the canonical bibliographic display layer. The `connections` table below indexes the subset of those refs that resolve to a canonical identifier, in BOTH directions (a query by dst_paper_id answers "who cites this paper?", which the per-paper sidecar can't). It subsumes the previous external-references.json: external citations are rows where dst_paper_id IS NULL.

| Column | Definition |
| --- | --- |
| `src_paper_id` | `TEXT NOT NULL` |
| `dst_canon` | `TEXT NOT NULL` |
| `dst_paper_id` | `TEXT` |
| `source` | `TEXT NOT NULL DEFAULT 'refs'` |
| `dst_kind` | `TEXT NOT NULL` |
| `dst_label` | `TEXT` |
| `dst_year` | `INTEGER` |

Its constraints are `PRIMARY KEY (src_paper_id, dst_canon, source)`.

## `fulltext`

| Column | Definition |
| --- | --- |
| `paper_id` | `TEXT PRIMARY KEY` |
| `text` | `TEXT` |
| `extracted_at` | `INTEGER` |

## `papers_fts` (fts5 virtual table)

FTS5 virtual table over title + abstract + fulltext + author names for sub-millisecond search. `authors` came last (migration 0007), so the column order is fixed: bm25 weights in db::papers::search_fts are positional.

| Column | Definition |
| --- | --- |
| `id` | `UNINDEXED` |
| `title` |  |
| `abstract` |  |
| `fulltext` |  |
| `authors` |  |

Its constraints are `tokenize = 'porter unicode61'`.

## `paper_search_rows`

Which row of `papers_fts` holds each paper's text. `id` is UNINDEXED there, so looking a paper's row up by id reads the whole search table, stored text included. Replacing or deleting the row through `fts_rowid` reads that one row. db::papers writes a row here with every row it writes to `papers_fts`, in the same transaction, and migration 0009 fills the table for an index that predates it. Anything that rebuilds `papers_fts` must refill it too.

| Column | Definition |
| --- | --- |
| `fts_rowid` | `INTEGER PRIMARY KEY` |
| `paper_id` | `TEXT NOT NULL UNIQUE` |

## `schema_meta`

Schema migrations record (single integer `version` row).

| Column | Definition |
| --- | --- |
| `key` | `TEXT PRIMARY KEY` |
| `value` | `TEXT NOT NULL` |

## Migrations

| Id | What it does |
| --- | --- |
| `0001_authors_author_id` | Add author_id column + index to authors join table |
| `0002_authors_source` | Add source column (default 'arxiv') to authors join table |
| `0003_papers_openreview_columns` | Add openreview_id + venue + venue_id columns + index to papers |
| `0004_papers_main_attachment_kind` | Add main_attachment_kind column to papers (e.g. 'pdf', 'web_url', 'docx') |
| `0005_papers_published` | Add published (ISO date) column + index to papers for full-date list sorting |
| `0006_drop_semantic_index` | Drop the removed semantic-search chunk + vector tables |
| `0007_papers_fts_authors` | Add author names to the papers_fts search index |
| `0008_papers_added_at` | Add added_at (synced arrival date from attachments.json) to papers |
| `0009_paper_search_rows` | Record which papers_fts row holds each paper, so a row is replaced without a scan |
| `0010_papers_reading_status` | Add reading_status (from reading-status.json) to papers |
