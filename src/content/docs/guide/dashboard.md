---
title: "Dashboard"
description: "The home page of a universe, showing what's coming up, what you were working on and what to read next, and how to rearrange it."
---

The Dashboard is the home page of a universe, the folder that holds your library. It shows what's coming up, what you were working on and what to read next, with one box to search or ask from.

<Screen id="dashboard" alt="The Dashboard, with a greeting and search box above the at-a-glance figures, reading lists in the wide column, and the agenda and knowledge graph in the narrow one" />

## Open it

- Click the house icon in the icon rail, the column of buttons on the far left.
- Choose **Go → Dashboard**. On Windows and Linux, the menus are under the **Menu** button in the title bar.
- On a phone, the **Home** tab takes the Dashboard's place, as a feed of papers to read next, and the at-a-glance figures are under **You**. See [On a phone or tablet](workspace.md#on-a-phone-or-tablet).

A window opened with **File → New Window** starts here.

## Search or ask

Type in the box at the top and a list opens under it:

- **Search everything for "…"** runs the full library search. This is what Enter does by default.
- `Ask the assistant: "…"` sends your text as the first message of a fresh conversation with the [AI assistant](research-assistant.md). Cmd/Ctrl+Enter picks this from anywhere in the list.
- **Jump to** lists the best live matches across the universe, such as documents, notes, folders, boards, tasks, events, lists and chats. Matches inside note bodies appear a moment after you stop typing.

The arrow keys move through the list. Esc clears the box, and a second Esc leaves it.

## What's on the page

The top of the page holds three blocks that stay in place:

- **Greeting** shows the date, a greeting and a one-line briefing. The briefing names your next countdown event if it's within two weeks, and says how many documents wait in your reading queue. **Ultraresearch** beside **Customize** starts a hands-free [voice conversation](ultraresearch.md) with the assistant.
- **Search & ask** is the box described above.
- **At a glance** shows **Library** size, **Documents opened** and **Notes written** over the last 7 days against the 7 before, and your **Daily streak**, each with a small trend. Clicking the **Library** figure opens your library. **Notes written** counts notes and canvases you created, not edits. A day counts toward the streak if you opened a document, added one, or created a note or canvas.

By default, the wide main column holds your work and your reading:

