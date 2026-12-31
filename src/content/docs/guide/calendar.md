---
title: "Calendar"
description: "Deadlines, meetings, writing blocks and due tasks in one calendar per universe, with repeats, reminders, countdowns and .ics import and export."
---

The calendar holds your deadlines, meetings and writing blocks next to the work they're for. Each universe has one calendar. It also shows the tasks on your [boards](task-boards.md) that have a due date, and events can link to documents, notes and boards.

<Screen id="calendar" alt="A week in the calendar with writing blocks, meetings, office hours, a seminar and an experiment run" />

## Open it

Click the calendar icon in the icon rail. Point at the icon without clicking to see what's coming up, with events and due tasks grouped by day and overdue tasks first. Click an event there to open it in the calendar, a task to open its card, or **+** to add an event.

On a phone, tap **Calendar** in the **Up next** card on **Home**, or tap **You**, then **Calendar**. **Up next** shows the next few events and tasks of the week, and tapping one opens it. The card is hidden when the week is clear. The calendar opens on the month's agenda, with a day view beside it.

**Calendar** in the Dashboard's Agenda block goes to the same place.

## Move around

The calendar opens on the week, scrolled to the hour before the present time. The switcher at the top offers **Month**, **Week** and **Day**, with arrows and **Today** to change the date. Click the month name to pick a date. The calendar keeps the view, date and hour you left until you quit Minerva.

In **Week** and **Day**, pinch or hold Cmd/Ctrl and scroll to zoom the hours in and out.

**Settings → Calendar** sets the **Start of week** (Monday, Saturday or Sunday) and the **Visible hours** of the week and day grids. When an event or a task falls outside the visible hours, the grid shows more hours so that you can see it.

With the calendar focused, these keys work:

| Key | What it does |
|---|---|
| T | Go to today |
| M, W, D | Show the month, week or day |
| Page Up, Page Down | Go back or forward by a month, week or day |
| N | Add an event |
| Arrow keys, Home, End | Move over the grid |
| Shift with an arrow key | Select a stretch of time, and Enter makes it an event |
| Enter | Open the selected item |
| Option/Alt with an arrow key | Move the selected event or task |
| Option/Alt+Shift with an arrow key | Change when the selected event ends |
| Space | Mark the selected task as done |
| Delete | Delete the selected event, after asking |

## Add an event

- Click **New event**. It starts at the next hour.
- Drag over an empty stretch of the **Week** or **Day** grid to draw an event of that length, or across days in **Month** or in the all-day row for one that lasts several days.
- Double-click a time in **Week** or **Day**, or a day in **Month**. A double-click on a day or in the all-day row makes an all-day event.
- Drag a document, a note or another item onto an empty time. The event is named after it and linked to it. A passage from a document gives the event its name, and goes into the description with its source.
- On a phone, tap the button at the bottom right.

The editor has the title, **When** with an **All day** switch, **Color**, **Location** and **Description**, and the fields described below. **Cancel** discards what you typed, and closing the editor any other way saves it, as **Save** does. An event with no title is saved as Untitled. When you change the start, the end moves along with it, so the event keeps its length.

## Change an event

Click an event to edit it. Drag it to move it, or drag either end to change its length. Dragging between the hours and the all-day row changes it from one kind to the other. While you drag, Page Up and Page Down go to another week, and Esc puts the event back.

Right-click for **Edit…**, **Duplicate** and the delete options.

When you change, move or link one occurrence of a repeating event, Minerva asks whether to change **This event** or **All events**. **This event** turns that occurrence into an event of its own and leaves the rest of the series where it was. **All events** changes every occurrence in the same way. If you change how a later occurrence repeats, the new rule applies from that occurrence on.

## Delete an event

Right-click an event and choose **Delete…**, press the Delete key, or use **Delete** in the editor. Minerva asks first, and the message that follows has **Undo**. Undo also takes back adding, moving, duplicating or importing events.

For a repeating event, the editor and the Delete key ask whether to delete **This event** or **All events**. The right-click menu has **Delete this occurrence…** and **Delete series…**, which ask about just that.

## Repeat an event

**Repeat** offers **Does not repeat**, **Daily**, **Weekly**, **Monthly** and **Yearly**, with an "every" count, such as every 2 weeks.

