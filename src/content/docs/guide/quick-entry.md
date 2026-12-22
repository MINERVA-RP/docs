---
title: "Quick entry"
description: "The small search, ask and import bar that opens from the menu bar or system tray, over whatever app is in front."
---

Quick entry is a small bar that opens from the menu bar or system tray, over whatever app is in front. It lets you search your library, ask the assistant or import a link without switching to Minerva first. It uses the same capsule and cards as [Ultraresearch](ultraresearch.md).

<Screen id="quick-entry" alt="A desktop with the quick-entry bar at the bottom of the screen, listing live library results for a search" />

:::note[Desktop only]
The tray and the bar exist on macOS, Windows and Linux, not on iOS or Android.
:::

## Open the bar

Click the Minerva icon in the macOS menu bar or the system tray. The bar rises from the bottom of the screen your pointer is on. How you click depends on the platform:

| Platform | Opens the bar |
| --- | --- |
| macOS | Click |
| Windows | Click. A double-click opens the main window instead. |
| Ubuntu and GNOME | Double-click. A single click opens the tray menu. |
| KDE Plasma and most other Linux desktops | Click |

**Search Minerva…** in the tray menu opens it on every platform. The bar has no global keyboard shortcut. It stays loaded in the background, so it opens at once.

## Search, ask or import

There's one box and no modes to switch between. As you type, what the bar can do appears above the box, with the default nearest to it:

- **Search the library for "…"** runs the full library search in Minerva. This is what Enter does unless your text can be imported.
- `Ask the assistant: "…"` starts a fresh conversation with the [research assistant](research-assistant.md) and sends your text straight away. Cmd/Ctrl+Enter picks this from anywhere.
- **Import …** appears, and becomes the default, when everything you typed is an arXiv ID, a DOI or a link. The import starts at once in the background, and Minerva stays behind the app you're in. A desktop notification says it has started, and another says when it's done, what failed, or that it was already in your library. The Import tab shows its progress when you switch to Minerva. Paste several at once, separated by spaces, commas or new lines. PDF and web links import one at a time.
- Above those, a separate card lists the best matches across the universe, among documents, notes, canvases, spaces, LaTeX and git projects, boards, graphs, document lists, document links, chats, calendar events and the unfinished tasks on your boards. Matches inside note bodies appear a moment after you stop typing. Picking a result opens it.

The up and down arrows walk the list, Enter runs the highlighted row, and the button on the right does the same. Shift+Enter starts a new line for a longer question. Once your text has more than one line, the arrows move the cursor instead.

<Screen id="quick-entry-ask" alt="The quick-entry bar with a typed question and the Ask the assistant row highlighted" />

Searching, asking or picking a result brings Minerva forward and carries the action out there. Importing brings Minerva forward only when **Desktop notifications** is off in **Settings → About & Updates**, since nothing else would tell you how it went. If your system blocks Minerva's notifications instead, the import still runs, but nothing on screen reports it until you switch to Minerva. With nothing typed, Enter opens the library. The logo at the left of the bar opens Minerva without doing anything else.

## Dismiss it

Press Esc or Cmd/Ctrl+W, click anywhere outside it, or click the tray icon again. What you typed is cleared each time, so the bar always opens blank.

## Which window it uses

Actions and search results go to the Minerva window you were in last, if it has a universe open. Otherwise they go to the main window or, failing that, any window with a universe open.

If no universe is open anywhere, the bar says "Open a universe to search, ask, or import." and offers **Open Minerva** instead.

## The tray menu

Right-click the tray icon, or Control-click it on a Mac, for the menu:

- **Show Minerva** brings back the main window, including after you closed it or Minerva started hidden at login. It's on Windows and Linux. On a Mac, click Minerva in the Dock instead.
- **Search Minerva…** opens or closes the bar.
- **Tabs** lists open tabs, with a dot beside the active one. Picking one switches to it and brings the main window forward.
- **Import…** opens the import tab. It's unavailable while no universe is open.
- **Quit** exits Minerva. Closing the main window doesn't. It [stays in the tray](workspace.md#work-in-several-windows).

## Related

- [Dashboard](dashboard.md), whose search box works the same way inside the app
- [Library and import](library-and-import.md)
- [Research assistant](research-assistant.md)
- [Workspace and spaces](workspace.md)
- [Home screen widgets](widgets.md), the equivalent shortcuts on a Mac desktop or phone
