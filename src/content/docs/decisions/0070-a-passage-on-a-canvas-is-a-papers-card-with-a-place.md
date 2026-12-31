---
title: "A passage on a canvas is a paper's card with a place in it"
description: "A quote, a figure or a table on a canvas is the card of its paper with the place in the PDF stored beside the paper's reference, so versions that don't know passages show the paper."
sidebar:
  label: "0070 A passage on a canvas is a paper's card with a place in it"
decision:
  number: "0070"
  status: "accepted"
  date: "2026-12-30"
---

## Context

[0068](0068-library-items-on-a-canvas-are-excalidraw-embeds.md) put papers and notes on canvases as cards. Most thinking happens at the level of a claim, a figure or a quote, and a card could stand only for a whole paper.

Canvas files sync between devices that may run different versions of the app. Renames, the lines between cards, the assistant and the export all find a card's item through the reference in `customData.minervaItem`.

Working with passages also showed three limits of the cards. Ink drawn over a card ran behind it, **Find on canvas** found only text elements, and a canvas in a space or a split didn't take what was dropped on it.

## Decision

- **The place is stored beside the reference.** `customData.minervaItem` still names the paper, and `customData.minervaPassage` says which part of it the card shows. A version that doesn't know the second field draws the paper's own card and keeps the field when it saves.
- **A passage is a page, areas and words.** [`passage.ts`](source:src/lib/passage.ts) defines it as a page number, boxes in percentages of the page, and the quoted words or a figure's label and caption, with the highlight it came from. The parser drops parts it doesn't understand and rejects a passage with no place.
- **No picture goes in the canvas file.** Words are drawn as text. A figure is drawn from the PDF at the size it is seen, and shows its caption on a device without the PDF.
- **The words find the place again.** [`paperPlace.ts`](source:src/lib/paperPlace.ts) opens the paper at the stored place. If the PDF has changed since, the reader looks for the quoted words near where they were.
- **Ink over a card is drawn on the card.** Each card carries the part of the shapes above it that crosses it, as SVG ([`cardInk.ts`](source:src/components/notes/canvasCards/cardInk.ts), [`InkLayer.tsx`](source:src/components/notes/canvasCards/InkLayer.tsx)). It moves, turns and scales with the card, so nothing has to be kept in step.
- **Find on canvas is the app's own.** It looks in the text on the canvas and in what each card shows.
- **A canvas takes drops wherever it is.** In a split or a space, the inside of the pane belongs to the canvas and its outer edges still split it ([`paneDropSurface.ts`](source:src/components/widgets/paneDropSurface.ts)).

Excalidraw is still the unmodified package from npm.

## Alternatives considered

- **A kind of item of its own for a passage.** An older version would show an item it can't resolve, and renames, lines and sync would each have to learn that the new kind belongs to a paper.
- **A picture of the passage as an image element.** It is what a screenshot gives, and 0068 turned it down for whole papers. It goes stale, it can't be searched, and it stores part of the document in every canvas file.
- **A fork of Excalidraw for ink over cards.** 0068 left this open for the day a feature needed it. Drawing the ink on the cards needed no change in Excalidraw.

## Consequences

- A passage made on one device opens at the same place on another, as long as the paper is in the library there.
- An older version shows a passage as its paper, at the size of the passage's card.
- The stored words are a copy. They stay as they were if the highlight they came from is changed or deleted.
- What Excalidraw's interface doesn't offer, such as what is under a point, is read from its own component in [`excalidrawApp.ts`](source:src/components/notes/canvasCards/excalidrawApp.ts), through the record React keeps on the page. An upgrade of Excalidraw has to be checked against that file, and everything that uses it has to work without it.
- What crosses a card is drawn twice, by Excalidraw on the canvas and by the app on the card. [`inkShape.ts`](source:src/components/notes/canvasCards/inkShape.ts) uses Excalidraw's own SVG export for the second, so the two look the same, and keeps the result while the shape doesn't change.

## Evidence

[`passage.ts`](source:src/lib/passage.ts), [`paperPlace.ts`](source:src/lib/paperPlace.ts), [`addToCanvas.ts`](source:src/lib/addToCanvas.ts), [`canvasCards.ts`](source:src/lib/canvasCards.ts), [`canvasCardImage.ts`](source:src/lib/canvasCardImage.ts), and the tests beside them. Commits `8f4af2be`, `6b0513fc`, `e48b1964`, `cb115171`, `eeb9291d` and `dcac4646`.
