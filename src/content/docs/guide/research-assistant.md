---
title: "AI assistant"
description: "Chat with a model that can search your library, read your documents, write notes, and run research plans you approve."
---

The AI assistant is a chat that works inside your library using real tools. It searches your documents and notes, reads what you have open, finds papers online, and writes notes or edits canvases when you approve. What it says links to the documents and notes it means, so you can check it. It only runs when you ask it to, on the model you choose, unless you set up a [routine](routines.md) to run on its own. See [Models and privacy](models-and-privacy.md) to pick a model.

<Screen id="ai" alt="The AI assistant beside an open document, answering a question about the library with a comparison table" />

## Open it

Click **AI assistant** in the sidebar (the brain icon) or press <kbd>Cmd/Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>I</kbd> ([rebindable](../reference/shortcuts.md)). The panel docks to the right or the bottom, and **Open in a tab** moves the chat into a tab beside your other tabs. Close that tab to bring the chat back to the panel.

<Screen id="ai-full" alt="The same conversation in its own tab, with past chats listed alongside" />

You can also start from where you are:

- **Dashboard.** Type in the **Search everything, or ask the assistant…** box and choose **Ask the assistant**.
- **A document.** Use **Ask AI about this document…** in its details panel. Your selected text goes along if you have any.
- **A note.** Type `/ai` and choose **Ask AI about this note**. The note down to your cursor is attached, and you press Enter when ready.
- **Selected text.** Right-click a selection in a document, a note, the code editor or a Markdown preview and choose **Add the selection to the chat** under **AI assistant**. It goes into your next message as a quote.
- **[Quick entry](quick-entry.md).** Type a question and choose **Ask**.
- **A [split or space](workspace.md#split-the-screen).** Add the **Assistant** widget for a conversation of its own in a pane. Closing the widget deletes the conversation.

## Compose a message

The toolbar above the message box holds [**Routines**](routines.md) (on the desktop), a button showing the model, personality and effort in use, and **Plan**. Click the button in the middle to change any of the three. A chat keeps its own choice from its first message, and new chats start with your latest choice. The gear opens the AI settings.

If the model can't be reached, a banner above the message box says so, with **Check again** and a way to switch to or connect another service.

Type `/` for a menu of common requests, your skills, **Plan**, **Schedule** and **Routines**.

### Send, stop and edit

You can write the next message while a reply is still coming. It waits until the reply is done and then goes by itself. **Send now**, or <kbd>Cmd/Ctrl</kbd>+<kbd>Enter</kbd>, stops the reply and sends the message straight away. **Stop**, or <kbd>Esc</kbd> in the chat, stops the reply and sends nothing.

**Edit** beside a message you sent changes it and asks again. **Regenerate** under a reply asks for another answer. Both keep the version before, and the arrows under the message switch between them.

When a longer reply is done, or the assistant is waiting for your approval or your answer, and that chat isn't on screen, Minerva sends a notification.

### Attach things

- Click the plus button in the message box, or type `@` at the start of a word, and pick from your documents, notes, canvases and projects. **Choose file…** in the same list attaches a file from your computer. Escape before typing anything leaves a plain `@`.
  - A LaTeX project or repository attaches as its path, its list of files and its main file (`main.tex`, or the README). The assistant reads the rest itself when it needs it.
  - Files inside your projects show up in the results too, below the rest. One attaches as its text, PDFs included, under its path in your notes folder.
- Drag items in from the Library or the sidebar. A document attaches as its extracted text. Notes and canvases attach as text.
- Drop in or paste images and text files, paste long text, or snip a region of a PDF.

:::caution[A raw PDF is sent by name only]
A raw PDF file attached directly reaches the model only as its file name. To send its contents, import it and attach the document from your Library.
:::

### What it knows is on screen

The assistant is told what you're looking at, and the message box shows what that is, with a chip for each thing. The **×** on a chip leaves it out, and the **+** puts it back. Something you leave out stays out of every chat until you put it back or quit Minerva, and the assistant won't fall back on it when a request names nothing. It can still read it when you name it.

It knows the tab you're on, or every pane of a split and which one you're in, and what the side pane holds. It gets the open document's title, authors and page, the passage you've selected in it (the chip then says **Selection**), and the path of the note or canvas in view, with the line and section your cursor is in once you've clicked into a note. For a LaTeX project or an imported repository, it gets the project's folder, the file open in it and, for LaTeX, where the PDF builds, all as full paths. Ask it to add to "my note" and it edits the note on screen. Say "put it here" and it goes at your cursor. Ask it to fix "the tex" and it edits the file open in the project. Ask it to open something beside what you're looking at, and it splits the tab.

A document's own notes, the ones in its **Artefacts** tab, are within reach too. Ask for notes on the document you have open and the assistant asks whether they go in its notes or in a separate note, unless you've already said. Notes it puts on the document open in its **Artefacts** tab beside it, rather than in a split.

A new note goes in the folder you name, anywhere among your notes. If you don't say where, the assistant asks, offering a folder that fits and its own folder, `notes/AI/Research/`. A routine, or another app using it, has nobody to ask, so its notes go in the assistant's own folder. To change a note you already have, the assistant edits it rather than writing a new one over it.

## What it can do

The [AI tools reference](../reference/ai-tools.md) lists every tool. In short, it can:

- **Use your library.** It can search the library, read a document's full text, and open documents and notes. It finds anything in the sidebar by name, such as a LaTeX project, a repository, a folder, a board or a space, and opens it as a click would. On macOS it can also run OCR on a scanned document, which saves the recognized text for search without asking first.
- **Find more reading.** It can search arXiv, OpenAlex, Crossref and Semantic Scholar, search patents once you've added an [EPO key](library-and-import.md#search-patents), recommend from your citation graph, look things up on the web, and import a document.
- **Write.** It can save new notes in any of your folders, read and edit any of your notes (found by name, folder or text) and the notes on any document in your library. An edit changes only the part you asked about, which can be a line under a heading, a passage it rewrites or a section it removes. It reads a long note section by section rather than all at once.
- **Work on a canvas.** It can read a canvas, draw on it, and add cards for documents, notes and other items. A card can show a quote from a document. Minerva looks the quote up in the PDF first and refuses words the document doesn't have.
- **Work in your projects.** It can list the files of a LaTeX project or an imported repository, read any of them, including the text of a PDF there, and edit or create them. This reaches projects inside your universe's notes folder. A project made with **Reference a folder…** lives elsewhere, and the assistant can't reach its files.
- **Manage boards.** It can list boards, create a board, add tasks with links to documents and notes and a due date, and list, change or delete tasks. A task it marks done moves to the board's Done column, if there is one.
- **Manage your calendar.** It can list, add, change and delete events.
- **Set up routines.** It can see what runs on its own, and set up a [routine](routines.md).

Each tool call appears as a chip in the reply. One that didn't work says why in a few words. Turn off anything you don't want used under **Settings → AI assistant → Tools & connections**.

### Approve changes

Writing or editing a note, editing a canvas, editing or creating a project file, importing a document, changing or deleting an event, deleting a task and setting up a routine all pause on an approval card. You can change the proposed values, then confirm or choose **Cancel**, which tells the model you declined. An edit to a note or project file says what it does, such as **Add 3 lines to "Results" in Ideas.md**. On a large screen it also shows a before and after comparison that opens at the first change, under **Changes** when the edit has no text of its own to show, such as a deletion. A canvas edit shows a summary of its changes. If the assistant names a heading or passage that isn't in the note, it's told so before any card appears, and can try again.

:::caution[Some changes run without a card]
Creating a board, adding or changing a task, and adding an event run straight away in chat, with no card.
:::

### Answer its questions

When a request leaves a choice open that changes what the assistant would do, such as where some notes should go or which of two things you mean, it asks rather than guessing. The question appears in the chat with two to four options, the one it would pick first.

- Click an option, or press its number while the question has focus.
- Type something else under **Other answer** and press Enter.
- **Skip** leaves the choice to the assistant, which says what it chose.

The reply carries on from your answer. A [routine](routines.md), a research plan and an app using the [MCP server](#use-it-from-another-app) never ask, because nobody is there to answer.

### Set the effort

**Effort** sets how hard the assistant works per message. The levels are **Low**, **Medium** (the default), **High** and **Mad Hatter**. Every level can use the tools and searches all four catalogs. Higher levels allow more tool calls, run more queries and read more results, and at **High** and **Mad Hatter** make extra model calls to rank what they find, so they take longer and use more of your provider's quota.

### Follow its links

A reply links to the documents, notes, canvases, boards, tasks and events it mentions, and a click opens them. A link after a quotation opens the document at the quoted words. A link to a note that doesn't exist offers to create it.

### When a reply fails

A reply that fails says why in a sentence, such as `Anthropic didn't accept the API key.` or `OpenRouter is getting too many requests at the moment. Try again in 20 seconds.` Where something can be done about it, a button goes with it, such as **Change the key**, **Choose a model**, **New chat** when the conversation is longer than the model can read, or **Try again**. What the provider itself answered is in the [API call trace](#see-what-was-sent).

## Research plans

For work with many steps, click **Plan** before sending. The assistant proposes an ordered plan instead of answering, and shows it above the message box. Choose **Approve & run**, **Open in editor** to read the steps in full, or **Reject**.

Each step does one of four things. It runs a named tool, investigates a question using tools that can't write, writes up findings from earlier steps, or saves a note in the plan's own folder. Steps are checked as they finish. **Stop** pauses a running plan, and a failed or doubtful step pauses it too, so you can **Resume**, **Skip step** or **Abort**. A plan interrupted by quitting comes back paused.

:::caution[Approving a plan approves every step]
Approving a plan approves all of it. Steps run without further prompts, including any step that runs a write tool. Read the plan before approving it. Editing `plan.md` doesn't change what runs.
:::

To have a finished plan or a reply run again by itself, click **Repeat this…** to turn it into a [routine](routines.md).

## Skills, personalities and memory

Set these up under **Settings → AI assistant → Instructions**.

- **Personalities** are instructions for how the assistant works, sent as its system prompt, and a **Style** from **Precise** to **Creative**, which sets the temperature. **New personality** starts from a template (**Research assistant**, **Critical reviewer**, **Socratic tutor**, **Writing editor** or **Voice assistant**) or a blank page. **Try it** answers one question with your edits, using your default provider, before you save. The same personalities are available in every universe, and each chat keeps the one it started with.
- **Skills** are reusable instructions with a **Name**, a description of when to use them and **Instructions**. They belong to the current universe. The assistant loads a skill when its description fits your request, or type `/` and pick a skill to use it for one message.
- **Memory** is a note of facts about you, such as your field and how you like replies. **Remember things about me** is on by default. After each reply the assistant updates the note, and later chats start with it. You can edit it on that page or as a normal note. An update that would drop much of what the note already says isn't saved. When it fills up, learning pauses until you trim it.

## Quiz yourself

Right-click a document and choose **Quiz me on this document**, or click **Quiz me** on a highlight in the Dashboard's **From your highlights**. A chat starts on its own and tells the model to quiz you one question at a time, getting harder as you go and grading your answers against the document. If you have highlights in that document, it's told to draw on them.

## Talk instead of type

- **Ultraresearch.** Talk to the assistant hands-free, with no panel open. See [Ultraresearch](ultraresearch.md).
- **Dictate.** The microphone in the message box transcribes as you speak. On desktop, download a model first under **Settings → Voice & audio → Speech recognition**.
- **Conversation.** **Start hands-free conversation, best with headphones** runs a voice loop. It sends after you pause and reads the reply aloud. Press **End** to stop. On phones, wait for **Listening** before speaking, because the voice model may still be loading.
- **Read aloud.** Every reply has a **Read aloud** button, and right-clicking a reply gives **Read aloud** or **Stop reading** too. Choose the voice under **Settings → Voice & audio → Voice**, where each voice has a play button to hear it first.

### Voice conversations on desktop

On desktop, a voice conversation runs in Minerva's own voice engine, on this computer. The first time, it downloads what it needs in one go. That is speech recognition (Whisper), the voice (Kokoro) and turn detection (Silero), about 475 MB in all. The voice settings are under **Settings → Voice & audio**.

- **Your turn ends when you pause.** **Responsiveness** sets how long a pause counts. The choices are Quick, Balanced and Patient.
- **Interrupt by talking.** Start talking while Minerva speaks and its voice dips at once. Keep going and it stops and listens, and what you said becomes your next message. A cough or a short noise only dips it. **Interrupt by talking** turns this off.
- **Speakers or headphones.** Through speakers, Minerva removes its own voice from what the microphone hears, so it never answers itself. **Echo handling** on Auto decides from the output device. Choose Headphones or Speakers if it guesses wrong. Through speakers, the first few seconds Minerva speaks in a conversation can't be interrupted while it learns the room's echo, and over loud speakers a few words interrupt more reliably than a single short one.
- **Bluetooth headphones keep their sound.** Using a headset's microphone switches the headset to call quality. With **Keep Bluetooth headphones in high quality** on, Minerva listens through the computer's microphone instead.
- **Language and recognition model.** A conversation listens with the **Language** and **Recognition model** under **Speech recognition**, whether or not **Voice input (dictation)** is on. That switch only governs the microphone button for dictating.
- Until the Kokoro voice is downloaded, Minerva speaks with the macOS system voice.

:::note[Platforms]
iOS and Android use the phone's own speech recognition, with no model to download. The voice engine, the Kokoro voice and interrupting by talking are desktop only, and Intel Macs don't have them either. There a conversation pauses the microphone while Minerva speaks with the macOS system voice. Battery saver turns dictation, conversation and read aloud off.
:::

## Find and manage chats

Your chats are listed beside the conversation, or over it when there's little room. **Show chats** and **Hide chats** in the header open and close the list, and **New chat** is beside them. Pinned chats come first, then the rest by when you last used them, in groups for **Today**, **Yesterday**, **Previous 7 days** and each month before that. **Search chats…** matches titles and message text. The model writes a chat's title after the first reply.

Click the title over the conversation, or right-click a chat in the list, to:

- **Pin** it above the rest, or **Rename** it.
- **Copy as Markdown.** This copies the whole conversation, titled, with each turn under **You** or **Assistant**. Only the versions on show are included, not the ones you regenerated or edited. Reasoning and tool calls are left out, and attachments are listed by name.
- **Create note.** This saves the same Markdown as a note at the top of your notes, named after the chat, and opens it. Creating another later makes a second note rather than overwriting the first.
- **Delete** it. Minerva asks first, and **Undo** brings the chat back. Once it can't be undone, it goes to your system trash. Chats are kept until you delete them.

### Copy from a reply

A code block has **Copy** and **Copy as Markdown** in its header. Right-clicking a message gives **Copy message** and **Copy as Markdown**. Right-click a code block, a table or a formula and the menu also offers that part on its own. **Copy table** pastes into a spreadsheet as cells, and **Copy table as Markdown** keeps its formatting.

### See what was sent

**API call trace**, in the menu under the chat's title, shows every request the chat made and what came back, with timings and token counts. That includes the ones for its title and for your memory note. **Back to chat** returns to the conversation. On a phone, the trace has a button above the message box.

## Use alphaXiv

With [alphaXiv](alphaxiv.md) connected under **Settings → Integrations**, the assistant also has alphaXiv's own tools. They cover its paper search, reading a paper or its code, finding researchers and their papers, and your alphaXiv folders, follows and notes. Ask for something like "what's new on world models for robotics on alphaXiv" or "what have the people I follow posted this month".

Tools that only read run without asking, and a [routine](routines.md) can use them too. Saving to or changing your alphaXiv folders, following someone, or anything else that changes your alphaXiv account asks first. Searching, reading papers and looking up researchers count against your alphaXiv quota.

## Connect outside tools

**Outside tools** under **Settings → AI assistant → Tools & connections** gives the assistant tools from other MCP servers. Add a server as a **Local program** or a **Web address**. Access tokens go in your system keychain.

Connected tools appear alongside the built-in ones, and each call asks first, because Minerva can't tell what an outside tool does. They're never offered to a [routine](routines.md), and apps using Minerva's own MCP server can't reach them. See [Models and privacy](models-and-privacy.md#outside-tools).

:::note[Desktop only]
Outside tools aren't available on iOS or Android.
:::

## Use it from another app

**MCP server** under **Settings → AI assistant → Tools & connections** lets other AI apps on your computer use Minerva's tools. Turn on **Enable MCP server**, then copy the snippet for Claude Code or Claude Desktop. Minerva has to stay running.

Read tools answer immediately, so a connected app can read your documents and notes without asking. Anything that writes opens an **External tool request** window in Minerva. If you turn a tool off while the server is running, turn the server off and on again so the change takes effect. See [Models and privacy](models-and-privacy.md#the-local-mcp-server).

:::note[Desktop only]
The MCP server isn't available on iOS or Android.
:::

## Where it's stored

- **Chats** are JSON files in `.research-platform/ai/threads/` inside your universe. They stay on this machine and aren't part of library sync.
- **Memory** is in `notes/AI/Memory.md`.
- **Skills** are in `notes/AI/Skills/`.
- **Plans, and notes the assistant keeps in its own folder** are in `notes/AI/Research/`. Each plan has a folder with `plan.md` and a hidden `.plan.json`.
- **Routines and their results** are in `notes/AI/Routines/`.

Everything under `notes/AI/` is ordinary notes, so it travels with your library when you [sync](sync-and-sharing.md).

## Related

- [Ultraresearch](ultraresearch.md) is the assistant as a hands-free voice.
- [Routines](routines.md) covers what the assistant does on its own.
- [Models and privacy](models-and-privacy.md) covers providers, and what each one receives.
- [AI tools reference](../reference/ai-tools.md).
- [AI subsystem](../architecture/ai.md) explains how this works.