- **Continue** shows the document, note, canvas or other item you worked on last, with a button to open it, and the few before it. Documents and notes also have a button to preview them.
- **Discover** shows papers from outside your library, a few at a time. **For you** is worked out on your device from the references your documents cite, and each paper says how many of your documents cite it. Click that count to list them. **Trending** is the most upvoted on Hugging Face this week, **Rising** is the most-cited recent papers in your top topics from OpenAlex, and **New** is the newest arXiv preprints in your categories. Those three need a network connection. **Open** goes to the full Discover page on the same feed, and rows can be previewed or imported in place.
- **From your highlights.** See [Review old highlights](#review-old-highlights).
- **Reading queue** holds the documents you [marked](library-and-import.md#keep-track-of-what-youve-read) **Unread** or **Reading**, and those you imported on this device and never marked. It shows the newest of them and how many are waiting in all. A document leaves the queue when it's marked as read, not when you open it, and **Mark as read** on its row does that. Hidden while nothing is waiting.
- **Recently imported** lists your newest additions, including those imported on your other devices. A row marked **no metadata** kept a placeholder title because its lookup didn't finish. **Fix metadata** retries those rows.

The narrow side column holds context:

- **Agenda** lists the next seven days of your [calendar](calendar.md), both the events and the [tasks](task-boards.md) that are due. Overdue tasks come first. Events you set a [countdown](calendar.md#count-down-to-a-deadline) for are listed however far off they are, with the time left ticking. Clicking an event opens it in the calendar, and clicking a task opens its card on the board. Hidden while there's nothing to list.
- **OpenReview** lists your [OpenReview](openreview.md) submissions under review, and any with news since you last looked, such as a decision. Each row shows the venue and submission number, how many reviews are in, each reviewer's rating and how many replies are new. Click a row to open its discussion, or **All submissions** for the full list. Shown only while you're signed in to OpenReview and a submission is in play. The ratings come from Minerva's own checks of your submissions, so they fill in after the first check or once you've opened the OpenReview page.
- **Network graph** is a live preview of your [graph](knowledge-graph.md). Colors are topic clusters and sizes show how connected a node is. Click a node to open it in the full graph, or use **Open graph**.
- **Activity** is a heatmap of reading, imports and notes, with your active days, longest streak and busiest day. Hover a day for its breakdown. It shows up to a year, or as many weeks as fit the column.
- **Devices** shows your other devices, such as `3 devices · all in sync`, each with whether it's online and in sync with this one. **Manage** opens **Settings → Devices**. Hidden until you turn on [device awareness](sync-and-sharing.md#your-devices) and another device reports.
- **Most visited** lists documents, notes, canvases, boards, graphs, spaces, projects and repositories ranked by times opened. Hidden until you've opened something.

In the lists, a click on a document or a note previews it in a drawer, a double-click opens it, and Cmd/Ctrl-click opens it in a tab that stays. Right-clicking gives its menu. You can drag a document onto a list or a folder in the sidebar.

## Review old highlights

**From your highlights** brings back passages you highlighted in documents you haven't opened in a while. It prefers documents untouched for at least two weeks, then five days, then any document with highlights, so a young library still gets something. Highlights you made on another device count too.

It picks a few passages per day and keeps them until the next day. Nothing rotates on its own. The arrows step through today's passages. Each one shows your comment if you wrote one, the document's title and page, and when you last read it.

- **Quiz me** starts a conversation in which the assistant reads the document, asks one question at a time and grades your answers against the text.
- **Open passage** opens the document at the passage and marks it there.
- **All highlights** opens the [Highlights](highlights.md) page, which has the highlights of every document.

## Rearrange it

Click **Customize** at the top right. The page zooms out with an editor beside it, and on a phone the editor fills the screen. Every change applies as you make it, and pointing at a block in the editor highlights it on the page. **Done** or Esc closes the editor.

- **Start from** one of the presets (**Everything**, **Reading**, **Insights** and **Minimal**).
- **Arrange** by dragging a block to reorder it or move it between **Main column** and **Side column**. The eye icon hides it, and a hidden block keeps its slot. Blocks at the **Top of page** can be switched off but not moved.
- From the keyboard, focus a block, then press Option/Alt with the arrow keys to move it, or Space to show or hide it.
- **Reset to default** restores every block in the standard arrangement.

The same editor is at **Settings → Dashboard**, with a longer description of each block.

The **Minerva Zero to Hero** setup checklist sits at the bottom of the page. Close it with its X, or use the switch in the editor. Turning it off also removes its sidebar entry.

## Folder dashboards

Every folder in the sidebar has a page of its own, with a search box and an overview of the folders, documents, notes, canvases, boards, graphs, spaces, projects and repositories inside it. Only the kinds it holds are shown. Click a folder to open it. On a touch screen, the first tap expands the folder and a second tap opens its page.

Files dropped on the page go into your library and into the folder. See [Add files](library-and-import.md#add-files).

## Where it's stored

The layout and hidden blocks are a preference on this device, the same in every universe. Your opened documents, open counts and most of the activity history also stay on this device. They aren't part of your universe's files, so they don't sync. Imports are the exception, on the heatmap and in **Recently imported**, because they're dated from each document's own files.

:::note[Compact layout]
The compact layout, used on phones and narrow windows, hides the greeting and briefing to save space and shows only the date.
:::

## Related

- [Calendar](calendar.md)
- [Library and import](library-and-import.md)
- [Reader](reader.md)
- [Knowledge graph](knowledge-graph.md)
- [AI assistant](research-assistant.md)
- [Workspace and spaces](workspace.md)
