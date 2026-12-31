---
title: "Canvas"
description: "Draw diagrams, research maps and whiteboards on a freeform canvas, place documents, notes and quoted passages on it, embed it in notes, and have the assistant edit it."
---

A canvas is a freeform whiteboard for diagrams, maps of the literature and sketching, built on Excalidraw and kept in your universe with everything else. Documents, notes, passages from your papers and anything else in your universe can sit on it as cards, next to what you draw.

<Screen id="canvas" alt="A research map on a canvas, showing six families of methods, each a box of papers, with arrows into the thesis question and a sticky note" />

## Create a canvas

Right-click a folder or empty space in the sidebar's Universe tree and choose **New** → **Canvas**. To attach one to a paper, open its [**Artefacts** tab](reader.md), then **Add an artefact** → **Canvas**. To copy in an `.excalidraw` file you already have, choose **Add** → **From this device…** in the tree.

A canvas saves as you draw, and reopens at the position and zoom you left it on that device.

## Draw

The toolbar sits at the top of the canvas. Hover a tool to see its keyboard shortcut. Tools that don't fit are under **More**.

- **Tools** are **Select**, **Pan**, **Rectangle**, **Diamond**, **Ellipse**, **Arrow**, **Line**, **Draw**, **Text**, **Image**, **Eraser** and **Frame**
- **Keep selected tool active** stays on one tool for several shapes in a row
- **Add from library** puts a document, a note or anything else you keep on the canvas as a card
- **Undo** and **Redo**
- **Zoom in**, **Zoom out** and **Zoom to fit**. Click the percentage to go back to 100%.
- **Find on canvas** (Cmd/Ctrl+F) searches the text you've written and the cards, by title, author, year and what a note or passage says. Enter goes to the next match.
- **Shape library** holds your reusable shapes, shared across every canvas in the universe

Selecting something shows its colors, stroke and fill. On a narrow layout, those controls are behind the **Style** button in the toolbar. It also sets the style of what you draw next. Right-click a selection to copy it as an image, group, arrange, lock or link it, or put it in a frame.

As you move a shape, it lines up with the ones around it. Right-click empty canvas to turn that off with **Snap to objects**, to show a grid, or to choose **View only**, where nothing on the canvas can change. Pinch or Cmd/Ctrl-scroll to zoom. A minimap at the bottom right shows where you are, and you can drag in it to move around. It's hidden when the canvas is in a small pane.

## Put your library on it

Anything from your universe can go on a canvas as a card, one item or several at a time.

