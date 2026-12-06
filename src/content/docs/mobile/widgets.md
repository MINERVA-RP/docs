---
title: "iOS Home Screen widgets"
description: "How the iOS Library, Tasks and Quick Actions widgets are built, and why an app extension shapes them that way."
---

:::note[Design note]
Written while this was being built, so parts of it may trail the app.
:::

Three WidgetKit widgets (**Library**, **Tasks** and **Quick Actions**) in small
and medium sizes, plus Lock Screen sizes for Library and Tasks, and four
Control Center controls. Source lives in `src-tauri/gen/apple/MinervaWidget/`.
The controls and the Tasks widget's board picker run App Intents, which are
described in [iOS system integration](ios-system-integration.md).

## Why it looks like this

A widget is an app extension, which is a separate, sandboxed process. That rules
out almost everything the app normally does.

- **No webview.** WidgetKit renders an archived SwiftUI view tree. None of the
  React widget grid (`src/components/widgets/`) can be reused. These are three
  hand-written SwiftUI views that happen to share the name.
- **No Rust.** An extension is held to roughly 30MB of memory. `libapp.a`
  (rusqlite + vendored libgit2 + the embedding engine) exceeds that on its own,
  so the extension target links no Rust and cannot open the universe index.
- **No shared filesystem.** The extension cannot read the app's container. The
  only channel is an **App Group**.

So the app publishes a small JSON snapshot into the shared App Group container,
and the widgets render that and nothing else.

```
renderer (zustand)  ──build──▶  lib/iosWidgets.ts
                                      │  widgetPublishSnapshot(json)
                                      ▼
                          commands/widgets.rs  ──▶  tauri-plugin-ios-widgets
                                                          │ write + reload
                                                          ▼
                              App Group: widget-snapshot.json
                                                          │ read
                                                          ▼
                                     MinervaWidget (SwiftUI, WidgetKit)
```

The snapshot is built in the **renderer** because the renderer owns the data.
Open kanban boards, the recently-opened log and the loaded library are all
zustand state. Rust would have to re-derive state it doesn't own, so the JSON
travels through it as an opaque string (size-capped at 64KB).

Schema lives in two places that must agree. They are
`src/lib/iosWidgets.ts` (producer) and
`src-tauri/gen/apple/MinervaWidget/WidgetSnapshot.swift` (consumer). The Swift
decoder treats every field as optional with a fallback, so adding a field on the
producing side is safe ahead of the widget rendering it.

### Tasks for one board or all of them

The Tasks widget is an `AppIntentConfiguration` (`TasksWidgetConfiguration.swift`),
so **Edit Widget** can set it to a single board. A board picked there has to
be renderable without the app, so the iOS snapshot also carries
`tasks.boards`, which holds up to twelve open boards, each with its own count and
first four cards. The all-boards list fills up from the first board, so a later
board's cards may only appear in its own summary. When a picked board is no
longer in the snapshot (closed, or another universe), the widget says so
rather than showing other boards' cards under that board's name. The macOS and
Android profiles leave the field out.

The views (`TasksWidget.swift`) are kept free of App Intents types, because the
screenshot harness (`scripts/screenshots/widgets.mjs`) compiles them for macOS
without the intents.

### Lock Screen and tinted Home Screens

Library and Tasks support `accessoryCircular`, `accessoryRectangular` and
`accessoryInline`. Those families don't exist on macOS, which is where the
harness compiles these files, so the family list sits behind `#if os(iOS)`.
On tinted and clear Home Screens, views marked `.widgetAccentable()` (the
header glyph and title, the big counts and the Quick Actions glyphs) take the
tint. The pieces that paint their own colour (the Library cover and the
coloured discs behind the Quick Actions glyphs) read `widgetRenderingMode` and
drop the colour there, leaving plain text and glyphs.

### The look

`WidgetChrome.swift` holds everything the widgets are drawn with, and the
macOS extension compiles it too, so the two platforms match. The look is a white
or near-black surface, paper titles in the system serif (the app sets document
titles in lists in its display serif), task rows led by a bar in the card's
colour label, and a cover in the Minerva blue for the paper opened last.
Small Library is that cover, and medium puts it beside the next two papers.
Small and medium Tasks show the open count with the next cards.

## Reload budget

iOS rate-limits widget refreshes (roughly 40 to 70 a day for an installed widget).
Four guards stack up, outermost first:

1. `lib/iosWidgetsSync.ts` debounces store writes (3s).
2. It also enforces a minimum interval between publishes (60s).
3. It also skips the call entirely when nothing the widget renders has changed.
4. `WidgetsPlugin.swift` compares against the bytes already on disk before
   calling `reloadAllTimelines()`.

