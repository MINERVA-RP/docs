---
title: "Native folder picker on mobile"
description: "How a universe can live in any folder on iOS, why Android stays in the app directory, and the design behind it."
---

:::note[Design note]
Written while this was being built, so parts of it may trail the app.
:::

The goal is to let the user choose **any** folder as the universe root on mobile,
instead of silently defaulting to the app's sandboxed `Documents/`
([`app_documents_dir`](source:src-tauri/src/commands/shell_ops.rs)).

The status is **iOS implemented (2026-06) and Android deferred.** The iOS half is
built as the in-tree plugin `src-tauri/plugins/tauri-plugin-folder-picker` (Swift
`FolderPickerPlugin` + Rust bridge, modeled on `tauri-plugin-ios-speech`),
surfaced to the renderer as the `universe_pick_folder` /
`universe_resolve_bookmark` commands (`src-tauri/src/commands/universe_picker.rs`)
and wired into the picker + boot flow in `src/components/Bootstrap.tsx`
(`resolveRootForOpen`) and `src/lib/rp-shim.ts` (`pickFolderOrDefault`). Bookmarks
persist per-root in settings.json (the `bookmarks` map, iOS-only).

The native Swift is **unverified without an Xcode toolchain**. Build with
`npm run ios:dev` and iterate against the real output. Three notes from building
it differ from the original sketch below. (1) The plugin exposes no
JS-invokable commands, so it needs **no `capabilities/*.json` permission**. The
app drives it Rust-side via the `FolderPickerExt` trait, like ios-speech. (2)
Tauri 2.11's `Invoke` has no `getString`, so `resolveBookmark` parses its arg via
a `Decodable` struct. (3) `pickFolder` keeps the security scope **held** for the
session (no `defer` stopAccessing) so a just-created universe is immediately
writable. The §2 sketch is kept for context.

Android stays on the app-scoped Documents dir (§4). True "anywhere" on Android
needs real `/storage/...` paths so SQLite/git keep working, i.e.
`MANAGE_EXTERNAL_STORAGE`, gated on distribution (Google Play restricts it). A
SAF `content://` root is a non-starter here without an I/O-layer rewrite (the
SQLite index + gix autocommit live inside the universe folder).

> **Platform asymmetry, read first.** iOS hands back a real `file://` path you
> can use with `std::fs` while a security scope is held, so the existing fs
> command layer keeps working unchanged. Android's SAF hands back a
> `content://` **tree URI**, which is not a filesystem path and cannot be read
> by `std::fs` at all. True arbitrary folders on Android therefore require
> either a full ContentResolver bridge for every fs command (large) or the
> Play-restricted `MANAGE_EXTERNAL_STORAGE` permission. The recommendation is to
> **ship iOS arbitrary-folder now and keep Android on the app-scoped dir for v1**,
> and to scope the SAF bridge separately (see §4). This is inherent to the
> platforms, not a shortcut.

---

## 1. Architecture / the seam

There is one new concept, a **root handle** = `{ path, bookmark }`.

- `path` is the live filesystem path to read/write (what `rootPath` becomes).
- `bookmark` is an opaque, persistable token that survives relaunches. On iOS
  this is a base64 security-scoped bookmark, on desktop it's just the path, and
  on Android (v1) it's the app-scoped path.

Flow:

1. **Pick** → native picker returns `{ path, bookmark }`. Persist `bookmark`
   (via the existing last-root store, extended to hold a blob).
2. **Boot** → if a `bookmark` is stored, resolve it back to a live `path`
   (re-acquiring the security scope) before any fs op runs. If resolution
   fails (folder moved/deleted, permission revoked), prompt a re-pick.
3. **Session** → hold the security scope open for the app's lifetime (single
   root), release on exit.

Desktop is unaffected, because `bookmark === path` and there is no scope handling.

---

## 2. iOS implementation

### 2a. Scaffold the plugin boilerplate (don't hand-write it)

```bash
npx @tauri-apps/cli plugin new folder-picker --ios
```