- **Drag it** from the sidebar, a list, a tab or your search results. When the canvas is in a [split or a space](workspace.md#split-the-screen), drop in the middle to add a card. At the outer edge the item opens beside the canvas instead.
- **Add from library** in the toolbar searches documents, notes and everything else, by author and year too. You can also paste a web address there. It stays open so you can add several, and marks what the canvas already has.
- **Paste a link.** A web address or a link to something in Minerva becomes a card, and so does the DOI or arXiv ID of a document in your library. A YouTube link becomes a player. Cmd/Ctrl+Shift+V pastes any of them as text.
- **Drop a file** from your computer. A document is added to your library and becomes a card, and a picture goes on the canvas as it is.

What a card shows depends on what it stands for:

- A document's card shows its first page, title, authors and year
- A note's card shows how the note starts, with its formatting and equations, and follows the note as you edit it
- A passage's card shows the words, and a figure's card its picture, with the authors, year and page they come from
- Everything else shows its name and what it is

A card behaves like a shape. You can move, resize, group, color, copy and delete it. Zoomed out, a card shows its name in larger type. Double-click a card, click the link icon at its corner, or select it and press Enter to open the item. A passage or a figure opens the paper at its place.

You can draw, write and highlight over a card. The eraser takes only what you drew, and Delete removes the card.

A card points at the item rather than copying it, so renaming or moving a note updates its cards on every canvas, and deleting a card leaves the item alone. When a note is deleted, its card says that it's missing.

### Collect passages

A passage from a paper can sit on the canvas in its own words, with its source. Drag it out of the [reader](reader.md#take-passages-to-a-canvas-or-a-note) or off the [Highlights page](highlights.md), or paste words you copied from a paper or a quote from a note. **Add from library** has them too. Open a document's highlights there with the button on its row and pick the ones you want.

### See how they're connected

When your library already connects two items, a line runs between their cards. It is solid in the accent color for a connection you saved, and dashed for a citation or a link between notes. The lines follow the cards and the library, so a citation appears as soon as both documents are on the canvas. They are the same connections a [concept map](knowledge-graph.md#draw-your-own-concept-map) shows.

An arrow you draw from one card to another joins them and follows them when they move. It belongs to the canvas. To keep the connection in your library too, select the arrow and click **Save as connection** in the toolbar. It then shows in the **Connections** of both items, on concept maps and on your other canvases. **Remove connection** takes it away again. Both can be undone. Deleting the arrow leaves it in place.

Between two cards an arrow already joins, only the arrow is drawn. The lines aren't part of the drawing, so they can't be selected and don't appear in an exported image. Turn them off with **Show connections** in **Menu**.

## Change the canvas

**Menu**, at the left of the toolbar, has the settings that apply to the whole canvas:

- **Canvas background** is **White**, **Light gray**, **Sepia**, **Dark** or **Transparent**
- **Theme** is **Match app**, **Light** or **Dark**
- **Show minimap** shows or hides the minimap
- **Show connections** draws the lines between cards whose items your library connects
- **Open scene…** replaces this canvas with an `.excalidraw` or `.json` file
- **Version history…** shows the canvas as it was at each saved version and can restore one, as for [notes](notes-and-writing.md#earlier-versions). It needs Git autocommit and the desktop app.
- **Clear canvas…** removes everything. It asks first, and you can undo it.

## Add shape libraries

The **Shape library** panel can browse the public libraries at libraries.excalidraw.com. With a canvas open, choosing **Add to Excalidraw** on that site sends the library back to Minerva and adds it to your shapes.

:::note[Desktop only]
Installing a library from that site isn't available on iOS or Android.
:::

## Put a canvas in a note

In a [note](notes-and-writing.md), type `/` and choose **Embed**, then pick the canvas, or type `@` or `[[` and choose it under **Embed canvas**. The note shows a read-only snapshot that updates when the canvas changes, with **open canvas** to go and edit it.

## Draw with the assistant

To ask about a canvas where it is, open **Menu**, at the left of the toolbar, and choose **AI assistant**. **Ask about** and **Explain** cover the selected shapes, or the whole canvas, and open a small bubble beside them. A picture of the shapes and the text on them go with your question, and the conversation is saved with your other chats, as in the [reader](reader.md#ask-the-assistant).

The [AI assistant](research-assistant.md) can read any canvas and propose changes to it. The canvas you have open is the one it looks at by default, so you can ask it to check a diagram or add to it.

To understand a canvas, it reads its elements, labels and connections, and can render it to an image to judge the layout. It knows which document, note or passage each card stands for, so it can go and read them, and which of them your library connects.

To change a canvas, it can:

- Add rectangles, ellipses, diamonds, text, arrows and lines, and connect arrows to shapes and cards
- Add cards for documents, notes, canvases, boards and web pages
- Add cards that quote a document. Minerva looks each quote up in the PDF first and refuses one that isn't there.
- Move, resize, relabel and recolor existing elements
- Delete elements

It can't add freehand strokes, images or frames.

Every edit waits for your approval. You see a summary of the changes in an approval card and press **Apply**. An open canvas updates in place, and a closed one is rewritten on disk.

## Export and share

**Menu** has the ways to get a canvas out:

- **Export to PNG…** and **Export to SVG…** save an image wherever you choose. On iOS and Android they open the share sheet, where **Save to Files** or another app takes it.
- **Share image…** sends a PNG through your system's share sheet. It isn't available on Linux, which has no share sheet.
- **Send to people…** sends the editable canvas to people in your organizations, and needs you to be signed in.

To copy a canvas or a selection as an image instead of saving it, right-click it. To publish a picture of the canvas on the web, right-click the canvas in the Universe tree and choose **Share as web link…**. See [Sync and sharing](sync-and-sharing.md).

An image shows each card as it looks on the canvas, with the document's first page, the passage or the start of the note. Anyone you give the image or the web link to can read what the cards show.

## Where it's stored

- A canvas is a `.excalidraw` file under `notes/` in your universe. A paper's canvases are in its `artefacts/` folder.
- The shape library is `.excalidraw-library.excalidrawlib` at the universe root.
- The position and zoom you left a canvas at stay on that device and don't sync.

See [data and storage](../architecture/data-and-storage.md).

## Related

- [Notes and writing](notes-and-writing.md) to embed a canvas
- [Reader](reader.md) for a paper's artefacts, and [Highlights](highlights.md) for passages
- [AI assistant](research-assistant.md) and [how the assistant works](../architecture/ai.md)
- [Workspace](workspace.md) to place a canvas in a space
