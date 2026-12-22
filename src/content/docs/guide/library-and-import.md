---
title: "Library and import"
description: "Bring papers into Minerva from links, files and other tools, then find them again with search, filters, tags and lists."
---

The library holds every document in your universe, the folder Minerva keeps your work in. Paste a link or pick a file, and Minerva fetches the paper and its details and files it with the rest of your work.

<Screen id="library" alt="The library, a searchable list of papers with their authors and abstracts, beside the folders of notes, boards and spaces" />

## Import a paper

Press **Import** in the sidebar. The **Documents** section takes one box, with the cursor already in it. Paste what you have, and the **Detected** line under it says how Minerva read it. Press **Import** or Cmd/Ctrl+Enter.

| Paste | What you get |
| --- | --- |
| arXiv URL or ID, such as `2401.01234v2` | Full metadata and the PDF |
| OpenReview URL | Full metadata, the PDF and the venue. OpenReview asks you to [sign in](openreview.md#sign-in) first |
| NeurIPS proceedings URL | Full metadata and the PDF |
| PMLR URL, or a cite key such as `pmlr-v32-silver14` | Full metadata and the PDF |
| DOI | The arXiv version if OpenAlex finds one, otherwise an entry filled in from CrossRef and OpenAlex, possibly without a PDF |
| Link to a PDF | The PDF |
| Any other web page | A web link, titled from the page |

For a DOI, PDF link, web page or local file you can also fill in **Title**, **Authors** and **Abstract / notes** before importing.

To keep a copy of a web page rather than its link, tick **Save a PDF snapshot of the page**. If the page can't be rendered, it imports as a web link and a notification says why.

To add a file from your computer, press **Browse file…** or drop it on the Import tab. Minerva copies it into the library, one file at a time. It accepts PDF, Word (`.docx`), Excel (`.xlsx`, `.xls`), PowerPoint (`.pptx`), EPUB, Markdown, LaTeX (`.tex`) and plain text (`.txt`, `.rst`). If you leave **Title** or **Authors** empty, Minerva fills them from the file where it keeps them (a PDF's title, or the title and author saved in a Word, PowerPoint, Excel or EPUB file's properties).

Hovering **Import** opens a small version of the box, and anything you paste there starts importing straight away. Citation cards in the [reader](reader.md), a document's References list and references in the [graph](knowledge-graph.md) also have import actions that fill in this form.

### Import a batch

Paste several items separated by spaces, commas, semicolons or line breaks. A batch can mix arXiv IDs, OpenReview URLs and DOIs. NeurIPS, PMLR, PDF and web links go one at a time. Requests are paced to stay within each source's rate limit, so a long batch takes a while. The panel shows a checklist and the time left to fetch, and anything that fails stays in the box for a retry.

After importing, Minerva extracts text and references, fetches metadata from CrossRef and OpenAlex, matches tags and indexes the document for search. The progress bar covers all of it in three steps (fetching, extracting and linking), so it isn't full while work remains. A single import opens when it finishes, and a batch leaves you where you are. [The import pipeline](../architecture/import-pipeline.md) has the details.

## Bring an existing library

The other sections of the Import tab bring in whole collections.

**Zotero.** Choose a **Source**, either **Zotero Web API**, with the **User ID** and **API key** from zotero.org/settings/keys, or **Local Zotero data folder**, which is opened read-only and works while Zotero is running. Press **Test connection**, then **Import library**. Items you already have, matched by DOI, arXiv ID, or title and year, are skipped and their Zotero tags merged. Collections become a folder tree under a "Zotero" folder, reader highlights appear in the PDF viewer and child notes are saved. Then run Settings → Maintenance → **Reprocess documents** to extract text, figures and references. To stay in step with Zotero or push back to it, see [Integrations](integrations.md).

Every file a Zotero item holds comes across with it:

- **The first PDF** is the document's main file, the one the reader opens and the one Zotero highlights are placed on. With no PDF, a Word file is the main file, or else an EPUB, slides, a spreadsheet, or a Markdown, LaTeX or text file, and its text is searchable straight away.
- **Other files**, such as a Word supplement or a second PDF, become extra attachments, as if you'd added them with **Add file**. **Set as main** works on them as usual.
- **Linked URLs** become web links, as **Add URL** saves them.
- **Linked files**, which Zotero keeps outside its own folder, are copied from where Zotero points, including paths under its Linked Attachment Base Directory. One that isn't on this computer is counted as not found in the summary. The Web API has no copy of a linked file, so with that source it's copied only if it's on this computer.
- **Saved web pages** (Zotero snapshots) come across only when the item has no other document, because next to a PDF a snapshot is usually the publisher's landing page. Ones left out are counted in the summary.
- **A file on its own in Zotero**, with no parent item, becomes a document of its own, filed into its collections. When Zotero's title for it is just the filename, the title and authors come from inside the file, as for a file you add yourself.

Importing again brings in only the files a document is missing, so nothing is copied twice, and a file you removed from a document stays removed.

**Obsidian.** Press **Browse vault…**, choose a **Destination** and pick your conversion options, then press **Start import**. **Keep Obsidian syntax as is** copies wikilinks, embeds, callouts and front matter unchanged. If you'd rather not import at all, the same page explains how to open your notes folder as a vault, so both apps edit the same files.

**Notion.** Press **Browse…** and pick the unzipped folder of a "Markdown & CSV" export. Minerva strips page-ID suffixes from file names, rewrites links between pages and copies embedded files. CSV files are skipped, because Notion's per-row Markdown files hold the same content.

Obsidian and Notion imports can also **Merge into matching library documents by DOI, arXiv id, or title**, which makes a note the matching document's notes rather than a standalone note.

:::note[Desktop only]
On iOS and Android the Import tab has only the Documents section, and web page snapshots aren't offered.
:::

## Capture from the browser

The Chrome and Firefox extensions send the page you're on to Minerva. On an arXiv, OpenReview or PMLR paper page, click the extension's icon and press **Send**. Minerva comes to the front with the import form filled in, and you press **Import** to confirm. If Minerva isn't running, the extension launches it, and your browser may ask for permission first. Get the extensions from the [download page](https://aboutminerva.com/download#install-extensions).

On Android, share a link or document to Minerva from another app, or use "Open with". It lands in the Import tab for you to confirm.

On iPhone and iPad, choose **Minerva** in another app's share sheet, or **Open in Minerva** on a PDF, EPUB or Office document. The share sheet saves it for Minerva without leaving the app you're in. The next time you open Minerva with a universe open, it's waiting in the Import tab for you to confirm. **Open in Minerva** opens the app and takes you straight there.

## Discover papers

The **Discover documents** box on the Import tab searches arXiv, OpenAlex, CrossRef and Semantic Scholar. Toggle the APIs you want and press Enter to open the results in a Discover tab. The **Similar** button on a document's **Info** tab runs the same kind of search for works like it.

Discover's **For you** feed recommends papers from your own library. By default it lists the works your documents cite that you haven't imported, ranked by how many of your documents cite each one. Each paper shows that count. Click it to list the documents and preview one. **Citation-similarity** asks OpenAlex for related works instead, and the count then says how many of your documents each paper is related to.

With your [alphaXiv](alphaxiv.md) account connected, Discover also has an **alphaXiv** feed with its Hot list, your For you list, papers from the people you follow there and your alphaXiv folders, and **alphaXiv** as a search source.

### Search patents

**Patents (EPO)** is a source in Discover that stays off until you switch it on for a search. It searches patents worldwide through the European Patent Office's Open Patent Services, which is free up to a weekly fair-use limit but needs a key of your own:

1. Register at [developers.epo.org](https://developers.epo.org) and create an app. Its page shows a consumer key and a consumer secret.
2. In Minerva, open **Settings → Integrations → EPO patents** and paste both. **Check** asks EPO whether it accepts them. Then click **Save**.

Type words to find in a patent's English title or abstract, or put a phrase in double quotes. A query in EPO's own query language, such as `pa="Siemens" and ta=turbine`, is sent as it is. The filings of one invention in several countries show as one result, with the applicant next to the source. Patents open on Espacenet and can't be imported into the library.

Each search uses some of your weekly allowance, and **Deep** sends several searches per query. When a search fails, such as when the allowance runs out, the **Patents (EPO)** chip turns red. Hover it to see why. The weekly allowance resets on Monday at 00:00 UTC.

## Search your library

Click **Universe search** in the icon rail, or press Cmd/Ctrl+Shift+F from anywhere, including inside a web page, to open the **All documents** page with the cursor in its search box. The last search stays, selected, so typing starts a new one. One search covers document titles, IDs, authors, categories, tags and body text, along with your notes, the other items in your sidebar, the tasks on your boards, your calendar events and your AI conversations. Git and LaTeX projects, spaces, boards, canvases, graphs and document lists match by name, and a Git project also matches by the GitHub owner and name it clones from. Tasks, finished ones included, match by title and notes. Events match by title, place and description. Conversations match by title. Spaces, hyphens and underscores count as the same, so `research gempo` finds a project named `research-gempo`. Something named exactly what you typed comes first. Among documents, metadata matches come before body-text matches, which show the matching passage. The **All**, **Documents**, **Notes**, **Tasks**, **Events** and **Chats** pills narrow the results, and **Notes** includes the sidebar items.

Add these to a search to narrow it further:

| Operator | Matches |
| --- | --- |
| `author:smith` or `author:"jane smith"` | Author names containing the text |
| `tag:draft` | Tags containing the text |
| `year:2023` | That exact publication year |
| `type:papers`, `type:notes`, `type:tasks`, `type:events`, `type:chats`, `type:all` | That kind of result |

Operators combine with each other and with plain text. `author:`, `tag:` and `year:` only narrow documents, not notes, sidebar items, tasks, events or conversations.

Click a document to preview it in a drawer, and double-click to open it in the [reader](reader.md). Clicking a task opens it on its board, and clicking an event opens it in the calendar on its next date. Arrow keys and Enter also work from the search box.

## Filter and sort

Press **Filter** to narrow the list by **Tags**, **Authors**, **Years** or **Notes** (**Has notes**). Typing in the filter menu finds matching values across every field. Each filter becomes a pill, and clicking its operator changes how it applies:

- For tags and authors, the operators are **has all of**, **is any of** and **is not**
- For years, the operators are **is any of**, **is not**, **before**, **after** and **between**

All pills apply together, and **Clear** removes them. The sort menu offers **Newest**, **Oldest**, **Title (A-Z)**, **Recently added** and **Recently opened**. It orders the list while you browse. A text search orders by relevance instead.

## Tags, lists and shortcuts

**Tags.** Add tags in a document's **Info** tab. Minerva also tags automatically. During import and reprocessing, a tag is added when its text appears in the document's abstract. A hyphenated tag such as `graph-neural` needs both parts to appear. Tags you added yourself are never removed.

**Lists.** A list is an ordered group of documents. Create one with **New list** in the sidebar's **Lists** section. Add documents with the list icon on a document card, **Add to list…** in its **More actions** or right-click menu, or by dragging them onto the list. Right-click a list to rename it, change its icon or **Pin to sidebar**. Deleting a list leaves its documents in your library.

**Shortcuts.** To file a document in the sidebar's Universe tree, drag it onto a folder, or right-click a folder and choose **Add** → **From library…**. This creates a shortcut, not a copy. A document's **Connections** tab shows its lists and shortcuts.

## Find duplicates

Minerva skips an import when the library already has its arXiv ID, OpenReview ID or DOI, and links you to the existing document. arXiv, OpenReview and PMLR imports also compare the title and the first author's surname, which catches the same paper arriving under a different identifier.

To review what's already there, use Settings → Maintenance → **Find duplicate documents** → **Scan for duplicates**. Open the copies to compare them, then delete the ones you don't want. Minerva doesn't merge or remove anything itself.

## Make scanned PDFs searchable

On-device text recognition reads scanned and image-only PDFs, so they search like any other. It runs on import, and you can turn that off with **OCR for scanned documents** in Settings → Universe. To run it by hand, open the **Files** section of the document's **Info** tab and press **Run OCR**.

:::note[macOS only]
OCR uses Apple's Vision framework and is only available in the macOS app.
:::

## Manage documents

Cmd/Ctrl-click or Shift-click to select several rows, then right-click to open them, add them to a list or delete them. A document's details panel holds the rest, under **Info**. Edit the title, abstract, authors, dates and other metadata, and **Export citation** as BibTeX or RIS. **Add file** and **Add URL** attach more files, and **Set as main** picks the one the reader shows. The **Files** section starts with **Save a copy…**, **Export…** to Word, PDF and other formats (see [Export to Word and PDF](export.md)) and **Reveal** (not on phones), **Run OCR**, and **Reprocess** to rerun extraction. **Move document to trash…**, at the bottom, sends the document's folder to the system trash and drops it from search and the citation graph.

Settings → Maintenance has **Reprocess documents** for the whole library, **Reindex library** to rebuild search and citation links from the files on disk, and **Merge two authors** to fold a duplicate author profile into another.

## Where it's stored

Each document is a folder in your universe holding its file, `metadata.yaml`, `attachments.json`, `tags.yaml` and any notes and annotations. Lists are saved in `research-platform.json` at the universe root, and the tag library in `.research-platform/tag-registry.json`. The search index in `.research-platform/index.db` rebuilds from these files. See [data and storage](../architecture/data-and-storage.md).

## Related

- [Reader](reader.md), [Notes and writing](notes-and-writing.md) and [Knowledge graph](knowledge-graph.md)
- [Integrations](integrations.md) for Zotero sync and exports
- [The import pipeline](../architecture/import-pipeline.md) and [search](../architecture/search.md)
