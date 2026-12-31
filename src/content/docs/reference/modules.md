---
title: "Widgets and modules"
description: "The widgets you can add to a space, and the built-in module that registers each one."
editUrl: false
---

The widgets you can add to a space, and the built-in module that registers each one. This page is generated from the app's source, so it always matches the code.

The `type` is persisted in saved spaces, so renaming one breaks existing workspaces. See [modules and widgets](../architecture/modules.md) for how registration works.

| Type | Name | Description | Needs setup | Module |
| --- | --- | --- | --- | --- |
| `ai-chat` | Assistant | A conversation of its own in a pane. Like the docked assistant, it sees what is on screen. | No | [`ai`](source:src/modules/builtin/ai.ts) |
| `kanban` | Board | Columns of cards that link to anything in the app. | Yes | [`kanban`](source:src/modules/builtin/kanban.ts) |
| `paper` | Document | Show a single document from your library. Search picks the document. Reading, annotations, and its details sidebar live right in the widget. | No | [`paper`](source:src/modules/builtin/paper.ts) |
| `documents` | Files | Browse a folder to edit text, code, Markdown, and LaTeX. Markdown gets a live preview, PDFs and figures open inline, and setting a main .tex unlocks LaTeX compilation with a live PDF. | No | [`documents`](source:src/modules/builtin/documents.ts) |
| `git` | Git | Source control for a git repository. Stage, commit, push and pull. | Yes | [`git`](source:src/modules/builtin/git.ts) |
| `custom-graph` | Graph | Embed a concept map linking any documents, notes, canvases and boards. | Yes | [`custom-graph`](source:src/modules/builtin/custom-graph.ts) |
| `latex` | LaTeX | Deprecated - folded into the Files widget. Set a main .tex there to compile LaTeX with a live PDF. | No | [`latex`](source:src/modules/builtin/latex.ts) |
| `knowledge-base` | Library | Browse the documents in your library, filtered by tags. | No | [`knowledge-base`](source:src/modules/builtin/knowledge-base.ts) |
| `notes` | Notes | Edit one note or canvas from this universe. | Yes | [`notes`](source:src/modules/builtin/notes.ts) |
| `view` | Page | One of Minerva’s pages - the calendar, a list, a folder, Discover - as a pane. | No | [`view`](source:src/modules/builtin/view.ts) |
| `terminal` | Terminal | Interactive shell with full ANSI/PTY support. | No | [`terminal`](source:src/modules/builtin/terminal.ts) |
| `web` | Web Browser | Embedded browser for research links. | No | [`web`](source:src/modules/builtin/web.ts) |
