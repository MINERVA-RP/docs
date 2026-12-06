---
title: "macOS desktop widgets"
description: "How the macOS WidgetKit widgets are built, and how they get their data from the app."
---

:::note[Design note]
Written while this was being built, so parts of it may trail the app.
:::

Four WidgetKit widgets for the Mac desktop and Notification Centre, in
`src-tauri/gen/apple/MinervaWidgetMac/`:

| Widget | Sizes | Shows |
| --- | --- | --- |
| **Library** | small, medium, large | Small shows the paper opened last, as a cover. Medium shows that cover beside the next two papers. Large shows the cover over the next four. |
| **Tasks** | small, medium, large | Small shows the open count + the next three cards. Medium shows the count beside the next three or four. Large shows up to eight under their column labels. |
| **Overview** (Mac only) | large, extra large | Large shows two recent papers over three open cards. Extra large shows the cover, recent papers and open cards side by side. Both have the quick actions. |
| **Quick Actions** | small, medium | Import, Assistant, New Note, Dashboard |

They are the Mac counterpart of the iOS widgets ([iOS widgets](../mobile/widgets.md)) and
share their data model and their look. The small and medium layouts, and the
pieces the rest are built from, live in the iOS extension's `WidgetChrome.swift`,
which the Mac extension compiles too. The Mac adds the large sizes, column
labels on task rows, and `systemExtraLarge`, which iOS doesn't have. Before this,
the only Minerva widgets a Mac could show were the iPhone's, mirrored through
Continuity.

## How it fits together

```
renderer (zustand) ──build──▶ lib/iosWidgets.ts  (MACOS_WIDGET_PROFILE)
                                   │  widgetPublishSnapshot(json)
                                   ▼
                     commands/widgets.rs ──write──▶ ~/Library/Application Support/
                           │                          com.research.platform/widgets/
                           │ dlopen + call                widget-snapshot.json
                           ▼                                       │ read (sandbox
          Contents/Frameworks/libminerva_widget_center.dylib       │  exception)
                           │ WidgetCenter.reloadAllTimelines()     ▼
                           └──────────────▶ WidgetKit ──▶ Contents/PlugIns/MinervaWidget.appex
```

The split is the same as iOS. The extension is a separate sandboxed process that
links no Rust, so the renderer builds a small JSON snapshot and the extension
only ever renders that. What differs is where the file lives, how WidgetKit is
told it changed, and how the extension gets built.

### Why not an App Group

Releases are Developer ID signed
([0039](../decisions/0039-mac-releases-signed-with-developer-id.md)), but a
plain build is **ad-hoc signed** (`signingIdentity: "-"`), so it has no Team
ID, and on macOS an App Group needs one (or a provisioning profile). The widget
has to work in both. A
non-sandboxed app writing into someone else's `~/Library/Group Containers`
also trips macOS's "would like to access data from other apps" prompt.

So the app writes into its own data folder (`app_data_dir()/widgets`), and the
extension reads it through one entitlement. The extension must be sandboxed,
because WidgetKit refuses unsandboxed extensions:

```
com.apple.security.temporary-exception.files.home-relative-path.read-only
    /Library/Application Support/com.research.platform/widgets/
```

Read-only and scoped to that folder, so the extension can't see the rest of
the app's data. The path is spelled out in three places that must agree. They
are `MinervaWidgetMac/MinervaWidget.entitlements`, `SharedStore.swift`
(`hostDataSubpath`), and, via the bundle identifier Tauri derives
`app_data_dir` from, `tauri.conf.json`.

The following was verified on macOS 27 (2026-10) with a throwaway probe app
before building this. PlugInKit registers an ad-hoc-signed widget extension. A
sandboxed, ad-hoc-signed process can read a file through this exception and is
denied everything around it (including writes into the excepted folder).
`WidgetCenter` calls from an ad-hoc-signed, non-sandboxed host succeed.

`build-macos-widget.mjs` signs the extension and the shim with
`APPLE_SIGNING_IDENTITY` when it's set, as releases do, so they match the app.
Switching both sides to an App Group is possible for Developer ID builds, but
would leave ad-hoc builds without widgets. Temporary-exception
entitlements are not allowed in the Mac App Store, so a MAS submission would
have to make that switch.

### Telling WidgetKit the data changed

`WidgetCenter` is a pure Swift class with no C or Objective-C surface, and it
reloads the widgets of whichever app calls it, so the call has to happen inside
the app process. `MinervaWidgetMac/Host/WidgetCenterBridge.swift` exports one
`@_cdecl` function. The build script compiles it into
`libminerva_widget_center.dylib`, which ships in `Contents/Frameworks` and
`commands/widgets.rs` `dlopen`s on first publish.

