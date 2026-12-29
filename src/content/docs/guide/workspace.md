---
title: "Workspace and spaces"
description: "How the Minerva window is laid out, and how to use tabs, splits, spaces, the side pane, the command palette, several windows and the keyboard."
---

The workspace is how you arrange Minerva's window around the work in front of you. A tab shows one thing, or a split of several side by side. A space is a split you've saved, one for each project if you like, and it reopens the way you left it. The side pane keeps one more thing beside every tab.

<Screen id="space" alt="A space with the library, a task board, a survey note and a citation map arranged side by side" />

## Find your way around

- **Icon rail.** This is the column of buttons on the far left, for the Dashboard, calendar, search, lists, Discover, the network graph, the assistant, notifications and settings. The assistant's brain icon is marked when a [routine](routines.md) has a suggestion waiting for you. It also holds the toggles for the sidebar and the tab rail.
- **Sidebar.** This is the tree of your notes, boards, spaces and lists. Its box filters the tree, and Enter searches the whole library.
- **Tab strip.** This holds everything you open, across the top of the window.
- **Docked panes.** These are the assistant panel and the [side pane](#keep-something-in-the-side-pane). Each docks on the right or along the bottom, using its **Dock to bottom** or **Dock to right** button. Drag the grip on a pane's edge to resize it, or click the grip without dragging to hide the pane.

With the sidebar or tab rail hidden, point at its toggle in the icon rail to peek at it.

## Use tabs

Clicking a document, note, folder, board, graph or list in a list or tree opens it as a preview tab, shown in italics. It closes itself when you move to another tab, so browsing leaves one tab behind. It becomes a normal tab when you click or type inside it, double-click its tab, choose **Keep open**, or pin, group or drag it. Scrolling and zooming don't count, so you can read through a PDF in a preview tab.

Right-click a tab for:

- **Pin tab**, which holds it at the start of the strip. **Close others** and **Close all** leave pinned tabs open.
- **Reload tab**, which rebuilds the tab's contents in place.
- **Add tab to group**, for a named, coloured group you can collapse. Right-click a group for **Rename group**, **Color**, **Ungroup** and **Close group**.
- **Split with…**, which puts something beside the tab. See [Split the screen](#split-the-screen).
- **Move to side pane**. See [Keep something in the side pane](#keep-something-in-the-side-pane).
- **Add tab to space**, for anything that can be a pane.
- **Move to new window**. See [Work in several windows](#work-in-several-windows).

Right-click an empty part of the strip for **Vertical tab bar**, which moves tabs into a rail with its own search box, and **Scrollable tabs**, which scrolls the strip instead of shrinking tabs to fit. The rail's **Hide top tab bar** and **Show top tab bar** button sets whether it replaces the strip or sits beside it.

**Settings → Appearance → Tabs kept alive** sets how many tabs stay in memory. Tabs beyond that reload when you return to them.

The Dashboard, the Import page and the full-screen assistant are tabs with no entry in the strip. You reach them from the icon rail.

## Split the screen

A split shows several things side by side in one tab, such as a repository and your notes on it, a paper and its reading note, or a board beside a chapter.

- **Split with…**, from a tab's right-click menu or with Cmd/Ctrl+\\, opens the add-widget panel. Pick what goes beside the tab, by searching or from **From your tabs**, which lists what you have open, projects and repositories included. The tab becomes a split holding both, in the same place in the strip. Enter puts the pick on the right, and Cmd/Ctrl+Enter on the left.
- **Drag a tab** down out of the strip and onto the left or right half of the window. The tab you're on becomes a split with it, and the dragged tab moves into the split.
- **Split with…** on a split adds another pane beside the one you're in. Drag the panes' tabs to rearrange them, as in a space.

A split's tab is named after its panes, such as **nanoGPT | Ideas**. Splits come back when you restart Minerva, and closing the tab discards one. Its right-click menu also has:

- **Save as space…**, which keeps the split as a space in your notes under a name you choose. Its tab stays where it was.
- **Separate into tabs**, which puts each pane back in a tab of its own. A pane that only exists as a pane, such as a browser or a terminal, keeps a split of its own.

Anything that opens as a tab can be a pane. That covers documents, notes, canvases, boards, graphs, projects and repositories, the library, and pages such as the calendar, a list, a folder, Discover, routines and OpenReview. **New split**, in the tab strip's right-click menus, starts an empty one.

The [assistant](research-assistant.md) knows what's in a split and which pane you're in, including the folder and open file of a project or repository pane, and can open things beside what you're looking at.

## Build a space

Create a space with **File → New Space**, or right-click in the sidebar tree and choose **New → Space**. Then add panes, which Minerva calls widgets. These aren't the [widgets on your desktop or home screen](widgets.md), which are a separate feature.

To add one, use **Add widget** from an empty space, from the right-click menu of the space's tab or tree item, or by right-clicking the empty part of a pane's tab bar. Search for a type, or for something to show, such as a document, a note or a web address. The panel's footer says where Enter and Cmd/Ctrl+Enter will put it. By default that's a tab in the current pane and a split to the right.

The widget types are:

- **Documents.** Browse a folder to edit text, code, Markdown and LaTeX, with live previews. Drag a file or folder in its tree onto another folder to move it there. Dropped on a file, it moves into that file's folder, and dropped on empty space, to the top level. A Markdown preview shows the file's images, including ones at paths relative to the file, as on GitHub. Right-click a selection in the editor or the preview for **AI Assistant**, the menu the [reader](reader.md#ask-the-assistant) and notes have. **Ask about the selection** and **Explain the selection** open a bubble beside it, **Add the selection to the chat** quotes it in the assistant panel, and **Send file to AI** attaches the whole file. Prose also gets **Summarize** and **Read Aloud**. The same menu is in the other Markdown previews, such as a paper's summary.
- **Web Browser.** This is an embedded browser for research links.
- **Terminal.** This is an interactive shell. Cmd- or Ctrl-click a web link in its output to open it in your browser, or a `path:line` to open that line in the editor. A plain click selects text. Closing a saved space's tab leaves its terminals running, and they're there when you open the space again. Closing a split you haven't saved stops its terminals and whatever is running in them, and so does deleting a terminal's pane.
- **Git.** Stage, commit, push and pull for a folder that has a `.git`, and browse its history as a graph of branches and merges. Its terminal button opens a **Terminal** tab in the repository.
- **Assistant.** This is a conversation of its own in a pane. Like the docked assistant, it knows what's on screen.
- **Knowledge base.** Browse documents, filtered by tags.
- **Document.** Read and annotate one document.
- **Notes.** Edit one note or canvas.
- **Kanban board.** Embed a [board](task-boards.md).
- **Graph.** Embed a [concept map](knowledge-graph.md).

[Extensions](extensions.md) can add more widget types, which appear in the same panel.

A LaTeX project, made with **File → New Project**, opens as one **LaTeX** widget filling the window. That widget isn't offered in the panel, because the **Documents** widget does the same job in a space. The [generated reference](../reference/modules.md) describes each widget.

### Arrange the panes

- Drag a widget's tab onto the edge of a pane to split it, or onto the middle to tab them together. Drag the gap between panes to resize them.
- Drag a note, canvas, board, graph, document or list from the sidebar into a space to open it there as a widget. Notes and canvases can also be dragged in from the tab strip.
- Use a pane's **…** menu for **Add widget here**, **Add widget to the right**, **Add widget below**, **Full screen** and **Delete widget**.
- A widget follows the note, board or project it shows when you rename or move it.
- Right-click a widget's tab for **Rename**, **Settings**, **Open in new window** and **Delete**. Double-clicking the tab also renames it. Deleting asks first.

## Keep something in the side pane

Right-click a tab, or an item in the sidebar tree, and choose **Move to side pane**. It opens in a pane docked beside whatever you have open, so a note, a board or a space stays in view as you switch tabs. A space moves there whole. A split stays a tab, so save it as a space first.

The side pane holds one thing at a time, and while it's there it isn't also a tab. Show or hide the pane with its button in the icon rail or with Cmd/Ctrl+Shift+B. The pane's header has **Add widget** for a space, **Open as tab**, which puts it back in a tab at full size, the dock button, **Remove from side pane** and **Hide panel**.

:::note[Wide layouts only]
The side pane doesn't appear in the compact layout on phones and narrow windows. What's in it is kept and returns when the window is wide again.
:::

## Use the command palette

Press Cmd/Ctrl+Shift+P, or Cmd/Ctrl+T to open the same panel in a tab. It searches your spaces, the widgets and web pages in spaces you've opened, your AI conversations, and every command Minerva has, including those with no default shortcut. Commands that can't run at the moment are left out, and a command's shortcut is shown beside it.

The palette also adapts to the tab you're on. Commands for that tab come first, under a heading per group, and everything else follows under **Everywhere**. A board offers **New card** and its views, the calendar **New event** and its views, a document its reader controls (pages sidebar, find, zoom, print) and its own actions (share, cite, add to list), a note its export and share actions, and a space **Add widget** and **Move to side pane**. Every tab that can be split gets **Split with…** too, and a split **Separate into tabs** and **Save as space…**. Every tab also gets the actions from its tab menu, such as pin, close and move to a new window.

When you type, the tab's commands rank first among equally good matches, so "new" on a board offers **New card** before **New note**. The Cmd/Ctrl+T new-tab page has no tab of its own to adapt to, so it shows only the everywhere commands.

**Print** for a PDF opens it in your system's PDF viewer, where you print from that app. On a phone it opens the system print sheet.

Documents aren't in the palette. Use Cmd/Ctrl+Shift+F for the library search.

<Screen id="command-palette" alt="The command palette over a note, listing spaces, conversations and actions" />

:::note[Keyboard only]
The palette has no on-screen button, so on a phone or tablet it needs a hardware keyboard.
:::

## Use the menus

The menus follow each platform's layout. They are **File**, **Edit**, **View**, **Go**, **Tools**, **Window** and **Help**. On macOS they're in the menu bar, with **About**, **Settings** and **Quit** in the **Minerva** menu. On Windows and Linux they're under the **Menu** button at the left of the title bar, with **Settings** and **Exit** in **File** and **About** in **Help**. **F10** opens it from the keyboard, and so does **Alt** on its own on Windows.

- **File** makes tabs, windows, notes, canvases, folders, projects and spaces, opens recent universes, imports, exports and prints, and closes tabs, windows and universes.
- **Edit** has undo and redo, the clipboard, and find in the current tab or the library. On macOS it also has spelling and grammar, substitutions, text transformations and speech.
- **View** has the command palette, the sidebar and side pane, splits, zoom, the theme under **Appearance**, and full screen.
- **Go** opens the places in a universe, such as the Dashboard, the calendar and Discover, and moves between tabs and spaces.
- **Tools** has the research assistant, [Ultraresearch](ultraresearch.md) and the laser pointer.
- **Window** minimizes and zooms the window and moves the current tab to a new one. On macOS it also lists your open windows.
- **Help** has the keyboard shortcuts, the website, feedback and the folder with Minerva's logs.

A command that can't run at the moment is greyed out, such as **Reopen Closed Tab** when you haven't closed one. **File → Export** lists what the current tab can be saved as, a note as Word, PDF or Markdown for example, and **File → Print** prints a note or a PDF. Each command shows its keyboard shortcut, including one you've changed in Settings.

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

## Use the keyboard

A few to start with, shown with their default keys:

| Keys | Action |
| --- | --- |
| Cmd/Ctrl+Shift+P | Command palette |
| Cmd/Ctrl+Shift+F | Library search |
| Cmd/Ctrl+T | New tab, with the palette in it |
| Cmd/Ctrl+W | Close tab, or the window when only the Dashboard is open |
| Cmd/Ctrl+Shift+T | Reopen closed tab |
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

On the **View** menu, **Zoom In**, **Zoom Out** and **Actual Size** act only on what you're in, which can be a web page, PDF, code editor, note, canvas, graph or terminal. Click or type in something to make it what they act on. In a note they change the text size of that pane until you close it. While you type somewhere that can't zoom, such as the chat box, they do nothing. **Zoom App In**, **Zoom App Out** and **Reset App Zoom** scale the whole interface. Both sets have shortcuts. They are Cmd/Ctrl with `=`, `-` or `0`, and the same with Shift for the whole app.

## Point with the laser

**Tools → Laser Pointer** turns the cursor into a red dot with a fading trail, for presenting or screen sharing. Cmd/Ctrl+Shift+L toggles it, except while the code editor or a canvas has focus, because they use those keys. Esc turns it off, and it's always off when Minerva starts. On a tablet, which has no menu bar, use the button in the icon rail.

## On a phone or tablet

Below a certain window width, and always on phones, Minerva switches to a compact layout built like a phone app. A tab bar along the bottom replaces the icon rail, sidebar and tab strip:

- **Home.** This shows what to read next. Feeds of new and trending papers (**Trending**, **For you**, **Hacker News**, **Rising**, **New**), **Up next** with the week's next calendar events, and a **Continue reading** shelf of the papers you opened last. Tap a card to preview the paper, or its **Save** button to add the paper to your library. Pull down to refresh.
- **Library.** It has four sections.
  - **Papers.** These are your documents, each with its first page, title, authors and year. Tap one to preview it. Press and hold for its menu, which has open, add to a list, share, copy and delete. Search, **Filter** and **Sort** share the row above the list. Pull down to read the library from disk again, for example after another device has synced.
  - **Notes.** This shows your universe one folder at a time, like the Files app. Tap a folder to open it and **‹** to go back. The grid button at the top opens the folder's overview. Typing in the search box searches every folder.
  - **Boards.** This lists every task board, with the folder it's in.
  - **Lists.** These are your reading lists.
- **Assistant.** This is the research assistant, full screen. Your earlier chats are behind the clock button at the top.
- **You.** This has your account and the week's activity, then the calendar, OpenReview, Discover, the network graph, notifications, settings and feedback.

Anything you open, such as a paper, a note or the calendar, opens on top of the tab you're in. The arrow at the top left goes back, and so does a swipe in from the left edge on iOS or the back gesture on Android. While a sheet, a menu or a document's details are open, that swipe or back closes them first. Each tab keeps its own pages, so switching tabs returns you to where you were. Tap the tab you're on to go back to its first page, and tap it again to scroll to the top. Reading a paper or a note, the tab bar steps aside to give the page the whole screen. On **Home** and in a paper, the top bar also slides away while you scroll down, and comes back when you scroll up.

The top bar's **+** adds a paper (a PDF, a link or a DOI), a note, a task board or a new chat. Its search button searches everything. In **Library → Notes**, the **+** button at the bottom right creates anything, folders included, in the folder you're looking at.

Menus open as a sheet from the bottom of the screen when you press and hold a note, a folder or a paper, or tap a **+** or **…** button. A row with **›** opens its own page of choices, and **‹** goes back.

On phones, tablets and narrow windows, a space is a deck of full-height cards you swipe between, with a strip naming each one.

:::caution[Spaces are view-only here]
On iOS, Android and narrow windows, changes to a space's widgets aren't saved, so build spaces in a wide desktop window. This stops a phone from altering a layout that syncs back to your other devices. The one exception is **Arrange widgets…** in the strip's **…** menu, which reorders or hides cards in the deck without touching the desktop layout.
:::

The **Terminal** widget needs a local shell, so it doesn't run on iOS or Android. A **Web Browser** widget there is a card that opens the page in your browser.

See [Platforms](platforms.md) for the other differences.

## Where it's stored

- **Spaces.** A space is a JSON file ending in `.space`, inside the `notes` folder of your universe, so it syncs like a note. It holds the widgets and the layout, and Minerva saves changes as you make them.
- **Tabs, splits and windows.** These are remembered per window on this device. What's in the side pane, and its placement and size, are device preferences too.
- **Custom shortcuts.** These are saved in `research-platform.json` at the root of your universe, so each universe keeps its own.

## Related

- [Task boards](task-boards.md)
- [Quick entry](quick-entry.md)
- [Home screen widgets](widgets.md), the separate widgets outside the app
- [Shortcut reference](../reference/shortcuts.md)
- [Workspace architecture](../architecture/workspace.md)
- [Modules and widgets](../architecture/modules.md)
