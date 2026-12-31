---
title: "Routines"
description: "Have Minerva do something on its own, on a schedule, before a calendar event or when a document arrives, with anything it wants to change waiting for your approval."
---

A routine is something Minerva does on its own, such as a paper digest every Monday, an agenda before you start work, or the same task added to a board each week. It has something to do, a moment to do it, and a note for the result.

:::note[Desktop only]
Routines run on macOS, Windows and Linux. On a phone you see their results, because they're ordinary notes that [sync](sync-and-sharing.md) with your universe.
:::

## Open it

Routines are part of the [AI assistant](research-assistant.md). Click **Routines** in the toolbar above the assistant's input, or type `/` there and choose **Routines**. The button, and the assistant's brain icon in the icon rail, are marked when a suggestion is waiting for you.

## Create a routine

- **From a template.** Click one on the Routines page, then fill in what's specific to you, such as your topic. **New routine** starts from an empty one.
- **By asking.** Tell the [AI assistant](research-assistant.md) what you want, such as "every Monday, find new papers on attention". It shows a **Set up a routine** card to change and approve. Typing `/` and choosing **Schedule** starts the request for you.
- **From a chat.** Click **Repeat this…** under a reply or a finished research plan.
- **From an event.** Open an event in the [calendar](calendar.md) and turn on **Ask AI to prepare**.

## Choose when it runs

- **On a schedule.** It runs once, or every hour, day, weekday, week or month, at the time you pick. Times stay on the clock when you travel or the clocks change, so 9:00 stays 9:00.
- **Before a calendar event.** It runs a set number of minutes before each occurrence. If the event has already started by the time the routine could run, the run is skipped and says why.
- **When a document is added.** You can limit it to documents with a tag you name. Documents that arrive in a batch cause one run, and the routine won't run again for ten minutes, so a large sync can't start it over and over.
- **Only when I run it.** It runs only when you click **Run now**.

## Use it with or without AI

A routine with AI follows the instructions under **What should it do?**, on the model and personality you pick, or your default ones.

Two templates use no AI at all and spend nothing. **Saved search alert** only tells you when a search turns up something new, and **Recurring task** adds a task to the [board](task-boards.md) you choose under **Board**. The routine follows that board when you rename or move it. If the board is gone, the run reports an error and adds nothing.

## What it can change

A routine with AI can read your library, notes, calendar and tasks, and search the web. It can't change anything by itself, because some of what it reads comes from outside and could try to tell it what to do.

What it wants to add or change goes under **Waiting for your approval** on the Routines page, and nothing happens until you approve it. You can read and edit the details first. It can't suggest deleting anything.

A routine with no AI runs its steps directly, because you wrote them yourself. Tools from [outside servers](research-assistant.md#connect-outside-tools) are never offered to a routine.

## Limit what it spends

**Effort** starts at **Low**, since nobody is watching. **Spend limit per run (tokens)** and **Spend limit per month (tokens)** cap what a routine uses. A run that reaches its limit stops and saves what it has, and is marked **Stopped at its spend limit**. Providers that don't report usage count against the limits through an estimate.

## When it actually runs

Routines need Minerva to be running, but not its window. Closing the window leaves Minerva running in the background. Turn on **Open Minerva at login** on the Routines page to have it start hidden when you log in.

A run starts within about 15 seconds of its time. A computer that's asleep runs nothing, so when it wakes, anything missed runs once and is labeled as late. A routine that missed three days does one run, not three.

## See the results

Each run saves a note, sends a notification, and appears on the routine's row. From there you can open the result, or start a chat about it. A saved search that found nothing new reports **Nothing new** and saves no note.

## Delete a routine

Deleting a routine asks first. Its settings and the notes it saved go with it, and the message that follows has **Undo**, to bring all of it back. A run in progress stops. To stop a routine and keep its notes, use **Pause** on its row instead.

## Use more than one computer

A routine belongs to the computer that created it, so a universe synced to two computers doesn't run it twice. The other computer shows that it runs elsewhere, and **Run it here instead** moves it.

## Where it's stored

Each routine has a folder at `notes/AI/Routines/<name>/` inside your universe. It holds `routine.md` with the settings and instructions, which you can edit by hand, one note per run, and a hidden `.state.json` with the run history.

## Related

- [AI assistant](research-assistant.md) covers the chat, its tools and approval cards.
- [Models and privacy](models-and-privacy.md) covers what a run sends to your provider.
- [Calendar](calendar.md), where scheduled routines also appear on the grid.
- [AI subsystem](../architecture/ai.md#routines) explains how this works.
