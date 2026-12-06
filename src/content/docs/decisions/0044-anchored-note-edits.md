---
title: "The assistant edits notes with anchored ops and sends only the change"
description: "edit_note and edit_file take ops anchored to a heading, text, line or the cursor and return a diff, the text-marker protocol carries long text in raw blocks, earlier turns' large tool results are replayed as stubs, and the note editor joins the open-file registry."
sidebar:
  label: "0044 The assistant edits notes with anchored ops and sends only the change"
decision:
  number: "0044"
  status: "partly superseded"
  date: "2026-11-22"
---

[0062](0062-edits-held-to-the-text-last-seen.md) supersedes the part about what an edit without `expected_rev` is held to.

## Context

`edit_note` could swap one exact string, append at the very end, or rewrite the whole note. Adding a line under a heading meant either a `find` long enough to be unique, copied character for character, or resending the note. Results said only how many bytes were written, so a careful model read the note again to check its work. The assistant voice mode (Ultraresearch) makes this worse. It edits notes by voice, often on a fast, small model, and every pass pays for whatever the history and the tool catalogue hold.

Three other costs showed up in the same place:

- On the text-marker path (Ollama, the agent CLIs), arguments are a JSON object in the reply. Multi-line Markdown in a JSON string needs every quote and line break escaped, and a weak model's single slip made the call `Invalid JSON args`.
- The live text yielded to the chat held a text-marker call while it streamed, `<tool_call …>{"content":"…` included, so the chat flashed it and a voice reading the reply aloud would speak it.
- Every pass replayed every earlier tool result whole. That was 16 to 40 thousand characters of `read_paper`, 20 thousand per `read_note` chunk, a `find_papers_online` list with abstracts. The agent CLIs are stateless, so they got it all again on every pass.

The note editor also never saw the assistant's writes coming. `edit_note` didn't flush its pending autosave, so typing from the last 400 ms led to a conflict banner, and `read_note` read the disk, not what was on screen.

## Decision

- **Anchored ops, in one pure module.** [`textEdits.ts`](source:src/lib/ai/textEdits.ts) parses a note's outline (Markdown ATX and setext headings outside fenced code, LaTeX `\section` and its relatives) and applies `replace`, `insert` (after or before a heading, after some text, at a line, or at the start, end or cursor), `append_to_section`, `replace_section` and `delete`, in order and all or nothing. Headings match without `#`, case, markup or numbering, and `Parent > Child` picks one of several. A title with a `>` of its own ("Input -> Output") is tried whole before the query is read as a path. A title that only contains the query matches too, except for `delete` and `replace_section`. The two ops that remove a section's text need its whole title, so "Notes" can't take out "Footnotes". A `find` that doesn't match exactly may still match once allowing for whitespace, curly quotes, dashes and Markdown escapes. Errors say what to do next. They give the outline when a heading is missing, the line numbers when text matches twice, and the closest line when it doesn't match.
- **The tools send and return only the change.** `edit_note` takes one op at the top level or several in `ops`. Weak models handle the flat form far better than a nested array. The original `mode`, `find` and `content` contract still works, and still needs its text. A whole-note write, an append or a `find` that arrives with no `content` (or `replace`) is refused, since reading the missing text as empty would blank the note or delete the match. Results are unified-diff hunks with two lines of context and the note's new `rev`, a short hash. `expected_rev` refuses an edit to a note that changed since it was read, and the error carries the fresh outline. A call without one is still held to the rev its thread's model last got from a read or an edit ([`seenRevs.ts`](source:src/lib/ai/tools/seenRevs.ts)) when it replaces a whole note or a whole section. Text the user typed in the meantime would be inside what it replaces, so the call is refused and the model reads again. `note_outline` and `read_note`'s `section` and line ranges let the model read the part it needs. `edit_file` takes the same ops beside its find/replace pairs, and reads a top-level `find` with `content` as a replace, the way `edit_note` does, so `content` is the whole file only when it comes alone.
- **A tool preflight.** A `ToolDef.preflight` runs before the approval card. An edit whose anchor isn't in the note goes back to the model as an error instead of asking the user to approve something that would fail.
- **Raw blocks on the text-marker path.** After (or before) the JSON body, `<content>…</content>`, `<find>…</find>` and `<replace>…</replace>` carry text verbatim into `args`. A close tag ends its block only where the body carries on after it (`</tool_call>`, the JSON or another of the three blocks), so the text can contain `</content>` itself. The prompt teaches it in one rule with one example, only when a tool on offer takes such text. Native tool calling is unchanged.
- **Live hold-back.** The adapter yields `visibleStreamText`, the text before any `<tool_call` that has begun, and before a trailing `<t`… prefix, which can split across deltas.
- **History compaction.** In `toChatMessages`, a result over 1.5 thousand characters from a turn before the latest user message becomes `{elided, summary, reread}`. The summary keeps the numbered titles and ids of a list, so "open the second one" still works, and `reread` is the call that fetches it again. The current turn keeps everything.
- **The note editor registers in `openFileBuffers`.** It flushes on request, reloads through its own reconcile (coalesced, since a write is reported twice), and reports its cursor as a file line and section. The "On screen" section names it, and `at: "cursor"` inserts there.

