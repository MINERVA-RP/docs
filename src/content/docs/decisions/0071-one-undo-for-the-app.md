---
title: "One undo for the app, behind the question before a deletion"
description: "Changes made outside an editor are undone through one list, from a message or with Cmd or Ctrl+Z. Deleting something a person made still asks first."
sidebar:
  label: "0071 One undo for the app, behind the question before a deletion"
decision:
  number: "0071"
  status: "accepted"
  date: "2026-12-31"
---

## Context

Text editors and canvases have an undo of their own. Outside them, a drag to the wrong folder, a paper taken off a list or a deleted column couldn't be taken back. Some deletions asked first and others didn't, and a question doesn't help once it has been answered by habit.

Files went straight to the system's trash. A phone has none, and on a computer the trash returns a file without its tabs, its connections or its place in the tree.

## Decision

- **Every such change goes through `offerUndo`** in [`undo.ts`](source:src/lib/undo.ts). It shows a message with an Undo button, and Cmd or Ctrl+Z does the same ([`useUndoKey.ts`](source:src/components/shortcuts/useUndoKey.ts)).
- **The key takes back the last thing done,** and pressed again the one before it. A change that can't be undone is reported with `noteChange`, so the key doesn't reach past it to an earlier deletion.
- **An undo restores against how things are.** It reads the stores and files again and merges, so what changed in between stays, here or on another device. It follows items that were renamed or moved.
- **A step lasts ten minutes.** Each window has its own steps, at most 50, and they end when the universe is closed. There is no redo.
- **Deleted files are set aside first.** [`setAside.ts`](source:src/lib/setAside.ts) moves them to `.research-platform/undo/` in the universe and passes them on to the trash once they can't be put back. Moving a file back returns the same file, whatever its size, on a phone too.
- **Deleting something a person made still asks,** with `confirmAction`. That covers notes, folders, files, documents, boards, lists, columns with cards, a board's tags and saved views. The question also names commands still running in a terminal and a document being compiled.
- **Small and plain changes don't ask.** Taking something off something else goes at once. So does deleting a single card, an event, a chat, and a highlight or a note on the page it is on. From a list of highlights, where the page isn't there to show what goes, deleting asks.

## Alternatives considered

- **Undo in place of the question.** Notes, boards, lists and files worked this way for a while during development. A message is easy to miss, and an undo that ends after ten minutes is no protection against a deletion nobody noticed. The question came back in front of the undo.
- **The question alone.** It doesn't cover moves and drags, and it can't help with a deletion that was meant and then regretted.
- **Straight to the system's trash.** It isn't there on phones, and putting a file back from it doesn't bring back what the app kept about it.

## Consequences

- A new action that deletes, removes or moves something has to call `offerUndo`, or `noteChange` if it can't be undone. One that does neither lets Cmd or Ctrl+Z undo the step before it.
- An `undo` can't depend on the component that offered it, since the page may be closed when it runs.
- A deleted file takes up space in the universe until it moves on to the trash. The file tree, the file watcher and the universe's git skip the folder it waits in.
- Undoing on one device doesn't undo on another. The restored item reaches it with the next sync, like any other change.

## Evidence

[`undo.ts`](source:src/lib/undo.ts), [`setAside.ts`](source:src/lib/setAside.ts), [`useUndoKey.ts`](source:src/components/shortcuts/useUndoKey.ts), [`treeActions.ts`](source:src/components/notes/treeActions.ts), and the tests beside them. Commits `3a21aed2`, `157b1e9e`, `df9f2b2d`, `ec0c98f5`, `71d779cc` and `b15f75f2` for the undo, and `9293f083` and `6b083cc0` for the question.
