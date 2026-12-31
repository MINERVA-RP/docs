---
title: "iOS system integration"
description: "How Minerva plugs into Siri, Shortcuts, Spotlight, Control Center, the share sheet, Open in and the iPad menu bar, and why each goes the way it does."
---

:::note[Design note]
Written while this was being built, so parts of it may trail the app.
:::

Everything here is native code around a web app. Tauri owns the application
and scene delegates (through tao), and the renderer owns the data, so each feature comes down to where the native code hooks in and how it reaches the renderer.

| Feature | Native code | Reaches the renderer through |
| --- | --- | --- |
| Siri, Shortcuts, Spotlight, Action button | `src-tauri/gen/apple/AppIntents/` | a `research-platform://widget` link, as a widget tap does |
| Control Center and Lock Screen controls | `src-tauri/gen/apple/MinervaWidget/Controls.swift` | the same intents |
| Share sheet | `src-tauri/gen/apple/MinervaShare/` (share extension) | an App Group inbox, drained on foreground |
| Open in Minerva | `AppIntents/MinervaNative.swift` (`IncomingDocuments`) | the same inbox, plus a nudge |
| iPad menu bar | `tauri-plugin-ios-quick-actions` (`MinervaMenuBar`) | `window.__rpNativeMenu(id)` |

## App Intents

`AppIntents/MinervaIntents.swift` defines the actions. They are New Note, Import
Document, Open Research Assistant, Open Dashboard, Open Library, Open Tasks
(optionally one board) and Open Document. Each one opens the app and then
opens the matching `research-platform://widget?route=…` link. That link
already has a complete path to the renderer, through the deep-link plugin,
`commands/widgets.rs`'s `WidgetRouteInbox`, and the route switch in
`src/components/Layout.tsx`. Siri, Shortcuts, Spotlight and Control Center
therefore route exactly like a widget tap, and the intents don't need to know
anything about the web layer.

`AppIntents/MinervaAppShortcuts.swift` lists the phrases Siri understands with
no setup. Every phrase has to contain the app name. The display name is
"M.I.N.E.R.V.A.", which nobody says aloud, so the app's `Info.plist` gives
Siri "Minerva" through `INAlternativeAppNames`.

### The library index for documents

To say "Open [title] in Minerva", or to find a paper in Spotlight, iOS needs
the document titles before the app runs. The renderer publishes a second file
next to the widget snapshot, `library-index.json`, with each document's id,
title and byline:

```
lib/iosWidgets.ts buildLibraryIndex ──▶ widget_publish_index ──▶ tauri-plugin-ios-widgets
                                                                   │ write, then post
                                                                   ▼
                    App Group: library-index.json      MinervaLibraryIndexDidChange
                       │ read                                      │
                       ▼                                           ▼
     DocumentQuery (Siri, Shortcuts, pickers)       AppIntents/MinervaNative.swift
                                                    reindex Spotlight (iOS 18+),
                                                    updateAppShortcutParameters()
```

It's kept separate from the snapshot because it grows with the library, and
the widget extension reads the snapshot under a tight memory cap. The renderer
caps it at 10,000 rows, the Rust command refuses anything over 4 MB, and it
is republished only when its JSON changes, because every write reindexes Spotlight.
Spotlight is fed through `IndexedEntity` (iOS 18), so a result opens through
`OpenDocumentIntent`. The index is deleted when the universe closes, which
also removes those documents from Spotlight.

The intents are compiled into the app **and** the widget extension, because
the board picker and the controls run in the extension. Opening a URL needs
`UIApplication`, which an extension can't use, so the extension target sets
`MINERVA_WIDGET_EXTENSION` and the router is compiled out of it. Every intent
sets `openAppWhenRun`, so the app's copy is the one that runs.

## Controls and widget configuration

`Controls.swift` has four `ControlWidgetButton`s (iOS 18 and later) that run
the quick-action intents. The Tasks widget's board picker is an
`AppIntentConfiguration` whose `BoardEntity` list comes from `tasks.boards` in
the widget snapshot (see [iOS widgets](widgets.md)).

## Share sheet and Open in Minerva

A share extension can't open its app, and it can't reach the app's webview.
So `MinervaShare` writes what was shared into an inbox in the App Group
container and tells the user it's waiting. The inbox layout is one
`<stem>.json` per item, plus a `<stem>/` folder holding the file for a
document. The JSON is written last, so a half-copied file is never visible.
`useIncomingShare` (`src/lib/incomingShare.ts`) drains the inbox on mount and
on every return to the foreground, through `incoming_share_take_pending` and
`takeIncoming`. The plugin moves each document into the app's caches before
handing over its path. From there it follows the Android path. A document goes
into the library at once, and the Import page opens and lists it with its
state. A link or an identifier waits in the page's box for the user to confirm.

The extension's activation rule offers Minerva for one document of a type the
importer reads, a web link or plain text, which is the same set as Android's
single-item share filter. Android also accepts several documents at once
(`ACTION_SEND_MULTIPLE`) and adds them all.

"Open in Minerva" (`CFBundleDocumentTypes` in the app's `Info.plist`, with
`LSHandlerRank` `Alternate`) can't go through Rust. tao turns opened URLs into
strings, and a document opened in place, for example from iCloud Drive, is
only readable through the security scope its original `NSURL` carries. So the
app target wraps tao's `scene:openURLContexts:`. File URLs are copied into the
same inbox in Swift, and only the remaining URLs reach tao. After queuing a
file it posts `MinervaIncomingShareDidChange`. `WidgetsPlugin.swift`, which
holds the webview, answers that by calling `window.__rpIncomingShare()`.

## Cold launches

tao connects the first scene without reading its connection options. So a
document, link or Home Screen quick action that launches the app was being
dropped, while the same thing sent to a running app worked. `SceneHooks` in
`MinervaNative.swift` wraps `scene:willConnectToSession:options:`. It runs
tao's original first (Tauri's setup and the plugins load there), then replays
the launch's URL contexts and shortcut item through the same delegate methods
a running app gets. `main.mm` calls `minerva_native_bootstrap()` before
`start_app()`, and the hooks are installed on `didFinishLaunching`, which
UIKit posts before any scene connects.

## iPad menu bar

iPadOS 26 shows an app's menus from the top edge, and lists its key commands
when you hold Command. UIKit asks the application delegate for its menus, and
tao's builds none. The quick-actions plugin (which already adds a method to
tao's scene delegate) adds `buildMenuWithBuilder:` and one action method to
tao's application delegate. The items come from the desktop menu (Settings… with
Command-comma, New Note, New Canvas, New Folder, Import…, Dashboard, the
assistant, Keyboard Shortcuts, Give Feedback…), with the desktop event names
as ids. A chosen item calls `window.__rpNativeMenu(id)`, and `Layout.tsx` runs
the same handler the desktop listener for that event runs.

## Signing and versions

The share extension is a third target with its own App ID,
`com.research.platform.MinervaShare`, and it needs the App Group, so the
portal step in [iOS widgets](widgets.md#signing-the-part-that-actually-blocks)
applies to it as well. Its `Info.plist` must carry the same version strings as
the app's and the widget's.

## Not verified on a device

The Swift for every target type-checks against the iOS SDK, the Rust checks
for `aarch64-apple-ios`, and the renderer side has unit tests. None of this
has run on a phone or in the simulator yet. The parts most likely to need
adjusting there:

- the cold-launch replay's timing against the webview's first load
- Spotlight results and Siri's phrase matching for document titles
- the share extension's signing (a new App ID) and its sheet layout
- whether the iPad menu bar picks up the rebuilt menu without a relaunch
