---
title: "Reader"
description: "Read, annotate and listen to papers in Minerva, follow their citations, preview Word, Excel, PowerPoint and EPUB files, and convert documents to Markdown."
---

The reader opens a paper in its own tab, with highlights, sticky notes, clickable citations and read aloud, and the paper's notes one click away.

<Screen id="paper" alt="A paper in the reader with highlighted passages, beside its details panel showing the abstract, tags and authors" />

## Open a document

In the [library](library-and-import.md), click a document to preview it in a drawer, and double-click to open it in a tab. The reader remembers the page you were on.

The button to the right of the title shows or hides the details panel. Its three tabs are **Info**, **Artefacts** and **Connections**. While the panel is hidden, hover that button to peek at it. Each document remembers whether its panel is shown, so two documents side by side each keep their own, and a document you haven't set follows your last choice.

## Move around

The toolbar above the page has zoom and page controls, and **Pages & outline** opens a side panel of thumbnails and the PDF's table of contents. **View options** adds:

- **Fit width**, **Fit page**, **Fit text** (skips margins and watermarks) and **Actual size**
- Scroll, set to **Vertical**, **Horizontal**, **Wrapped** or **Single page**
- Page layout, set to **Single-page**, **Two-page (odd)** or **Two-page (even)**
- **Zoom sensitivity** for Cmd/Ctrl-scroll and pinch

Zoom goes from 25% to 2500%, and text and figures stay sharp all the way in. A slide deck opens at **Fit page**, so each slide shows whole. Space or Page Down moves to the next page or slide, and Shift+Space or Page Up to the one before, each landing at the same place on screen however many times you press. On a page taller than the window they scroll a screen at a time first. The left and right arrow keys turn the page. There is empty room above the first page and below the last, so you can scroll any page or slide to the middle of the window. A document opens with its first page at the top, and Home and End, or Cmd+Up and Cmd+Down on a Mac, go to the start of the first page and the end of the last.

The toolbar also has **Night mode** for dark pages, **Rotate clockwise**, **Open in system viewer** and **Fullscreen**. **Open in system viewer** opens the PDF in your system's PDF app, where you can print it. On a phone the same button is **Print**, which opens the system print sheet. **Find in document** or Cmd/Ctrl+F opens a find bar with match case, whole word and an **All results** list. With text selected on the page, the find bar opens searching for it, with words broken across lines joined back up.

:::note[Narrow windows and phones]
The zoom and page buttons and **Pages & outline** are hidden on a narrow layout. Pinch to zoom instead. The page number shows at the foot of the page while you scroll. On a phone, the top bar has **Ask about this paper**, which sends your question with the paper to the assistant, and the details button, which opens the details panel. A swipe in from the right edge opens the details too. To close them, tap or drag the strip of page left showing at the left edge. On Android, back closes them as well. The top bar slides away as you scroll down the pages and comes back when you scroll up. Tap a page to hide or show it.
:::

## Highlight and annotate

- **Highlight.** Select text and click one of the colours in the menu that appears. A comment box opens on the highlight, so you can add a note or just move on.
- **Edit a highlight.** Click it to change its comment or **Delete** it.
- **Sticky note.** Right-click a page and choose **Add note**. Select a note to move or resize it, or change its text size, alignment, colour and border.
- **Review.** **Annotations** in the toolbar opens the list in the **Artefacts** tab. Search it, click a row to jump to the page, or edit and delete from there.

Changes save automatically. If a PDF already has highlights or free-text notes from another app, Minerva shows them as editable annotations, as long as it has none of its own for that file.

To select a passage that runs over several pages, click where it starts, scroll, and Shift-click where it ends. Copying it takes in every page in between, including pages the reader hasn't drawn. Text you copy from a PDF comes out cleaned up. Line-break hyphens are removed, ligatures are expanded, and it is joined on one line.

## Follow citations

Numbered citations such as `[12]` act as chips once Minerva has parsed the paper's references. Hover a chip, or a citation link in a PDF that has them, to see a card without losing your place. On touch, tap to open the card and double-tap to jump.

A card or page preview opens when the pointer comes to rest on the citation or link, not while you scroll or move the pointer across the page. If a scroll leaves a citation under a still pointer, nudge the pointer to open its card.

The card shows the reference and whether it's in your library. Click a library match to preview it, and double-click to open it. The buttons below depend on the reference:

- **Go to citation** jumps to where the citation points. A floating **Back to where you jumped from** button returns you.
- **Open in library** opens the paper, and **Import** adds it to the library.
- **Open in Minerva** opens its web page in an in-app tab (not on phones), and **arXiv**, **DOI** or **Link** opens it in your browser.
- **Discover** searches arXiv, OpenAlex, CrossRef and Semantic Scholar for it.