A runtime-loaded dylib rather than Swift linked into the Rust binary because
the app still deploys to macOS 11. Swift in the main binary would drag the
Swift runtime and back-deploy shims into the link of every build. The dylib
targets macOS 14 (where the widgets start). If it's missing (a `tauri dev`
build) or won't load, publishing still writes the file and the widgets catch
up on their own timeline.

### Building and signing

Tauri's bundler has no notion of app extensions, so
`scripts/build-macos-widget.mjs` (run from `beforeBuildCommand`, next to
`build-applefm`) does what an Xcode extension target would:

1. It compiles `MinervaWidgetMac/*.swift` plus the platform-neutral half of the
   iOS extension (`WidgetSnapshot`, `SharedStore`, `SnapshotProvider`,
   `DeepLink`, `WidgetChrome`) with `swiftc -application-extension` and
   `_NSExtensionMain` as the entry point, exactly as Xcode's app-extension
   product type does.
2. It assembles `src-tauri/binaries/MinervaWidget.appex`, stamping
   `tauri.conf.json`'s `version` into its `Info.plist`.
3. It signs it with **its own** entitlements (sandbox + the read exception) and
   the hardened runtime, using `APPLE_SIGNING_IDENTITY` or the config's
   `signingIdentity`, the same identity the bundler signs the app with.
4. It builds and signs the reload dylib.

`tauri.conf.json` `bundle.macOS.files` then copies both into the `.app`. The
bundler copies `files` verbatim and signs the outer bundle without `--deep`,
so the extension keeps its sandboxed signature while the app stays
unsandboxed (`codesign --verify --deep --strict` passes on the result). It's a
no-op off macOS and for mobile builds, and `tauri dev` doesn't need it, because
an unbundled binary has nowhere to host an extension.

The extension requires macOS 14 (`LSMinimumSystemVersion`). On macOS 11 to 13 the
app runs as before and the system skips it.

## Several windows, one widget

Each desktop window can be on its own universe, but there is one snapshot.

- **Only the focused window publishes** (`focused_window_label`, which falls
  back to the last-focused window). Others are dropped, so a background
  window reloading its library can't swap the widget to a universe the user
  isn't in.
- **Focusing a window republishes** it immediately (`iosWidgetsSync.ts`
  forgets its dedupe key on focus).
- **The publishing window is remembered.** Taps are routed back to it, and
  only it can clear the snapshot. A window sitting on the universe picker
  publishes nothing and leaves the widget alone.

The sync runs from `App.tsx`, not `Layout`, so closing a universe (which
unmounts Layout) still takes its titles off the widget. It also waits for the
library to load before publishing, so a launch never flashes a zero count.

## Taps

The URLs and route tokens are the same as iOS (`research-platform://widget?route=…`,
see [iOS widgets](../mobile/widgets.md)). The desktop deep-link handler in `lib.rs` hands
`widget` links to `commands/widgets.rs` before the import handler sees them.
On desktop the tap also unhides the app, focuses the target window and emits
`widget:route-pending` to it, since an already-visible window gets no
`visibilitychange` to drain on. Parked taps expire after two minutes, so one
made while no universe was open doesn't fire later inside whatever universe
opens next. "Assistant" reveals the docked AI panel rather than toggling it.

## Reload budget

Same three guards as iOS (debounce, minimum interval, content-key dedupe, plus
a byte comparison in Rust), with shorter timings (2 s debounce, 15 s minimum
interval), because WidgetKit doesn't charge reloads made while the app is in
the foreground, which is when nearly every change happens on a Mac. Timelines
carry an entry every 15 minutes for two hours so the "2h" labels keep moving
without the app.

## Trying it

```bash
npm run build-macos-widget
```

builds just the extension and dylib into `src-tauri/binaries/` (a few
seconds). To see the widgets, build and install the app as usual
(`npm run build`, or a release), launch it once so it publishes, then
right-click the desktop → **Edit Widgets…** and search for Minerva. Widgets are
discovered from the installed app, so test with the copy in `/Applications`,
not a dev build.

Useful when one doesn't appear:

```bash
pluginkit -m -v -p com.apple.widgetkit-extension | grep -i minerva
```

```bash
/usr/bin/log stream --predicate 'process == "chronod" AND composedMessage CONTAINS[c] "minerva"'
```

(`/usr/bin/log`, not `log`, because in zsh `log` is a shell builtin.)
