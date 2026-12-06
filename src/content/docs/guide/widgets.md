---
title: "Home screen widgets"
description: "Minerva's widgets for the Mac desktop and the iOS and Android home screens, and the iOS app icon's quick actions."
---

Minerva's system widgets keep your reading and tasks in view outside the app, on the Mac desktop or a phone's home screen. Tapping one opens Minerva at that item.

:::note[Two things are called widgets]
This page is about widgets that live on your **desktop or home screen**, outside Minerva. The panes you arrange inside a [space](workspace.md#build-a-space), such as a terminal or a web browser, are also called widgets. The two are unrelated.
:::

<Screen id="widgets" alt="Minerva's widgets on a Mac desktop in all their sizes, beside an iPhone home screen with its widgets" />

## Add a widget

- **macOS.** Right-click the desktop, choose **Edit Widgets…** and search for Minerva. This needs macOS 14 or later, and the installed app must have run once.
- **iPhone and iPad.** Add them from the home screen's widget gallery, like any other app's. Open a universe in Minerva first so they have something to show. **Library** and **Tasks** also come in Lock Screen sizes.
- **Android.** Add them from your launcher's widget picker, then resize them as you like.

Windows and Linux have no widgets. Use the [quick-entry bar](quick-entry.md) from the system tray instead.

## What each widget shows

| Widget | macOS | iPhone and iPad | Android |
| --- | --- | --- | --- |
| **Library** | small, medium, large | small, medium | resizable |
| **Tasks** | small, medium, large | small, medium | resizable |
| **Quick Actions** | small, medium | small, medium | resizable |
| **Overview** | large, extra large | no | no |

**Library** shows the documents you opened most recently, each with how long ago you opened it.

- On macOS, iPhone and iPad, small is the last document you opened. Medium shows it beside the two before it. On macOS, large shows it above the four before it, with the library's size.
- On Android, a narrow widget is your document count. A wider one shows the count and as many documents as fit.

**Tasks** shows open cards from your [boards](task-boards.md). Done cards are left out.

- On macOS, small is the open count and the next three cards. Medium shows the count beside the next few, under their column, and large up to eight, with how many more are waiting. Each card shows its colour label, and its board when the widget shows more than one.
- On iPhone and iPad, small is the open count and the next three cards. Medium shows the count beside the next few. Each card shows its colour label, and its board when the widget shows more than one. To follow a single board, touch and hold the widget, choose **Edit Widget** and pick it. Only boards Minerva has open are offered, and if you later close that board the widget says so instead of showing other boards' cards.
- On Android, a narrow widget is the open count. A wider one shows the count and as many cards as fit, each with its colour label, board and column.

**Quick Actions** has four buttons (**Import**, **Assistant**, **New Note** and **Dashboard**).

**Overview** puts your recent documents, open tasks and the quick actions together. Large stacks two documents over three cards. Extra large shows the last document you opened beside the four before it and up to six cards.

## What a tap does

Widgets don't let you edit anything. Every tap opens Minerva, and it needs a universe open to act on.

| You tap | Minerva opens |
| --- | --- |
| A document row | That document |
| A task row | That card's board |
| A small Library widget | On macOS, iOS and iPadOS, the last document you opened. On Android, the library. |
| A small Tasks widget | On macOS, the next card's board. On iOS and Android, the library. |
| **Import** | The Import tab |
| **Assistant** | On macOS, the docked assistant panel. On iOS and Android, the assistant's tab. |
| **New Note** | A new, untitled note |
| **Dashboard** | The Dashboard |

## Which data they show

Widgets can't read your universe directly. Minerva writes a small snapshot of what they show, and they display only that.

- **Boards you've opened.** Tasks widgets count cards only on boards Minerva has loaded since it started. Those are the boards you've opened in a tab or that sit in a space you've opened. A board you haven't opened this session doesn't contribute.
- **Your last-opened documents on this device**, because the opened-documents history stays on each device.
- **One universe.** On a Mac with several windows, the widgets follow the window you're in. Focusing a window with a different universe switches them, and taps go back to that window. A window on the universe picker leaves them as they are.

The snapshot updates while Minerva runs, so widgets show the last published state while it's closed. On macOS and Android they follow within seconds. On iOS the system limits widget refreshes, so Minerva publishes at most about once a minute. Closing a universe clears the snapshot, and the Library widget then says "Open Minerva to sync your library".

On the iPhone Lock Screen, **Library** shows your document count, the document you opened last, or its title on one line. **Tasks** shows the open count, the next two cards, or the count on one line.

## Quick actions and controls

On iPhone and iPad, touch and hold the app icon for **Import Document**, **AI Assistant**, **Dashboard** and **New Note**. These do the same as the Quick Actions widget. On Android 7.1 and later, touching and holding the launcher icon shows the same four, once Minerva has been opened at least once.

The same four are also controls, on iOS 18 and later. Add them to Control Center or the Lock Screen, or assign one to the Action button.

## Siri, Shortcuts and Spotlight

On iPhone and iPad, Minerva's actions appear in the Shortcuts app with no setup, and Siri understands phrases such as "New note in Minerva", "Open Attention Is All You Need in Minerva" and "Show my tasks in Minerva". Spotlight finds the documents in your open universe by title (iOS 18 and later), and tapping one opens it. Closing the universe takes its documents out of Spotlight.

## Where it's stored

The snapshot holds the titles, authors and years of your recent documents, the titles and boards of your open cards, your universe's name, and your document and card counts.

- **macOS.** The snapshot is at `~/Library/Application Support/com.research.platform/widgets/widget-snapshot.json`. The widget can read only this folder.
- **iOS.** The snapshot is in a container shared between the app and its widgets. A second file there lists every document's title, authors and year, for Siri, Shortcuts and Spotlight. Closing the universe deletes both.
- **Android.** The snapshot is in the app's private storage, in the folder Android excludes from backups.

## Related

- [Task boards](task-boards.md)
- [Dashboard](dashboard.md)
- [Quick entry](quick-entry.md)
- [Workspace and spaces](workspace.md), for the widgets inside a space
- [Platforms](platforms.md)
- [macOS desktop widgets](../architecture/macos-widgets.md), [iOS widgets](../mobile/widgets.md) and [Android widgets](../mobile/android-widgets.md), for how they're built
