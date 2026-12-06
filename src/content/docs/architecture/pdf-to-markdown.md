---
title: "PDF to Markdown"
description: "How a PDF becomes structured Markdown on the device, from pdf.js text and drawing positions through reading order, block classification and object crops, and where it falls short."
---

The **Markdown** button turns a PDF into Markdown with its structure (headings, paragraphs in reading order, lists, tables, footnotes, references, and figures as PNG files beside the text). It runs in the renderer with the same pdf.js the reader uses, so it works on every platform, offline, with no model. Everything after reading the PDF is heuristics over plain data, which keeps each step testable without pdf.js.

[`pdfToMarkdown`](source:src/lib/pdfToMarkdown/index.ts) returns `{ markdown, assets, warnings }`. An asset is `{ path, data, mime }` with a plain relative path such as `images/p3-figure-1.png`, so the Markdown and its assets can be written to any folder together. [`docToMarkdown.ts`](source:src/lib/docToMarkdown.ts) calls it for the conversion modal, and other features can call it directly.

```mermaid
flowchart LR
  PDF -- pdf.js --> Pages["Text items, fonts,<br/>image boxes, rules, links"]
  Pages --> Lines
  Lines --> Columns["Columns<br/>(whole document)"]
  Columns --> Objects["Figures, tables, equations<br/>(reader's detection)"]
  Objects -- crops --> Assets[PNG assets]
  Objects --> Order[Reading order]
  Columns --> Order
  Order --> Blocks["Blocks: headings, paragraphs,<br/>lists, references"]
  Blocks --> Markdown
  Assets --> Markdown
```

## How it works

The conversion makes two passes over the pages. The first reads them all, and the second finds each page's objects and draws the crops. Progress is reported per page across both.

### Reading a page

[`extract.ts`](source:src/lib/pdfToMarkdown/extract.ts) asks pdf.js for the page's operator list and text content. The operator list loads the page's fonts, which gives each text item its font's real PostScript name ("ABCDEF+CMBX10", "TimesNewRomanPS-BoldMT"). On its own, pdf.js's text content only says "serif". The text goes through `pdfPageToObjPage`, the same adapter the reader's object detection uses. Walking the operator list, following the transform through save, restore and form XObjects, gives where images were painted and where thin lines were stroked or filled (table rules, the footnote separator), without drawing anything. Link annotations with a URL are kept.

### Lines and columns

[`lines.ts`](source:src/lib/pdfToMarkdown/lines.ts) groups items into rows by baseline. Smaller text within half a line of a row and beside its text joins it as a superscript or subscript. Each row is cut at gaps wider than about an em, so two columns that share baselines give two lines.

[`layout.ts`](source:src/lib/pdfToMarkdown/layout.ts) finds a page's columns from where its body-size prose lines are. A histogram of horizontal coverage drops at a gutter, which only full-width lines cross. The column edges are the ones most lines share, so a wide caption doesn't stretch them. A page with too little prose to tell, such as one that is mostly figure, takes the layout most pages share when its lines don't contradict it. Pieces of a row that are in one column are then joined again, such as a section number and its title, or a bullet and its item.

### Objects

Figures, tables, algorithms and display equations come from `detectPdfObjects` in [`pdfObjectDetection.ts`](source:src/lib/pdfObjectDetection.ts), the reader's own detection, given the document's columns as a hint. An algorithm takes the lines of pseudocode under its caption, which start with a keyword or a line number, hold an arrow, or are indented. [`objects.ts`](source:src/lib/pdfToMarkdown/objects.ts) places each one among the lines. The text inside its box leaves the text flow, its caption's lines are found from the caption the detection read, and an equation takes its number from the column's edge. A region that is only the space between a caption and the text around it is trimmed off lines that aren't the object's, such as a title page's row of authors.