Only single-number brackets become chips. Forms such as `[1, 2]` and author-year citations get a card when the PDF links them. Hovering other internal links, such as "Table 1", previews the page they point to. Pinch or Cmd/Ctrl-scroll over the preview to zoom it, drag to move around the page, and double-click to go there. The page numbers in a table of contents, an index or a "cited on pages" note show no preview. Click one to go to its page.

When other documents in your library cite the same work, the card's **Cited in your library** section quotes a sentence from each of up to three of them, newest first, with the citation marked. Click a sentence to open that document with its find bar on the sentence.

The **Connections** tab lists the paper's **Reference graph**, **Cited by** and **References**. See the [knowledge graph](knowledge-graph.md). Under each document in **Cited by**, Minerva quotes the sentences it cites this paper in. Documents that quote it come first, newest first. Click a sentence to open the document at that sentence.

Sentences come from each citing document's extracted text, so a document without text, or one that cites with superscript numbers, is listed without them. A sentence is left out when its author and year match another entry in the same bibliography, since the citation could mean either.

## See who wrote it

Minerva marks the names of authors it knows, who are the paper's own authors, the authors of its parsed references, and everyone with a paper in your library. A solid underline means you have other papers by that person, and a dotted one means you don't. Rest the pointer on a name, or tap it on touch, to open the author's card.

A name is marked when it appears with a first name or initial, as in "Ashish Vaswani", "A. Vaswani" or "Vaswani, A.", or as a citation such as "Vaswani et al." when only one known author has that surname.

The card lists the author's papers in your library, newest first. Click one to preview it, and double-click to open it. Below that:

- **Library**, or **All** with the count when there are more than the card shows, lists the author's papers in the library, under every spelling of their name.
- **Discover** looks the author up on OpenAlex and lists their works, **Most cited** or **Recent**. Works already in your library are checked. Click a work to preview it, and press its import button to add it.
- **OpenAlex** and **ORCID** open the author's profile in your browser, once Discover has found them.

Discover finds the author through a paper you know they wrote, so two people with the same name aren't mixed up. When none of those papers is on OpenAlex, it takes the closest match for the name, and the card says **matched by name**.

## Keep your notes beside it

- **Artefacts tab.** It opens the paper's own note, ready to write in. The **Artefacts** back button lists its other documents, and **Add an artefact** creates another **Note** or **Canvas**. The [research assistant](research-assistant.md) reads and writes these notes too, and opens them here.
- **Split.** Right-click the paper's tab and choose **Split with…**, or press Cmd/Ctrl+\\, and pick a note. The tab shows both side by side. See [Split the screen](workspace.md#split-the-screen).
- **Side pane.** Right-click a note in the sidebar or its tab and choose **Move to side pane**. It stays docked beside whatever you open, so it sits next to every paper you read. Not available on a narrow layout.

<Screen id="note-side" alt="A paper in the reader with its reading note docked in the side pane" />

## Ask the assistant

Rest the pointer on a figure, table, algorithm or displayed equation and an **Ask** button appears in its corner. Click the button and a small bubble opens beside it to ask the [research assistant](research-assistant.md) about it, a picture of it attached. The bubble offers a few questions to start with, such as **Explain this equation** or **Summarize this table**, and you can type your own and follow up there.

Other ways in:

- Right-click a page for **AI Assistant**. It has **Ask about** and **Explain** for the figure, table or equation under the pointer and for the selected text, and in a paper from your library **Ask about this paper**, which all open the same bubble. **Add the selection to the chat** quotes the selected text in your next message in the assistant panel. Then come **Send snip to AI** (drag a rectangle over the page), **Send PDF to AI** and **Summarize document**.
- Right-click the paper's tab for **Quiz me on this paper**.

A bubble's conversation is saved with your other chats, titled like them. **Open in assistant** carries it on in the assistant panel. Closing a bubble before its reply is finished lets the reply finish and save. A reply that takes a while sends a notification when it's ready.

Figures, tables and equations are found on your computer, from the PDF's own text and images. Nothing is sent anywhere until you ask. They're found best in papers typeset with LaTeX. A scanned PDF has none to find.

:::note[Platform differences]
On a touch screen no **Ask** button appears. Ask about a selection from the selection menu instead.
:::

With the assistant panel open, or on a phone, a snip or PDF attaches to the chat. Otherwise it goes to the clipboard to paste elsewhere.

## Listen to a paper

