---
title: "Routines run in the app, and what they change waits for approval"
description: "Scheduled AI runs in the renderer of a running app, woken by a native clock thread, and an unattended model can read but only propose changes."
sidebar:
  label: "0026 Routines run in the app, and what they change waits for approval"
decision:
  number: "0026"
  status: "accepted"
  date: "2026-11-06"
---

## Context

People wanted the assistant to do things on a schedule, such as a weekly paper digest, without being asked each time. Two things made that hard.

The tools live in the renderer and depend on live app state, so they can't run headless ([0021](0021-local-mcp-server-with-approval.md) hit the same limit). And an unattended run reads text nobody has looked at, such as abstracts and web pages, with nobody present to notice if that text steers the model.

## Decision

**Routines run in the renderer of a running app.** A native thread watches the wall clock, wakes the renderer, and lifts WebKit's throttling of a hidden page for the length of a run. The window can be closed, and **Open Minerva at login** provides a running app. A computer that's asleep runs nothing. Missed runs collapse into one when it wakes, labeled late.

**An unattended model reads, and proposes.** Writes it asks for are intercepted and recorded. A person approves each one later on the Routines page. A short allow-list decides what can be proposed, and it excludes deleting. Steps in a routine with no AI run directly, because the person wrote them.

**A routine belongs to one computer**, recorded in its file, so a universe synced to two doesn't run it twice.

## Alternatives considered

None of these were built, so their costs are analysis.

- **A background service that runs without the app.** This would need every tool rewritten outside the renderer, or a second copy of the tools.
- **OS schedulers such as launchd.** They'd start the app at the right time, but a run still needs the renderer, so the app would be opening windows or holding a hidden one anyway. They also differ on each platform.
- **Letting routines write directly, with an undo.** Simpler to use, but a page that steers the model would act before anyone looked, and some writes have no clean undo.

## Consequences

- The app has to be running, and nothing runs while the computer sleeps.
- A run can start up to about 15 seconds after its time, which is how often the native thread checks.
- Keeping the renderer alive while hidden relies on private WebKit preferences on macOS, and on Linux nothing lifts throttling.
- Results wait for a person, so a routine's value comes partly from how quickly someone reviews what it suggests.
- Tools from outside MCP servers are never offered to a routine, since their effects can't be known.

## Evidence

[`RoutineScheduler.tsx`](source:src/components/routines/RoutineScheduler.tsx), [`routines.rs`](source:src-tauri/src/commands/routines.rs), [`routines/runner.ts`](source:src/lib/ai/routines/runner.ts), [`routines/schedule.ts`](source:src/lib/ai/routines/schedule.ts).
