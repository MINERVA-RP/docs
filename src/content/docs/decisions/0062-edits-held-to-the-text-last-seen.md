---
title: "Edits that depend on a read are held to the text the assistant last saw"
description: "edit_note and edit_file keep the text each thread last saw of a file, let a whole-section op land when its section reads the same, move a line number through a line diff, and refuse those calls and a whole-file write when no read is on record."
sidebar:
  label: "0062 Edits that depend on a read are held to the text the assistant last saw"
decision:
  number: "0062"
  status: "accepted"
  date: "2026-12-06"
---

## Context

[0044](0044-anchored-note-edits.md) gave `edit_note` and `edit_file` a guard for the edits that replace text the model names without quoting it. A whole-note write, `replace_section` and a section `delete` were compared with the `rev` the chat thread last saw, and refused when the file had changed anywhere. The guard exists because the tools flush the user's typing to disk before they edit, so the editor never sees a conflict.

A simulation of concurrent edits measured that guard at v1.1.124. In each of 30,000 trials the assistant reads a note and prepares one edit, a simulated person then makes an edit of their own, and the assistant's edit arrives. The calls go through the real `read_note` and `edit_note` handlers, with documentation pages as the notes. In 27,023 of the trials the person changed the note. The simulation found three defects.

- **A line number pointed at another line.** `insert` with `at_line` used the number as the model gave it. After the person added or removed lines above, the text was written at a place the model had not chosen, with no refusal. That happened in 822 of the 4,574 trials that paired a line insert with a change by the person.
- **A section rewrite was refused for a change somewhere else.** The comparison was of the whole file. `replace_section` and a section `delete` from the thread that read the note were refused in all 8,884 such trials, including those where the person had typed in another section.
- **A call with no read on record was held to nothing.** Only a chat thread that has read the file has a record. Another app over MCP, a routine's queued edit and a thread's first edit after a restart had none, so their section edits were written over what the person had typed in that section. Such a caller lost the person's text in 1,432 of the 27,023 trials.

## Decision

- **The record keeps the text.** [`seenRevs.ts`](source:src/lib/ai/tools/seenRevs.ts) keeps the whole file as the thread last saw it, beside its `rev`. A read of one section, a line range or the outline records the whole file, as before. The texts are bounded per file and in total (`MAX_FILE_CHARS`, `MAX_KEPT_CHARS`). A text past a bound is dropped, its `rev` stays, and the file is then compared whole, as 0044 did.
- **A whole-section op is compared by its section.** When the file has changed since the thread last saw it, `replace_section` and a section `delete` resolve their heading in both texts with the resolver the op itself uses (`sectionCut` in [`textEdits.ts`](source:src/lib/ai/textEdits.ts)). The op lands when the heading names one section in each text and the lines from the heading to the end of what the op takes out are the same in both, leaving aside the blank lines that end them. It is refused when those lines differ, or when the heading names no section or several in either text. A rewrite that keeps subsections is compared without them, so typing in a subsection it leaves alone does not block it.
- **A line number follows its line.** `at_line` is the only field that names a place by number. When the file has changed, `lineThroughChange` maps the line from the text the thread saw to the file through a line diff, the way the note editor's `lineAfterChange` puts the cursor back after a reload. A line the diff keeps gives the place, and the insert goes above it. A line that was changed or removed gives none, and the call is refused with a message to read again. In a list of ops the text the thread saw goes through the same ops, so a later line number counts the lines the earlier ops added.
- **No read on record refuses the calls that depend on one.** Without `expected_rev` and without a record, a whole-file write, a whole-section op and an `at_line` insert are refused on a file that has text. The refusal says to read the part first. For a call outside a thread it also says to pass the `rev` that read returns. The ops that quote their text or add at a heading apply as before.
- **The record follows the thread's own edits and nothing else.** After an edit is written, the record becomes the text the model had seen with that edit applied. If the file was what the model had seen, that is the file. If the user had typed elsewhere, the record leaves that typing out, so a later rewrite of that part is compared with what the model saw and refused. An edit made with nothing on record leaves no record.
- **The approval card previews for the thread.** `approvalDiff` and `approvalSummary` receive the call's thread, as `preflight` does, so the card shows a moved line insert where the handler will write it. The handler plans again when the user confirms, against the file as it is at that moment.
- **A routine vets an edit when it queues it.** A routine's write waits for the user and then runs outside any thread. The run calls the tool's `preflight` before it queues the call, so an edit that would be refused goes back to the routine's model while it can read the note and retry with `expected_rev`.

A stale `expected_rev` still refuses every op, and heading matching is unchanged.

## Alternatives considered

None of these was built, so their costs are analysis.

- **Keep a hash per section instead of the text.** It would settle the section comparison in less memory. A line number can't be followed without the lines, and resolving the heading the way the op does needs the outline of what was seen.
- **Record reads made over MCP under one key.** The MCP server hands the renderer a call's id, name and arguments, with nothing that tells one connected app or session from another. A shared record would let a read by one app vouch for a stale edit by another. Those callers pass `expected_rev`.
- **Move an insert to the line that replaced a changed one.** When the user edits a line in place, the diff shows one line out and one line in at the same spot, and the insert could go above the replacement. The model chose the place by a line it read, and that line says something else, so the call is refused and the model reads again.
- **Take the file after any edit by the thread as seen,** which is what 0044 did. An edit's result shows the model its own hunks and not the rest of the file. Once a section rewrite can land beside typing the model has not seen, the next rewrite could take that typing out.

## Consequences

- From a thread that read the note, a section rewrite or delete lands when the user typed elsewhere, and a line insert lands above the line it named. On the simulation's 27,023 trials, edits that landed as intended went from 61.7% to 86.6%, edits written in the wrong place from 825 to 3, and refusals from 35.3% to 13.4%. No text of the person's was lost before or after.
- A caller with no read on record is refused where it used to write. In the same trials its `replace_section`, section `delete` and `at_line` calls are all refused, so edits that landed went from 92.4% to 47.8%, and trials that lost the person's text from 1,432 to none. The cost is one read, or one `expected_rev`, per edit of those kinds.
- A line insert is refused when the user edited or deleted the line it names. That is 369 of the 4,574 line inserts in the simulation, all of which were written before.
- The record means the file as it stood at the thread's last look. A model that read one section and rewrites another it never read is not caught while the file is unchanged.
- The `rev` an edit returns is the file's. A model that passes it back as `expected_rev` vouches for the whole file, typing it has not seen included. That path is the model's word, as in 0044.
- A call from another app over MCP reaches the approval card before the handler can refuse it, since the MCP bridge runs no `preflight`. The user can approve a call that then fails for want of `expected_rev`.
- A routine's queued edit that depends on a read and carries no `expected_rev` fails when the user approves it. One that carries it fails if the note changed after the routine read it.
- A heading the user renamed is not found, and can match another section whose title contains the query. Both are as in 0044. The three trials still written in the wrong place are of that kind.
- Kept texts cost memory up to the bound in `seenRevs.ts`, and they go when the app closes.

## Evidence

[`textEdits.ts`](source:src/lib/ai/textEdits.ts), [`seenRevs.ts`](source:src/lib/ai/tools/seenRevs.ts), [`noteTools.ts`](source:src/lib/ai/tools/builtin/noteTools.ts), [`projectFiles.ts`](source:src/lib/ai/tools/builtin/projectFiles.ts), [`runner.ts`](source:src/lib/ai/routines/runner.ts), and the simulation described above, run at v1.1.124 and again on this change.
