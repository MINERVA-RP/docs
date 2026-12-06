---
title: "The assistant saves a new note in the user's folders, and asks which when they haven't said"
description: "write_note takes a path anywhere in the notes folder instead of only notes/AI/Research/. With no place named it asks, offering its own folder as one choice, and it leaves a note the user already has to edit_note."
sidebar:
  label: "0053 The assistant saves a new note in the user's folders, and asks which when they haven't said"
decision:
  number: "0053"
  status: "accepted"
  date: "2026-11-24"
---

## Context

People asked the assistant to make notes and found every one in `notes/AI/Research/`, whatever folder they had in mind. Two things kept them there:

- **The tool for new notes couldn't reach anywhere else.** `write_note` resolved its path under `notes/AI/Research/` with `resolveUnder`, and its description called that folder "the assistant's own research folder". A folder the model named was made inside it.
- **The tool that could was described for something else.** `edit_note` creates a note anywhere in the notes folder, but its description is about changing a note the user has. Asked for new notes, the model chose the tool named for them.

The model also can't see the folder tree. It finds a folder only by name, with `search_sidebar`, so it can't pick a good place on its own.

## Decision

- **`write_note` takes a path relative to the notes folder,** the form the other note tools use. `resolveUnder` keeps the path inside the notes folder and its sanitiser drops leading dots, so a note can't reach a `.git` folder. An absolute path inside the folder and a leading `notes/` are taken, as `edit_note` takes them. The app's own documents (`.space`, `.kanban`, `.excalidraw`, `.graph`) are refused, with the pattern `edit_file` already used, moved to [`notePaths.ts`](source:src/lib/ai/tools/builtin/notePaths.ts).
- **The note goes where the user says.** The description tells the model to find a folder the user names with `search_sidebar`. When they haven't said and the conversation doesn't settle it, the model asks with `ask_user` ([0050](0050-the-assistant-asks-through-a-tool.md)), its pick first, which is a folder that fits, or `AI/Research`. Where there's nobody to ask, the note goes in `AI/Research`.
- **A note the user already has stays `edit_note`'s.** Outside `AI/Research`, `write_note` refuses an existing note unless its thread wrote or read the note as it is now (`revSeen` in [`seenRevs.ts`](source:src/lib/ai/tools/seenRevs.ts)). The model can add to a note it made earlier in the conversation, but it can't replace a note it hasn't seen. A `preflight` runs the same check, so the user isn't asked to approve a call that would fail.
- **An editor showing the note reloads,** as it does after `edit_note`. The handler flushes the editor first and calls `afterExternalWrite` and `announceNoteWrite` after writing.
- **Plans keep their own folder.** A plan's `write_note` steps still write inside `notes/AI/Research/<plan>/`.

## Alternatives considered

- **Steering new notes to `edit_note`.** It already writes anywhere, but that leaves two tools for making a note and asks the model to pick the one whose name says the opposite. The model kept choosing `write_note`.
- **Letting the model pick a folder without asking.** It can't see the tree, so it would guess from names. In Ultraresearch a new note is written without an approval card, so a wrong guess would land where nobody looked.
- **A `folder` argument beside the old path.** Old calls would keep working, but the note tools would take paths in two forms, and the model already mixes up forms it has been shown.

## Consequences

- A request for notes that doesn't name a place asks one question first, unless it was already answered in the conversation.
- In a conversation from before this change, a `write_note` path meant relative to `AI/Research` now lands at the top of the notes folder.
- Another app calling `write_note` over MCP has no thread, so outside `AI/Research` it can only create notes. To change a note, it uses `edit_note`.

## Evidence

[`writeNote.ts`](source:src/lib/ai/tools/builtin/writeNote.ts), [`notePaths.ts`](source:src/lib/ai/tools/builtin/notePaths.ts), [`noteTools.ts`](source:src/lib/ai/tools/builtin/noteTools.ts), [`projectFiles.ts`](source:src/lib/ai/tools/builtin/projectFiles.ts), [`writeTargets.ts`](source:src/lib/ultra/writeTargets.ts), [`adapter.ts`](source:src/lib/ai/adapter.ts).
