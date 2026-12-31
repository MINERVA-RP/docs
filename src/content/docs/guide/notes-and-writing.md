---
title: "Notes and writing"
description: "Write in a block editor that saves plain Markdown, with math, diagrams, links to your papers, and LaTeX projects you can compile."
---

Notes are written in a block editor and saved as plain Markdown files, with math, diagrams and links to everything else in your library. Use them for reading notes, literature surveys and drafts.

<Screen id="note" alt="A literature survey in the note editor, with links to papers, a comparison table and inline math" />

## Create a note

Right-click a folder or empty space in the sidebar's Universe tree and choose **New** → **Note**. The note opens with its title ready to type, and Enter goes on to the text. On a phone, go to **Library → Notes**, open the folder you want and tap the **+** button at the bottom right. Every paper also has its own note in the reader's [**Artefacts** tab](reader.md).

To bring in Markdown files you already have, choose **Add** → **From this device…**. To import a whole vault or export, see [Library and import](library-and-import.md).

Notes save as you type. Renaming the title renames the file, and links to the note from your other notes follow it. They also follow when you move the note, or rename or move its folder. A title can have any character. Where a file name can't, as with a colon or a slash, the file gets one that looks like it.

## Write with blocks

Type `/` to open the block menu. It holds headings, quotes, lists, check lists, code blocks with syntax highlighting, dividers, tables and images, along with the blocks below. Drag a block by its handle to move it, or on a phone use the bar above the keyboard, which also holds the formatting buttons.

