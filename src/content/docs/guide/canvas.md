---
title: "Canvas"
description: "Draw diagrams, research maps and whiteboards on a freeform canvas, place documents and notes on it, embed it in notes, and have the assistant edit it."
---

A canvas is a freeform whiteboard for diagrams, maps of the literature and sketching, built on Excalidraw and kept in your universe with everything else. Documents, notes and anything else from your library can sit on it as cards, next to what you draw.

<Screen id="canvas" alt="A research map on a canvas, showing six families of methods, each a box of papers, with arrows into the thesis question and a sticky note" />

## Create a canvas

Right-click a folder or empty space in the sidebar's Universe tree and choose **New** → **Canvas**. To attach one to a paper, open its [**Artefacts** tab](reader.md), then **Add an artefact** → **Canvas**. To copy in an `.excalidraw` file you already have, choose **Add** → **From this device…** in the tree.

A canvas saves as you draw, and reopens at the position and zoom you left it on that device.

## Draw

The toolbar sits at the top of the canvas. Hover a tool to see its keyboard shortcut.

- **Tools** are **Select**, **Pan**, **Rectangle**, **Diamond**, **Ellipse**, **Arrow**, **Line**, **Draw**, **Text**, **Image**, **Eraser** and **Frame**
- **Keep selected tool active** stays on one tool for several shapes in a row
- **Add from library** puts a document, a note or anything else you keep on the canvas as a card
- **History** has **Undo** and **Redo**
- **View** has **Zoom in**, **Zoom out** and **Zoom to fit**. Click the percentage to reset to 100%.
- **Find on canvas** searches the text on the canvas
- **Shape library** holds your reusable shapes, shared across every canvas in the universe

Selecting something shows its colours, stroke and fill. On a narrow layout, those controls move behind a **Style selection** button in the toolbar.

Pinch or Cmd/Ctrl-scroll to zoom.

## Put your library on it

Drag documents, notes, canvases, boards, graphs or spaces from the sidebar onto the canvas, one or several at a time. Each becomes a card where you drop it. **Add from library** in the toolbar opens a search over the same things and your lists, where you can also paste a web address, and it stays open so you can add several.

- A document's card shows its first page, title, authors and year
- A note's card shows how the note starts, with its formatting and equations, and follows the note as you edit it
- Everything else shows its name and what it is

A card behaves like a shape. You can move, resize, group, colour, copy and delete it, and an arrow you attach follows it around. Zoomed out, a card shows its name in larger type, and a document keeps the picture of its first page. A document without a PDF shows its title and authors. Double-click it, or click the link icon at its corner, to open the item.

A card points at the item rather than copying it, so renaming or moving a note updates its cards on every canvas, and deleting a card leaves the item alone. When a note is deleted, its card says that it's missing.

### See how they're connected

When your library already connects two items, a line runs between their cards. It is solid in the accent colour for a connection you saved, and dashed for a citation or a link between notes. The lines follow the cards and the library, so a citation appears as soon as both documents are on the canvas. They are the same connections a [concept map](knowledge-graph.md#draw-your-own-concept-map) shows.

An arrow you draw belongs to the canvas. To keep the connection in your library too, select an arrow that runs from one card to another and click **Save as connection** in the toolbar. It then shows in the **Connections** of both items, on concept maps and on your other canvases. Click the button again to remove the connection. Deleting the arrow leaves it in place.

Between two cards an arrow already joins, only the arrow is drawn. The lines aren't part of the drawing, so they can't be selected and don't appear in an exported image. Turn them off with **Show connections** in **Menu**.

### Cards and what you draw

Shapes and pen strokes placed over a card are drawn behind it. On a canvas that is a pane in a [space](workspace.md), dragging an item from the sidebar opens it as a pane beside the canvas, so use **Add from library** there.

## Change the canvas

**Menu**, at the left of the toolbar, has the settings that apply to the whole canvas:

- **Canvas background** is **White**, **Light gray**, **Sepia**, **Dark** or **Transparent**
- **Theme** is **Match app**, **Light** or **Dark**
- **Show minimap** adds a small overview you can use to pan around
- **Show connections** draws the lines between cards whose items your library connects
- **Open scene…** replaces this canvas with an `.excalidraw` or `.json` file
- **Version history…** shows the canvas as it was at each saved version and can restore one, as for [notes](notes-and-writing.md#earlier-versions). It needs Git autocommit and the desktop app.
- **Clear canvas…** removes everything, and you can undo it

## Add shape libraries

The **Shape library** panel can browse the public libraries at libraries.excalidraw.com. With a canvas open, choosing **Add to Excalidraw** on that site sends the library back to Minerva and adds it to your shapes.

:::note[Desktop only]
Installing a library from that site isn't available on iOS or Android.
:::

## Put a canvas in a note

In a [note](notes-and-writing.md), type `/` and choose **Embed**, then pick the canvas, or type `@` or `[[` and choose it under **Embed Canvas**. The note shows a read-only snapshot that updates when the canvas changes, with **open canvas** to go and edit it.

## Draw with the assistant

To ask about a canvas where it is, open **Menu**, at the left of the toolbar, and choose **AI Assistant**. **Ask about** and **Explain** cover the selected shapes, or the whole canvas, and open a small bubble beside them. A picture of the shapes and the text on them go with your question, and the conversation is saved with your other chats, as in the [reader](reader.md#ask-the-assistant).

The [research assistant](research-assistant.md) can read any canvas and propose changes to it. The canvas you have open is the one it looks at by default, so you can ask it to check a diagram or add to it.

To understand a canvas, it reads its elements, labels and connections, and can render it to an image to judge the layout. It knows which document or note each card stands for, so it can go and read them, and which of them your library connects.

To change a canvas, it can:

- Add rectangles, ellipses, diamonds, text, arrows and lines, and connect arrows to shapes and cards
- Add cards for documents, notes, canvases, boards and web pages
- Move, resize, relabel and recolour existing elements
- Delete elements

It can't add freehand strokes, images or frames.

Every edit waits for your approval. You see a summary of the changes in an approval card and press **Apply**. An open canvas updates in place, and a closed one is rewritten on disk.

## Export and share

**Menu** has the ways to get a canvas out:

- **Export to PNG…** and **Export to SVG…** save an image wherever you choose. On iOS and Android they open the share sheet, where **Save to Files** or another app takes it.
- **Share image…** sends a PNG through your system's share sheet. It isn't available on Linux, which has no share sheet.
- **Send to people…** sends the editable canvas to people in your organizations, and needs you to be signed in.

An image shows each card as a picture of it, with the document's first page or the start of the note. So does a web link, which means that anyone with the link can read what the cards show.

Right-click the canvas in the Universe tree for **Share as web link…**. See [Sync and sharing](sync-and-sharing.md).

## Where it's stored

- A canvas is a `.excalidraw` file under `notes/` in your universe. A paper's canvases are in its `artefacts/` folder.
- The shape library is `.excalidraw-library.excalidrawlib` at the universe root.
- The position and zoom you left a canvas at stay on that device and don't sync.

See [data and storage](../architecture/data-and-storage.md).

## Related

- [Notes and writing](notes-and-writing.md) to embed a canvas
- [Reader](reader.md) for a paper's artefacts
- [Research assistant](research-assistant.md) and [how the assistant works](../architecture/ai.md)
- [Workspace](workspace.md) to place a canvas in a space
