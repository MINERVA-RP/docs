---
title: "Share sheet"
description: "How sharing a document hands it to the operating system on each of the five platforms."
---

:::note[Design note]
Written while this was being built, so parts of it may trail the app.
:::

The goal is, from the paper's details panel, to hand the document to whatever
the OS can pass it to (Teams, Mail, Messages, AirDrop, Files/Drive) or, where no
such thing exists, save a copy / email it / reveal it on disk.

The status is **implemented on all five targets (2026-08-28).** macOS, Windows
and Linux are compiler-verified. The iOS and Android halves are written but
**unverified without an Xcode / Android SDK toolchain** (see
[Verification](#verification)).

## What the OS actually decides

We do not choose which apps appear in the sheet, and there is no API that lets
us. An app appears because it registered as a share target:

| platform | how an app becomes a target |
|---|---|
| macOS | ships a `com.apple.share-services` app extension |
| Windows | declares `ShareTarget` in its MSIX package manifest |
| iOS / Android | ships a Share Extension / an `ACTION_SEND` intent filter |

So "share via Teams" is an outcome of opening the sheet, not a feature we can
build. If Teams hasn't registered on a given desktop OS, it will not be in the
list there. On iOS and Android it always is.

## Platform matrix

| platform | sheet | email with attachments | save a copy | reveal |
|---|---|---|---|---|
| macOS | `NSSharingServicePicker` | yes (`NSSharingServiceNameComposeEmail`) | yes | yes |
| Windows | WinRT `DataTransferManager` | via the sheet's Mail target | yes | yes |
| Linux | **none** | yes (`xdg-email --attach`) | yes | yes |
| iOS | `UIActivityViewController` | via the sheet | via the sheet ("Save to Files") | no |
| Android | `ACTION_SEND` chooser | via the sheet | via the sheet | no |

Linux has no desktop-wide share protocol to call into, so `native_share` is
false there and the renderer simply doesn't render "Share…". Email is offered as
its own action **only** where the file can ride along (macOS, Linux). Elsewhere
`mailto:` would silently drop the attachment, so the sheet's own mail target is
the better route and Email isn't duplicated.

## Save as… on mobile

Content the app generates (a note's Markdown, a citation, the calendar's `.ics`,
a canvas image) is saved through `src/lib/saveFile.ts`, not the save dialog.
Desktop still asks for a destination and writes there. On Android the dialog
returns a `content://` URI that the fs commands can't write to, and an iOS pick
lands outside the sandbox, so on mobile `saveFile` stages the bytes in the
app's temp directory (`fs_stage_dropped_file`) and opens the share sheet on
them, where "Save to Files" or Drive does the saving. `saveCopy` in
`share.ts` is the desktop-only counterpart for a file that already exists.

## Print

The reader's print button goes through the same plugin. Tauri's webview no-ops
`window.print()`, and the reader's pages are canvases anyway, so the PDF file
itself is what gets printed. `share_print` sends it to the OS:

| platform | print |
|---|---|
| iOS | `UIPrintInteractionController` over the app (a popover on iPad, anchored like the sheet) |
| Android | `PrintManager` with a `PrintDocumentAdapter` that copies the PDF to the framework (PDFs only) |
| desktop | opens the file in its default app, where Print is one shortcut away |

The file is staged into the cache first, as for a share. `printDocument` in
`share.ts` is the renderer's entry point, and `printsInApp()` says whether the
print sheet comes up in the app, so the button can read **Print** instead of
**Open in system viewer**. Notes don't use it. Their **Print…** builds an
HTML page and hands it to the desktop browser, and stays desktop-only.

## Where the code lives

- `src-tauri/plugins/tauri-plugin-share` holds the mobile halves. Swift
  `SharePlugin` (`ios/Sources`) and Kotlin `SharePlugin`
  (`android/src/main/java`), with the usual Rust bridge + desktop stub. Modeled
  on `tauri-plugin-secure-window`. It exposes no JS-invokable commands, so it
  needs **no `capabilities/*.json` permission**. The app drives it Rust-side
  through the `ShareExt` trait.
- `src-tauri/src/share/` holds the desktop halves. They are `macos.rs`
  (`NSSharingServicePicker` + compose-email), `windows.rs` (`DataTransferManager`
  via `IDataTransferManagerInterop`) and `linux.rs` (`xdg-email`). Desktop can't
  use a mobile plugin here, because both entry points need the host
  window/webview handle.
- `src-tauri/src/commands/share.rs` is the one command surface
  (`share_native` / `share_email` / `share_save_copy` / `share_reveal` /
  `share_print`) that routes between them, plus mobile file staging.
- `src/lib/share.ts` is the renderer helper. Every call site reads
  `rp.capabilities.nativeShare` / `nativeEmailAttachments`, never the user agent.
  An action whose guard is false is not rendered at all.
- `src/components/knowledge/paperDetails/shareSections.tsx` is the paper's share
  row (top of the Info tab) and file-actions row (top of its Files section),
  over `src/components/share/`. A duplicate one-tap button briefly lived in the
  document header (and the phone's old bottom bar). It was removed as redundant
  with these.

## Gotchas baked in

1. **Mobile stages a copy first.** Every shared file is copied to
   `<app cache>/share/<timestamp>/<original name>` before the sheet sees it.
   Android needs it because an outgoing URI must resolve against a root declared
   in `res/xml/file_paths.xml`, whose only root is that `share/` directory. iOS
   needs it because a universe can live behind a security-scoped bookmark (iCloud
   Drive) that the receiving app has no claim on. Per-share subdirectory so the
   original filename survives. It's what "Save to Files" suggests. Staged copies
   older than an hour are pruned on the next share.
2. **iPad traps without an anchor.** A `UIActivityViewController` presented as a
   popover with no `sourceRect` crashes. The renderer measures the trigger button
   (`getBoundingClientRect()`) and passes it down. macOS uses the same rect to
   place the picker's popover (flipping the y axis, since `WKWebView` is not a
   flipped `NSView`). Without an anchor it goes to the center of the view, with no arrow.
3. **Android grants need ClipData.** `FLAG_GRANT_READ_URI_PERMISSION` alone
   doesn't reliably cover `EXTRA_STREAM` on every ROM, so the URIs go in as
   `ClipData` as well. `ACTION_SEND_MULTIPLE` takes one type for the batch, so
   mixed types narrow to `image/*`-style or `*/*` rather than lying.
4. **Windows hands data over lazily.** The OS raises `DataRequested` after the
   sheet opens, so `StorageFile`s are resolved up-front on the caller's thread
   and carried into the handler as `AgileReference`s, because raw WinRT interfaces
   aren't `Send`, and resolving inside the handler would block the UI thread.
   The previous `DataRequested` registration is unhooked before each share or the
   OS receives two data packages.
5. **`NSPhotoLibraryAddUsageDescription`.** Sharing an image and tapping "Save
   Image" terminates an iOS app that has no such key. It's now in
   `gen/apple/research-platform_iOS/Info.plist`.
6. **No `<queries>` needed on Android.** Package-visibility filtering doesn't
   apply to the system chooser, only to `resolveActivity`/`queryIntentActivities`,
   which this code never calls.

## Verification

- macOS is verified with `cargo check` / `cargo clippy` on the host.
- For Windows, `share/windows.rs` compiles for `x86_64-pc-windows-msvc` (the real
  file, with only `ShareItems` and `tracing::warn!` stubbed). The
  `#[cfg(target_os = "windows")]` arm of `commands/share.rs` is not covered,
  because it needs the whole Tauri stack for that target.
- For Linux, `share/linux.rs` compiles for `x86_64-unknown-linux-gnu`.
- For Print (2026-11-19), the Swift package builds for `generic/platform=iOS`
  with `xcodebuild`, the Kotlin compiles in the plugin's Gradle module, and the
  plugin crate passes `cargo check --target aarch64-linux-android`. The mobile
  arm of `share_print` in the app crate wasn't compiled for a mobile target.
- iOS / Android share was **not compiled** for this note, which was written on a
  machine with neither Xcode nor the Android SDK. The Rust↔plugin
  payload contract is checked. The `SharePayload` literal and its camelCase
  wire shape (`mimeTypes`, `anchor`) are what the Swift/Kotlin `Decodable`s read.
  Build with `npm run ios:dev` / `npm run android:dev` and iterate against real
  output.
