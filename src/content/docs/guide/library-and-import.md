---
title: "Library and import"
description: "Bring papers into Minerva from links, files and other tools, then find them again with search, filters, tags and lists."
---

The library holds every document in your universe, the folder Minerva keeps your work in. Paste a link or drop in files, and Minerva fetches or reads the details and files the document with the rest of your work.

<Screen id="library" alt="The library, a searchable list of papers with their authors and abstracts, beside the folders of notes, boards and spaces" />

## Import a paper

Click **Import** in the icon rail, the column of buttons at the side of the window. The **Documents** section takes one box, with the cursor already in it. Paste what you have. The line under the box says how Minerva read it, such as **arXiv**, **DOI** or **Web page**. Press **Import** or Cmd/Ctrl+Enter.

| Paste | What you get |
| --- | --- |
| arXiv URL or ID, such as `2401.01234v2` | Full metadata and the PDF |
| OpenReview URL | Full metadata, the PDF and the venue. OpenReview asks you to [sign in](openreview.md#sign-in) first |
| NeurIPS proceedings URL | Full metadata and the PDF |
| PMLR URL, or a cite key such as `pmlr-v32-silver14` | Full metadata and the PDF |
| DOI | The arXiv version if OpenAlex finds one, otherwise an entry filled in from CrossRef and OpenAlex, possibly without a PDF |
| Link to a PDF | The PDF |
| Any other web page | A web link, titled from the page |

For a DOI, a PDF link or a web page you can also fill in **Title**, **Authors** and **Abstract** before importing.

To keep a copy of a web page rather than its link, tick **Save a PDF snapshot of the page**. If the page can't be rendered, it imports as a web link and a notification says why.

Hovering **Import** opens a small version of the box, and what you paste there is imported when you press its **Import** button. Citation cards in the [reader](reader.md), a document's References list and references in the [graph](knowledge-graph.md) also have import actions that fill in this form.

### Add files

Drop files anywhere in the window, as many as you like, or press **Browse files…** on the Import page. Minerva takes PDF, Word (`.docx`), Excel (`.xlsx`, `.xls`), PowerPoint (`.pptx`), EPUB, Markdown, LaTeX (`.tex`) and plain text (`.txt`, `.rst`), but no pictures. Drop a folder to add every document in it, subfolders included.

The files are copied into the library at once. Minerva takes the title and authors from the file where it keeps them (a PDF's title, or the properties of a Word, PowerPoint, Excel or EPUB file) and otherwise uses the file's name. You can correct both afterwards on the document's **Info** tab.

Where you drop a file decides where else it goes:

- **On a list, a note or a canvas**, it goes there as well as into the library.
- **On a folder, in the sidebar or on its page**, a document goes into the library with a link to it in the folder. A Markdown or `.txt` file becomes a note in the folder instead.
- **On a board**, it becomes a [card](task-boards.md#attach-files) or an attachment, and doesn't go into the library.

The Import page lists the files and how far each one is, with any that failed at the top. **Try again** repeats a failed one, and **Stop** drops the ones still waiting. When you add files from another page, a message tells you what became of them and offers **Undo**. On a note or a canvas, Cmd/Ctrl+Z takes back the link or the card, and the document stays in your library.

### Import a batch

Paste several items separated by spaces, commas, semicolons or line breaks. A batch can mix arXiv IDs, OpenReview URLs and DOIs. NeurIPS, PMLR, PDF and web links go one at a time. Requests are paced to stay within each source's rate limit, so a long batch takes a while. The page shows a checklist and the time left to fetch, and anything that fails stays in the box for a retry.

After importing, Minerva extracts text and references, fetches metadata from CrossRef and OpenAlex, matches tags and indexes the document for search. The progress bar covers all of it in three steps (fetching, extracting and linking), so it isn't full while work remains. A single import opens when it finishes if you're still on the Import page, and a batch leaves you where you are. [The import pipeline](../architecture/import-pipeline.md) has the details.

## Bring an existing library

The other sections of the Import page bring in whole collections.

**Zotero.** Choose a **Source**, either **Zotero Web API**, with the **User ID** and **API key** from zotero.org/settings/keys, or **Local Zotero data folder**, which is opened read-only and works while Zotero is running. Press **Test connection**, then **Import library**. Items you already have, matched by DOI, arXiv ID, or title and year, are skipped and their Zotero tags merged. Collections become a folder tree under a "Zotero" folder, reader highlights appear in the PDF viewer and child notes are saved. The text, figures and references of the imported documents aren't extracted yet. The **Reprocess documents** button under the result takes you to Settings → Maintenance, where you run it. To stay in step with Zotero or push back to it, see [Integrations](integrations.md).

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
On iOS and Android the Import page has only the Documents section, and web page snapshots aren't offered.
:::

## Capture from the browser and other apps

The Chrome and Firefox extensions send the page you're on to Minerva. On an arXiv, OpenReview or PMLR paper page, click the extension's icon and press **Send**. Minerva comes to the front with the link in the import box, and you press **Import** to confirm. If Minerva isn't running, the extension launches it, and your browser may ask for permission first. Get the extensions from the [download page](https://aboutminerva.com/download#install-extensions).

On Android, share a link or one or more documents to Minerva from another app, or use "Open with". On iPhone and iPad, choose **Minerva** in another app's share sheet, or **Open in Minerva** on a PDF, EPUB or Office document. Documents go straight into your library. A link waits in the import box for you to confirm.

The iPhone and iPad share sheet saves what you share without leaving the app you're in, and Minerva takes it in the next time you open it with a universe open. **Open in Minerva** takes you straight there.

## Discover papers

The **Discover documents** box on the Import page searches arXiv, OpenAlex, CrossRef and Semantic Scholar. Toggle the APIs you want and press Enter to open the results in a Discover tab. The **Similar** button on a document's **Info** tab runs the same kind of search for works like it.

Discover's **For you** feed recommends papers from your own library. By default it lists the works your documents cite that you haven't imported, ranked by how many of your documents cite each one. Each paper shows that count. Click it to list the documents and preview one. **Citation-similarity** asks OpenAlex for related works instead, and the count then says how many of your documents each paper is related to.

With your [alphaXiv](alphaxiv.md) account connected, Discover also has an **alphaXiv** feed with its Hot list, your For you list, papers from the people you follow there and your alphaXiv folders, and **alphaXiv** as a search source.

### Search patents

**Patents (EPO)** is a source in Discover that stays off until you switch it on for a search. It searches patents worldwide through the European Patent Office's Open Patent Services, which is free up to a weekly fair-use limit but needs a key of your own:

1. Register at [developers.epo.org](https://developers.epo.org) and create an app. Its page shows a consumer key and a consumer secret.
2. In Minerva, open **Settings → Integrations → EPO patents** and paste both. **Check** asks EPO whether it accepts them. Then click **Save**.

Type words to find in a patent's English title or abstract, or put a phrase in double quotes. A query in EPO's own query language, such as `pa="Siemens" and ta=turbine`, is sent as it is. The filings of one invention in several countries show as one result, with the applicant next to the source. Patents open on Espacenet and can't be imported into the library.

Each search uses some of your weekly allowance, and **Deep** sends several searches per query. When a search fails, such as when the allowance runs out, the **Patents (EPO)** chip turns red. Hover it to see why. The weekly allowance resets on Monday at 00:00 UTC.

## Search your library

Click **Library** at the top of the sidebar or **Search library** in the icon rail, or press Cmd/Ctrl+Shift+F from anywhere, including inside a web page. The **Library** page opens with the cursor in its search box. The last search stays, selected, so typing starts a new one. With nothing typed, a button under the box lists every document, and below it is your [graph](knowledge-graph.md).

One search covers:

- **Documents**, by title, ID, author, category, tag and body text.
- **Notes and the other items in the sidebar.** Notes match by name and text. Projects, repositories, spaces, boards, canvases, graphs and lists match by name, and a repository also by the GitHub owner and name it clones from.
- **Highlights**, by the highlighted words and your comment on them.
- **Tasks** on your boards, finished ones included, by title and notes.
- **Calendar events**, by title, place and description.
- **Chats** with the assistant, by title.

Spaces, hyphens and underscores count as the same, and accents don't matter, so `research gempo` finds a project named `research-gempo` and `munoz` finds Muñoz. A link to a paper finds that paper, as its arXiv ID or DOI does, and **Import** adds it when it isn't in your library. Something named exactly what you typed comes first. Among documents, metadata matches come before body-text matches, which show the matching passage.

The **All**, **Documents**, **Notes**, **Highlights**, **Tasks**, **Events** and **Chats** pills narrow the results and show how many of each there are. **Notes** includes the other sidebar items. With **Highlights** picked, **Open in Highlights** continues on the [Highlights](highlights.md) page, where you can browse the highlights of every document.

Add these to a search to narrow it further:

| Operator | Matches |
| --- | --- |
| `author:smith` or `author:"jane smith"` | Author names containing the text |
| `tag:draft` | Tags containing the text |
| `year:2023`, `year:2010-2020`, `year:>2020` or `year:<=2015` | That publication year or range of years. `2010-2020` has both of its ends in it |
| `type:documents`, `type:notes`, `type:highlights`, `type:tasks`, `type:events`, `type:chats`, `type:all` | That kind of result |

Operators combine with each other and with plain text. One with a value it doesn't know, such as `type:books`, finds nothing. `author:`, `tag:` and `year:` are about documents, so with one of them the results hold only documents and the highlights in them.

### Open, preview and select

Documents and notes respond the same way in the search results, on a list and on the [Dashboard](dashboard.md). On the Dashboard they can't be selected.

| To | With the mouse | From the keyboard |
| --- | --- | --- |
| Preview it in a drawer | Click it | Space |
| Open it | Double-click it | Enter |
| Open it in a tab of its own that stays | Cmd/Ctrl-click it | Cmd/Ctrl+Enter |
| Select it | Click its check box, or Shift-click for a range | X |

With documents selected, a bar offers **Side by side**, **Add to list**, **Tags**, **Mark as** and **Delete** for all of them, and the assistant can see which ones you picked. On a list's page, the bar has **Remove from list** instead of **Side by side** and **Delete**.

The down arrow goes from the search box into the results, and / goes back. On a document, L adds it to a list, T opens its tags and R marks it as read. Cmd/Ctrl+A selects everything and Esc clears the selection.

Other results open on a single click. A task opens on its board, an event in the calendar on its next date, and a highlight at its place in the document.

## Filter and sort

Press **Filter** to narrow the list by **Tags**, **Authors**, **Years**, **Reading status** or **Notes** (**Has notes**). Typing in the filter menu finds matching values across every field. Clicking an author or a tag in the results adds it as a filter and keeps the search. Each filter becomes a pill, and clicking its operator changes how it applies:

- For tags and authors, the operators are **has all of**, **is any of** and **is not**
- For years, the operators are **is any of**, **is not**, **before**, **after** and **between**. Either end of **between** can be left open
- For reading status, the operators are **is any of** and **is not**

All pills apply together, and **Clear filters** removes them. While a filter is set, the results hold only documents and the highlights in them.

The sort menu offers **Newest**, **Oldest**, **Title (A-Z)**, **Recently added** and **Recently opened**. A search is sorted by **Relevance** unless you pick another order, and any other order lists the documents first and everything else after them.

## Keep track of what you've read

Mark a document as **Unread**, **Reading** or **Read** with **Mark as** in its right-click menu, in its preview, or under **Reading status** on its **Info** tab. **No status** takes the mark off. Only you set it, so opening a document doesn't change it, and a document you never marked counts as unread when you filter. The Dashboard's [reading queue](dashboard.md#whats-on-the-page) is built from these marks.

## Tags, lists and folders

**Tags.** Add tags on a document's **Info** tab, or right-click one or more selected documents and choose **Tags…**. Minerva also tags automatically. During import and reprocessing, a tag is added when its text appears in the document's abstract. A hyphenated tag such as `graph-neural` needs both parts to appear. Tags you added yourself are never removed.

**Lists.** A list is an ordered group of documents. Create one with **New list** in the sidebar's **Lists** section. Add documents with **Add documents** on the list's page, with **Add to list…** in a document's right-click menu, or by dragging them onto the list. On the page, drag a document to another place or press Option/Alt with the up and down arrows to move it, and press Backspace or choose **Remove from list** to take it off. Right-click a list to rename it, change its icon, open it in a split or **Pin to sidebar**. Deleting a list asks first and leaves its documents in your library.

**Folders.** To file a document in the sidebar, drag it onto a folder, or right-click a folder and choose **Add** → **From library…**. This makes a document link there, not a copy, and **Remove from folder…** in the link's menu takes it out again. A document's **Connections** tab shows its lists and folders.

## Find duplicates

Minerva skips a link or an ID when the library already has its arXiv ID, OpenReview ID or DOI, and links you to the existing document. arXiv, OpenReview and PMLR imports also compare the title and the first author's surname, which catches the same paper arriving under a different identifier.

A file is skipped only when Minerva is certain, because it's the same file, has the same arXiv number, or has a known document's DOI and title on its first page. The Import page then says it's already in your library and offers **Add a copy**. A file that only resembles a document you have is added, and Minerva names the other one so you can compare them.

To review what's already there, use Settings → Maintenance → **Find duplicate documents** → **Scan for duplicates**. Open the copies to compare them, then delete the ones you don't want. Minerva doesn't merge or remove anything itself.

## Make scanned PDFs searchable

On-device text recognition reads scanned and image-only PDFs, so they search like any other. It runs on import, and you can turn that off with **OCR for scanned documents** in Settings → Universe. To run it by hand, open the **Files** section of the document's **Info** tab and press **Run OCR**.

:::note[macOS only]
OCR uses Apple's Vision framework and is only available in the macOS app.
:::

## Manage documents

Right-click a document anywhere, or use the menu on its card, to open it, open it in a split, preview it, add it to a list, tag it, mark it, share it, copy its citation or link, or delete it. Its details panel holds the rest, under **Info**. Edit the title, abstract, authors, dates and other metadata, and **Export citation** as BibTeX or RIS. **Add file** and **Add URL** attach more files, and so does dropping files on the **Attachments** section. **Set as main** picks the one the reader shows. A document that has no file yet has **Add file** on its page, and a file dropped there is attached to it. Deleting or replacing a file asks first and can be undone. The **Files** section starts with **Save a copy…**, **Export…** to Word, PDF and other formats (see [Export to Word and PDF](export.md)) and **Reveal** (not on phones), **Run OCR**, and **Reprocess** to rerun extraction.

**Delete…** asks first and says how many other documents cite this one or link to it. Its notes and highlights go with it, and you can [undo the deletion](workspace.md#undo-a-change). Once it can't be undone any more, its files go to the system trash. Changes to tags, authors and other details can be undone too.

Settings → Maintenance has **Reprocess documents** for the whole library, **Reindex library** to rebuild search and citation links from the files on disk, and **Merge two authors** to fold a duplicate author profile into another.

## Where it's stored

Each document is a folder in your universe holding its file, `metadata.yaml`, `attachments.json`, `tags.yaml`, `reading-status.json` if you marked it, and any notes and annotations. Lists are saved in `research-platform.json` at the universe root, and the tag library in `.research-platform/tag-registry.json`. The search index in `.research-platform/index.db` rebuilds from these files. See [data and storage](../architecture/data-and-storage.md).

## Related

- [Reader](reader.md), [Notes and writing](notes-and-writing.md) and [Knowledge graph](knowledge-graph.md)
- [Integrations](integrations.md) for Zotero sync and exports
- [The import pipeline](../architecture/import-pipeline.md) and [search](../architecture/search.md)