Paper rows show how long ago each was opened, so `SnapshotProvider` returns
an entry every 15 minutes for two hours. The labels keep moving without the
app, and entries don't count against the budget, only the reload at the end.

## Taps

A tap opens `research-platform://widget?route=<token>[&id=…][&path=…]`.

| route | source | opens |
| --- | --- | --- |
| `library` | Library widget, outside a paper | the papers list |
| `paper` + `id` | Library widget cover or row | that paper |
| `tasks` | Tasks widget (small) | the papers list |
| `tasks` + `path` | Tasks widget row | that `.kanban` board |
| `import` / `ai` / `dashboard` / `new-note` | Quick Actions widget | same as the app-icon long-press menu |

iOS delivers these as `RunEvent::Opened`, which `tauri-plugin-deep-link`
re-emits. `lib.rs` routes them to `commands/widgets.rs`, which parks the route in
`WidgetRouteInbox`. On a cold launch the tap lands long before the webview
exists, so the renderer drains it with `widget_take_pending_route` on mount and
on every foreground. This is the same shape as the quick-actions drain, and both
live in one effect in `src/components/Layout.tsx`.

## Signing (the part that actually blocks)

The App Group is `group.com.research.platform`. It is named in several places, and
all of them must agree:

- `gen/apple/research-platform_iOS/research-platform_iOS.entitlements`
- `gen/apple/MinervaWidget/MinervaWidget.entitlements`
- `gen/apple/MinervaShare/MinervaShare.entitlements` (the share extension)
- `MinervaWidget/SharedStore.swift` (`appGroup`)
- `tauri-plugin-ios-widgets/ios/Sources/WidgetsPlugin.swift` (`appGroup`)
- `MinervaShare/ShareViewController.swift` (`appGroup`)

**Before the first build**, do the following in the Apple Developer portal:

1. Register the App Group `group.com.research.platform`.
2. Register the extensions' App IDs, `com.research.platform.MinervaWidget`
   and `com.research.platform.MinervaShare`.
3. Enable the App Groups capability on **all three** App IDs
   (`com.research.platform`, `com.research.platform.MinervaWidget` and
   `com.research.platform.MinervaShare`) and tick the group on each.

Automatic signing then mints profiles carrying the capability. Skipping step 3
fails the build with a provisioning-profile mismatch. A container that can't be
resolved at runtime surfaces as `app-group-unavailable` from the plugin, which
is why it rejects rather than silently doing nothing.

`DEVELOPMENT_TEAM` is set on the targets and in `project.yml`. It used to be
only in `project.pbxproj`, where a project regen would have dropped it.

**Version numbers.** `MinervaWidget/Info.plist` and `MinervaShare/Info.plist`
must carry the same `CFBundleShortVersionString` and `CFBundleVersion` as
`research-platform_iOS/Info.plist`. App Store Connect rejects an upload where
they disagree, so bump all three together.

## Project files

`gen/apple/project.pbxproj` and `research-platform_iOS/Info.plist` are nominally
xcodegen output but have been hand-maintained (build number, App Review usage
strings, `DEVELOPMENT_TEAM`, the 17.6 deployment target). The widget target was
therefore spliced into the `.pbxproj` directly **and** described in
`project.yml`, so the project is correct whether or not xcodegen ever runs
again. `project.yml` had drifted badly before this change. Regenerating from it
would have reset the build number to 0.1.4 and dropped the Face ID usage string.
That drift is now paid off.

## What is not here

- **macOS** lives elsewhere. See [macOS desktop widgets](../architecture/macos-widgets.md).
  The Mac extension (`gen/apple/MinervaWidgetMac`) reuses this one's
  platform-neutral files (`WidgetSnapshot`, `SharedStore`, `SnapshotProvider`,
  `DeepLink`, `WidgetChrome`, each with `#if os(macOS)` where they differ), so a
  change to those must still build for both. It needed no Team ID after all,
  because it reads the snapshot through a sandbox exception instead of an App Group.
- **Android** lives elsewhere too. See [`android-widgets.md`](android-widgets.md).
  It shares this feature's snapshot, its copy and its deep links, but none of
  the Swift. The widgets are `AppWidgetProvider`s in
  `tauri-plugin-android-widgets`.
- **Siri, Shortcuts, Spotlight and the controls' intents** are in
  [iOS system integration](ios-system-integration.md). The Home Screen widgets
  themselves are still read-plus-link, with no in-widget buttons that act without
  opening the app.
