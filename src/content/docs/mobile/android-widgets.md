---
title: "Android home-screen widgets"
description: "How the Android widgets are built with an AppWidgetProvider library module inside one Tauri plugin."
---

:::note[Design note]
Written while this was being built, so parts of it may trail the app.
:::

These are the same three widgets as iOS ([widgets.md](widgets.md)), which are
**Library**, **Tasks** and **Quick Actions**. They show the same data, use the
same copy and open the same deep links. Everything lives in one crate,
`src-tauri/plugins/tauri-plugin-android-widgets/`. It contains the Rust plugin,
plus an Android library module (`android/`) holding the three `AppWidgetProvider`s,
their RemoteViews layouts and the snapshot reader. The manifest merger adds the
providers' receivers to the app, so there is no separate target to wire up the
way iOS has its extension.

## Why it looks like this

The data path is the iOS one. The renderer builds the snapshot
(`src/lib/iosWidgets.ts`, `ANDROID_WIDGET_PROFILE`), `widget_publish_snapshot`
passes it through Rust as an opaque string, and the plugin stores it where the
widgets read it:

```
renderer (zustand)  ──build──▶  lib/iosWidgets.ts
                                      │  widgetPublishSnapshot(json)
                                      ▼
                          commands/widgets.rs  ──▶  tauri-plugin-android-widgets
                                                          │ WidgetsPlugin.kt
                                                          ▼
                              noBackupFilesDir/widget-snapshot.json
                                                          │ read
                                                          ▼
                       Library / Tasks / QuickActions WidgetProvider (RemoteViews)
```

Android changes three things compared with iOS:

- **No App Group.** A provider is a broadcast receiver in the app's own process
  and package, so it reads the app's private storage directly. There is nothing
  to register in a developer portal. The file sits in `noBackupFilesDir` so Auto
  Backup can't restore one library's titles onto another device.
- **No reload budget.** Pushing RemoteViews isn't rate-limited, so the sync uses
  a short interval (`ANDROID_TIMING` in `lib/iosWidgetsSync.ts`). The snapshot
  also carries eight rows and each card's column as well as its colour label
  (iOS carries only the label), since a column change costs nothing to publish.
- **Still no Rust or webview in the widget.** The system calls a provider to
  draw a widget that was just placed, resized or restored after a reboot, and it
  may start a fresh process with no activity to do it. So a provider renders the
  stored snapshot and nothing else. `WidgetSnapshot.kt` reads every field with a
  fallback, like the Swift decoder, because the file can be older or newer than
  the code reading it.

When the app publishes, `WidgetsPlugin` redraws the Library and Tasks widgets
directly through `AppWidgetManager`. Quick Actions is static and is left alone.
If the bytes on disk haven't changed, nothing is redrawn. The plugin also
redraws once each time the app starts, because nothing notifies a provider when
the user changes the font size or language. Until then, the launcher just
re-inflates the old RemoteViews at the new size. The providers declare
no `updatePeriodMillis`, because nothing on them goes stale by itself (unlike
the macOS rows, they show no relative times).

## Sizes

Android widgets are resizable, so each provider handles a range of sizes rather
than fixed families:

| widget | default | narrow (< 220dp wide, i.e. 2 cells) | wider |
| --- | --- | --- | --- |
| Library | 4x2 | count tile ("128 documents") | header with count, then as many recent papers as fit |
| Tasks | 4x2 | count tile ("9 open tasks") | header with count, then as many open cards as fit, each with its colour dot and `Board · Column` |
| Quick Actions | 4x1 | 2x2 grid of tiles, or at 2x1 a row of bare glyphs | one row of four labelled tiles, with a header once it's ≥ 110dp tall |

From Android 12 on, the launcher reports every size it may show the widget at
(portrait and landscape), and the provider builds a RemoteViews for each
(`responsiveViews` in `WidgetUi.kt`). Before 12, it renders for the current
orientation from the min/max size range. Rows are fitted by arithmetic
(`WidgetUi.rowsThatFit`), with text measured at the user's font size so a large
font setting doesn't clip the last row. Its constants mirror
`res/values/dimens.xml`, so change both together.

## Look

- **Colours.** From Android 12 on, the surface and text use the system's
  dynamic (wallpaper) neutrals (`values-v31`, `values-night-v31`), the way the
  iOS widgets sit on the system material. Before 12, they use the app's own
  light and dark tokens from `src/index.css`. The accent is always the app's
  `--accent`.
- **Card colour dots** use the app's `--tab-group-*` palette in both themes. The
  dot is a `level-list` (`drawable/minerva_widget_dot.xml`) rather than a baked
  colour, so it follows dark mode when the launcher re-inflates, without a
  republish.
- **Glyphs** are the app's own lucide icons converted to VectorDrawables. To
  change one, edit the map in `scripts/android-widget-icons.mjs`, rerun it and
  commit the output.
- **Picker previews** (Android 12+) are static layouts with the iOS placeholder
  data (`layout/minerva_widget_*_preview.xml`). They share styles with the live
  layouts, so the two can't drift apart. Android 8 to 11 pickers show the app icon
  instead, since there's no `previewImage`.

## Taps

The links are the iOS ones, `research-platform://widget?route=…` (see the table
in [widgets.md](widgets.md#taps)). Each row and tile has its own explicit
`PendingIntent` to the launcher activity (`DeepLink.open`), so a tap never
offers a chooser.

`tauri-plugin-deep-link` only forwards URLs listed in its `mobile` config,
which is in `src-tauri/tauri.android.conf.json`:

```json
"deep-link": { "mobile": [{ "scheme": ["research-platform"], "host": "widget", "appLink": false }] }
```

The plugin's build script also generates the matching `<intent-filter>` between
the `DEEP LINK PLUGIN` markers in `gen/android/app/src/main/AndroidManifest.xml`.
`host: "widget"` keeps every other `research-platform://` link (desktop import
handoffs and so on) from opening the Android app. A cold tap arrives in the
launch intent, and a warm one through `onNewIntent` (`MainActivity` is
`singleTask`). From there the route takes the iOS path, which is `on_open_url` →
`WidgetRouteInbox` → the renderer's drain in `Layout.tsx`.

## Checking it

There's no headless render harness yet (macOS has one). On an emulator:

```bash
npm run android:build -- --apk --target aarch64
```

Then install the APK, open a universe once so a snapshot is published, and add
the widgets from the launcher's widget picker. On a debuggable build,
`adb shell run-as com.minerva.research cat no_backup/widget-snapshot.json`
shows what the widgets are reading.
