---
title: "The reader finds figures and equations by heuristics, in the viewer"
description: "Figures, tables, algorithms and displayed equations become hover targets from the text and image positions pdf.js already has once a page is drawn, with no model and no second pass over the PDF."
sidebar:
  label: "0040 The reader finds figures and equations by heuristics, in the viewer"
decision:
  number: "0040"
  status: "accepted"
  date: "2026-11-18"
---

## Context

The reader outlines a figure, table, algorithm or displayed equation when the pointer rests on it, so you can ask the assistant about it in place. That needs each object's box on the page. It had to cost next to nothing while reading, work on every platform the reader runs on, and send nothing anywhere before you ask.

## Decision

[`pdfObjectDetection.ts`](source:src/lib/pdfObjectDetection.ts) finds the boxes with heuristics, from what the viewer already has once a page is drawn. The vendored pdf.js hands it two things ([0024](0024-vendored-pdfjs.md), and the `textContentHandler` and `recordImageCoordinates` entries in [`vendor/README.md`](source:vendor/README.md)):

- **The text layer's own text items.** Each item carries its position and its font, whose real name (`CMMI10`, `Cambria Math`) says whether it's math.
- **Where the page's images were painted,** recorded during the page's first render.

Captions anchor figures, tables and algorithms. The object is the space between its caption and the nearest paragraph, narrowed to the images in it, or to the ink drawn there for vector graphics. Displayed equations are lines set mostly in math fonts, laid out as a display, with their numbers. [`pdfObjectTargets.ts`](source:src/components/widgets/types/shared/pdfObjectTargets.ts) runs the detection once per rendered text layer, when the browser is idle.

## Alternatives considered

- **A layout model** (a document-layout detector run locally, or a hosted one). It would find objects that have no caption and would read scanned pages, but each page would cost a model inference, the weights would need shipping to phones, and a hosted one would send every page away before anyone asked anything.
- **PDFium at import.** Its page objects give exact image and path boxes. But PDFium is desktop-only ([0005](0005-pdfium-loaded-dynamically.md)), and the reader would wait on a Rust pass the viewer doesn't need.
- **`getTextContent()` from the reader.** It is simpler than a pdf.js hook, but the worker would extract every page's text twice.

## Consequences

- Detection took 0.2 to 6 ms a page on the papers it was tuned against, which were tracemonkey from pdf.js's own test files, and the Transformer, ResNet and DDPM papers from arXiv. Recording image positions left render times within run-to-run noise.
- It is best on papers typeset with LaTeX, whose math fonts have telling names. Word papers with Cambria Math are covered too. It misses objects with no caption that aren't images, math set in fonts with meaningless names, and everything on a scanned page.
- A wrong or missing box only costs an outline. Selecting text and the page menu work as before, and a snip can still capture any region by hand.
