---
title: "Boards"
description: "Kanban boards whose cards link to your documents and notes, with tags, attachments, filters and saved views."
---

A board is a Kanban board for a thesis, a paper or a project. Each card can link to the documents and notes it's about, so the board is also a way back into your work.

<Screen id="kanban" alt="A thesis board with Backlog, This week, In progress and Review columns of cards showing tags and linked documents" />

## Create a board

- In the sidebar tree, right-click a folder or empty space and choose **New → Board**.
- Right-click an empty part of the tab bar and choose **New board**. The board goes at the top level of the sidebar.
- Ask the [AI assistant](research-assistant.md) to start one.
- On a phone, tap the top bar's **+** and choose **New board**, or go to **Library → Boards** and tap **New board**. **Library → Boards** also lists every board you have.

A board starts with **To do**, **In progress** and **Done** columns.

## Work with columns

**Add column** puts a column at the end of the board. Drag a column by its header to move it, and click its title to rename it. The **⋯** button in the header has **Rename**, **Add card**, **Move left**, **Move right** and **Delete column**. Deleting a column that holds cards asks first, and it can be undone.

Drag the gap to the right of a column to resize it, and double-click the gap to reset the width.

On a phone, each column fills the screen. Swipe sideways to move between them. The dots under the board show which column you're on, and tapping a dot goes to that column.

## Work with cards

Click **+** at the top of a column or **Add card** at its foot, and type a title. Enter adds the card and keeps the field open for the next one, and Shift+Enter starts a new line. Clicking elsewhere adds what you typed, and Esc discards it.

Drag a card to move it, within a column or to another one. From the keyboard, the arrow keys go from card to card, Enter opens one, Option/Alt with an arrow key moves it, and Backspace deletes it, after asking.

Click a card to open its editor, which has:

- **Notes** is free text. A small mark on the card shows that it has some.
- **Due** is a date, with a time if you want one. The card shows a badge that turns amber as the date nears and red once it's overdue, and the card appears on the [calendar](calendar.md) until it's marked done. You can also drag a card onto a calendar that's open beside the board.
- **Column** moves the card to another column.
- **Color** paints the card's left edge. Click the current color again to clear it.
- **Tags**, described in [Tag cards](#tag-cards).
- **Linked items**, described in [Link a card to your work](#link-a-card-to-your-work).
- **Attachments**, described in [Attach files](#attach-files).

Edits save as you type. Enter in the title closes the editor.

Right-click a card for **Open…**, **Mark as done**, **Move to** and **Delete card…**. Deleting a card asks first, and the message that follows has **Undo**. Cmd/Ctrl+Z also takes back changes to cards, columns, tags and views. See [Undo a change](workspace.md#undo-a-change).

## Mark a card as done

Tick the circle on a card. If the board has a column named Done, or a word that means the same, such as Finished or Complete, the card also moves to the top of that column. The common words for it in other languages work too. Dragging a card into that column ticks it.

Unticking a card returns it to the column it came from, and dragging it out of the Done column unticks it. Moving it to a column named Archive keeps it marked as done.

## Link a card to your work

In **Linked items**, search for a document, note, canvas, space, board, graph or list and pick it, or paste a web address. You can add several in a row.

You can also drag an item from the sidebar, the Library or a document. Dropped on a card, it's linked to that card, and a passage goes into the card's notes with its source. Dropped between two cards, it becomes a card of its own.

Links show as small badges on the card. Clicking a document badge previews the document, and clicking any other badge opens the item. Web links open in your system browser. When you rename or move a linked item, its badge follows.

## Attach files

Click **Attach file** in the editor, or drop or paste files onto the editor. You can also drop files straight onto a card. Files dropped between two cards make a card for each file.

The first image on a card becomes its cover. Images open in a full-size viewer, where the arrow keys step through them. Other files open in their default app, and **Show in folder** reveals them on disk. Removing an attachment, or deleting its card, can be undone. After that the file goes to the trash.

:::note[iOS and Android]
The editor has **File** and **Photo** buttons, and attachments open through the share sheet, since there's no default-app hand-off. There's no **Show in folder**.
:::

## Tag cards

Tags belong to the board. In the editor, click **Add tag**, then pick a tag or type a name to create one. To rename, recolor or delete a tag, right-click it in that list or use its **⋯** button. Deleting a tag asks first, because it removes the tag from every card and view on the board.

Clicking a tag on a card filters the board by it.

## Filter the board

The bar above the columns narrows what's shown:

- **Filter cards…** matches words in titles, notes, link labels and attachment names. A card must contain every word.
- **Tags** matches cards with any or all of the tags you pick.
- **Status** shows **All cards**, **Open** or **Done**.
- **Color** matches the colors you pick.
- **Columns** hides whole columns.

The search field shows how many cards remain. To show them all again, click **Discard** beside the view tabs, or **Clear** if the filter is part of a saved view.

A card you add or edit stays visible until the filter changes, even if it no longer matches, so it doesn't vanish while you're working on it. A card you add takes on the view's tags, status and, if the view is limited to exactly one, color.

## Save a view

A view is a saved filter, shown as a tab above the bar. A board starts with one view, **All**.

Changing a filter doesn't alter the saved view. The tab shows a dot, and you choose **Save**, **Save as new view** or **Discard**. Quick searches therefore can't overwrite a saved view.

**New view** adds a tab. The chevron on the active tab, or a right-click on any tab, offers **Rename…**, **Duplicate**, **Move left**, **Move right** and **Delete view…**. Deleting a view asks first and leaves the cards alone. Double-click a tab to rename it.

## Add tasks with the assistant

Ask the [AI assistant](research-assistant.md) to add a task and it creates a card with tags and links to the documents, notes and web pages you mention. If you don't name a board, it uses your only board, or else one called Tasks, and makes that board if it isn't there. It can also create boards, and it does both without asking for approval because a card or board is easy to delete.

## Keep a board beside your writing

The same board can be open as a tab and embedded in a space at once, and both edit the one file. To keep it next to a chapter, right-click the board's tab and choose **Split with…** to put the chapter beside it, or **Move to side pane** to keep it beside every tab. See [Split the screen](workspace.md#split-the-screen) and the [side pane](workspace.md#keep-something-in-the-side-pane).

<Screen id="kanban-side" alt="A chapter draft in the editor with the board docked in the side pane" />

Open cards can also appear in the [Tasks widgets](widgets.md) on your Mac desktop or phone home screen, and in the [quick-entry bar](quick-entry.md).

## Where it's stored

A board is a single JSON file ending in `.kanban`, inside the `notes` folder of your universe, so it syncs and moves like a note. Its attachments are ordinary files in `_assets/<board name>.kanban/` beside it, and they follow the board when you rename, move, duplicate or delete it.

Views are stored in the board file, so every device sees them. Which view is active, and how wide the columns are, is remembered on each device.

## Related

- [Notes and writing](notes-and-writing.md)
- [Calendar](calendar.md)
- [Workspace and spaces](workspace.md)
- [AI assistant](research-assistant.md)
- [Home screen widgets](widgets.md)
- [Modules and widgets](../architecture/modules.md)