| In the `/` menu | What it does |
| --- | --- |
| **Citation or link** | Finds a document or note to [link, cite or embed](#link-cite-and-embed) |
| **Callout** | A colored box for a remark, a tip or a warning |
| **Math** | A LaTeX equation block |
| **Mermaid**, **Graphviz** | A diagram drawn from text |
| **Embed** | A note, canvas or document shown inside this note |
| **YouTube** | A playable video from its URL |
| **Date**, **Date (long)**, **Time**, **Timestamp** | Inserts the current value as text |
| **Ask AI about this note** | Opens the assistant with the note attached |
| **Dictate** | Starts voice typing at the cursor |

You can also type Markdown, and it takes effect as you go. `**bold**`, `*italic*`, `~~struck~~` and `` `code` `` format the words, three backticks and a language start a code block, `$$` starts an equation, and `> [!note]` a callout. A colon and a name, as in `:smile`, finds an emoji. In a table, Tab in the last cell adds a row. Cmd/Ctrl+Enter ticks a check box, and leaves a code block.

The editor only offers formatting that Markdown can store (bold, italic, strikethrough and inline code). Tables keep one header row.

## Paste and drop

Text pasted from a web page, Word, Google Docs, a spreadsheet, a code editor or a Markdown file keeps its headings, lists, tables and code. Paste or drop a picture, a video or a sound file to add it to the note.

Drag documents, notes and canvases from the sidebar, a list or your search results into a note to link them where you drop them. Dropped at the edge of the pane, they open beside the note instead. A document dropped from outside the app is added to your library and linked.

## Write math

Type `$x^2$` for inline math, and it renders when you close the `$`. Amounts of money such as `$5 to $6` stay as text. Use **Math** in the `/` menu for an equation on its own line. Click any equation to edit it, with buttons for common snippets such as fractions and sums. Math renders with KaTeX and saves as ordinary `$...$` and fenced `math` blocks. Pasted Markdown containing `$...$` or `$$...$$` becomes math too.

## Draw diagrams

Choose **Mermaid** or **Graphviz** from the `/` menu, then write the diagram's source. Click a diagram to edit it. Both save as fenced code blocks, so other Markdown tools still show the source.

## Link, cite and embed

Type `@` or `[[` to link to anything. The menu searches as you type and offers:

- **Documents** and **Notes**, to link to one by its name
- **Cite**, to cite a paper as "(Haddad and Cole, 2020)" or, within a sentence, "Haddad and Cole (2020)"
- **Embed canvas**, to show a read-only snapshot of a [canvas](canvas.md), with **open canvas** to edit it
- **Embed notes** and **Embed document notes**, to show another note, or a paper's own note, inline
- `Create note “…”`, to make a note of that name in the same folder and link to it

Embedding a document through **Embed** in the `/` menu shows a preview of the file beside its note.

Cmd/Ctrl+K links the words you've selected, to a web address or to anything in your universe, and edits the link the cursor is in. The toolbar over a link has **Open link**, **Edit link** and **Remove link**. Web addresses you type become links.

Cmd/Ctrl-click a link to follow it. A link to a paper opens its preview drawer, and Cmd/Ctrl-double-click opens the full paper. In reading mode a plain click follows a link.

Obsidian-style links in your files, such as `[[Note]]`, `[[Note|alias]]`, `[[Note#Heading]]` and `![[image.png]]`, are kept as written and resolved by name. When a link points to a note that doesn't exist, Minerva opens the note of that name if it's in another folder, and otherwise asks before creating it.

### Quote a paper

A passage that you drag, copy or add from the [reader](reader.md#take-passages-to-a-canvas-or-a-note), the [Highlights page](highlights.md) or a canvas goes in as a quote with a citation such as "(Vaswani et al., 2017, p. 3)". A short one pasted into a sentence goes in as quoted words. A figure goes in as a picture with its caption. Cmd/Ctrl-click the citation to open the paper at that passage.

### See what connects to a note

Press **Show details** and open **Connections**. **Outgoing** lists what the note links to, and **Backlinks** the notes, canvases, board tasks and calendar events that link to it. **Linked items** holds the connections you make by hand, and **Graph** draws them all. The **Info** tab has the note's word count and its files. The panel opens beside the note or over it, depending on the room, as in the [reader](reader.md#open-a-document).

## Change how you view a note

The toolbar switches between three views:

- **Rich text**, the block editor
- **Split raw markdown and preview**
- **Raw markdown**

Changing the view keeps your place in the note.

In rich text, **Switch to reading mode** makes the note read-only. Settings → Editor → **Open notes in reading mode** makes that the default. Notes with two or more headings get an outline rail you can click to jump around, and **Find** or Cmd/Ctrl+F searches within the note. With text selected on one line, find opens already searching for it, starting at the text you selected.

Front matter at the top of a file shows as a collapsed properties line and is saved exactly as written. Edit it in the Markdown view. HTML, footnote definitions and `%%` comments are also kept as written.

The preview shows HTML in a note the way GitHub does, so `<details>`, `<kbd>`, `<sub>`, `<br>`, `align` and image `width` work. Scripts, styles and anything else GitHub removes are left out, and HTML comments are hidden. Rich text shows a block of HTML as its source.

## Listen, dictate and ask

- **Read this note aloud** in the toolbar reads it with your chosen voice. Right-clicking selected text, a formula or a diagram also gives **Read aloud**, with **Read the selection**, **Read the whole note** and **Stop reading**. Equations are announced as "Equation" rather than spelled out, and diagrams are skipped. See [Listen to a paper](reader.md#listen-to-a-paper) for the voice settings.
- **Dictate** in the `/` menu or the microphone in the toolbar inserts speech at the cursor.
- Type `/ai` followed by an instruction to start an [AI assistant](research-assistant.md) chat with the note, up to the cursor, attached. Nothing is sent until you press Enter.
- Ask the assistant to change the note on screen, such as "add this under Results" or "put a summary here", and it edits just that part. "Here" means your cursor. What you've typed is saved first, and the note updates in place.
- Right-click text you've selected, a math block or formula, or a diagram for **AI assistant**. **Ask about** and **Explain** open a small bubble beside it to ask the assistant there, as in the [reader](reader.md#ask-the-assistant). The conversation is saved with your other chats, and **Open in assistant** carries it on in the panel. On selected text the menu also has **Add the selection to the chat**, which quotes it in your next message in the assistant panel, and **Send note to AI** and **Summarize note**, which attach the whole note. Right-clicking a word you haven't selected keeps the system's menu, with its spelling suggestions.
- **Ask AI** at the start of the toolbar that appears over selected text opens the same bubble for the selection.

:::note[Platform differences]
Dictation runs on desktop, where it needs a downloaded speech model, and on iOS and Android, which use the phone's own speech recognition. The **AI assistant** menu is desktop only. Phones keep their own selection menus.
:::

## Turn text into tasks

Select text in a note, right-click it and choose **Add to board…**. The menu on a block's handle has it too. Each item of a list becomes a task. Other text becomes one task, with its first line as the title and the rest as its notes. Choose the board and, if you like, a due date, then press **Add**. Each task links back to the note. See [Boards](task-boards.md).

## Export a note

The toolbar's **Export** menu has **Save as Markdown**, **Word document…**, **PDF…** and **Other formats…**. The last three open the Export window, which also makes OpenDocument, HTML and LaTeX, turns links to your papers into citations and typesets the PDF. See [Export to Word and PDF](export.md). **Print…** (Cmd/Ctrl+P) opens the note as a page in your default browser instead, styled as Minerva shows it, for its print dialog. On iOS and Android the menu has **Save as Markdown** only, and it opens the share sheet, where **Save to Files** or another app takes the file.

The **Info** tab in the note's details has the share buttons, and its **Files** section starts with **Save a copy…** and **Reveal** (not on phones). See [Sync and sharing](sync-and-sharing.md).

## Write LaTeX projects

A LaTeX project is a folder of source files with an editor, a compiler and a PDF preview side by side. Right-click in the Universe tree and choose **New** → **Project**, then **Start from template** for a folder with a starter `main.tex`, or **Reference a folder…** to point at an existing folder without copying anything.

In a narrow pane the file tree steps aside. If there still isn't room for both the code and the PDF, **Show PDF** and **Show code editor** in the toolbar switch between them.

- **Complete as you type.** `\` suggests commands, with your project's own first. Those are anything defined with `\newcommand`, `\renewcommand`, `\DeclareMathOperator`, `\NewDocumentCommand`, `\DeclarePairedDelimiter` or `\def` in any of its `.tex`, `.sty` or `.cls` files. Choosing one inserts a placeholder for each required argument, and the suggestion shows how many arguments it takes and which file defines it. `\begin{` suggests the project's environments and theorems, `\ref{` the labels from every file, and `\cite{` the keys in its `.bib` files. Edits you haven't saved count too.
- **AI suggestions as you type.** Pause at the end of a line, or before only closing brackets, and your AI model suggests how the sentence or line goes on, in gray after the cursor. Tab accepts all of it, Cmd/Ctrl+Right Arrow accepts the next word, and Escape or typing something else dismisses it. Suggestions use your project's own macros. They're on by default and need an AI provider set up. Each one sends the text around the cursor to that provider, as [Models and privacy](models-and-privacy.md#suggestions-as-you-type) describes. Turn them off under Settings → LaTeX → **AI suggestions as you type**.
- **See the math.** Rest the pointer on an equation, inline or displayed, and it appears as it will print, with the document's own `\newcommand`s and `\DeclareMathOperator`s. Turn it off under Settings → LaTeX → **Math preview**.
- **Check style and format.** With Settings → LaTeX → **Style check** on, ChkTeX underlines what it flags in the open file as you type, such as a space before punctuation or the wrong dash. **Format Document** in the editor's right-click menu (Shift+Alt+F) reindents the file with latexindent, following a `latexindent.yaml` in the file's folder if there is one. On macOS latexindent needs the Perl module File::HomeDir, which macOS doesn't come with. Settings → LaTeX says when it's missing, and `sudo cpan File::HomeDir` in Terminal installs it.
- **Compile.** Press **Compile** or Cmd/Ctrl+Enter. Cmd/Ctrl+S saves the file and compiles too. Edits in the folder's open files are saved first. If one can't be saved, nothing is compiled and a message names the file. While a build runs, the button is **Stop**, and a build stops by itself after five minutes. When a build fails or is stopped, the PDF of the last good one stays in place.
- **Choose what to build.** The arrow beside **Compile** lists every file in the folder that starts a document with `\documentclass` (including one written as `\expandafter\documentclass\expandafter[\mode]{book}`, which some books use to set their options at build time), with its title and class, so you never have to find the right file first. Standalone figures and `subfiles` chapters are listed separately. When you open a `.tex` file and the choice is clear (the file is a document itself, it names its root with `% !TEX root`, or the folder has a single document or a top-level `main.tex`), Minerva picks it for you. The same menu sets the engine (pdfLaTeX, XeLaTeX or LuaLaTeX), unless the document asks for one with a `% !TEX program` line, and **Don't compile this folder** turns compiling off until you choose a document again. Picking a document that has never been compiled builds it straight away. What you choose here is saved in the folder, in `.minerva/latex.json`, so every editor open on the folder builds the same document, and the choice travels with the folder when it syncs. A document Minerva picks for you isn't written there, so a folder you only open stays as it was. A folder that names no engine uses the default engine in Settings → LaTeX, which **LaTeX settings** at the bottom of the menu opens.
- **Keep build files apart.** **Build files** in the same menu puts everything the build makes, the PDF included, in a `build` folder beside the document instead of next to it. **Clean up build files** deletes the `.aux`, `.log` and the rest, and keeps the PDF. A `.latexmkrc` that sends the output somewhere else is followed too.
- **Build with a recipe.** To build with something other than latexmk, add a recipe under Settings → LaTeX → **Recipes** and choose it under **Build with** in the Compile menu. A recipe is a list of commands that run in order in the document's folder, stopping at the first that fails. `%DOC%` in a command stands for the document's name without `.tex`, and `%OUTDIR%` for its build folder. The folder saves only the recipe's name. Its commands stay in your settings, so a folder from someone else can't make Minerva run commands of its own.
- **Count words.** The Compile menu shows the document's word count with TeXcount, the files it includes counted too, and the words in headings and captions apart.
- **Read errors.** The console button at the right of the toolbar shows how many errors and warnings the last build left, and opens the panel at the bottom of the editor. Each device remembers whether the panel is open and how tall it is, so opening it on one computer doesn't open it on the others. **Problems** lists them, mistakes in the bibliography included. Click one with a file and line to jump there. **Output** has the full latexmk and engine log, and its `file:line` references are links too. A failed build opens **Problems** by itself. When a build stops because a package, class or style file isn't installed, **Problems** names the file, and **Install** finds the TeX Live package that has it, installs it with tlmgr and builds again. Installing into MacTeX asks for your Mac's administrator password in the system's own dialog. A TeX Live from an earlier year installs from that year's final archive, since the current repository no longer serves it.
- **Use a terminal.** **Terminal** in the same panel is a shell in the project folder. Its shell keeps running when you close the panel, and Cmd/Ctrl-clicking a `path:line` in its output opens that line in the editor. While it has focus, its keys go to the shell, so Ctrl+S there is the shell's rather than a save. See [In the terminal](workspace.md#in-the-terminal). Source control has a terminal button that opens it as well.
- **Move between source and PDF.** Double-click the PDF to jump to the matching source line, or use the SyncTeX buttons between the panes. **Auto-sync scroll** keeps both sides aligned as you scroll either one. It's also in Settings → LaTeX.
- **Check references.** **References** lists the project's bibliography, matched against your library, and **Reference graph** draws it.

To send a project to someone who works in Word, press **Export** in its toolbar. It converts the project, bibliography and figures included, to Word, OpenDocument, HTML or Markdown. See [Export to Word and PDF](export.md).

Compiling runs `latexmk`, so it needs a TeX distribution such as MacTeX, TeX Live or MiKTeX installed. Settings → LaTeX lists the TeX programs Minerva finds and the tools some features use (tlmgr, ChkTeX, latexindent and TeXcount), with their versions, and says when one is installed but doesn't run.

:::note[Desktop only]
Compiling and the terminal aren't available on iOS or Android. A LaTeX project synced to a phone opens in the plain editor, which doesn't suggest completions, from the project or from AI. An iPad gets the full editor with its suggestions, except in a narrow split view, where it switches to the plain one.
:::

### Use source control

**Add** → **From Git repository…** in the tree clones a repository that opens in the same editor. When a folder is in a git repository, the toolbar's branch button opens **Source control** in the panel at the bottom.

- **Changes** lists the files that changed. Stage them one at a time or all at once, click a file to open it, or view what changed in it. With nothing staged, **Commit** commits everything. Open edits are saved first, and if a file can't be saved, a message says so and it isn't staged or committed. The file in which Minerva keeps a LaTeX project's layout, `.workspace.space`, isn't listed.
- **Pull** and **Push** talk to the remote. Pushing a branch that isn't on the remote yet publishes it.
- **Resolve a conflict.** When a pull conflicts with your commits, both versions are marked in the files. Edit each file to what it should be and stage it, then press **Continue**. **Abort** puts your commits back as they were, and asks first.
- **History**, beside **Changes**, lists the branch's commits and its upstream's beside a graph of where they branch and merge. Click a commit to see its message and the files it changed, then a file to see what that commit changed in it. **Show all branches** in the toolbar adds every other branch and tag.

History needs the desktop's git, so iOS and Android show only **Changes**.

## Earlier versions

With Git autocommit on, your universe saves a version of every note that changed, every 5 minutes by default. To look back, press **Version history** in the note's toolbar, choose it in the command palette, or right-click the note in the Universe tree and choose **Version history**.

The list beside the preview has the note's versions by day, newest first, with **Current version** at the top. Click one, or step through them with the arrow keys, to read the note as it was then. **Show changes** marks what changed since the version before it. **Restore this version** makes it the note's text again. The text it replaces is saved as a version first, so you can go back to that too. When it can't be saved, because autocommit is off or a sync is still running, Minerva asks before replacing it.

A note keeps its versions when you rename or move it. Versions saved on your other devices appear once they sync, and when they come from more than one Git identity, each one says whose it is. A note inside a repository you added from Git lists that repository's commits.

When autocommit is off, the list is empty and **Turn on autocommit** starts it, saving the first version straight away. See [Sync and sharing](sync-and-sharing.md).

:::note[Desktop only]
Version history needs the desktop's git, so it isn't available on iOS or Android.
:::

## When a file changes outside Minerva

An open note reloads when another app, sync or Git changes its file. If you also have unsaved edits, Minerva pauses saving and asks you to choose **Use the version on disk**, **Keep my version** or **Save mine as a copy**. If the file was deleted or moved, the first choice is **Discard my edits**. Files open in a **Files** widget or a LaTeX project work the same way.

When a note can't be saved, for example because the disk is full, a banner says why. Your edits are kept as long as Minerva stays open. **Try again** saves them, and **Save a copy…** puts them in another place.

## Where it's stored

- Notes are `.md` files under `notes/` in your universe, and they read normally in any Markdown tool. Obsidian can open the same folder as a vault.
- Pasted images go in `_assets/<note name>/` next to the note.
- A paper's own note is `notes.md` in its folder, and its other notes are in `artefacts/`.
- LaTeX projects are ordinary folders in the tree.

To keep a history of your universe in Git, turn on **Git autocommit** in Settings → Universe. See [Sync and sharing](sync-and-sharing.md) and [data and storage](../architecture/data-and-storage.md).

## Related

- [Reader](reader.md), [Highlights](highlights.md) and [Canvas](canvas.md)
- [Knowledge graph](knowledge-graph.md) for links across notes and papers
- [AI assistant](research-assistant.md), which can search and write notes
- [Keyboard shortcuts](../reference/shortcuts.md)