**Read this document aloud** in the toolbar reads the whole document. Right-click the page and open **Read Aloud** for **Read the selection** (when text is selected), **Read this page**, **Read the whole document** and, while it's reading, **Stop reading**. Words split by a hyphen at the end of a line are read as one word.

Choose the voice in **Settings → Voice & audio → Voice**. **Read aloud with** starts on **System voice**. **Kokoro** is a natural voice model you download once, and it runs on your computer. Pick its voice from the grid, where each voice's play button lets you hear it without choosing it, and set its speed there too. **Test sound** under **Speaker** plays a line on the speaker you chose.

:::note[Platform differences]
Kokoro is desktop only, and Intel Macs don't have it. iOS and Intel Macs use the system voice, and Android its text-to-speech engine. On Linux, which often has no system voice, read aloud uses Kokoro once you've downloaded it.
:::

Read aloud turns off while battery saver is on. A scanned PDF has no text to read until you [run OCR](library-and-import.md#make-scanned-pdfs-searchable) on it.

## Other file types

Documents that aren't PDFs open in a preview. Highlights and sticky notes are PDF-only.

| File | Preview |
| --- | --- |
| Word (`.docx`) | The rendered document |
| Excel (`.xlsx`, `.xls`) | A table per sheet, with large sheets truncated |
| PowerPoint (`.pptx`) | The rendered slides, on a best-effort basis |
| EPUB | The book, with **Previous section** and **Next section** |
| Images | The image |
| Markdown, LaTeX, plain text | The text |
| Web link | A built-in browser with its own toolbar |

In the Word, Excel and PowerPoint previews, here and in the Documents widget, Cmd/Ctrl+F opens a find bar. With text selected on one line, it opens searching for that text, starting at your selection. In a spreadsheet it searches the sheet on screen. EPUB books have no find bar.

To work with one of these files as text, [convert it to Markdown](#convert-to-markdown).

## Convert to Markdown

Open a document in a tab and press **Markdown** at the bottom right to turn it into Markdown you can edit and keep. In the Documents widget the same **Markdown** button is in the toolbar. It works for PDFs, Word, Excel, PowerPoint and EPUB files, and web links.

**Convert to Markdown** opens with **Edit**, **Split** and **Preview** views so you can tidy the result, then **Copy**, **Save as note** or **Download .md**. Conversion is best effort, and a note above the text says what didn't come across, such as "2 tables kept as images".

On the desktop app, when Pandoc is on your computer (it comes with [Export](export.md#pandoc-and-typst)), Word and EPUB files convert through it, so equations come across as LaTeX and footnotes as footnotes. Otherwise they convert from their preview.

A PDF is converted on your computer, and nothing is sent anywhere. Minerva reads the layout of each page to rebuild the document's structure:

- The title, the section headings with their levels, and the paragraphs, read column by column.
- Lists, footnotes, links, and the references with one entry per item.
- Tables, as Markdown tables when their cells line up in columns, otherwise as pictures.
- Figures and algorithms as pictures, each with its caption. Displayed equations are pictures too, so they look as they did, with their numbers beside them.

Running heads and page numbers are left out. It works best on papers typeset with LaTeX, and well on reports written in Word. A long paper takes a few seconds, and the progress shows while it runs.

When a converted PDF has pictures, the download button becomes **Download .zip**. The zip holds the Markdown and an `images` folder beside it. **Save as note** keeps the pictures with the new note, as pasted images are kept. **Copy** copies only the text.

A scanned PDF has no text to convert. [Run OCR](library-and-import.md#make-scanned-pdfs-searchable) on it first, and the conversion then gives you the recognized text, without headings or other structure. In a PDF that does have text, a page without any comes across as a picture of the page.

To turn a document into a Word file, a PDF or another format, press **Export…** beside **Markdown**. See [Export to Word and PDF](export.md).

## Where it's stored

Everything lives in the document's folder in your universe:

- `annotations.json` holds your highlights and sticky notes. When you change them, Minerva also writes them into the PDF as standard annotations, so other PDF readers show them. Opening a paper doesn't change its PDF.
- `reading-state.json` remembers your page.
- `notes.md` is the paper's own note, and `artefacts/` holds its other notes and canvases.

See [data and storage](../architecture/data-and-storage.md).

## Related

- [Library and import](library-and-import.md) for OCR, tags and lists
- [Notes and writing](notes-and-writing.md) and [Canvas](canvas.md)
- [Research assistant](research-assistant.md) and [Knowledge graph](knowledge-graph.md)
- [PDF to Markdown](../architecture/pdf-to-markdown.md), how the conversion works
