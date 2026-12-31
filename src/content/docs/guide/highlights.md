---
title: "Highlights"
description: "Find any passage you've highlighted in your library by its words, color or document, and take it into a canvas or a note."
---

The Highlights page lists what you've highlighted in all your documents, the latest first. Use it to find a passage again when you don't remember which paper it was in, or to gather quotes for something you're writing. You make highlights in the [reader](reader.md#highlight-and-annotate).

## Open the page

- Choose **Go to highlights** in the [command palette](workspace.md#use-the-command-palette).
- On the [Dashboard](dashboard.md), press **All highlights** beside **From your highlights**.
- After a [library search](library-and-import.md#search-your-library), choose **Highlights** above the results, then **Open in Highlights**. The page opens with the same words.
- On a phone, open the **You** tab and tap **Highlights**.

## Find a passage

**Search highlights** looks in the highlighted words, your comments, and the titles and authors of the documents. Narrow the list further with the controls beside it:

- **The color buttons** keep only the highlights in the colors you click. A highlight made in another app counts as the nearest of Minerva's five colors.
- **All documents** lists the documents that have highlights. Choose one or several. With one chosen, its highlights are in the order they come on its pages.

The page keeps your choices until you change them or quit Minerva. When nothing matches them, **Show all highlights** clears them.

## Use a highlight

Each card shows the passage, your comment, the document and the page. Click a card to open the document at the passage, or Cmd/Ctrl-click to open it in a tab that stays.

The card's buttons and its right-click menu do the rest. On a phone, press and hold a card for the menu.

- **Add it to a canvas or a note.** It goes to the canvas or note open beside the page, or to a canvas you pick when there is none, and [keeps its source](reader.md#take-passages-to-a-canvas-or-a-note). You can also drag the card to a canvas or a note, except on a phone.
- **Comment on it.** **Add a comment** and **Edit the comment** open the same box as in the reader.
- **Recolor or copy it.** **Color** and **Copy** are in the right-click menu.
- **Delete it.** **Delete highlight** asks first, and Cmd/Ctrl+Z brings the highlight back.

What you change here changes in the document too, as if you had done it in the reader.

## Where it's stored

Each document keeps its highlights in `annotations.json` in its own folder, and in the PDF itself. The Highlights page reads them from there and has no file of its own. See [data and storage](../architecture/data-and-storage.md).

## Related

- [Reader](reader.md) to highlight and comment
- [Canvas](canvas.md) and [Notes and writing](notes-and-writing.md), where passages can go
- [Library and import](library-and-import.md) to search everything else
