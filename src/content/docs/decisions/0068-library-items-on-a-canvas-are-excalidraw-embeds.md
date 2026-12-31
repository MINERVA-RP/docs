---
title: "Library items on a canvas are Excalidraw embeds"
description: "A document or note placed on a canvas is an Excalidraw embed that Minerva draws as a live card, with a reference to the item in the element's custom data. Excalidraw stays an unmodified dependency."
sidebar:
  label: "0068 Library items on a canvas are Excalidraw embeds"
decision:
  number: "0068"
  status: "partly superseded"
  date: "2026-12-29"
---

[0070](0070-a-passage-on-a-canvas-is-a-papers-card-with-a-place.md) supersedes what this record says about ink over cards, **Find on canvas** and drops in a space.

## Context

A canvas held only what you drew on it. Collecting the thinking on a project means putting documents and notes beside each other, connecting them and writing around them, and a canvas could only hold a box with a title typed into it. The concept map could hold the items, but it has no drawing, no free text and no previews.

Excalidraw already does the drawing, the arrows, the zoom, undo and the touch input. It had no element for an item of ours.

## Decision

- **A card is an `embeddable` element.** Excalidraw calls `renderEmbeddable` for one, and [`CanvasCard.tsx`](source:src/components/notes/canvasCards/CanvasCard.tsx) draws the card there. Selecting, moving, resizing, grouping, arrows and undo are Excalidraw's own.
- **The item is in `customData.minervaItem`,** as the same reference that boards and concept maps use. The element's link is `minerva://` and the item's name. It is there because Excalidraw draws no embed without one, and another app shows it as a label.
- **A card holds no copy of the item.** It reads the document or note when it's drawn. A rename or a move updates the cards on open canvases through their editor and on every other canvas on disk, in [`repointFiles.ts`](source:src/lib/repointFiles.ts).
- **Three levels of detail follow the zoom,** the whole card, the name at a readable size, and the name in large type. A document keeps its first page at all three, drawn from the library's small thumbnail when zoomed out.
- **Anything that makes an image gets a picture of each card.** Excalidraw can't export live content, so [`canvasCardImage.ts`](source:src/lib/canvasCardImage.ts) swaps each card for a rectangle and an image just before an export, an embed in a note, a web link, or a look by the assistant.
- **Connections are shown, not stored.** The library's saved connections, citations and note links between the items on a canvas are drawn as lines by [`CanvasCardLines.tsx`](source:src/components/notes/canvasCards/CanvasCardLines.tsx), in an SVG placed inside Excalidraw's root between the drawing and the cards. Putting them in the scene as arrows would copy the library into every canvas file and go stale. An arrow is the user's own, and saving it as a connection is a separate step, since an arrow on a canvas can mean anything.
- **The assistant has a `card` type.** Reading a canvas names the item behind each card, and an edit adds one by document id, path or address.
- **Excalidraw stays a dependency from npm.**

## Alternatives considered

- **A fork of Excalidraw with its own card element.** It would let ink go over a card, and it would remove the workarounds below. It would also mean merging a large, fast-moving codebase by hand for as long as the app exists, and files that other Excalidraw apps can't read. Nothing in the first version needed it.
- **A canvas of our own.** It would have to match the drawing, text, touch, pen and export that Excalidraw already has before it was better at anything.
- **Previews on the concept map.** It has the items and the connections, but none of the drawing.
- **A picture of the item as an image element.** It would export by itself, but it would go stale and store the document's page in every canvas file.

## Consequences

- Embeds are HTML above the drawing, so shapes and strokes over a card are drawn behind it.
- Excalidraw expects an embed to be a video or a page. A click in the middle hands it the pointer, and selecting it opens a box to edit its link. [`useCanvasCards.tsx`](source:src/components/notes/canvasCards/useCanvasCards.tsx) and the canvas styles undo both, and an Excalidraw upgrade has to be checked against them.
- Excalidraw's own **Copy to clipboard as PNG** doesn't go through the app, so it shows a card as a box with its name.
- The lines rely on the order of Excalidraw's layers, which an upgrade has to be checked against too. An exported image leaves them out.
- **Find on canvas** searches text elements and doesn't find a card by its title.
- In a space, the dock takes a drag from the sidebar before the canvas sees it. The toolbar button adds a card there.
- If a later feature needs ink over cards, a fork is still possible, and files made now would open in it.

## Evidence

[`canvasCards.ts`](source:src/lib/canvasCards.ts), [`canvasCardLines.ts`](source:src/lib/canvasCardLines.ts), [`canvasCardImage.ts`](source:src/lib/canvasCardImage.ts), [`canvasScene.ts`](source:src/lib/ai/canvasScene.ts), [`editCanvas.ts`](source:src/lib/ai/tools/builtin/editCanvas.ts), and the tests beside them.