A table becomes a GFM table when its text forms a clear grid ([`tables.ts`](source:src/lib/pdfToMarkdown/tables.ts)). Its columns are the vertical strips of whitespace every row leaves open. pdf.js sometimes hands two neighbouring cells over as one run of text ("51.9 52.7"), so a run of numbers across a strip is split at its words. A header cell over several columns heads each of them, a booktabs rule ends the header, and a label row across the table goes in the first column. Cells set a little off their row's baseline, such as a label column aligned differently, join their row. Anything that doesn't line up stays a picture.

[`render.ts`](source:src/lib/pdfToMarkdown/render.ts) draws a page once at the crop scale, on an `OffscreenCanvas` where there is one, and cuts each crop out of it. A crop keeps clear of its caption and of a running head above it, and a loose region is narrowed to its ink with `inkBounds`. Annotations aren't drawn, so the reader's own highlights don't appear in figures.

### Reading order

`readingOrder` is a recursive XY cut over the page's lines and objects, each object counted with its caption as one box. A region is split, in this order of preference:

1. At a strip of whitespace through its whole height, such as between author blocks.
2. At a column gutter that nothing wide crosses. A line that only spills into the gutter goes to the side it's mostly on.
3. Around the elements that do cross a gutter, such as a full-width figure or abstract, which are read between the column runs above and below them.
4. At its widest horizontal gap.

The gutter rule comes before horizontal cuts because two columns with aligned baselines leave a horizontal gap between every pair of lines, and cutting there would read them across. On a page with columns, what lies wholly above where the columns' content starts, such as a title, authors and abstract heading, is read first on its own.

### Blocks

[`blocks.ts`](source:src/lib/pdfToMarkdown/blocks.ts) groups lines into blocks. A new block starts at a change of size or style, a vertical gap wider than the document's line spacing, a first-line indent, a list label, or after a line that stops short of its column with room for the next line's first word, which the typesetter would otherwise have filled. Then:

- **Title.** The largest text near the top of the first page. Blocks between it and the first section are front matter, kept as paragraphs with their line breaks.
- **Headings.** Short blocks set larger than the body, or bold, or in capitals, or numbered ("2.3 Results", "A Proofs", "IV. METHOD", "Appendix B"), or known section names. Numbered headings take their level from the numbering depth, and other headings take the level of numbered ones in the same style. Without numbering, styles rank by size, weight and capitals.
- **Lists.** Bullets and enumerators ("1.", "(a)", "iv)") at the start of a line, with the item's lines hanging under its text. Nesting comes from how far the labels are indented.
- **Paragraphs** cut by a column or page break are joined again when the text runs on. Figures and notes in between move after the joined paragraph.
- **References.** After a references heading, entries are split at their labels ("[12]", "12."), at a hanging indent, or at the wider gaps between entries.

