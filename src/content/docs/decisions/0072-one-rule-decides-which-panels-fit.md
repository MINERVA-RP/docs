---
title: "One rule decides which panels fit the window"
description: "The page keeps a readable width, and the sidebar, the tab rail, the assistant and the side pane give way in a fixed order. The widths a person set are never overwritten."
sidebar:
  label: "0072 One rule decides which panels fit the window"
decision:
  number: "0072"
  status: "accepted"
  date: "2026-12-31"
---

## Context

The sidebar, the tab rail, the assistant and the side pane were each drawn at the width a person had given them, whatever the size of the window. An assistant dragged wide on a large screen ran off the edge of a small one, with its close and send buttons. In a window 1100 pixels wide, a paper between the panels could be left with 43.

No panel could solve this alone, since each knew only its own width.

## Decision

- **One pure function fits the columns.** `fitWindow` in [`windowRoom.ts`](source:src/lib/windowRoom.ts) takes the window and the widths a person set, and returns the width to draw each column at. The store in [`stores/windowRoom.ts`](source:src/stores/windowRoom.ts) feeds it, and the layout reads the result.
- **The page keeps 480 pixels** for as long as anything else can give way.
- **The columns give way in one order.** The assistant and the side pane narrow to 400 pixels. The sidebar and the tab rail narrow to their minimum. The sidebar steps aside, then the tab rail, unless the tabs have no other place. The assistant and the side pane narrow to 280. Only then does the page get less.
- **A stored width is never overwritten.** Fitted widths are only drawn, so a larger window has everything back as it was.
- **A column that is asked for stays.** Opening the sidebar while it is aside keeps it, and the panels narrow around it.
- **Panels docked at the bottom follow the same idea with heights.** The page keeps 240 pixels.

## Alternatives considered

Neither of these was tried. They are the usual ways to do it, with the reason each doesn't fit.

- **Breakpoints on the width of the window.** The room for the page depends on which panels are open and how wide each is, so a breakpoint fits only one combination of them.
- **Each panel limited to a share of the window.** Two panels at half of the window each still leave nothing for the page.

## Consequences

- A new docked column has to be added to `fitWindow`, with its place in the order. One that is drawn at its own width takes it from the page.
- Code that asks whether the sidebar can be seen calls `sidebarShown`. The sidebar's own store only says whether it was closed.
- Inside a page the same question comes up again for the details of a paper or a note. It has a rule of its own in [`detailsPanel.ts`](source:src/components/knowledge/paperDetails/detailsPanel.ts), which goes by the width of the page.
- The phone shell docks nothing and skips the rule.

## Evidence

[`windowRoom.ts`](source:src/lib/windowRoom.ts) and [`windowRoom.test.ts`](source:src/lib/windowRoom.test.ts), [`stores/windowRoom.ts`](source:src/stores/windowRoom.ts) and its test, and [`detailsPanel.ts`](source:src/components/knowledge/paperDetails/detailsPanel.ts). Commits `42c33384`, `b9f67655`, `62822a34`, `589a84cd` and `e5593a31`.
