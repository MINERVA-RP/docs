---
title: "Analytics only with consent, in a separate database"
description: "Telemetry events queue in their own SQLite file outside any library, and nothing is collected until the user opts in."
sidebar:
  label: "0007 Analytics only with consent, in a separate database"
decision:
  number: "0007"
  status: "accepted"
  date: "2026-05-10"
---

## Context

Usage events are batched to the project's site. The queue shipped on 2026-05-10 (`abf3b80b`) in its own SQLite file, with no consent gate. The comment in that version says the user "has agreed to telemetry up front."

`48f03f30` added an explicit choice on 2026-07-23. The commit is titled `tech-debt` and doesn't say what prompted the change.

## Decision

**Separate file.** Events go to `analytics.db` in the app's data directory, not to a universe's `index.db`. A project audit from 2026-06-07 (`ARCHITECTURE.md` at `1bd2c5ae`) gives the reason. Telemetry must survive even if no library is open. It also doesn't belong in a file that is per-library and disposable ([0003](0003-sidecars-canonical-sqlite-derived.md)), though that part is inference.

**Consent first.** [`analyticsConsent.ts`](source:src/lib/analyticsConsent.ts) holds three states, and only an explicit grant collects anything. "Never asked" counts as no, and nothing reaches even the local queue without a grant. Denying consent purges the queue immediately.

**Nothing personal.** [`analyticsEvents.ts`](source:src/lib/analyticsEvents.ts) sets the rules, which allow no free text, titles, queries, file paths or IDs derived from content. Only counts, durations, enums and booleans, with continuous values bucketed before they leave the device.

The queue never blocks the renderer and never surfaces failure. It is capped at a fixed number of rows, dropping the oldest, and flushes on a timer.

## Consequences

- Adding an event is a two-repository change. The site's events endpoint only stores props for event types it knows, so a new event's props are dropped until the site's schema has it.
- `emit` can't import the settings store without closing a module cycle, so the consent value is mirrored in a small leaf module and kept in step by the store.
- Data collected before 2026-07-23 was gathered under the earlier approach.

## Evidence

`abf3b80b`, `1bd2c5ae`, `48f03f30`, `d0ea528b`. [`analytics.rs`](source:src-tauri/src/commands/analytics.rs), [`analyticsEmit.ts`](source:src/lib/analyticsEmit.ts), [`analyticsConsent.ts`](source:src/lib/analyticsConsent.ts), [`analyticsEvents.ts`](source:src/lib/analyticsEvents.ts).
