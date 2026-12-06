---
title: "AI tools reuse existing search backends"
description: "The assistant searches through the same commands as the app's own search surfaces, so there is no separate AI index to build or keep in sync."
sidebar:
  label: "0012 AI tools reuse existing search backends"
decision:
  number: "0012"
  status: "accepted"
  date: "2026-06-06"
---

## Context

The tool registry and the first search tools arrived on 2026-06-06 (`b78d8aa0`). A read-only audit committed the next day as `ARCHITECTURE.md` (`1bd2c5ae`) went looking for duplication and dead weight, and reached a verdict on exactly this. It reads "No separate AI index, no RAG store. This is the right design" and then "no change."

## Decision

Each search tool is a thin contract over a command the app already has. The tools live in [`tools/builtin/`](source:src/lib/ai/tools/builtin), and the backends are:

| Tool | Backend | Shared with |
| --- | --- | --- |
| `search_library` | `papers_search_fts` | The library search bar |
| `find_papers_online` | `discover` | Deep search in Discover |
| `recommend_papers` | The recommendations commands | The Recommendations tab |
| `search_notes` | `notes_search` | The notes section of the library finder |

The principle held while semantic search existed. From 2026-06-07 to 2026-10-03, `search_library` used the hybrid command that the search bar also used ([0015](0015-hybrid-semantic-search.md)), so there was still one backend for both.

The same registry also serves external clients ([0021](0021-local-mcp-server-with-approval.md)).

## Alternatives considered

The audit only names a RAG store to say there isn't one, and no comparison was recorded. As analysis rather than history, a dedicated index would add a second derived store to keep in sync with the sidecar files, plus an embedding model that doesn't run on mobile, in exchange for retrieval tuned to how a model asks questions.

## Consequences

- Improving a search backend improves the app and the assistant together.
- Retrieval is lexical, so a query has to share words with the document. The `search_library` tool description tells the model it searches by keyword.
- A tool's result shape is coupled to a command the UI also depends on.

## Evidence

`b78d8aa0`, `1bd2c5ae` (the audit), `18bea68f`. [`searchLibrary.ts`](source:src/lib/ai/tools/builtin/searchLibrary.ts), [`searchNotes.ts`](source:src/lib/ai/tools/builtin/searchNotes.ts).
