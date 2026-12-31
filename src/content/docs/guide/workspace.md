---
title: "Workspace and spaces"
description: "How the Minerva window is laid out, and how to use the sidebar, tabs, splits, spaces, the side pane, undo, the command palette, several windows and the keyboard."
---

The workspace is how you arrange Minerva's window around the work in front of you. A tab shows one thing, or a split of several side by side. A space is a split you've saved, one for each project if you like, and it reopens the way you left it. The side pane keeps one more thing beside every tab.

<Screen id="space" alt="A space with the library, a board, a survey note and a citation map arranged side by side" />

## Find your way around

- **Icon rail.** This is the column of buttons on the far left, for the Dashboard, calendar, library search, lists, import, Discover, the network graph, the AI assistant, notifications and settings. The AI assistant's brain icon is marked when a [routine](routines.md) has a suggestion waiting for you. The rail also has the buttons that show and hide the sidebar and the vertical tab bar.
- **Sidebar.** This has the **Library** at the top, then the tree of your notes, boards, spaces, projects and folders, and your lists. See [Use the sidebar](#use-the-sidebar).
- **Tab bar.** This holds everything you open, across the top of the window.
- **Docked panes.** These are the assistant panel and the [side pane](#keep-something-in-the-side-pane). Each docks on the right or along the bottom, using its **Dock to bottom** or **Dock to right** button. Drag the grip on a pane's edge to resize it, or click the grip without dragging to hide the pane.

With the sidebar or the vertical tab bar hidden, point at its button in the icon rail to peek at it.

When a window is too narrow for everything, the docked panes, the sidebar and the tab bar shrink to leave room for the page, and then the sidebar steps aside. Everything returns to its width when there's room again.

## Use the sidebar

Click an item to open it, and double-click it to keep its tab open. **Library** opens the [library search](library-and-import.md#search-your-library).

The **Search** box filters the tree. Enter opens the best match, and the last row, `Search library for "…"`, continues in the library.

Right-click an item for what you can do with it, such as **Open in split**, **Move to side pane**, **Duplicate**, **Move to…**, **Rename** and **Delete…**. On a folder, **New** makes something in it, and **Add** brings in documents from the library, files from this computer or a git repository. Right-click the empty part of the tree to do the same at the top level.

A document in the tree is a link to it, and the document itself stays in the library. **Remove from folder…** asks first and takes away only the link.

Drag items to move them. To act on several at once, select them with Shift-click or Cmd/Ctrl-click first.

With the tree focused, the keyboard works too. Clicking an item opens it, so Delete and Cmd/Ctrl+A work only once you've gone to an item with the arrow keys or selected some.

| Key | What it does |
| --- | --- |
| Up, Down, Home, End | Move through the tree |
| Right, Left | Open or close a folder |
| Letters | Jump to the next item that starts with them |
| Shift+Up, Shift+Down | Select several items |
| Cmd/Ctrl+A | Select every item shown |
| Enter | Open the item and move into it |
| Space | Open the item and stay in the tree |
| F2 | Rename |
| Delete | Delete, after asking |

## Use tabs

Clicking an item in the sidebar opens it as a preview tab, with its name slanted. It closes itself when you go on to another tab or item, so browsing leaves one tab behind. It becomes a normal tab when you click or type inside it, double-click its tab, choose **Keep open**, or pin, group or drag it. Scrolling and zooming don't count, so you can read through a PDF in a preview tab.

Right-click a tab for:

- The kind of thing it shows, such as **Document**, **Note** or **List**, which holds that item's own menu.
- **Pin tab**, which holds it at the start of the bar. **Close others** and **Close all** leave pinned tabs open.
- **Reload tab**, which rebuilds the tab's contents in place.
- **Add tab to group**, for a named, colored group you can collapse. Right-click a group for **Rename group**, **Color**, **Ungroup** and **Close group**.
- **Split with…**, which puts something beside the tab. See [Split the screen](#split-the-screen).
- **Move to side pane**. See [Keep something in the side pane](#keep-something-in-the-side-pane).
- **Add tab to space**, for anything that can be a pane.
- **Move to new window**. See [Work in several windows](#work-in-several-windows).

Cmd/Ctrl+Shift+T reopens the tab you closed last, in its old place and with its split, pin or group. To find a tab by name, choose **Go → Search Tabs…** or press Cmd/Ctrl+Shift+A. The list also has the tabs you closed recently.

Right-click an empty part of the bar for **New board**, **New graph** and **New split**. **Vertical tab bar**, in the same menu, moves tabs to a column at the side with its own search box, and **Scrollable tabs** scrolls the bar instead of shrinking tabs to fit. In the vertical tab bar, **Hide top tab bar** and **Show top tab bar** set whether it replaces the one at the top or sits beside it.

**Settings → Appearance → Tabs kept alive** sets how many tabs stay in memory. Tabs beyond that reload when you return to them.

The Dashboard, the Import page and the full-screen assistant are tabs with no entry in the bar. You reach them from the icon rail.

## Go back and forward

The **Back** and **Forward** arrows above the page retrace the pages you've been on, as in a web browser. The **Go** menu has them too, and so do Cmd/Ctrl+[ and Cmd/Ctrl+] and a mouse's side buttons. On Windows and Linux, Alt+Left and Alt+Right work as well. Going back reopens a page whose tab you closed. Following a citation or a link inside a document counts as a step too.

Each window has its own history, and it's cleared when you quit. Documents, notes, lists and boards reopen at the place where you left them on this device.

## Split the screen

A split shows several things side by side in one tab, such as a repository and your notes on it, a paper and its reading note, or a board beside a chapter.

- **Split with…**, from a tab's right-click menu or with Cmd/Ctrl+\\, opens the add-widget panel. Pick what goes beside the tab, by searching or from **From your tabs**, which lists what you have open, projects and repositories included. The tab becomes a split holding both, in the same place in the tab bar. Enter puts the pick on the right, and Cmd/Ctrl+Enter on the left.
- **Drag** a tab, an item from the sidebar or a document onto the left or right half of the page. The page you're on becomes a split with it. A page that can take the item itself, such as a note, a board or a canvas, uses its middle for that and splits only at its edges.
- **Open in split**, from an item's right-click menu, does the same with the item.
- **Split with…** on a split adds another pane beside the one you're in. Drag the panes' tabs to rearrange them, as in a space.

A split's tab is named after its panes, such as **nanoGPT | Ideas**. Splits come back when you restart Minerva, and closing the tab discards one. Its right-click menu also has:

- **Save as space…**, which keeps the split as a space in your notes under a name you choose. Its tab stays where it was.
- **Separate into tabs**, which puts each pane back in a tab of its own. A pane that only exists as a pane, such as a browser or a terminal, keeps a split of its own.

Documents, notes, canvases, boards, graphs, projects and repositories can all be panes. So can the library, and pages such as the calendar, a list, a folder, your highlights, the Network graph, Discover, routines and OpenReview. The Dashboard, the Import page and other spaces can't. **New split**, in the tab bar's right-click menus, starts an empty one.

The [AI assistant](research-assistant.md) knows what's in a split and which pane you're in, including the folder and open file of a project or repository pane, and can open things beside what you're looking at.

## Build a space

Create a space with **File → New Space**, or right-click in the sidebar tree and choose **New → Space**. Then add panes, which Minerva calls widgets. These aren't the [widgets on your desktop or home screen](widgets.md), which are a separate feature.

To add one, use **Add widget** from an empty space, from the right-click menu of the space's tab or tree item, or by right-clicking the empty part of a pane's tab bar. Search for a type, or for something to show, such as a document, a note or a web address. The panel's footer says where Enter and Cmd/Ctrl+Enter will put it. By default that's a tab in the current pane and a split to the right.

The widget types are:

- **Files.** Browse a folder and edit its text, code, Markdown and LaTeX, with live previews. See [Work with files](#work-with-files).
- **Web Browser.** This is an embedded browser for research links.
- **Terminal.** This is an interactive shell. See [Run commands in a terminal](#run-commands-in-a-terminal).
- **Git.** This has the changes, branches and history of a repository. See [Use source control](#use-source-control).
- **Assistant.** This is a conversation of its own in a pane. Like the docked assistant, it knows what's on screen.
- **Library.** Browse documents, filtered by tags.
- **Document.** Read and annotate one document.
- **Notes.** Edit one note or canvas.
- **Board.** Embed a [board](task-boards.md).
- **Graph.** Embed a [concept map](knowledge-graph.md).

[Extensions](extensions.md) can add more widget types, which appear in the same panel.

A LaTeX project, made with **File → New Project**, opens as one **LaTeX** widget filling the window. That widget isn't offered in the panel, because the **Files** widget does the same job in a space. The [generated reference](../reference/modules.md) describes each widget.

### Arrange the panes

- Drag a widget's tab onto the edge of a pane to split it, or onto the middle to tab them together. Drag the gap between panes to resize them.
- Drag a note, canvas, board, graph, document or list from the sidebar into a space to open it there as a widget. Notes and canvases can also be dragged in from the tab bar.
- Use a pane's **⋯** menu for **Add widget here**, **Add widget to the right**, **Add widget below**, **Full screen** and **Delete widget…**. In a split, the last one is **Close pane…**. The **Exit full screen** button or Esc ends full screen. In a terminal, use the button, because the terminal gets the Esc key.
- A widget follows the note, board or project it shows when you rename or move it.
- Right-click a widget's tab for **Rename**, **Settings**, **Open in new window** and **Delete widget…**, or **Close pane…** in a split. Double-clicking the tab also renames it. Deleting a widget asks first and can't be undone, but what it shows is left alone.
- When the note or canvas a widget shows has been deleted, the pane says so and offers **Choose another**.

### Work with files

The **Files** widget shows a folder's tree beside an editor and a preview. Its tree follows the folder, so files that other programs add, change or delete appear by themselves.

**New file** is above the tree. Right-click a file or folder for **New file…**, **New folder…**, **Import…**, **Rename…**, **Delete** and the commands that copy its path. F2 renames the selected file and Delete deletes it, after asking. Drag a file or folder onto another folder to move it there. Dropped on a file, it moves into that file's folder, and dropped on empty space, to the top level.

A Markdown preview shows the file's images, including ones at paths relative to the file, as on GitHub. A file that can't be previewed offers to open in its default app.

Right-click a selection in the editor or the preview for **AI assistant**, the menu the [reader](reader.md#ask-the-assistant) and notes have. **Ask about the selection…** and **Explain the selection** open a bubble beside it, **Add the selection to the chat** quotes it in the assistant panel, and **Send file to AI** attaches the whole file. Prose also gets **Summarize** and **Read aloud**. The same menu is in the other Markdown previews, such as a document's summary.

For compiling LaTeX, see [Notes and writing](notes-and-writing.md).

### Use source control

The **Git** widget works on any folder in a git repository, and **Source control** in the **Files** widget has the same tools for the folder it shows.

- **Changes.** Each changed file is listed under **Changes** or **Staged**, or under both if only part of its changes is staged. The buttons beside a file show what changed in it, and stage or unstage it. Write a message and commit.
- **Branches.** The branch's name opens a list to switch branch or make one. The first push of a branch you made here publishes it.
- **History.** This shows the commits as a graph of branches and merges. Select a commit to see its files and their changes.
- **Terminal.** The terminal button opens a shell in the repository.

What you've typed in open files is saved before Minerva stages, commits, switches branch or pulls. A file that can't be saved isn't staged, and the message says why.

If a pull meets a conflict, the panel says so and marks the files. Settle them in the editor, stage them and choose **Continue**, or choose **Abort**, which asks first, to go back to how things were before the pull. Staging a file that still has conflict marks asks first, and nothing can be committed while a conflict is open.

### Run commands in a terminal

Cmd- or Ctrl-click a web link in a terminal's output to open it in your browser, or a `path:line` to open that line in the editor. A plain click selects text.

Closing a saved space's tab leaves its terminals running, and they're there when you open the space again. Closing a split you haven't saved, deleting a terminal's pane or leaving the universe ends them. If a command is running, Minerva names it and asks first. When you close a second window, a terminal that is still running something moves to a tab in the main window.

See [In the terminal](#in-the-terminal) for which keys go to the shell.

## Keep something in the side pane

Right-click a tab, or an item in the sidebar, and choose **Move to side pane**. It opens in a pane docked beside whatever you have open, so a note, a board or a space stays in view as you switch tabs. A space moves there whole. A split stays a tab, so save it as a space first.

The side pane holds one thing at a time, and while it's there it isn't also a tab. Show or hide the pane with its button in the icon rail or with Cmd/Ctrl+Shift+B. The pane's header has **Add widget** for a space, **Open as tab**, which puts it back in a tab at full size, the dock button, **Remove from side pane** and **Hide panel**.

:::note[Wide layouts only]
The side pane doesn't appear in the compact layout on phones and narrow windows. What's in it is kept and returns when the window is wide again.
:::

## Undo a change

Deleting something you made, such as a note, a folder, a board, a card, an event, a chat, a list or a document, asks first. The question also names any commands running in its terminals and any documents compiling in it. The message that follows has **Undo**.

Cmd/Ctrl+Z takes back the last thing you did in this window, such as deleting, moving, renaming, tagging or changing a color, and pressing it again takes back the one before. It works for about ten minutes after each change. There's no redo for these changes.

In a note, a file or a canvas you're working in, Cmd/Ctrl+Z undoes your edits there instead. Once you've typed something, it leaves the changes you made before that alone, except one whose message is still on screen.

Deleted files go to your computer's trash once **Undo** can't bring them back. If you quit before that, they go there the next time you open the universe. Items on another disk go to the trash straight away.

## Use the command palette

Press Cmd/Ctrl+Shift+P, or Cmd/Ctrl+T to open the same panel in a tab. It finds almost everything by name, including documents, notes, boards, cards, lists, folders, projects, repositories, spaces, events and chats, the widgets in spaces you've opened, and every command Minerva has, including those with no default shortcut. Commands that can't run at the moment are left out, and a command's shortcut is shown beside it. To search inside your documents, use the [library search](library-and-import.md#search-your-library) with Cmd/Ctrl+Shift+F.

Before you type, the palette lists what you opened recently, then the commands for the tab you're on, then all the others. A board offers **New card** and its views, the calendar **New event** and its views, a document its reader controls (pages sidebar, find, zoom, print) and its own actions (share, cite, add to list), a note its export and share actions, and a space **Add widget** and **Move to side pane**. Every tab that can be split gets **Split with…** too, and a split **Separate into tabs** and **Save as space…**. Every tab also gets the actions from its tab menu, such as pin, close and move to a new window.

When you type, the tab's commands rank first among equally good matches, so "new" on a board offers **New card** before **New note**. The Cmd/Ctrl+T page has no tab of its own to adapt to, so it leaves those out.

**Print** for a PDF opens it in your system's PDF viewer, where you print from that app. On a phone it opens the system print sheet.

<Screen id="command-palette" alt="The command palette over a note, listing recent items and commands" />

:::note[Keyboard only]
The palette has no on-screen button, so on a phone or tablet it needs a hardware keyboard.
:::

## Use the menus

The menus follow each platform's layout. They are **File**, **Edit**, **View**, **Go**, **Tools**, **Window** and **Help**. On macOS they're in the menu bar, with **About**, **Settings** and **Quit** in the **Minerva** menu. On Windows and Linux they're under the **Menu** button at the left of the title bar, with **Settings** and **Exit** in **File** and **About** in **Help**. **F10** opens it from the keyboard, and so does **Alt** on its own on Windows.

- **File** makes tabs, windows, notes, canvases, folders, projects and spaces, opens recent universes, imports, exports and prints, and closes tabs, windows and universes.
- **Edit** has undo and redo, the clipboard, and find in the current tab or the library. On macOS it also has spelling and grammar, substitutions, text transformations and speech.
- **View** has the command palette, the sidebar and side pane, splits, zoom, the theme under **Appearance**, and full screen.
- **Go** has **Back** and **Forward**, opens the places in a universe, such as the Dashboard, the Library, the calendar and Discover, and moves between tabs and spaces.
- **Tools** has the AI assistant, [Ultraresearch](ultraresearch.md) and the laser pointer.
- **Window** minimizes and zooms the window and moves the current tab to a new one. On macOS it also lists your open windows.
- **Help** has the keyboard shortcuts, the website, feedback and the folder with Minerva's logs.

A command that can't run at the moment is grayed out, such as **Reopen Closed Tab** when you haven't closed one. **File → Export** lists what the current tab can be saved as, a note as Word, PDF or Markdown for example, and **File → Print** prints a note or a PDF. Each command shows its keyboard shortcut, including one you've changed in Settings.

## Work in several windows

:::note[Desktop only]
Extra windows exist on macOS, Windows and Linux. On Windows and Linux, the menus below are under the **Menu** button in the title bar.
:::

- **File → New Window** opens another window on the same universe, starting on the Dashboard. A universe is the folder that holds your library, and each window holds one.
- **File → New Universe** opens a window on the universe picker. **File → Open Recent** opens a new window if this one already has a universe open.
- **Move to new window** in a tab's right-click menu tears the tab off. With other windows open on the same universe, the entry becomes **Move to window**, listing them.
- **Open in new window** on a widget leaves the widget in place. A widget showing one item opens that item as a tab there. Anything else is copied into a split of its own, and a terminal's copy starts its own shell in the same folder.
- Opening a note, document or space that's already open in another window brings that window forward instead of opening a duplicate.
- **File → Close Universe** returns the window to the universe picker.

Closing the main window keeps Minerva running in the [tray](quick-entry.md#the-tray-menu), and on macOS hides the app. Other windows close for real. To bring the main window back, choose **Show Minerva** from the tray menu, or double-click the tray icon on Windows. On a Mac, click Minerva in the Dock. To exit completely, choose **Quit** from the tray menu. Windows you left open come back on the next launch.

On a Mac, Cmd+Q asks first, because it's easy to hit by accident. Hold it until the windows fade, or press it again while the message is showing, and Minerva quits when you let go. To make a single press quit, turn off **Minerva → Warn Before Quitting (⌘Q)**. Choosing **Quit** from a menu or the Dock never asks.

## Use the keyboard

A few to start with, shown with their default keys:

| Keys | Action |
| --- | --- |
| Cmd/Ctrl+Shift+P | Command palette |
| Cmd/Ctrl+Shift+F | Library search |
| Cmd/Ctrl+T | New tab, with the palette in it |
| Cmd/Ctrl+W | Close tab, or the window when only the Dashboard is open |
| Cmd/Ctrl+Shift+T | Reopen closed tab |
| Cmd+Q, held or pressed twice | Quit, on macOS |
| Cmd/Ctrl+Z | Undo the last change |
| F6, Shift+F6 | Move between the sidebar and the panes |
| Esc | Close whatever opened last, such as a menu, a dialog or a preview |
| Cmd/Ctrl+\\ | Split with… |
| Cmd/Ctrl+/ | List every shortcut |

The [shortcut reference](../reference/shortcuts.md) has the full list. Inside the app, press Cmd/Ctrl+/ or choose **Help → Keyboard Shortcuts**, with a universe open.

To rebind a shortcut, go to **Settings → Keyboard shortcuts**, click a binding and press the new keys. Conflicts are flagged, and each row can be reset or cleared. The palette and library search keys, and those on native menu items such as Settings and zoom, aren't on this page and can't be rebound.

### In the terminal

While a terminal has focus, the program running in it gets the keys it uses, so shells, editors such as nano and Emacs, and Claude Code work as they do in any terminal app:

- **macOS.** Control and Option combinations, Esc and Shift+Tab go to the program. Cmd shortcuts still work, and so does Ctrl+Tab to switch tabs.
- **Windows and Linux.** Ctrl with a letter goes to the program, including Ctrl+T, Ctrl+W and Ctrl+F, and so do Ctrl+\\, Alt combinations, Esc and Shift+Tab. Shortcuts with Ctrl+Shift, Ctrl with a number, and Ctrl+Tab still work.

The terminal has two keys of its own. Cmd/Ctrl with `=`, `-` or `0` changes its text size, and Cmd+F, or Ctrl+Shift+F on Windows and Linux, searches its output, starting with the text you selected, if any.

Some programs use the mouse themselves, such as Claude Code's fullscreen mode, vim and htop, so a plain drag doesn't select the terminal's text. Hold Option while dragging on macOS, or Shift on Windows and Linux. What such a program copies itself, such as a selection in Claude Code, goes to the clipboard.

## Zoom

On the **View** menu, **Zoom In**, **Zoom Out** and **Actual Size** act only on what you're in, which can be a web page, PDF, code editor, note, canvas, graph or terminal. Click or type in something to make it what they act on. In a note they change the text size of that pane until you close it. While you type somewhere that can't zoom, such as the chat box, they do nothing. **Zoom App In**, **Zoom App Out** and **Reset App Zoom** scale the whole interface, as **Settings → Appearance → Text size** does. Both sets have shortcuts. They are Cmd/Ctrl with `=`, `-` or `0`, and the same with Shift for the whole app. On Windows, scaling the whole app has no effect and Settings has no **Text size**.

## Point with the laser

**Tools → Laser Pointer** turns the cursor into a red dot with a fading trail, for presenting or screen sharing. Cmd/Ctrl+Shift+L toggles it, except while the code editor or a canvas has focus, because they use those keys. Esc turns it off, and it's always off when Minerva starts. On a tablet, which has no menu bar, use the button in the icon rail.

## On a phone or tablet

Below a certain window width, and always on phones, Minerva switches to a compact layout built like a phone app. A bar along the bottom replaces the icon rail, the sidebar and the tab bar:

- **Home.** This shows what to read next. It has feeds of new and trending papers (**Trending**, **For you**, **Hacker News**, **Rising**, **New**), **Up next** with the week's next events and tasks, and a **Continue reading** shelf of the documents you opened last. Tap a card to preview the paper, or its **Save** button to add the paper to your library. Pull down to refresh.
- **Library.** It has four sections.
  - **Documents.** This lists what's in your library, each with its first page, title, authors and year. Tap one to preview it. Press and hold for its menu, where you can add it to a list, tag it, mark it as read, share it or delete it. Search, **Filter** and **Sort** share the row above the list. Pull down to read the library from disk again, for example after another device has synced.
  - **Notes.** This shows your universe one folder at a time, like the Files app. Tap a folder to open it and **‹** to go back. The grid button at the top opens the folder's overview. Typing in the search box searches every folder.
  - **Boards.** This lists every board, with the folder it's in.
  - **Lists.** These are your reading lists.
- **Assistant.** This is the AI assistant, full screen. Your earlier chats are behind the clock button at the top.
- **You.** This has your account and the week's activity, then the calendar, your highlights, OpenReview, Discover, the network graph, notifications, settings and feedback.

Anything you open, such as a document, a note or the calendar, opens on top of the tab you're in. The arrow at the top left goes back, and so does a swipe in from the left edge on iOS or the back gesture on Android. While a sheet, a menu or a document's details are open, that swipe or back closes them first. Each tab keeps its own pages, so switching tabs returns you to where you were. Tap the tab you're on to go back to its first page, and tap it again to scroll to the top. While you read a document or a note, the bar at the bottom steps aside to give the page the whole screen. On **Home** and in a document, the top bar also slides away while you scroll down, and comes back when you scroll up.

The top bar's **+** adds a document (a PDF, a link or a DOI), a note, a board or a new chat. Its search button searches everything. In **Library → Notes**, the **+** button at the bottom right creates anything, folders included, in the folder you're looking at.

Menus open as a sheet from the bottom of the screen when you press and hold a note, a folder or a document, or tap a **+** or **⋯** button. A row with **›** opens its own page of choices, and **‹** goes back.

On phones, tablets and narrow windows, a space is a deck of full-height cards you swipe between, with a strip naming each one.

:::caution[Spaces are view-only here]
On iOS, Android and narrow windows, changes to a space's widgets aren't saved, so build spaces in a wide desktop window. This stops a phone from altering a layout that syncs back to your other devices. The one exception is **Arrange widgets…** in the strip's **⋯** menu, which reorders or hides cards in the deck without touching the desktop layout.
:::

The **Terminal** widget needs a local shell, so it doesn't run on iOS or Android. A **Web Browser** widget there is a card that opens the page in your browser.

See [Platforms](platforms.md) for the other differences.

## Where it's stored

- **Spaces.** A space is a JSON file ending in `.space`, inside the `notes` folder of your universe, so it syncs like a note. It holds the widgets and the layout, and Minerva saves changes as you make them.
- **Tabs, splits and windows.** These are remembered per window on this device. What's in the side pane, and its placement and size, are device preferences too.
- **Custom shortcuts.** These are saved in `research-platform.json` at the root of your universe, so each universe keeps its own.

## Related

- [Boards](task-boards.md)
- [Quick entry](quick-entry.md)
- [Home screen widgets](widgets.md), the separate widgets outside the app
- [Shortcut reference](../reference/shortcuts.md)
- [Workspace architecture](../architecture/workspace.md)
- [Modules and widgets](../architecture/modules.md)
