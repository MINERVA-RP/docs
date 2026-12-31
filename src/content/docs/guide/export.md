---
title: "Export to Word and PDF"
description: "Turn a note, a library document or a LaTeX project into a Word document, a typeset PDF, OpenDocument, HTML, LaTeX or Markdown."
---

Export turns your work into a file someone else can open, such as a Word document for a co-author, a PDF to submit, or LaTeX for a journal template. It works on notes, on documents in your library and on LaTeX projects, and keeps headings, lists, tables, images, equations and citations.

## Export something

Open the **Export** window from any of these:

- **A note.** The toolbar's **Export** menu has **Word document…**, **PDF…** and **Other formats…**. The command palette has **Export as Word…**, **Export as PDF…** and **Export…** too.
- **A library document.** Use **Export…** in the **Files** section of its details' **Info** tab. A Word, Excel, PowerPoint or EPUB file open in a tab has the button at the bottom right too.
- **A file in the Files widget.** Use **Export** in its toolbar. In a LaTeX project, that exports the whole project from its main file.

Pick a format. The line under the formats says how the export is made and what to expect from it. Set the options, press the button at the bottom, such as **Export Word…**, and choose where to save. When it's done, **Open** opens the file and **Show** shows it in its folder. Anything that didn't come across, such as an image that couldn't be found, is listed underneath.

| From | Formats |
| --- | --- |
| A note | Word, PDF, OpenDocument, HTML, LaTeX |
| A PDF | Word, Markdown, OpenDocument, HTML, LaTeX |
| A Word, PowerPoint, EPUB, Markdown, LaTeX or text file, or a spreadsheet | Every format but its own |
| A LaTeX project | Word, OpenDocument, HTML, Markdown, and PDF, which saves a copy of the compiled PDF |

Choosing **Markdown** for a library document opens the [Convert to Markdown](reader.md#convert-to-markdown) editor, so you can tidy the text before you save it.

## What comes across

- **Notes.** Equations stay editable in Word. Mermaid and Graphviz diagrams become pictures. Links to papers in your library become citations, and a reference list is added at the end. Wikilinks and links to other notes become plain text.
- **LaTeX projects.** The project's bibliography formats the citations, and equations keep their numbers, so "see (3)" still reads correctly. Figures in PDF format become pictures in Word. TikZ drawings and macros defined in `.sty` files don't come across, and the export says so.
- **PDFs.** A PDF has no structure of its own, only text placed on pages, so Minerva rebuilds the headings, paragraphs, lists, tables and figures from the layout. Equations are kept as pictures. Check the result against the original.
- **Word, EPUB and other text formats.** They convert directly and keep their structure.

### Citations in a note

How a paper is cited depends on what the link to it says:

- **A link that reads as a citation**, such as "(Haddad and Cole, 2020)" or "Haddad and Cole (2020)", becomes the citation itself. So does the source under a [quoted passage](notes-and-writing.md#quote-a-paper), with its page.
- **Several papers in one pair of brackets** become one citation, together with the words around them, as in `(see Haddad and Cole, 2020; Lin, 2021)`.
- **A link with other words** keeps the words, and the citation follows them.

The citation style decides how they all look, so an author and year in your note can come out as a number.

## Options

The window remembers its options for next time.

- **Citation style** sets how citations and the reference list look. The choices are APA, IEEE, Nature, Vancouver and other common styles, the same ones the [Word add-in](integrations.md#cite-in-microsoft-word) offers. **Chicago author-date** is the default. **Other style file…** takes any [CSL style](https://citationstyles.org), the format Zotero and Mendeley use.
- **Word template** is a Word file whose styles (fonts, heading sizes, margins) the export uses. Leave it plain, or choose one of your own or a journal's.
- **Paper size** is A4 or US Letter, for PDF.
- **Table of contents** and **Number the sections**.

## Pandoc and Typst

Export runs two free, open-source tools. They are [Pandoc](https://pandoc.org), which converts between formats, and [Typst](https://typst.app), which typesets PDFs. If they're already on your computer, Minerva uses them. Otherwise the Export window offers to download them once, from their official releases on GitHub, and shows how large each download is. Minerva checks each download against the checksum its authors publish before using it.

Settings → Editor → **Export** shows which copies Minerva uses, and **Remove** deletes the ones it downloaded. **Check again** looks again after you install a copy yourself.

:::note[Desktop only]
Export needs the desktop app. On iOS and Android, notes have **Save as Markdown**, and Word, Excel, PowerPoint and EPUB files have [**Markdown**](reader.md#convert-to-markdown).
:::

## Where it's stored

The exported file goes where you choose. A LaTeX or Markdown export with images puts them in a folder beside the file, named after it with `_media` at the end. Downloaded tools live in the app's data folder under `tools/`, outside your universe.

## Related

- [Notes and writing](notes-and-writing.md), including [LaTeX projects](notes-and-writing.md#write-latex-projects)
- [Reader](reader.md) and [Library and import](library-and-import.md)
- [Export](../architecture/export.md), how it works
