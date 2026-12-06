---
title: "Export runs Pandoc and Typst, downloaded on first use"
description: "Export converts with Pandoc and typesets PDFs with Typst, using installed copies or pinned releases downloaded once and checked against their published SHA-256, rather than shipping either in the app."
sidebar:
  label: "0047 Export runs Pandoc and Typst, downloaded on first use"
decision:
  number: "0047"
  status: "accepted"
  date: "2026-11-19"
---

## Context

People need their notes, library documents and LaTeX projects as Word files for co-authors and journals, and as typeset PDFs. Notes could only be printed from the browser, and nothing produced Word. A converter has to write real Word equations, format citations in the styles journals ask for, and read LaTeX projects with their bibliographies.

## Decision

Export runs [Pandoc](https://pandoc.org) for every conversion and [Typst](https://typst.app) as Pandoc's PDF engine, as separate programs ([`tools.rs`](source:src-tauri/src/commands/export/tools.rs)):

- An installed copy is used when it's new enough. Otherwise the Export window offers to download a pinned release once, into the app-data `tools/` folder.
- A download must match the SHA-256 GitHub publishes for that release asset, and only its executable is unpacked.
- The adjustments Pandoc needs for Minerva's documents (equation numbers, PDF figures, paper links as citations) are made on Pandoc's JSON model in Rust, between a read and a write.

## Alternatives considered

- **Bundling Pandoc.** It is about 200 MB on disk per platform and licensed under the GPL. Shipping it inside the app would multiply the download for everyone, most of whom never export, and tie the app's own licensing to the GPL's terms for the bundle.
- **Pandoc's WebAssembly build** in the webview would also work on phones, but it's slow on large documents and can't run Typst or reach PDFium for figures. It stays an option for mobile.
- **LaTeX for PDF.** Pandoc's LaTeX route needs a TeX installation, which many people don't have and which takes gigabytes, and it's several times slower than Typst.
- **A JavaScript Word writer** (the `docx` package) from the note's Markdown. It covers notes only, needs a hand-written equation converter, and does nothing for LaTeX projects, citations or other formats.
- **Lua filters** instead of rewriting the JSON model in Rust. They'd run inside Pandoc, but they're harder to test, and they can't render PDF figures.

## Consequences

- The first export needs a network connection and tens of megabytes of downloads, which the window explains, with their sizes, before it starts. After that, exporting works offline.
- Pinned versions must be bumped by hand, digests included. The `every_desktop_platform_has_pinned_downloads` test checks each entry is complete.
- An installed Pandoc older than the pinned one can behave differently. The rewrite tolerates the known differences (Pandoc 3.7 dropping the `equation` wrapper, its Typst template leaving the font list empty), and the end-to-end test runs against any Pandoc set in `MINERVA_TEST_PANDOC`.
- iOS and Android can't export to Word or PDF. They keep Save as Markdown and printing.
