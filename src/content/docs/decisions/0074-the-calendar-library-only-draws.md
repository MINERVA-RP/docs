---
title: "The calendar library only draws the calendar"
description: "Schedule-X lays out and draws the calendar. When events happen, and every change made by dragging or from the keyboard, is the app's own code."
sidebar:
  label: "0074 The calendar library only draws the calendar"
decision:
  number: "0074"
  status: "accepted"
  date: "2026-12-31"
---

## Context

The calendar page is drawn by Schedule-X, which has plugins for repeating events, for dragging and for resizing. The app used them. They took an occurrence of a repeating event for the first of its series, an event could be pulled only at its end, a drag couldn't be canceled, and an event that ran past midnight was drawn as a whole day.

The Dashboard, Upcoming, search, the reminders and the assistant also need to know when an event happens. A plugin of the calendar page can't tell them, so the app had its own code for that, and the two could give different answers.

## Decision

- **Schedule-X lays out and draws, and does nothing else.** [`calendarSx.ts`](source:src/lib/calendarSx.ts) hands it single entries, each with its own dates. It is never given a rule for repeating.
- **One module knows when events happen.** [`calendarRecurrence.ts`](source:src/lib/calendarRecurrence.ts) works it out for the page, the agenda, Upcoming, the phone's Home, search, the reminders and the assistant, so no two of them can disagree about a date.
- **A series is a standard `RRULE`,** expanded by rrule.js in wall-clock time. An occurrence gets its instant only at the end, so daylight saving moves the instant and never the hour or the day.
- **Dragging is the app's own.** [`useGridDrag.ts`](source:src/components/calendar/useGridDrag.ts) makes, moves and pulls entries, and [`gridMoves.ts`](source:src/components/calendar/gridMoves.ts) works out the new times without touching the page. The keyboard uses the same functions.
- **One of a series can change by itself.** Editing a single occurrence takes it out of the series and makes it an event. Changing how a later one repeats ends the series before it and starts another.

## Alternatives considered

- **Schedule-X's plugins, with corrections on top.** The app had this. After each drag it had to work out from what the plugin reported which occurrence was meant, and everything outside the calendar page still needed its own answer.
- **Another calendar library.** It would replace the drawing, which works, and bring its own idea of repeating events. This is reasoning from the code and wasn't tried.

## Consequences

- Moving to another calendar library, or to drawing the grid ourselves, touches the drawing alone.
- The drag code relies on where Schedule-X puts its days and hours on the page, in [`gridMarks.ts`](source:src/components/calendar/gridMarks.ts). An upgrade has to be checked against it.
- Anything new that asks when an event happens has to ask `calendarRecurrence.ts`, not expand a rule itself. A rule without an end must never be expanded in full.

## Evidence

[`calendarRecurrence.ts`](source:src/lib/calendarRecurrence.ts), [`calendarSx.ts`](source:src/lib/calendarSx.ts), [`gridMoves.ts`](source:src/components/calendar/gridMoves.ts), [`useCalendarChanges.ts`](source:src/components/calendar/useCalendarChanges.ts), and the tests beside them. Commits `b299f8b2`, `9698d30c`, `acec1c26`, `245165fd` and `423d0cad`.