This generates the correctly-versioned Rust ⇄ Swift bridge (the `Plugin`
subclass registration, `Invoke`/`Channel` signatures, `run_mobile_plugin`
glue). Fill in the two methods below.

### 2b. Swift to present the picker and mint a bookmark

`UIDocumentPickerViewController` in folder mode (iOS 14+, `UTType.folder`):

```swift
import UIKit
import UniformTypeIdentifiers

// pickFolder(invoke): present the picker, return { path, bookmark } base64.
@objc public func pickFolder(_ invoke: Invoke) {
  DispatchQueue.main.async {
    let picker = UIDocumentPickerViewController(forOpeningContentTypes: [.folder])
    picker.allowsMultipleSelection = false
    self.pendingInvoke = invoke            // resolve in the delegate
    self.presentVC(picker)                 // present from the Tauri view controller
  }
}

func documentPicker(_ c: UIDocumentPickerViewController,
                    didPickDocumentsAt urls: [URL]) {
  guard let url = urls.first else { pendingInvoke?.reject("cancelled"); return }
  guard url.startAccessingSecurityScopedResource() else {
    pendingInvoke?.reject("scope-denied"); return
  }
  defer { url.stopAccessingSecurityScopedResource() }   // re-acquire on use
  do {
    // iOS document-picker URLs are implicitly security-scoped; the bookmark
    // carries that scope across launches.
    let data = try url.bookmarkData(options: [],
                                    includingResourceValuesForKeys: nil,
                                    relativeTo: nil)
    pendingInvoke?.resolve(["path": url.path,
                            "bookmark": data.base64EncodedString()])
  } catch { pendingInvoke?.reject("bookmark-failed: \(error)") }
}
```

### 2c. Swift to resolve a stored bookmark at boot and hold the scope

```swift
// resolveBookmark(invoke{ bookmark }): -> { path, stale }
@objc public func resolveBookmark(_ invoke: Invoke) {
  guard let b64 = invoke.getString("bookmark"),
        let data = Data(base64Encoded: b64) else { invoke.reject("bad-bookmark"); return }
  var stale = false
  do {
    let url = try URL(resolvingBookmarkData: data, options: [],
                      relativeTo: nil, bookmarkDataIsStale: &stale)
    guard url.startAccessingSecurityScopedResource() else { invoke.reject("scope-denied"); return }
    Self.heldRootURL = url               // KEEP ALIVE for the session — if the
                                         // URL deallocates, access is revoked.
    invoke.resolve(["path": url.path, "stale": stale])
    // If `stale`, re-mint a bookmark from `url` and persist it again.
  } catch { invoke.reject("resolve-failed: \(error)") }
}
private static var heldRootURL: URL?      // session-lifetime scope holder
```

> **Gotchas.** (1) The resolved `URL` **must stay retained** for the scope to
> remain valid, hence the static holder. (2) Handle `stale == true` by re-creating
> the bookmark. (3) Present the picker from the live Tauri view controller, not a
> detached one. (4) No extra Info.plist entitlement is needed for user-selected
> folders via the document picker (unlike iCloud containers).

### 2d. Rust seam

Make the folder commands available on iOS (today `dialog_select_folder` is
`#[cfg(desktop)]`, see [`dialog.rs`](source:src-tauri/src/commands/dialog.rs)).
Add, behind `#[cfg(target_os = "ios")]`, thin wrappers that call
`app.run_mobile_plugin("folder-picker", "pickFolder"/"resolveBookmark", ...)`
and return the `{ path, bookmark }` / `{ path, stale }` payloads.

---

## 3. TypeScript wiring

In [`rp-shim.ts`](source:src/lib/rp-shim.ts), branch the existing mobile path
(currently returns Documents) onto the new flow:

- `selectFolder()` / `pickFolderOrDefault()` on iOS → call `pickFolder`, persist
  the returned `bookmark` via the last-root store, return `path`. Keep "Use app
  Documents" as a secondary quick-start option (no bookmark needed).