## Alternatives considered

None of these was built, so their costs are analysis.

- **Unified-diff or search/replace patches written by the model**, as some coding agents use. Small models misnumber hunks and miscopy context lines, which fails the same way an inexact `find` does. A heading or a short piece of text is easier to name than a correct patch.
- **Line-number edits only.** Exact, but the model has to read the note first and the numbers shift with every edit in a batch. `at_line` exists for when the model has just read the lines.
- **Applying edits to the open editor's document** instead of the file. It would need a second write path for notes that aren't open, which is the same reason [0037](0037-assistant-works-in-project-files.md) chose flush, write and reload.
- **Escaping help instead of raw blocks**, such as repairing JSON with unescaped line breaks. Repair has to guess where a string ends, and a guess inside a note's text writes the wrong text.
- **Summarizing old results with a model.** It would add a model call to every turn, and a deterministic stub keeps ids exactly.

## Consequences

- The tool catalogue is about 7% larger for the ops, `note_outline` and the raw-block rule, measured against the previous catalogue on both wires. A voice surface that filters tools pays only for the ones it offers.
- A whole-note rewrite still goes through `mode: "overwrite"`, and its result carries a capped diff rather than the text.
- `replace_section` keeps subsections unless the new content has sub-headings of its own, so rewriting a section's introduction can't delete them. Content that restates the section's own heading on its first line, as models usually do, replaces the heading line and still counts as having none. A full rewrite of the section passes its sub-headings.
- An insert after some text or at the cursor lands below the whole block that holds it, which means past a code block's closing fence, a table's last row, the last line of a hard-wrapped paragraph, or a list item's nested items. The blocks editor can only say where the cursor's block starts, and one line below that is inside the table or the fence. A source view knows its line, so its cursor on a line of code means that line.
- A file that mixes CRLF and LF keeps its bytes outside the edit, and its headings, fences and front matter are read on either kind of line. A uniform CRLF file is edited as LF and written back as CRLF. Appending with `mode: "append"` uses the file's own line ending, so the tools don't turn a CRLF note into a mixed one.
- Two edits to one file in the same pass run one after another, each through its preflight, approval and write, where every other pair of calls runs in parallel. An edit reads the file, changes it and writes it back, so run together both started from the same text and the second write dropped the first while both reported success. The second approval card, and the voice mode's undo snapshot, therefore come after the first edit has landed.
- The rev a thread last saw lives in memory and only exists after a read or an edit in that thread. A model that rewrites a section from text it was given some other way, a call from another app over MCP, and the first edit after a restart are held to nothing, as before. The approval card's diff is not recomputed while the card is open. A whole-note or whole-section edit from a thread that has read the note is refused at Apply if the note changed under the card, and the anchored ops re-plan against the new text.
- A stub replaces a past result even when the model would have liked to quote it again. It reads it again, at the cost of one call.
- A call missing only its `</tool_call>` at the end of a cleanly finished stream now runs, instead of going through the repair pass. One cut short by an error or a stop never does.

## Evidence

[`textEdits.ts`](source:src/lib/ai/textEdits.ts), [`noteTools.ts`](source:src/lib/ai/tools/builtin/noteTools.ts), [`parser.ts`](source:src/lib/ai/tools/parser.ts), [`resultCompaction.ts`](source:src/lib/ai/tools/resultCompaction.ts), [`openFileBuffers.ts`](source:src/lib/openFileBuffers.ts).
