---
title: "Highlights are read from each document's own file"
description: "The Highlights page and the Library's search read every document's annotations.json when asked and keep the result in memory. There is no index of highlights, and changes made there are written into the PDF too."
sidebar:
  label: "0073 Highlights are read from each document's own file"
decision:
  number: "0073"
  status: "accepted"
  date: "2026-12-31"
---

## Context

A document's highlights are in `annotations.json` in its folder and are also written into its PDF, so that other readers show them. To find a highlight again, a person had to open the document it was made in.

A page with every highlight, and a search that finds them, need all of the files at once. They also let a person change a highlight while its document is closed. The reader used to be the only place that wrote highlights into a PDF, and it reads in the ones it finds there. A highlight deleted elsewhere but left in the PDF came back the next time the document was opened.

## Decision

- **`annotations.json` stays the only record.** Nothing is copied to the search database or to a file for the whole library.
- **The files are read when something asks.** [`libraryHighlights.ts`](source:src/lib/libraryHighlights.ts) reads them all the first time, a few at once, and keeps them in memory for the Highlights page and the Library's search.
- **After that, only what may have changed is read again.** That is one document after a change to it, and all of them after a sync or when the window comes back to the front.
- **A change to a closed document goes into its PDF too.** [`paperAnnotationEdits.ts`](source:src/components/knowledge/paperDetails/paperAnnotationEdits.ts) changes the file, and `bakeUnlessOpen` in [`pdfAnnotationFile.ts`](source:src/components/widgets/types/shared/pdfAnnotationFile.ts) writes the PDF, unless a reader has it open and does that itself.
- **Writes to one PDF take turns.** A write takes out only annotations the app knew of, leaves the rest as they are, and is checked by reading the result back before the file is replaced. A reader that opens the PDF waits for a write to end.

## Alternatives considered

- **A table in the search database.** It would be a second copy, kept in step with files that also change through sync and by hand. The files are small and are read only when someone looks for highlights.
- **One file for the library's highlights.** It would be another file that two devices change at once, holding what the documents' own files already say.

## Consequences

- The first visit to the Highlights page and the first search in a window read one file for each document. Later ones answer from memory.
- Anything else that needs every highlight should use `libraryHighlights.ts`, not read the files again.
- Code that changes highlights outside the reader has to go through `changePaperAnnotations`. Writing `annotations.json` alone leaves the PDF behind, and the old highlight is read in again.
- An annotation that another program put in the PDF, and that the app hasn't read in yet, stays in the PDF when the app writes to it.

## Evidence

[`libraryHighlights.ts`](source:src/lib/libraryHighlights.ts), [`paperAnnotationEdits.ts`](source:src/components/knowledge/paperDetails/paperAnnotationEdits.ts), [`pdfAnnotationFile.ts`](source:src/components/widgets/types/shared/pdfAnnotationFile.ts), and the tests beside them. Commits `e5669a88`, `613fc173`, `7e70b4fe` and `4c49c4e4`.