An imported event can have a rule these controls can't express, such as particular weekdays. It shows as a read-only sentence with a **Clear** button, and the rule is kept unless you clear it.

## Set reminders

Under **Reminders**, add any of **At time of event**, **5 min before**, **10 min before**, **30 min before**, **1 hour before**, **2 hours before** or **1 day before**. An event can have several.

**Settings → Calendar** has the **Event reminders** switch for all reminders, and two defaults for events you create, **Default duration** and **Default reminders**. Changing a default doesn't affect existing events.

:::note[Desktop and mobile differ]
**On desktop**, reminders fire while Minerva is open. Ones that came due while it was closed fire when you return, marked "Missed", up to five at a time.

**On iOS and Android**, Minerva hands reminders to the system, so they fire with the app closed. It schedules up to 50, covering the next 60 days, and refreshes them when the calendar changes. The phone asks whether Minerva may send notifications the first time there's a reminder to schedule, not when the app opens.

**On Android 12 and later**, a reminder fires at its exact minute only if Minerva may set exact alarms. Android 13 and later start new installs without that, so the system may hold reminders back by a few minutes to save battery. **Settings → Calendar → Exact reminder times** says which applies and opens the system's **Alarms & reminders** page. Reminders already scheduled switch to exact the next time they're refreshed, which is when the calendar changes or Minerva next starts.
:::

## Prepare for an event

Turn on **Ask AI to prepare** in the event editor and choose how long before. A [routine](routines.md) then runs before each occurrence with the event's details, and saves what it finds as a note. Renaming the event renames the routine too, unless you gave the routine a name of its own. It needs a model set up and Minerva running on a desktop computer.

## See due tasks and routines

Tasks with a due date appear on the grid in gray, with a check box. Tick a task there to mark it as done, drag it to change its due date, or click it to open its card. If its board is open beside the calendar, the card opens there, and you can drag other cards from the board onto a day or a time to give them that due date.

Scheduled [routines](routines.md) appear too, but can't be changed here. Clicking one opens the Routines page.

## Count down to a deadline

Tick **Show a countdown to this event on the Dashboard**. The event stays in the Dashboard's **Agenda** block however far off it is, with the time left, and the next one within two weeks appears in the Dashboard's briefing. A repeating event counts down to its next occurrence.

## Link an event to your work

Under **Linked items** in the editor, click **Link** and search for a document, note, canvas, space, board, graph or list, or paste a web address. You can also drag an item onto an event on the grid. Click a link in the editor to open it.

**New note** makes a note named after the event and its date, links it to the event and opens it. It goes in the folder where you made the last one, so meeting notes stay together.

## Import and export

**Import events…** in the **⋯** menu reads an `.ics` file, such as a conference schedule or an export from another calendar app. **Export events…** writes every event to one `.ics` file. On iOS and Android it opens the share sheet, where **Save to Files** or another app takes the file.

- Import keeps the title, times, description, location, repeat rule, skipped occurrences and reminders. An occurrence that was changed on its own arrives as an event of its own.
- Importing the same file twice adds nothing, because events are matched by their ID in the file. Canceled events and events with no start date are skipped, and Minerva tells you how many.
- Export leaves out colors, links and countdowns, because the format doesn't carry them.

:::note[Not in the compact layout]
The **⋯** menu, with **Import events…** and **Export events…**, isn't shown in the compact layout used on phones and narrow windows.
:::

## Time zones

Event times have no time zone. They mean the same clock time wherever you are, so a 09:00 meeting still shows as 09:00 after you fly somewhere else. Times imported with a zone are converted once, on import, to your device's zone. If a repeating event was made in a zone that changes its clocks on other dates than yours, some of its occurrences can be an hour off.

Times are shown on a 12-hour or 24-hour clock, following your computer's region.

## Where it's stored

Events are in one JSON file, `.calendar`, at the root of your universe, so they sync with the rest of it. Minerva re-reads the file when its window regains focus, which picks up changes pulled from another device.

The settings under **Settings → Calendar** are preferences on each device, the same in every universe.

## Related

- [Dashboard](dashboard.md)
- [Boards](task-boards.md)
- [Sync and sharing](sync-and-sharing.md)
- [Platforms](platforms.md)
