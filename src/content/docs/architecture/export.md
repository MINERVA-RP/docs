---
title: "Export"
description: "How a note, a library document or a LaTeX project becomes Word, PDF, OpenDocument, HTML, LaTeX or Markdown, through Pandoc and Typst."
---

Export turns a note, a library document or a LaTeX project into another format by running Pandoc, with Typst as Pandoc's PDF engine. The renderer decides what to hand over and asks where to save. Rust finds or downloads the tools, adjusts Pandoc's model of the document and runs the conversion. It's desktop-only, because the tools are separate programs.

```mermaid
flowchart LR
  Dialog["ExportDialog"] --> Prepare["documentExport.ts<br/>prepareSource"]
  Prepare -- "note: diagrams to PNG,<br/>paper links to BibTeX" --> Cmd["export_document"]
  Prepare -- "PDF, PPTX, XLSX:<br/>Markdown + images, staged" --> Cmd
  Prepare -- "Word, EPUB, LaTeX:<br/>the file" --> Cmd
  Cmd --> Read["pandoc -t json"]
  Read --> Rewrite["Rewrite the model"]
  Rewrite --> Write["pandoc -f json -t …"]
  Write -- PDF --> Typst["typst"]
```

## The renderer's half

[`documentExport.ts`](source:src/lib/documentExport.ts) defines the three kinds of target and what each offers (`formatsFor`, `describeRoute`). `prepareSource` turns a target into one of the three sources `export_document` takes:

- **A note** becomes Markdown. Mermaid and Graphviz fences are rendered to PNG in a staging folder from `export_stage_dir`, with Mermaid in its light theme and plain-SVG labels, since Word and Typst can't draw HTML labels. Links to library papers (`rp://paper/<id>`) are collected, and their BibTeX is built with `paperToBibtex`, with keys made unique, so Rust can turn each link into a citation.
- **A library document** Pandoc reads (Word, EPUB, Markdown, LaTeX, text) goes as its file. Anything else goes through `convertToMarkdown` in [`docToMarkdown.ts`](source:src/lib/docToMarkdown.ts) first, with [PDF to Markdown](pdf-to-markdown.md) for PDFs, and its images are staged beside the Markdown. Such a source is sent with `imageCaptions` off, because the converter already gives each figure's caption a paragraph, and Pandoc would otherwise make the image's alt text a second caption.
- **A LaTeX project** goes as its main file. Its PDF is the one latexmk builds, so PDF export copies that file instead of converting.

The Convert to Markdown editor uses the same command the other way round. `docToMarkdown` sends Word and EPUB files through `export_document` to Markdown when Pandoc is available, reads back the file and its images as assets, and removes the staging folder with `export_stage_remove`.

The dialog ([`ExportDialog.tsx`](source:src/components/export/ExportDialog.tsx)) is mounted once at the app root and opened through [`stores/documentExport.ts`](source:src/stores/documentExport.ts), which also keeps the remembered options in `localStorage`.

## Finding the tools

