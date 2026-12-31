---
title: "AI tools"
description: "The tools the research assistant can call. The descriptions are the ones the model reads."
editUrl: false
---

The tools the research assistant can call. The descriptions are the ones the model reads. This page is generated from the app's source, so it always matches the code.

A tool that needs approval pauses the conversation so you can review the change first. See [the AI subsystem](../architecture/ai.md) for how tool calls run.

| Tool | Does | Permissions | Needs approval |
| --- | --- | --- | --- |
| [`add_task`](#add_task) | Add task | write | No |
| [`ask_user`](#ask_user) | Question |  | No |
| [`create_board`](#create_board) | Create board | write | No |
| [`create_event`](#create_event) | Create calendar event | write | No |
| [`create_routine`](#create_routine) | Create routine | write | Yes |
| [`delete_event`](#delete_event) | Delete calendar event | write | Yes |
| [`delete_task`](#delete_task) | Delete task | write | Yes |
| [`describe_canvas`](#describe_canvas) | Describe canvas | read | No |
| [`edit_canvas`](#edit_canvas) | Edit canvas | write | Yes |
| [`edit_file`](#edit_file) | Edit file | write | Yes |
| [`edit_note`](#edit_note) | Edit note | write | Yes |
| [`find_papers_online`](#find_papers_online) | Find documents online | read, network | No |
| [`find_patents`](#find_patents) | Find patents | read, network | No |
| [`import_paper`](#import_paper) | Import document | write, network | Yes |
| [`list_boards`](#list_boards) | List boards | read | No |
| [`list_devices`](#list_devices) | List devices | read, network | No |
| [`list_events`](#list_events) | List calendar events | read | No |
| [`list_files`](#list_files) | List files | read | No |
| [`list_routines`](#list_routines) | List routines | read | No |
| [`list_tasks`](#list_tasks) | List tasks | read | No |
| [`load_skill`](#load_skill) | Load skill | read | No |
| [`note_outline`](#note_outline) | Note outline | read | No |
| [`ocr_document`](#ocr_document) | OCR scanned document | read | No |
| [`open_in_split`](#open_in_split) | Open beside | read | No |
| [`open_item`](#open_item) | Open sidebar item | read | No |
| [`open_note`](#open_note) | Open note | read | No |
| [`open_on_device`](#open_on_device) | Open on device | network | No |
| [`open_paper`](#open_paper) | Open document | read | No |
| [`open_view`](#open_view) | Open page | read | No |
| [`propose_research_plan`](#propose_research_plan) | Propose research plan | write | No |
| [`read_file`](#read_file) | Read file | read | No |
| [`read_note`](#read_note) | Read note | read | No |
| [`read_openreview_discussion`](#read_openreview_discussion) | Read OpenReview reviews | read, network | No |
| [`read_paper`](#read_paper) | Read document | read | No |
| [`recommend_papers`](#recommend_papers) | Recommend documents | read, network | No |
| [`render_canvas`](#render_canvas) | Render canvas | read | No |
| [`search_library`](#search_library) | Search library | read | No |
| [`search_notes`](#search_notes) | Search notes | read | No |
| [`search_sidebar`](#search_sidebar) | Search the sidebar | read | No |
| [`sync_devices`](#sync_devices) | Sync devices | network | No |
| [`update_event`](#update_event) | Change calendar event | write | Yes |
| [`update_task`](#update_task) | Update task | write | No |
| [`web_search`](#web_search) | Web search | read, network | No |
| [`write_note`](#write_note) | Write note | write | Yes |

## `add_task`

Add a task (card) to one of the user's Kanban / todo boards, optionally linking it to documents, notes, and URLs - multiple of each are allowed. `title` is required. `board` is a board name or path (from list_boards); omit it to use the only board, else a default 'Tasks' board is created. `column` is a column title (defaults to the first column). Attach documents via `paper_ids` (the `id` from search_library hits), notes via `note_paths` (the `path` from search_notes hits), and any web links via `urls`. Label the task with `tags` (names; reuse the board's existing tags from list_boards where they fit - unknown names create new tags). `due` is an optional due date (2026-03-14, or 2026-03-14T09:30). Use this when the user asks you to add a todo, capture a task, or turn findings into action items.

Defined in [`src/lib/ai/tools/builtin/addTask.ts`](source:src/lib/ai/tools/builtin/addTask.ts).

| Argument | Type | Description |
| --- | --- | --- |
| `title` (required) | string | The task title, e.g. "Read the Chinchilla paper". |
| `board` | string | Target board: a name or notes-root-relative path from list_boards. Omit to use the sole board (or a default 'Tasks' board). |
| `column` | string | Column title to add the task under (e.g. "To do"). Defaults to the first column. |
| `notes` | string | Optional longer description / details for the task. |
| `paper_ids` | array | Document ids to link (the `id` field from search_library hits). Multiple allowed. |
| `note_paths` | array | Note paths to link (the `path` field from search_notes hits, relative to the notes root). Multiple allowed. |
| `urls` | array | Web URLs to link. Multiple allowed. |
| `tags` | array | Tag names to label the task with, e.g. ["reading", "urgent"]. Matched case-insensitively against the board's tags; new names create tags. |
| `due` | string | Optional due date, e.g. "2026-03-14". |

## `ask_user`

Ask the user to choose, and wait for the answer: a short question and 2 to 4 short options; they can also answer in their own words. Use it when a request leaves a choice open that changes what you'd do (where something should be written, which of two things they mean, add to something or start afresh) and nothing in the conversation or on screen settles it. Don't ask what a tool can tell you, or when one choice is plainly what they want: make it and say which. Put the option you'd pick first. Returns `answer`: the option chosen (`option` is its number) or the user's own words. If they skip it, decide for yourself.

Defined in [`src/lib/ai/tools/builtin/askUser.ts`](source:src/lib/ai/tools/builtin/askUser.ts).

| Argument | Type | Description |
| --- | --- | --- |
| `question` (required) | string | One short question, e.g. "Where should these notes go?" |
| `options` (required) | array | Two to four short answers, best first, e.g. ["Add to this paper's notes", "A separate note"]. |

## `create_board`

Create a new Kanban / todo board for the user. Seeds 'To do', 'In progress', 'Done' columns. Use this when the user asks to start a board, plan, or task list. `name` is the board title; optional `folder` is a notes-root-relative subfolder to put it in. If a board with that name already exists it is reused, not duplicated. After creating, use add_task to populate it.

Defined in [`src/lib/ai/tools/builtin/createBoard.ts`](source:src/lib/ai/tools/builtin/createBoard.ts).

| Argument | Type | Description |
| --- | --- | --- |
| `name` (required) | string | Board title, e.g. "Reading list" or "Document revisions". |
| `folder` | string | Optional notes-root-relative subfolder to create the board in, e.g. "Projects". Omit for the top level. |

## `create_event`

Add an event to the user's calendar. Use a date (2026-03-14) for an all-day event, or a date and time (2026-03-14T09:30) for a timed one. Without `end`, a timed event gets the user's default length. `repeat` is an iCalendar RRULE without DTSTART, e.g. FREQ=WEEKLY;BYDAY=MO. Without `reminder_minutes`, the user's default reminders apply.

Defined in [`src/lib/ai/tools/builtin/calendarTools.ts`](source:src/lib/ai/tools/builtin/calendarTools.ts).

| Argument | Type | Description |
| --- | --- | --- |
| `title` (required) | string | What the event is. |
| `start` (required) | string | 2026-03-14T09:30, or 2026-03-14 for all day. |
| `end` | string | Same format as start. Optional. |
| `description` | string | Optional details. |
| `location` | string | Optional place or meeting link. |
| `repeat` | string | RRULE, e.g. FREQ=WEEKLY;BYDAY=MO. Optional. |
| `reminder_minutes` | array | Minutes before the start to remind the user, e.g. [10, 60]. |

## `create_routine`

Set up something for Minerva to do on its own, repeatedly or at a set time. Use this when the user asks for anything recurring or for later ("every Monday...", "each morning...", "tomorrow at 9...", "before my meetings...", "whenever I add a paper..."). `prompt` is what to do, written as complete instructions, since it will run with no conversation around it and nobody to ask. For a schedule, set `frequency` and `time`, plus `days` for weekly (MO, TU...) or `date` for once and monthly. For a calendar event, set `when` to before_event, with `event_id` from list_events and `minutes_before`. The user reviews and can edit it before anything is saved, and can try it first.

Defined in [`src/lib/ai/tools/builtin/routineTools.ts`](source:src/lib/ai/tools/builtin/routineTools.ts).

| Argument | Type | Description |
| --- | --- | --- |
| `name` (required) | string | A short name, e.g. "Weekly paper digest". |
| `prompt` (required) | string | Complete instructions for each run. |
| `when` | string |  |
| `frequency` | string |  |
| `time` | string | Time of day, 24-hour, e.g. "09:00". |
| `days` | array | For weekly: MO, TU, WE... |
| `date` | string | For once or monthly: e.g. "2026-03-14". |
| `event_id` | string | For before_event: the `id` from list_events. |
| `minutes_before` | integer | For before_event. |
| `tag` | string | For document_added: only documents with this tag. |
| `effort` | string |  |

## `delete_event`

Delete an event from the user's calendar. `event_id` comes from list_events. For a recurring event, pass that row's `start` as `occurrence` to delete just that one; without it the whole series goes. The user confirms first.

Defined in [`src/lib/ai/tools/builtin/calendarTools.ts`](source:src/lib/ai/tools/builtin/calendarTools.ts).

| Argument | Type | Description |
| --- | --- | --- |
| `event_id` (required) | string | The `id` from list_events. |
| `occurrence` | string | One occurrence's `start` from list_events, for a recurring event. |

## `delete_task`

Delete a task from one of the user's boards, along with its notes and links. To finish a task, use update_task with done instead. The user confirms first.

Defined in [`src/lib/ai/tools/builtin/taskTools.ts`](source:src/lib/ai/tools/builtin/taskTools.ts).

| Argument | Type | Description |
| --- | --- | --- |
| `task_id` (required) | string | The `id` from list_tasks. |
| `board` | string | The board it is on, if you know it. |

## `describe_canvas`

Read the contents of an Excalidraw canvas: every element's id, type, position (x,y), size, label/text, colors, and - for arrows/lines - the ids of the elements they connect (`from`/`to`). A library item placed on the canvas is an element of type `card` with an `item`: its kind and title, plus `paper_id` for a document, `path` for a note, canvas or board, or `url` for a web page. A card of a passage also has the `page` it's on and the `quote`, the document's own words, or the `figure` it shows. Any other card holds no more than that, so read the item itself (read_paper, read_note) when its content matters. `connections` lists the pairs of cards whose items the library connects and no arrow joins: `saved` ones were made by the user, the rest are citations and note links. Use this to inspect, check, or critique a diagram, or to find element ids and coordinates before editing it with edit_canvas. Defaults to the canvas the user is currently viewing; pass `path` (a .excalidraw file relative to the notes folder) to target another one.

Defined in [`src/lib/ai/tools/builtin/describeCanvas.ts`](source:src/lib/ai/tools/builtin/describeCanvas.ts).

| Argument | Type | Description |
| --- | --- | --- |
| `path` | string | Optional .excalidraw path relative to the notes folder. Omit to use the canvas currently in view. |
| `max_elements` | integer | Cap on elements returned (default N). Large scenes are truncated. |

## `edit_canvas`

Modify an Excalidraw canvas by applying a list of `ops`. Each op is one of: {"op":"add","type":"rectangle"\|"ellipse"\|"diamond"\|"text"\|"arrow"\|"line"\|"card", ref?, x, y, width?, height?, text?, strokeColor?, backgroundColor?, start?, end?} - for shapes `text` is a label; for arrows/lines `start`/`end` are the `ref` of another element added in this same call OR the `id` of an existing element (from describe_canvas) to connect. A `card` shows something from the library and opens it: give exactly one of `paper_id` (a document id from search_library), `path` (a note, canvas or board, relative to the notes folder, or "paper:&lt;id&gt;" for a document's own notes) or `url`. Use cards rather than labelled boxes for documents and notes. With `paper_id`, add `quote` for a card that shows a passage of the document and opens it there: a claim, a finding or a definition in the document's own words, copied from read_paper in one piece, with nothing changed or left out, and `page` when you know it. The quote is looked up in the PDF, and the call fails when it isn't there. Use one for each claim that matters rather than a text box with your own wording. Leave out width/height for the usual size (a document 240x330, a note 280x260, a passage 260 to 380 wide and 65 to 450 high by its length, anything else 240x84) and leave 40 or more between cards. {"op":"update", id, x?, y?, width?, height?, text?, strokeColor?, backgroundColor?} moves/relabels/recolors/resizes an element by id. {"op":"delete", id} removes an element. Call describe_canvas first to get element ids and coordinates so you can place things in the right spot. You MUST pass `path` - the .excalidraw file to edit, relative to the notes folder (see the "Current canvas" context, or use search_notes); the canvas is never inferred for edits. This requires user approval.

Defined in [`src/lib/ai/tools/builtin/editCanvas.ts`](source:src/lib/ai/tools/builtin/editCanvas.ts).

| Argument | Type | Description |
| --- | --- | --- |
| `path` (required) | string | Required. The .excalidraw file to edit, relative to the notes folder (e.g. "diagrams/architecture.excalidraw"). Take it from the "Current canvas" context or search_notes. |
| `ops` (required) | array | Ordered list of edit operations (add / update / delete). See the tool description. |

## `edit_file`

Change a file in a project or the notes folder - the LaTeX source open on screen, a chapter, the .bib, code in a repository - or create one. Send only the change: `edits`, {find, replace} pairs applied in order, each `find` copied exactly from the file (read it with read_file first) and matching once; or edit_note's anchored ops (`op` or `ops`), where a .tex file's headings are its \section titles. `content` alone writes the whole file, to create or rewrite it. Rewriting a file that exists, a whole-section op and `at_line` are checked against what you last read with read_file: `at_line` counts lines as you read them, and one of these on text that changed since, or on a file you haven't read, is refused. `expected_rev` (from read_file) refuses any edit if the file changed at all. Returns the diff and the new `rev`; the user reviews the change before anything is written, and an editor showing the file updates. For notes, edit_note works too.

Defined in [`src/lib/ai/tools/builtin/projectFiles.ts`](source:src/lib/ai/tools/builtin/projectFiles.ts).

| Argument | Type | Description |
| --- | --- | --- |
| `path` (required) | string | Absolute, or relative to the open project, e.g. "chapters/intro.tex". |
| `edits` | array | Find/replace pairs, applied in order. |
| `op` | string |  |
| `heading` | string |  |
| `find` | string |  |
| `replace` | string |  |
| `after_heading` | string |  |
| `before_heading` | string |  |
| `after_text` | string |  |
| `at_line` | integer |  |
| `at` | string |  |
| `ops` | array | Several ops: objects with `op` and its fields. |
| `content` | string | An op's text (what `find` becomes), or alone the whole file. |
| `expected_rev` | string |  |

## `edit_note`

Change one of the user's notes in place (any note in their notes folder, the one on screen included, or the notes on a library document: `paper:<id>` for its own notes, which exist even while empty, and `paper:<id>/<name>` for another note on it) or create one: the tool for "update / add to / fix my note". Send only the change: one `op` with its fields, or a list in `ops`, applied in order, all or nothing. "replace": `find` (exact text, matching once) becomes `replace`. "insert": `content` at `after_heading`, `before_heading`, `after_text` (below its block), `at_line`, or `at` "start", "end" or "cursor". "append_to_section": `content` at the end of section `heading`. "replace_section": section `heading`'s text becomes `content` (its subsections stay unless `content` has headings other than the section's own). "delete": the `find` text, or section `heading`. Headings match without # or case; "Week 1 &gt; Notes" picks one of several. A whole note, or a new one: `mode` "overwrite" with `content`. "replace_section", a section "delete", `at_line` and an overwrite are checked against what you last read (read_note or note_outline): `at_line` counts lines as you read them, and one of these on text that changed since, or on a note you haven't read, is refused. `expected_rev` (from read_note) refuses any edit if the note changed at all. Returns the diff and the new `rev`; the user reviews the change before it is written.

Defined in [`src/lib/ai/tools/builtin/noteTools.ts`](source:src/lib/ai/tools/builtin/noteTools.ts).

| Argument | Type | Description |
| --- | --- | --- |
| `path` (required) | string | Relative to the notes folder, e.g. "Projects/nanoGPT/Ideas.md". |
| `op` | string |  |
| `heading` | string |  |
| `find` | string |  |
| `replace` | string |  |
| `content` | string |  |
| `after_heading` | string |  |
| `before_heading` | string |  |
| `after_text` | string |  |
| `at_line` | integer |  |
| `at` | string |  |
| `ops` | array | Several edits: objects with `op` and its fields, as above. |
| `expected_rev` | string |  |
| `mode` | string | "overwrite": `content` is the whole note. "append": `content` goes at the end. |

## `find_papers_online`

Discover documents in public academic catalogs (arXiv, OpenAlex, Crossref, Semantic Scholar). Free, no API key. Use this to find documents not yet in the library. Every call searches all four catalogs. Pass several complementary queries in `queries` (synonyms, adjacent subfields, key methods, notable authors/venues) - the tool fans them across the catalogs, fuses + de-duplicates the union, and ranks NEW documents first. How many queries it runs and how many results it returns scale with the effort level, so prefer richer query sets at higher effort. Each result lists which catalogs found it and whether it is already in the library. For patents, use find_patents.

Defined in [`src/lib/ai/tools/builtin/findPapersOnline.ts`](source:src/lib/ai/tools/builtin/findPapersOnline.ts).

| Argument | Type | Description |
| --- | --- | --- |
| `queries` | array | Complementary free-text queries. The tool searches each across the catalogs and fuses the results; more queries = wider discovery (capped by the effort level). |
| `query` | string | Shorthand for a single query. Prefer `queries` when you have several. |
| `sources` | array | Optional: restrict to a subset of catalogs, e.g. arXiv alone for preprints. Omit to search all four. |
| `limit` | integer | Optional per-source result cap. Defaults to the effort budget. |
| `includeKnown` | boolean | Include documents already in the library (flagged). Default false - new documents only. |

## `find_patents`

Search patents worldwide (EP, WO, US, CN, JP and more) through the European Patent Office's Open Patent Services, for prior art and related inventions. It needs a free EPO key the user adds in Settings → Integrations → EPO patents; when it is missing the tool says so, and you should tell the user. Each topic in `queries` must match words in a patent’s English title or abstract (wrap a topic in double quotes for an exact phrase), so prefer several short topics over one long sentence. Narrow with `applicant`, `inventor`, `cpc` (a CPC class such as H01M or a group such as H01M10/0562, subclasses included) and `publishedFrom` / `publishedTo` (YYYY or YYYY-MM-DD). Filings of one invention in several countries come back as one result. Patents can’t be imported into the library; link them with their `url`.

Defined in [`src/lib/ai/tools/builtin/findPatents.ts`](source:src/lib/ai/tools/builtin/findPatents.ts).

| Argument | Type | Description |
| --- | --- | --- |
| `queries` | array | Topics to search, each matched against titles and abstracts. Several short ones beat one long one. |
| `query` | string | Shorthand for a single topic. Prefer `queries` when you have several. |
| `applicant` | string | Optional: words in the applicant (assignee) name, e.g. "Siemens". |
| `inventor` | string | Optional: words in an inventor’s name. |
| `cpc` | string | Optional: a CPC class or group, e.g. "H01M" or "H01M10/0562". |
| `publishedFrom` | string | Optional: earliest publication date, YYYY or YYYY-MM-DD. |
| `publishedTo` | string | Optional: latest publication date, YYYY or YYYY-MM-DD. |
| `limit` | integer | Optional: results per query before merging. Defaults to the effort budget. |

## `import_paper`

Import a document into the user's library from a URL or id - an arXiv URL/id, an OpenReview URL/id, a NeurIPS or PMLR proceedings URL, a DOI, a direct PDF or web-page URL, or the absolute path of a PDF file on this computer. Auto-detects the source, fetches metadata and the PDF (a local PDF is copied in), and adds it to the library. Use this when the user asks to import, add, or save a document by link, id or file. A document the library already has isn't imported twice: the result has `alreadyInLibrary` and the `paperId` of the copy they have, which opens like a new import. Tell the user they already have it.

Defined in [`src/lib/ai/tools/builtin/importPaper.ts`](source:src/lib/ai/tools/builtin/importPaper.ts).

| Argument | Type | Description |
| --- | --- | --- |
| `url_or_id` (required) | string | An arXiv URL or id (e.g. "2604.03253" or "https://arxiv.org/abs/2604.03253"), an OpenReview URL/id, a NeurIPS or PMLR proceedings URL, a DOI, a direct PDF/web-page URL, or the absolute path (or file:// URL) of a local .pdf file. |
| `title` | string | Optional title override, used only when automatic metadata lookup is poor. |
| `authors` | array | Optional author list override. |
| `abstract` | string | Optional abstract override. |
| `open_after_import` | boolean | Open the document in a tab once the import finishes. |

## `list_boards`

List the user's Kanban / todo boards with each board's columns and tags. Use this before add_task so you can target an existing board and column (pass the board's `path` or `name` to add_task) instead of creating a duplicate. Returns an empty list when there are no boards yet.

Defined in [`src/lib/ai/tools/builtin/listBoards.ts`](source:src/lib/ai/tools/builtin/listBoards.ts).

## `list_devices`

List the user's devices signed in to Minerva, this one included: name, kind, whether each is online, which one runs the voice assistant, and whether each has this universe in sync with this device. Use it for "what devices do I have", "is my iPad on", "are my devices in sync". Read the summary aloud rather than every row.

Defined in [`src/lib/ai/tools/builtin/deviceTools.ts`](source:src/lib/ai/tools/builtin/deviceTools.ts).

## `list_events`

List events on the user's calendar between two dates, with recurring events expanded into one row per occurrence. Use this for anything about their schedule ("what do I have this week?", "when is my next meeting?"), and to get an event's `id` before changing it. `from` defaults to today and `to` to N days after `from`.

Defined in [`src/lib/ai/tools/builtin/calendarTools.ts`](source:src/lib/ai/tools/builtin/calendarTools.ts).

| Argument | Type | Description |
| --- | --- | --- |
| `from` | string | First day to include, e.g. 2026-03-14. |
| `to` | string | Last day to include, e.g. 2026-03-21. |
| `query` | string | Only events whose title or location contain this. |

## `list_files`

List the files in a project folder: a LaTeX project, an imported git repository, or any folder of the user's notes. Without `path` it lists the project open on screen. Use it to find a project's files (\input chapters, the .bib, source code) before reading them. Hidden folders and build or dependency folders are left out; up to N entries.

Defined in [`src/lib/ai/tools/builtin/projectFiles.ts`](source:src/lib/ai/tools/builtin/projectFiles.ts).

| Argument | Type | Description |
| --- | --- | --- |
| `path` | string | Folder to list: absolute, or relative to the open project. Omit for the open project. |
| `depth` | integer | How many folder levels to go down. |

## `list_routines`

List what Minerva is set up to do on its own, with each routine's schedule, next run and how its last run went.

Defined in [`src/lib/ai/tools/builtin/routineTools.ts`](source:src/lib/ai/tools/builtin/routineTools.ts).

## `list_tasks`

List the tasks (cards) on the user's Kanban / todo boards, across all boards unless `board` names one. `status` is open (the default), done, or all. `due_by` keeps only tasks due on or before a date, which also finds overdue ones. Use this for questions like "what's on my plate?" and to get a task's `id` before updating it.

Defined in [`src/lib/ai/tools/builtin/taskTools.ts`](source:src/lib/ai/tools/builtin/taskTools.ts).

| Argument | Type | Description |
| --- | --- | --- |
| `board` | string | A board name or path from list_boards. |
| `status` | string |  |
| `due_by` | string | Only tasks due on or before this date. |
| `query` | string | Only tasks whose title or notes contain this. |

## `load_skill`

Read the full instructions for one of the available skills, identified by its id from the Skills list in the system prompt. Call this before acting on a skill so you have its complete guidance.

Defined in [`src/lib/ai/tools/builtin/loadSkill.ts`](source:src/lib/ai/tools/builtin/loadSkill.ts).

| Argument | Type | Description |
| --- | --- | --- |
| `skill_id` (required) | string | The skill id (slug) exactly as shown in the Skills list. |

## `note_outline`

List a note's headings with the lines and size of each section, plus `rev` and `total_lines`. Cheap: use it on a long note to read or edit one section (read_note `section`, edit_note `heading`) instead of reading it all.

Defined in [`src/lib/ai/tools/builtin/noteTools.ts`](source:src/lib/ai/tools/builtin/noteTools.ts).

| Argument | Type | Description |
| --- | --- | --- |
| `path` (required) | string |  |

## `ocr_document`

Run on-device OCR on a scanned / image-only PDF and return its text. Use this when read_paper returned no body text (it reported "no extractable text") because the document is a scan: OCR makes it readable here and searchable in the library afterwards. Pass the document `id` (the `id` from a search_library hit or read_paper). OCR can take a while for long documents; the result is truncated to `max_chars`.

Only where the `appleVisionOcr` capability is true.

Defined in [`src/lib/ai/tools/builtin/ocrDocument.ts`](source:src/lib/ai/tools/builtin/ocrDocument.ts).

| Argument | Type | Description |
| --- | --- | --- |
| `id` (required) | string | The library document id - the `id` from a search_library hit or read_paper. |
| `max_chars` | integer | Max characters of recognized text to return (default N). |

## `open_in_split`

Open something beside what the user is looking at, so the two sit side by side in one tab (a split). Use it when the user asks to see, put or open something "next to", "beside" or "alongside" what's on screen, or when showing a note while working on another thing would help. Pass exactly one of: `note` (path relative to the notes folder, as search_notes returns it), `paper_id` (a library document id), `url` (a web page), `board` (a .kanban path relative to the notes folder), or `page` (calendar, library, discover or routines).

Defined in [`src/lib/ai/tools/builtin/openInSplit.ts`](source:src/lib/ai/tools/builtin/openInSplit.ts).

| Argument | Type | Description |
| --- | --- | --- |
| `note` | string | e.g. "Projects/nanoGPT/Ideas.md". |
| `paper_id` | string | A library document id. |
| `url` | string | An http(s) address. |
| `board` | string | e.g. "Tasks.kanban". |
| `page` | string |  |

## `open_item`

Open an item from the sidebar the way clicking it does: a LaTeX project or repository opens in its editor, a folder its overview, a note, space, board, drawing or graph in its tab. Pass `path` from a search_sidebar match, or just `name` as the user said it, which opens the item it clearly means. When a name fits several items about equally, nothing opens and `opened` is null with the `matches`: ask the user which one they mean.

Defined in [`src/lib/ai/tools/builtin/sidebarTools.ts`](source:src/lib/ai/tools/builtin/sidebarTools.ts).

| Argument | Type | Description |
| --- | --- | --- |
| `path` | string | The `path` of a search_sidebar match, relative to the notes folder. |
| `name` | string | The item's name, as the user said it, e.g. "RLVR KL diagnostics". |

## `open_note`

Open one of the user's notes in the editor, given its `path` (the `path` field from a search_notes hit; relative to the notes folder). Use this whenever the user asks you to open, show, or pull up a note you've found. A library document's notes (`paper:<id>`, or `paper:<id>/<name>`) open in the Artefacts tab beside the document, opening the document if it isn't on screen.

Defined in [`src/lib/ai/tools/builtin/openNote.ts`](source:src/lib/ai/tools/builtin/openNote.ts).

| Argument | Type | Description |
| --- | --- | --- |
| `path` (required) | string | Note path relative to the notes folder - the `path` returned by a search_notes hit, e.g. "Ideas/transformers.md". |

## `open_on_device`

Open something on another of the user's devices, e.g. "open this on my iPad". `device` is the device as the user named it ("iPad", "my phone", "the Windows laptop"). Then pass current: true for what's on screen now, or exactly one of paper_id (a library document id), note (a notes-relative path), page, or query (opens a search). Waits a few seconds and reports whether it opened; a device that's asleep gets it when it wakes, within 2 minutes.

Defined in [`src/lib/ai/tools/builtin/deviceTools.ts`](source:src/lib/ai/tools/builtin/deviceTools.ts).

| Argument | Type | Description |
| --- | --- | --- |
| `device` (required) | string | The device as the user named it, e.g. "iPad", "my phone", "Studio Mac". |
| `current` | boolean | Open what's on screen on this device now (the open document, note or page). |
| `paper_id` | string | A library document id (from search_library). |
| `note` | string | A note path relative to the notes folder. |
| `page` | string | An app page to open. |
| `query` | string | A library search to run there. |

## `open_paper`

Open a document from the user's library on screen, given its `id` (the `id` field from a search_library hit). Use this whenever the user asks you to open, show, or pull up a document you've found in their library. Only works for documents already in the library - to fetch one from the web, use find_papers_online or import_paper first.

Defined in [`src/lib/ai/tools/builtin/openPaper.ts`](source:src/lib/ai/tools/builtin/openPaper.ts).

| Argument | Type | Description |
| --- | --- | --- |
| `id` (required) | string | The library document id - the `id` returned by a search_library hit. |

## `open_view`

Open one of the app's pages as the main tab: `page` is dashboard, calendar, routines, import, discover (search for new papers online), recommendations, highlights (every highlight in the library) or assistant (the chat panel). Or pass `query` instead to open a library search for it. Use this when the user asks to go to, show or open one of these ("show me my calendar", "go to the dashboard", "search my library for diffusion").

Defined in [`src/lib/ai/tools/builtin/openView.ts`](source:src/lib/ai/tools/builtin/openView.ts).

| Argument | Type | Description |
| --- | --- | --- |
| `page` | string | The page to open. |
| `query` | string | Open a library search for this instead. |

## `propose_research_plan`

Propose a structured, multi-step research plan for the user to approve. Use this for a substantial research task that benefits from being broken into ordered steps and run on the user's behalf - not for a question you can answer directly. Each step is one of: `tool` (run a named tool with args), `research` (an open-ended sub-investigation using read/search/web tools), `synthesize` (write prose from earlier steps' outputs, referenced by their step ids in `inputs`), or `write_note` (save an artifact to the plan's folder). Proposing PAUSES for the user - nothing runs until they approve, after which the plan executes itself step by step.

Defined in [`src/lib/ai/tools/builtin/proposeResearchPlan.ts`](source:src/lib/ai/tools/builtin/proposeResearchPlan.ts).

| Argument | Type | Description |
| --- | --- | --- |
| `title` (required) | string | Short title for the plan (used for the note filename). |
| `goal` | string | One or two sentences on what the plan is trying to achieve. |
| `deliverable` | string | What the user ends up with (e.g. "a literature-review note synthesising the top sources"). |
| `steps` (required) | array | Ordered list of steps. Each step is an object with `title` and `kind` (one of "tool", "research", "synthesize", "write_note"), plus the fields for that kind: tool → `toolId` + `args`; research → `objective` (+ optional `tools` whitelist); synthesize → `objective` + `inputs` (earlier step ids); write_note → `path` (relative) + `from` ("last"\|"synthesis"\|"raw") + optional `content`. Add `verifyObjective` to any step to state what it must achieve to count as done. |

## `read_file`

Read a file from a project or the notes folder: LaTeX sources, a .bib, code, a README, or the text of a PDF (an opened or compiled one, not just library documents). Takes the path from the "On screen" section or list_files, absolute or relative to the open project. Returns up to N lines from `start_line` and the file's `rev`; pass `next_start_line` back to continue. Shows the text as the user's editor has it, unsaved typing included, unless a `warning` says otherwise.

Defined in [`src/lib/ai/tools/builtin/projectFiles.ts`](source:src/lib/ai/tools/builtin/projectFiles.ts).

| Argument | Type | Description |
| --- | --- | --- |
| `path` (required) | string | e.g. "main.tex" or "chapters/intro.tex". |
| `start_line` | integer | First line, from 1. |
| `max_lines` | integer | How many lines to return. |

## `read_note`

Read one of the user's notes by its `path` from search_notes or the "On screen" section (relative to the notes folder, or `paper:<id>` for the notes on a library document): all of it, one `section` (a heading), or `start_line` and `max_lines`. Returns the text, its `start_line` and `end_line`, and the note's `rev`. A long note comes in chunks, the first with its outline; continue from `next_start_line`. Read a note before editing it.

Defined in [`src/lib/ai/tools/builtin/noteTools.ts`](source:src/lib/ai/tools/builtin/noteTools.ts).

| Argument | Type | Description |
| --- | --- | --- |
| `path` (required) | string |  |
| `section` | string | e.g. "Results". |
| `start_line` | integer |  |
| `max_lines` | integer |  |
| `offset` | integer | Older form: a character to start from. |

## `read_openreview_discussion`

Read the OpenReview discussion of a paper: every review with its scores, the authors' rebuttals, comments, the meta-review and the decision, threaded as on openreview.net. Give `paper_id` (a library document id) or `forum_id` (an OpenReview forum id); omit both for the document the user is viewing. Works for papers imported from OpenReview or linked to it. Needs the user to be signed in to OpenReview in Minerva for anything newer than the copy saved on this device.

Defined in [`src/lib/ai/tools/builtin/readOpenReviewDiscussion.ts`](source:src/lib/ai/tools/builtin/readOpenReviewDiscussion.ts).

| Argument | Type | Description |
| --- | --- | --- |
| `paper_id` | string | Library document id. Defaults to the document the user is viewing. |
| `forum_id` | string | OpenReview forum id (the `id=` in an openreview.net/forum link). |
| `max_chars` | number | Cap on the returned text (default N, at most N). |

## `read_paper`

Read the full content of a document in the user's library, given its `id` (the `id` from a search_library hit). Omit `id` to read the document the user is currently viewing - so when they ask about "this paper" you can just call read_paper with no args. Returns the document's metadata plus its extracted full text, so you can summarise it, quote it, or answer questions grounded in what it actually says. Use this whenever the user asks about the *contents* of a specific document - search_library only returns a short snippet and open_paper just shows it on screen. Long documents are truncated to `max_chars` (the abstract is always returned in full); raise it if you need more.

Defined in [`src/lib/ai/tools/builtin/readPaper.ts`](source:src/lib/ai/tools/builtin/readPaper.ts).

| Argument | Type | Description |
| --- | --- | --- |
| `id` | string | The library document id - the `id` returned by a search_library hit. Omit to read the document the user is currently viewing. |
| `max_chars` | integer | Max characters of full text to return (default N). Taken from the start of the document; the abstract is always included separately. |

## `recommend_papers`

Recommend documents from the citation graph of documents already in the user's library. Seed-driven: pass `seed_ids` (library document ids - e.g. ids returned by search_library) and it surfaces documents connected to them; omit `seed_ids` to seed from the whole library. Two methods: `cocitation` (default; local and fast - documents most frequently cited alongside the seeds) and `related_works` (OpenAlex's precomputed related works for the seeds; needs network access and OpenAlex data on the seeds). Recommendations are discovery candidates usually NOT in the library yet - each has a `value` (a bare arXiv id or DOI) you can pass to import_paper. `strength` is how many seeds point to the recommendation (higher = stronger).

Defined in [`src/lib/ai/tools/builtin/recommendPapers.ts`](source:src/lib/ai/tools/builtin/recommendPapers.ts).

| Argument | Type | Description |
| --- | --- | --- |
| `seed_ids` | array | Library document ids to base recommendations on. Omit or leave empty to use the whole library. |
| `method` | string | cocitation (default, local) ranks documents frequently cited alongside the seeds; related_works uses OpenAlex similarity (network). |
| `limit` | integer | Maximum recommendations to return. Defaults to 12. |

## `render_canvas`

Render an Excalidraw canvas to a PNG image so you can see it. Use this to visually inspect or critique a diagram (layout, spacing, overlap, overall appearance) - pair it with describe_canvas, which gives the underlying structure. Defaults to the canvas the user is currently viewing; pass `path` (a .excalidraw file relative to the notes folder) to target another one.

Defined in [`src/lib/ai/tools/builtin/renderCanvas.ts`](source:src/lib/ai/tools/builtin/renderCanvas.ts).

| Argument | Type | Description |
| --- | --- | --- |
| `path` | string | Optional .excalidraw path relative to the notes folder. Omit to use the canvas currently in view. |
| `max_dimension` | integer | Longest image edge in px (default N). The scene is scaled to fit. |

## `search_library`

Search the user's local document library by keyword (full-text search over titles, authors, abstracts and document text). Returns matching documents, each with an `id`, title, and a snippet of the passage that matched. Documents come back best match first, ranked by the words of the query, so a title, a name or a question all work. When no hit has every word, `matched` says "some words": check the titles before taking one as what the user meant. Use this whenever the user asks about something they may already have in their library. Search by the title's distinctive words or an author's surname; words like "paper" or a year narrow nothing. Pass `tag` to restrict the search to documents the user has filed under that exact tag. When you reference one of these documents in your reply, link it as a markdown link `[Document title](rp://paper/<id>)` using the hit's `id`, so the user can click it to open the document.

Defined in [`src/lib/ai/tools/builtin/searchLibrary.ts`](source:src/lib/ai/tools/builtin/searchLibrary.ts).

| Argument | Type | Description |
| --- | --- | --- |
| `query` (required) | string | Free-text search query (FTS). Supports natural language. |
| `limit` | integer | Maximum number of hits to return. Defaults to 8. |
| `tag` | string | Optional. Restrict results to documents carrying this exact tag (case-sensitive, must match a tag the user has applied). Omit to search the whole library. |

## `search_notes`

Search the user's own notes - the markdown notes in their universe (including notes imported from other apps and the assistant's memory note). Matches a note's name, the folders it sits in and its text, so a note can be found by what it's called. Returns matching notes with their `path` (relative to the notes folder: pass it as-is to read_note and edit_note) and a snippet. Use this when the user asks about something they may have written down or saved as a note. For published documents in their library, use search_library instead.

Defined in [`src/lib/ai/tools/builtin/searchNotes.ts`](source:src/lib/ai/tools/builtin/searchNotes.ts).

| Argument | Type | Description |
| --- | --- | --- |
| `query` (required) | string | Free-text query. Words are matched case-insensitively; a note ranks higher when it contains more of them. |
| `limit` | integer | Maximum number of notes to return. Defaults to 8. |

## `search_sidebar`

Find items in the user's sidebar by name: LaTeX projects, git repositories, folders, notes, spaces, task boards, drawings, graphs and paper links. Use it whenever the user names something they made or keep ("open RLVR KL diagnostics", "my Research Tracking board"); search_notes reads only Markdown notes and search_library only documents, so neither finds a project or a repository. Pass the name as the user said it; spelling, spacing and hyphens needn't match. Returns each match's `name`, `kind` and `path`, best first. Open one with open_item; for a project or repository, list its files with list_files.

Defined in [`src/lib/ai/tools/builtin/sidebarTools.ts`](source:src/lib/ai/tools/builtin/sidebarTools.ts).

| Argument | Type | Description |
| --- | --- | --- |
| `query` (required) | string | The name, or part of it. |
| `limit` | integer | Most matches to return. Defaults to N. |

## `sync_devices`

Sync this universe on this device now, ask the user's other online devices that have it open to sync too, then report whether they're all in sync. Use when the user asks to sync their devices or bring them up to date; to only check, use list_devices.

Defined in [`src/lib/ai/tools/builtin/deviceTools.ts`](source:src/lib/ai/tools/builtin/deviceTools.ts).

## `update_event`

Change an event on the user's calendar. `event_id` comes from list_events. Only pass what should change; for a recurring event this changes the whole series. The user reviews the change first.

Defined in [`src/lib/ai/tools/builtin/calendarTools.ts`](source:src/lib/ai/tools/builtin/calendarTools.ts).

| Argument | Type | Description |
| --- | --- | --- |
| `event_id` (required) | string | The `id` from list_events. |
| `title` | string | New title. |
| `start` | string | New start: 2026-03-14T09:30, or a date for all day. |
| `end` | string | New end, same format as start. |
| `description` | string | New details. |
| `location` | string | New place or meeting link. |
| `repeat` | string | New RRULE. Pass an empty string to stop repeating. |

## `update_task`

Change a task on one of the user's boards: mark it done, move it to another column, reschedule it, rename it, or edit its notes or tags. On a board with a Done column, marking a task done moves it there, and moving it there marks it done. `task_id` comes from list_tasks. Only pass what should change. `due` is a date (2026-03-14) or date and time (2026-03-14T09:30); an empty string clears it. `tags` replaces the task's tags and must name tags the board already has.

Defined in [`src/lib/ai/tools/builtin/taskTools.ts`](source:src/lib/ai/tools/builtin/taskTools.ts).

| Argument | Type | Description |
| --- | --- | --- |
| `task_id` (required) | string | The `id` from list_tasks. |
| `board` | string | The board it is on, if you know it. |
| `title` | string | New title. |
| `notes` | string | New notes (replaces the old ones). |
| `done` | boolean | Mark done or not done. |
| `column` | string | Column title to move it to. |
| `due` | string | Due date. Empty string clears it. |
| `tags` | array | Tag names. |

## `web_search`

Look up a topic on the open web. Returns a concise summary (when available) plus a handful of relevant links from DuckDuckGo and Wikipedia. Free, no API key, but coverage is shallow - for document discovery prefer find_papers_online.

Defined in [`src/lib/ai/tools/builtin/webSearch.ts`](source:src/lib/ai/tools/builtin/webSearch.ts).

| Argument | Type | Description |
| --- | --- | --- |
| `query` (required) | string | Free-text web query. |

## `write_note`

Save a NEW markdown note: notes on a topic, findings, a summary, a deliverable. `path` is relative to the notes folder, which holds every folder in the user's sidebar, e.g. "Thesis/Background/Attention.md" (missing folders are made, .md assumed). Put it where the user says: find a folder they name with search_sidebar and use its `path`. When they haven't said where and nothing in the conversation settles it, ask with ask_user, your pick first: a folder of theirs that fits, or "N", your own folder. With no way to ask, use "N/". Never use this to change a note the user already has, including the note open on screen or one they name: that is edit_note, and this tool refuses it. Notes about a library document go in its own notes (edit_note at `paper:<id>`) unless the user asks for a separate note. `mode` is "overwrite" (default) or "append", for a note this tool wrote earlier.

Defined in [`src/lib/ai/tools/builtin/writeNote.ts`](source:src/lib/ai/tools/builtin/writeNote.ts).

| Argument | Type | Description |
| --- | --- | --- |
| `path` (required) | string | Relative to the notes folder, e.g. "Thesis/Attention.md" or "N/attention.md". Defaults to .md. |
| `content` (required) | string | The text to write. |
| `mode` | string | Overwrite the file (default) or append to it. |
