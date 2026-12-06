---
title: "A split is a tab, and spaces are saved splits"
description: "Side by side became something a tab turns into, built on temporary spaces and kept across restarts, with one table mapping tabs to panes. The side pane holds any page."
sidebar:
  label: "0035 A split is a tab, and spaces are saved splits"
decision:
  number: "0035"
  status: "accepted"
  date: "2026-11-15"
---

## Context

Several systems arranged the window, and none knew about the others. The tab strip showed one thing at a time, with pins and groups. Spaces did side by side, but only as `.space` documents you built first, out of widgets, which were a second set of types beside the tab kinds (a Notes widget and a note tab, a Pinned document widget and a paper tab). A temporary space was the quick side by side, behind a right-click menu, gone at restart and impossible to keep. The side pane held one space and nothing else. The assistant knew only the paper or code file in view, so with a note open beside a repository, "add this to my note" made a new note in its own folder.

The user asked for one way to put a repository and a note side by side, with the assistant beside them writing into the note.

## Decision

A split is a state a tab turns into, not a document you make first.

- **Splitting a tab** (Cmd/Ctrl+\, "Split with…", or dragging another tab onto a half of the window) replaces it, in its slot, group and pin, with a temporary space holding its own pane and the new one. Splitting a split or a saved space adds a pane beside the focused one.
- **Splits outlive a restart.** Their docs are kept per window beside the tab list. Closing the tab still discards one, "Save as space…" turns it into a `.space` file, and "Separate into tabs" undoes it.
- **One table maps tabs to panes and back** (`src/lib/views.ts`). Tab kinds with no widget render their tab body in a generic page widget, so anything that opens as a tab can be a pane.
- **The side pane holds any page**, not just a space, as a one-pane workspace built from the page's tab identity.
- **The assistant is told what's on screen.** That is the tab, or every pane of a split and which has focus, with the open note's path. It gets `open_in_split` to arrange the window.

Spaces stay as they are. A space is what a split becomes when you keep it.

## Alternatives considered

None of these was built, so their costs are analysis.

- **A new split-view tab type** beside spaces, as browsers do it. It would have meant a third layout system next to dockview and the strip. Temporary spaces already were a tab holding a dockview, so splits reuse them.
- **Merging the assistant panel into the side pane** as one dock. Left for later, because the panel's runtime is keyed by the universe and survives placement flips and the full-screen hand-off to its tab, and moving it into another container risks remounting it. The assistant can sit in a split as a pane (the Assistant widget) in the meantime.
- **Retiring tab groups.** Groups organise the strip and splits arrange the window. They don't compete, so groups stay as they are.

## Consequences

- Temporary spaces are no longer throwaway. A split survives a restart. A split without a saved doc (from before, or lost to a crash) is dropped on load.
- `LibraryTabBar`'s drag hands a note or canvas to dockview only over a space. Over anything else, any tab that can be a pane targets a half of the window.
- Widgets were renamed to match the tabs. Pinned document is **Document**, and AI Chat is **Assistant**.
- Separating a split gives a browser or terminal pane a fresh widget id, so its page reloads or its shell restarts.

## Evidence

[`src/lib/splits.ts`](source:src/lib/splits.ts), [`src/lib/views.ts`](source:src/lib/views.ts), [`src/lib/splitPersistence.ts`](source:src/lib/splitPersistence.ts), [`src/lib/ai/screenContext.ts`](source:src/lib/ai/screenContext.ts), [`src/stores/spacePanel.ts`](source:src/stores/spacePanel.ts).