[`tools.rs`](source:src-tauri/src/commands/export/tools.rs) looks for each tool in order, first the copy Minerva downloaded, then an installed copy new enough to work, on `PATH` and in the usual install folders (Homebrew, `/usr/local/bin`, `~/.local/bin`, the Windows installer's folders). A GUI app doesn't inherit the shell's `PATH`, so the folders are listed explicitly. Results are cached until a download, a removal or **Check again**.

A download is one pinned release per OS and CPU, with the SHA-256 GitHub publishes for it. The archive streams to a `.download` file while being hashed. A mismatch deletes it. Only the executable is taken out of the archive (zip, tar.gz or tar.xz), to a fixed name in a staging folder, which is then renamed into `tools/<tool>-<version>/`. Any other version is deleted, and the new copy must answer `--version` before it counts as installed. Progress reaches the renderer on a channel, as model downloads do.

## The conversion

[`pandoc.rs`](source:src-tauri/src/commands/export/pandoc.rs) runs Pandoc twice. The first run reads the source into Pandoc's JSON model, with the source's folder as the working directory, so `\input` and relative images resolve. Notes are read as Pandoc Markdown with `==highlight==` and wikilinks, and without `@citations`, since a stray `@name` isn't a citation. A note whose front matter isn't valid YAML is read again without front matter.

`Rewrite` then adjusts the model:

- **Equation numbers.** Display equations are numbered the way LaTeX numbers them (`equation` and `multline` once, each row of `align` and `gather`, none for starred forms or `\nonumber`, and `\tag` as written). The number is set into the equation as `\qquad (n)`, and `\eqref`/`\ref` links to an equation become plain "(n)". Older Pandoc releases (3.7, for one) drop the `equation` wrapper, so a bare display that carries a `\label` counts as numbered too.
- **Images** get absolute paths, so Typst and `--extract-media` find them from anywhere. A PDF figure is rendered to PNG at 200 dpi with PDFium for every format but LaTeX, and PDF when Typst can embed PDFs (0.14 and later). An EPS figure is reported, since nothing but LaTeX shows it. For PDF, an image Typst can't read (a Word file's EMF drawings, TIFF, EPS) is replaced by its description and reported, because Typst would otherwise refuse the whole document. A Word, OpenDocument or EPUB file's own images are extracted to disk on the read, so these checks see them.
- **Links.** `rp://paper/<id>` becomes the link's text followed by a citation, when the renderer sent a key for it, or just the text. A link that already reads as its paper's citation, such as "(Vaswani et al., 2017)" or "Vaswani et al. (2017)", gives its place to the citation. Rust recognizes one by the paper's byline, which the renderer sends along. Papers cited inside one pair of brackets become one citation with the words around them, and a passage's link keeps its page number. Other `rp://` links, wikilinks and links to `.md` files become their text, and so does a link to an anchor the document doesn't have, such as a Word bookmark Pandoc doesn't carry over, because Typst refuses a whole document over one dangling link.
- **`math` fences** become display equations.
- **For Markdown output,** attributes, divs and spans are dropped, so Pandoc doesn't fall back to raw HTML.
- **Bibliography files** named by the document (LaTeX's `\bibliography`) are made absolute and passed on the command line, beside the renderer's BibTeX.

The second run writes the target format from the adjusted model, from the output folder, so `--extract-media` puts LaTeX and Markdown images in a `<name>_media` folder beside the file. `--citeproc` runs when the model has citations, with the chosen CSL style. The style is a file the person picked, or one of the styles bundled in [`citations`](source:src-tauri/core/src/citations/styles.rs) for the Word add-in, written out for Pandoc. PDF goes through `--pdf-engine=typst`, with Typst's root at the filesystem root because the images are absolute, and with Typst's built-in serif named outright, because older Pandoc templates leave the font list empty, which current Typst refuses.

Pandoc's `[WARNING]` lines are folded, reworded where they're cryptic, deduplicated and returned with the result. Warnings about Minerva's own options (deprecations) are dropped. TikZ drawings are counted in the LaTeX sources, since Pandoc drops them without a word.

## Why it's built this way

Pandoc is the most complete converter between these formats. It writes real Word equations, formats citations in any CSL style and reads LaTeX projects. It's large and GPL-licensed, so it runs as a separate program, downloaded on first use rather than bundled. Typst gives typeset PDFs without a TeX installation and in a fraction of a second. See [0047](../decisions/0047-export-runs-pandoc-and-typst-downloaded-on-first-use.md).

Reading into Pandoc's model and writing from it again, rather than using Lua filters, keeps every adjustment in Rust, where it's unit-tested, and lets PDF figures be rendered with the PDFium the app already loads.

## Where to look

- [`commands/export/mod.rs`](source:src-tauri/src/commands/export/mod.rs) for the Tauri commands.
- [`commands/export/tools.rs`](source:src-tauri/src/commands/export/tools.rs) for finding, downloading and removing Pandoc and Typst.
- [`commands/export/pandoc.rs`](source:src-tauri/src/commands/export/pandoc.rs) for one export, the model rewrite and its tests, including an end-to-end test that runs real tools when `MINERVA_TEST_PANDOC` and `MINERVA_TEST_TYPST` are set.
- [`documentExport.ts`](source:src/lib/documentExport.ts) for targets, formats and preparing the source.
- [`ExportDialog.tsx`](source:src/components/export/ExportDialog.tsx) and [`ExportTools.tsx`](source:src/components/export/ExportTools.tsx) for the window and the tool rows Settings shares.