[`footnotes.ts`](source:src/lib/pdfToMarkdown/footnotes.ts) takes the small text below a column's last body line, starting at a raised mark or under a short separator rule, out of the flow. A note whose mark is found raised in the page's text becomes a Markdown footnote, each mark of a raised run ("∗ †" after an author's name) matched on its own. A note without one becomes a paragraph after the page's text.

### Text

[`inline.ts`](source:src/lib/pdfToMarkdown/inline.ts) writes a block's runs as inline Markdown:

- Lines are joined, and a hyphen at a line's end is dropped unless the word reads as a real compound. It stays before a capital or a digit, when the document uses the hyphenated form elsewhere, and when it doesn't use the joined word but the halves are words of their own or a prefix such as "self" or "pre" before one.
- Bold and italic runs are marked, except in math fonts.
- Monospaced runs become code, and links keep their URLs.
- Raised and lowered text becomes Unicode superscripts and subscripts where every character has one ("x²", "hₜ₋₁").
- Text is escaped against Markdown and against the app's own math syntax. `$` is escaped, and no backslash is put before a bracket, since `\[` opens display math in the app's renderer.

An equation's alt text, or its text when equations are asked for as text, is linearised from its glyph positions in [`math.ts`](source:src/lib/pdfToMarkdown/math.ts). An operator with limits becomes "∑ᵢ₌₁ⁿ" and a fraction "a/b".

### Fallbacks

- A document with no text at all returns no Markdown and a warning that it needs OCR, unless a library paper's folder has OCR output (`fulltext.txt`, marked by `fulltext.ocr.json`). That text then comes back as plain paragraphs.
- A page without text in a document that has some is included as a picture of the page.
- If the structured pass throws, `docToMarkdown` falls back to the native `pdf_extract_text` plain text, with a warning.

## The conversion modal

[`MarkdownConversionModal.tsx`](source:src/components/knowledge/MarkdownConversionModal.tsx) holds the assets in memory. The preview shows them through object URLs (`MarkdownPreviewPane`'s `resolveImageSrc`), and only the assets the edited text still refers to are kept:

- **Save as note** writes them into the note's `_assets/<note>/` folder, where pasted images go ([`noteAssets.ts`](source:src/lib/noteAssets.ts)), and rewrites the paths.
- **Download** saves a .zip of the Markdown and its `images/` folder when there are any. The zip is written by [`zipStore.ts`](source:src/lib/zipStore.ts), a small writer that stores files uncompressed, since PNGs are compressed already and the app has no zip library.
- **Copy** copies the text only, and its tooltip says so.

## Why it's built this way

- **On the device, without a model.** Papers are often private, and the reader already finds figures, tables and equations with heuristics over the same data ([0040](../decisions/0040-pdf-objects-found-by-heuristics-in-the-viewer.md)). Reusing that detection keeps the two in step, so a fix to one helps both.
- **In TypeScript on pdf.js** rather than in Rust with pdfium. pdf.js runs on desktop and in the iOS and Android webviews alike, while pdfium isn't on iOS or Android ([0024](../decisions/0024-vendored-pdfjs.md)).
- **Pure functions over plain data.** Each heuristic can be tested on a hand-built page, and the integration test runs the whole converter on a real LaTeX PDF in [`__fixtures__`](source:src/lib/pdfToMarkdown/__fixtures__/two-column.tex).

## Limits

- Equations stay pictures by default, because a PDF keeps glyph positions, not the formula, and the linearised text is only good enough for alt text. Inline math is plain text.
- Detection is tuned on LaTeX papers. Vector figures without captions, tables without captions, and algorithms without a box can leave their text in the flow as short paragraphs.
- Merged table cells and tables with rotated headers stay pictures.
- Right-to-left and vertical scripts aren't put in reading order.
- A PDF whose fonts carry no names, such as some produced through PostScript, loses bold, italic and math-font cues.

## Where to look

| File | What it does |
| --- | --- |
| [`index.ts`](source:src/lib/pdfToMarkdown/index.ts) | `pdfToMarkdown`, which loads pdf.js and the file, and falls back to OCR text |
| [`convert.ts`](source:src/lib/pdfToMarkdown/convert.ts) | The two passes, assets and warnings |
| [`extract.ts`](source:src/lib/pdfToMarkdown/extract.ts) | A page's text, fonts, image boxes, rules and links from pdf.js |
| [`lines.ts`](source:src/lib/pdfToMarkdown/lines.ts) | Rows, scripts and lines |
| [`layout.ts`](source:src/lib/pdfToMarkdown/layout.ts) | Columns, running heads and page numbers, reading order |
| [`objects.ts`](source:src/lib/pdfToMarkdown/objects.ts) | Detected objects placed among the lines, with captions and numbers |
| [`tables.ts`](source:src/lib/pdfToMarkdown/tables.ts) | Table grids |
| [`blocks.ts`](source:src/lib/pdfToMarkdown/blocks.ts) | Blocks, title, headings, lists, references |
| [`footnotes.ts`](source:src/lib/pdfToMarkdown/footnotes.ts) | Footnotes |
| [`inline.ts`](source:src/lib/pdfToMarkdown/inline.ts) | Inline Markdown, hyphenation, escaping |
| [`math.ts`](source:src/lib/pdfToMarkdown/math.ts) | Equation text |
| [`emit.ts`](source:src/lib/pdfToMarkdown/emit.ts) | The Markdown document |
| [`render.ts`](source:src/lib/pdfToMarkdown/render.ts) | PNG crops |