- At **Boot** (capabilities-boot / Bootstrap), if a stored bookmark exists, call
  `resolveBookmark` → `path` and use it as `rootPath` before the workspace
  hydrate / any `fs_*` call. On failure, fall back to the picker or Documents.
- Flip `filesystem_arbitrary` → `true` on iOS in
  [`shell_ops.rs`](source:src-tauri/src/commands/shell_ops.rs) once this lands
  (note that this flag also governs delete/trash UI, so verify those still behave).

There are no changes to the `fs_*` commands themselves. Once the scope is held,
`std::fs` reads/writes under the resolved path work normally on iOS.

### 3a. Cloned (descendant) roots, reached via the ancestor's scope

A **git clone** is the one flow whose universe root is not the folder the user
picked. The user picks a parent (bookmarked under the parent path), but the clone
lands in a child subfolder `<pickedParent>/<repo>` (`git_clone` →
`dest_path.join(folder_name)`), and that child is opened as the universe. The
child has **no bookmark of its own**, and iOS only ever hands out a security
scope for the exact URL the user picked, so we cannot legitimately mint one for
it. (Bookmarking an arbitrary never-picked descendant is not a supported iOS
pattern and is not guaranteed to resolve to a scoped URL on relaunch.)

So `resolveRootForOpen` falls back to an **ancestor walk** when a root has no
exact bookmark. It climbs to the nearest ancestor that does have one (the picked
parent), resolves that bookmark (which re-acquires an OS scope iOS extends to all
descendants), then rebuilds the child path under the (possibly remapped) live
parent and opens it. Because the parent bookmark was already persisted at pick
time, this also **self-heals clones made before this path existed** (they would
otherwise report `errors.unavailable` / "no longer available" on every relaunch).

> **Constraint for future changes.** Never store the parent's bookmark under the
> child key as a shortcut, because resolving it would open the parent as the
> universe, not the clone. The descendant must be reached by resolving the ancestor
> scope and reconstructing the child path, never by a child bookmark.

---

## 4. Android (deferred, scope separately if/when needed)

SAF (`ACTION_OPEN_DOCUMENT_TREE` + `takePersistableUriPermission`) returns a
`content://` tree URI. The current `std::fs`-based command layer cannot read it.
Three options, none cheap:

- **(A) ContentResolver bridge.** Reimplement every fs command (list, read,
  write, rename, delete, with no native watcher) against `DocumentFile` /
  `ContentResolver` streams when the root is a SAF tree. Large, and path
  semantics differ throughout the app.
- **(B) `MANAGE_EXTERNAL_STORAGE`.** It gives real `/storage/...` paths that
  `std::fs` can use, but Google Play restricts this permission to file-manager/
  backup categories and may reject a research app.
- **(C) App-scoped external dir (current default).** It is a real path, `std::fs`
  works, and it is user-visible via the system picker for import/export. Vault
  stays app-owned.

**For v1, keep Android on (C).** Treat (A) as its own project if Android arbitrary
vaults become a priority.

---

## 5. Build & verify checklist (needs a real toolchain)

1. `rustup target add aarch64-apple-ios aarch64-apple-ios-sim`
2. `npx @tauri-apps/cli plugin new folder-picker --ios`, paste §2b to §2d.
3. `npm run ios:dev` on a simulator, pick a folder in iCloud Drive / On My
   iPhone, and confirm read/write.
4. Force-quit & relaunch, then confirm the bookmark resolves and the universe
   loads without re-picking.
5. Move the folder externally, then confirm graceful re-pick prompt (stale/failed).
5a. With git sync on for a universe in iCloud Drive, remove a PDF's download
   (Files → Remove Download) and press **Sync now**. The commit must stop with a
   message naming the file, and no commit may delete it. Run it once online and
   once in airplane mode. The commit step (`universe/worktree_commit.rs`) stops on
   a `.<name>.icloud` placeholder and on a file flagged `SF_DATALESS`. Which of the
   two current iOS shows for an evicted file has not been seen on a device.
6. Verify desktop unchanged (`npm run typecheck`, desktop `cargo check`).
