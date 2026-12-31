---
title: "Universes and workspace state"
description: "What a universe is at runtime. The page covers its lock, settings, git autocommit and README index, the workspace state actor, debounced persistence, and how multiple windows stay in sync."
---

A universe is the folder a user opens, and most per-universe machinery lives in the Rust process keyed by that folder's path. That machinery is a lock, a settings file, a state actor, an optional git loop and a README index. Multiple windows can share one universe, so this machinery is shared and torn down only when the last window leaves. For a map of the folder's contents, see the [overview](index.md#whats-in-a-universe).

## Opening a universe

```mermaid
sequenceDiagram
  participant R as Renderer (Bootstrap)
  participant C as Rust commands
  participant A as Workspace actor
  participant B as Background tasks
  R->>C: universe_lock_acquire(root)
  C-->>R: acquired, or who holds it
  R->>C: workspace_subscribe(root)
  C->>B: boot README index, git autocommit
  C->>A: Subscribe(window label)
  A-->>R: state snapshot
  R->>R: boot orchestrator loads papers, notes, tabs
  R->>C: reconcile_index (background)
```

`openRoot` in `src/components/Bootstrap.tsx` drives this. Every await is guarded by `bootEpoch`, so closing a universe while it loads abandons the open cleanly. `runBootOrchestrator` in `src/lib/bootOrchestrator.ts` then runs one-time migrations, loads papers and notes in parallel, warms tabs, and starts a background `reconcile_index` to pick up anything that changed while the app was closed.

## The lock

[`universe/lock.rs`](source:src-tauri/src/universe/lock.rs) keeps an advisory lockfile at `.research-platform/lock`. Two instances on one folder (a second process, or another machine over a synced folder) would overwrite each other's state saves and risk corrupting SQLite.

The holder records its pid, hostname and app version, and refreshes a heartbeat every 30 seconds. An opener that finds a foreign lock younger than `STALE_AFTER_MS` gets a conflict and asks the user whether to take over. An older lock is taken silently, and so is one this installation's own process left behind if that process no longer exists. On macOS, iOS and Linux, `kill(pid, 0)` reports ESRCH. On Windows, `OpenProcess` finds no process with the pid, or `GetExitCodeProcess` says it has exited, or the process now holding the pid started at a different time from the `processStartedAtMs` the lock recorded. Windows hands freed pids out again quickly, and a self-update starts several installer and WebView2 processes, so a live pid alone doesn't prove the holder is still running. "This installation" is a random id stored in the lockfile as `machineId`, not the hostname, because iOS reports a generic one, and two devices sharing a synced universe and a hostname must still ask. The id is kept beside the app's settings, except on Windows, where it's in `%LOCALAPPDATA%` because a roaming profile copies `%APPDATA%` to every PC the user signs in to. That covers a crash, a force-quit, and iOS terminating a suspended app without the exit hook's release, which would otherwise ask "open elsewhere?" about the app's own previous run. Being advisory means a crash or an over-synced lockfile can never lock anyone out of their library.

On mobile, the OS freezes the heartbeat while the app is suspended, so the lock can go stale and another device can legitimately take over. The heartbeat therefore re-checks ownership before each write on mobile, and `revalidate_all_held` runs on resume, dropping a lost lock with a `universe:lock-lost` event rather than overwriting the new holder.

:::note[Android]
`acquire` always succeeds without writing anything. The only root is the app-private vault, which nothing else can reach, and an OS kill would otherwise leave a fresh lock that the next launch mistakes for another device.
:::

## Settings

Per-universe settings live in `.research-platform/settings.json`. They are OpenAlex, Semantic Scholar and Zotero credentials, git autocommit options, OCR and README index toggles, and the Obsidian export target. The model is in [`universe_settings.rs`](source:src-tauri/core/src/universe_settings.rs). A missing or malformed file reads as defaults, and saving keeps keys this build doesn't recognize, so an older app can't strip fields a newer one wrote.

Because the file sits under `.research-platform/`, it doesn't travel through git sync. Each device keeps its own, which also keeps API keys out of the repository. Device-wide preferences are separate. See [device and app-level state](data-and-storage.md#device-and-app-level-state).

## Git autocommit

When enabled, one task per universe wakes on the configured interval and runs a pass. A per-root lock serializes passes, so the timer and a manual "commit now" can't interleave. A pass, in [`git_autocommit.rs`](source:src-tauri/src/universe/git_autocommit.rs):

1. Flushes the workspace actor, so `research-platform.json` is current and a debounced save can't land on top of the pull.
2. Refreshes the README index, so the commit carries it.
3. Commits everything pending with `add -A`. Whether there's anything to commit is read from the index (`diff --cached --quiet`), not from the commit's exit code, so a commit refused by a hook, signing or a missing identity is an error rather than "nothing to do". Without an identity of its own (`git var GIT_COMMITTER_IDENT` fails) git gets a fallback one. A `.git/index.lock` older than ten minutes is removed and the add retried once.
4. Pulls, if enabled, by fast-forward, or by merge when both sides moved. It fetches the remote the branch tracks, else the first one. A branch with no upstream whose remote already has a branch of that name tracks it first, so the merge or the conflict prompt runs instead of every push being rejected. A local `master` meeting a remote `main` (or the reverse) takes the remote's name.
5. On a pull that changed files, moves any repo node clones after their nodes and tells the actor to reload.
6. Pushes, if enabled, setting an upstream with `push -u` when the branch has none. A first push of `master` to a cloud workspace renames the branch `main` first, because the site points every workspace's HEAD at `main`.

The commit step stops the pass, before any pull or push, when it can't commit, and while a merge, rebase, cherry-pick or revert is under way or HEAD is detached. Committing then would push conflict markers to every device. That emits `CommitFailed`, recorded as the `commit` error kind in `universe_git_sync_status`, which outranks the other kinds.

`universe_git_checkpoint` runs the commit step alone, under the same lock, with no pull or push, and leaves the push to the next pass. Version history ([`fileHistory.ts`](source:src/lib/fileHistory.ts)) calls it before it restores an older version of a note or canvas, so the text it replaces is committed first. It waits at most 10 seconds for a pass that holds the lock, since a pass keeps it through its push, and on a timeout the renderer asks the user instead. Version history reads a file's versions with `git log --follow --diff-merges=first-parent`, so renames and the merges a sync makes are listed, and each version's text with `git show`, all through `git_exec`.

The loop never hard-resets on its own. A conflicting merge changes nothing and emits `SyncConflict`, and sync stays paused until the renderer settles it. [`syncConflictResolver.ts`](source:src/lib/syncConflictResolver.ts) asks `universe_git_merge_preview` for the base, local and remote version of every file `git merge-tree` couldn't merge, decides each one, and hands the results to `universe_git_merge_resolved`. A board, the calendar, a space, a graph, `notes/.universe-links.json` or a paper's `annotations.json` goes through its format's three-way merge. A paper's `reading-state.json` and `reading-status.json` keep the newer `at`. When either side has none, the reading position keeps the further page. The README merges by line outside its index block. The assistant's memory note keeps this device's lines plus the other's missing ones. Anything else, and anything a rule can't read, keeps this device's version with the other's beside it as a `(conflicted copy <date>)`, so no committed byte is lost. A file deleted on one side keeps the edit.

`universe_git_merge_resolved` recomputes the merge under the per-root lock and refuses when HEAD or the upstream moved, the histories are unrelated, or the resolutions don't name exactly the conflicted paths with new, safe copy paths. It builds the merged tree in a temporary index under `.git` (`GIT_INDEX_FILE`). The tree is git's clean merge, with each conflicted path as resolved and each copy as that side's committed blob. It commits that with both parents and fast-forwards to it the way a clean merge is applied, then emits `Pulled` and wakes the loop to push. When the folder has uncommitted edits to a file the merge writes, it changes nothing and forgets the conflict, so the next pass commits them and raises it again.

Unrelated histories, a git older than 2.38 (no `merge-tree --write-tree`) and a refusal that persists fall back to asking the user to confirm a reset to the remote through `universe_git_reset_to_remote`. The prompt first asks `universe_git_reset_preview` what would go (commits, files, the oldest commit's date) and passes back the HEAD it counted. A branch that moved since is not reset, and the pass that runs instead asks again. Before `reset --hard`, a ref under `refs/minerva/before-reset/` keeps the discarded commits for good, and a pre-reset commit that fails stops the reset. Commit, push and pull errors surface once per distinct message, so being offline doesn't flood notifications. **Sync now** forgets them first, so its pass always reports.

Every git run goes through [`git_cli.rs`](source:src-tauri/src/git_cli.rs), which passes config overrides through git's environment and kills git, with everything it started, when a limit runs out. A fetch is stopped after two minutes without progress output, a push after 30 minutes.

Before any autocommit can stage them, the first detection adds `.research-platform/`, the files Finder and Explorer leave in folders (`.DS_Store`, `Thumbs.db`, `desktop.ini`) and the atomic-write temp files (`*.tmp.[0-9]*`) to the universe's `.gitignore`, and untracks any an earlier version committed. Repo node clones are skipped, because they're the user's own repositories.

:::note[Mobile]
`git_autocommit_ios.rs` provides the same surface with different engines. Here gix builds the commit, because there's no shell, and libgit2 handles the network through `git2_net.rs`. See [Android git](../mobile/android-git.md).

The commit step is in [`worktree_commit.rs`](source:src-tauri/src/universe/worktree_commit.rs), which only needs gix, so it compiles and is tested on every platform. It builds the tree from the folder by git's rules (`.gitignore` files at any depth, ignore rules for untracked paths only, empty folders left out, and names composed to NFC on Apple file systems). Entries it doesn't read, such as symlinks and OS clutter, keep HEAD's version rather than being dropped. It stops, and says which file, when it meets an iCloud placeholder or a file that isn't downloaded. The committed tree is written into `.git/index` with each file's stat, so the next pass reads only changed files.

The pull writes the incoming files before it moves the branch, with a safe checkout against the old commit, then the ref update. It never overwrites a file changed since the commit. Instead it puts the pull off and the next pass commits that change and merges. A branch without an upstream adopts `<remote>/<branch>` once a fetch brings it in.

The loop reads its settings from the loop map before every pass, so a save applies at once. A failed commit emits `CommitFailed` and the pass still pulls and pushes. Each pass starts by removing lock files a killed pass left behind. Network operations give up after five minutes without progress.
:::

## README index

[`core/src/readme_index.rs`](source:src-tauri/core/src/readme_index.rs) keeps a Markdown index of the universe in a marked block of the root `README.md`. The index holds the Universe tree, the document lists and every paper, as relative links. It's for browsing outside the app, since a raw universe is a wall of UUID folders. Text outside the markers belongs to the user and is kept.

The output is derived only from files on disk, never from `index.db`, and carries no timestamps, so two devices render identical bytes and git sync can't ping-pong commits. The scheduler in [`universe/readme_index.rs`](source:src-tauri/src/universe/readme_index.rs) coalesces signals with a trailing debounce (`QUIET`, capped by `MAX_WAIT`). Signals come from the watcher, filtered to changes that can alter the output, from the actor when a list changes, and from each autocommit pass. The `readme_index` setting turns it off.

## Workspace state actor

One Tokio task per universe owns the state in `<root>/research-platform.json`. See [`workspace/state.rs`](source:src-tauri/src/workspace/state.rs). It takes `Subscribe`, `Unsubscribe`, `Mutate`, `Flush`, `Reload` and `Shutdown` messages, so all changes serialize through one owner.

A mutation applies the reducer, replies with the new snapshot, broadcasts `workspace:state-changed` to each subscribed window, and arms a debounced save. The renderer's `useWorkspaceStore` applies the same action optimistically with a matching TypeScript reducer in `src/lib/workspace-actions.ts`, then adopts the broadcast. The Rust reducer in [`workspace/actions.rs`](source:src-tauri/src/workspace/actions.rs) has to stay in step with it. If a mutate call fails, the store refetches rather than keeping the optimistic state.

The live contents are document lists, shortcut bindings and a small settings object. The file also holds `workspaces` and `folders` arrays, which are dead data. Spaces moved to `.space` files, `migrateSpacesToFs` copies them out once, and the renderer blanks both arrays from every snapshot. Rust keeps them only so existing files round-trip until a schema change removes them.

Two guards protect this file, since it can't be rebuilt:

- **Newer schema.** A `schemaVersion` above ours opens read-only. The actor drops saves and emits `workspace:read-only` for a banner. Saving would silently destroy fields this build doesn't know.
- **Unparseable file.** It's renamed to `research-platform.json.corrupt-<ts>` and the universe starts empty, so the next save can't overwrite the only copy.

## Spaces and other documents

Spaces, boards, graphs, canvases and the calendar are files the renderer loads and saves itself, with no actor. `useSpaceDocsStore` in `src/stores/spaceDocs.ts` holds the open `.space` docs, keyed by a stable internal `id` rather than the path, so a rename doesn't remount the dockview instance or its native webviews.

### Splits

A split is a temporary space, a doc with a `temp-space://` key and no file, held by one tab. [`src/lib/splits.ts`](source:src/lib/splits.ts) makes them. Splitting a tab that isn't one yet builds the doc from the tab's own pane and the picked one, and `replaceTab` in the tab store swaps the tab for the split in the same slot, group and pin. Splitting a split, or a saved space, adds a widget with a placement request beside the focused pane, which `src/lib/spaceFocus.ts` records from dockview's active panel. Something dropped on a half of a page splits it the same way (`dropIntoSplit`). The new pane reads its file from disk, so what was just typed in an open document is written first.

What can be a pane, and what a pane becomes again as a tab, is one table in [`src/lib/views.ts`](source:src/lib/views.ts), with `tabWidgetSpec` one way and `widgetViewRef` the other. Tab kinds with no widget of their own render their tab body in the `view` widget (`ViewWidget.tsx`). **Separate into tabs** walks a split's widgets through `widgetViewRef`, and a widget with no tab (a browser, a terminal) gets a split of its own with a fresh id, because a web widget's native webview is labeled by widget id.

A split's doc is saved to localStorage, per window like the tab list, by [`src/lib/splitPersistence.ts`](source:src/lib/splitPersistence.ts) on the same 250 ms debounce as a `.space` save. The tab store keeps a restored split tab only when its doc was saved, and prunes saved docs no tab holds. The doc of a closed split stays for as long as **Reopen closed tab** can bring the tab back, and is then discarded by Layout's reconcile pass. **Save as space…** writes a `.space` file, refreshes the tree, then re-points the doc (`adoptSplitAsFile`, same id) and the tab in one tick, so the reconcile pass never sees a space tab whose file it can't find.

The side pane holds a `.space` path, a project folder, or one page by its tab identity (`pinnedView` in `src/stores/spacePanel.ts`). For a page, `SpacePanel` builds a one-widget solo doc under the fixed `SIDE_PANE_SPACE_KEY`, rebuilt from the reference at each launch. It's neither saved with the splits nor reaped with them.

A pane can fill its space or split. [`dockFullScreen.ts`](source:src/components/widgets/dockFullScreen.ts) gives dockview the size it had before it shows the other panes again, because it restores them with the sizes they were hidden at, and in a dock of another size the arrangement would drift each time. The layout isn't saved while a pane is maximized.

Terminals belong to a widget, and their shells run in the Rust process. When the terminal of a running program goes away without anyone closing it (its window closed, its pane became a tab, or its widget was deleted on another device), [`strayShells.ts`](source:src/components/terminal/strayShells.ts) gives it a tab of its own, so the program can still be seen and stopped. A shell with nothing running ends. Deleting a space or a folder names what runs in its terminals before it asks, and ends it once the deletion can't be undone.

Writes are refused on read-only hosts. See the [rule on spaces](index.md#rules-a-contributor-must-not-break). The one exception is the `compact` field holding the phone arrangement, which `setCompactLayout` patches straight into the file. A desktop save re-reads the file and merges (below), so it keeps an arrangement that synced in.

## Persistence and debouncing

| What | Writer | Debounce |
| --- | --- | --- |
| `research-platform.json` | Workspace actor | `SAVE_DEBOUNCE_MS`, 250 ms |
| `.space` | `spaceDocs` store | 250 ms |
| `.kanban`, `.graph`, `.calendar`, `notes/.universe-links.json` | Their stores | 250 ms |
| `.excalidraw` | `CanvasEditorPane` | 700 ms |
| Notes | `NoteEditorPane` | 400 ms |
| README index | Scheduler | `QUIET` after the last signal |
| Library reload after a file change | `src/App.tsx` | Watcher's 250 ms, then 1.5 s |

The actor's pending save is flushed before each autocommit pass, when a universe closes, on `RunEvent::Exit` (bounded to 2 seconds so a stuck network mount can't hang quit, then locks release), and on mobile when the app is suspended, since the OS may kill it without warning. A Windows self-update exits without `RunEvent::Exit`, so the updater runs the same teardown, `release_universes_for_exit` in [`lib.rs`](source:src-tauri/src/lib.rs), before it starts the installer.

Renderer documents are flushed by [`openDocsSync.ts`](source:src/lib/openDocsSync.ts) when the page is hidden (the main window's close button only hides it, and a phone hides the page before suspending the app), on `pagehide` and `beforeunload`, and on `tauri://close-requested`. That covers the `flushAll` of the four document stores and the saved connections, and through [`openDocsBus.ts`](source:src/lib/openDocsBus.ts) open notes, canvases and the paper page's reading position. `RunEvent::Exit` doesn't wait for the renderer, so an edit made inside the debounce window right before a quit that skips those events can still be missed.

### Open documents and their files

Every open document follows the rule the note editor started with. It never writes over a version of its file it didn't load. An open note checks its file against disk. If it changes with no unsaved edits the editor reloads quietly, and if there are unsaved edits, autosave pauses and `NoteConflictBanner` asks whether to keep the version on disk, this one, or this one as a copy.

Boards, spaces, graphs, the calendar and the saved connections share [`docStoreSync.ts`](source:src/lib/docStoreSync.ts). It keeps the exact text each open file was last read from or written as, and the document it held. A save re-reads the file first. If it changed, the store loads it when nothing is unsaved, and otherwise merges the two three-way by id ([`docDiskSync.ts`](source:src/lib/docDiskSync.ts)). In that merge, an addition or a deletion on either side is kept, an edit beats a delete, and an item both sides edited merges field by field. Where the same field changed both ways, a card or calendar event is kept twice, the file's version first. A board whose column, tag, view or name changed both ways keeps the file's, and this window's board goes to a `(conflicted copy)` beside it. A space merges each widget's settings one setting at a time and keeps this window's for a setting both sides changed, and keeps this window's layout. A graph keeps this window's positions. Connections merge by pair. None of these ever conflicts. Taking a widget's settings whole let a change to any one of them on the other side bring all of that side's back with it. Some view state stays out of the file entirely. The Files widget keeps its bottom panel's open tab and height on each device ([`documentsPanelState.ts`](source:src/components/widgets/types/shared/documentsPanelState.ts)), so a panel opened in one window doesn't open in another one or on another device. Canvases ([`CanvasEditorPane.tsx`](source:src/components/notes/CanvasEditorPane.tsx)) have no merge. When the file changed under unsaved edits, the edits go to a conflicted copy and the file's scene loads. A paper's `annotations.json` merges by id like a board ([`paperAnnotationsFile.ts`](source:src/components/knowledge/paperDetails/paperAnnotationsFile.ts)).

The same comparison runs when the file may have changed. On desktop each open file is watched, and `openDocsSync` re-reads every open document after a git pull or a reset to the remote (the only signal on iOS and Android) and when the window comes back to the front.

When a note or a file in the Files widget can't be written at all, because the disk is full or the file is locked, [`unsavedText.ts`](source:src/lib/unsavedText.ts) says so once and keeps the text. An open editor tries again every few seconds. The text of one that was closed waits in memory, is written as soon as that works, and is what the file opens with until then. Something that needs the files as the person sees them, such as a commit, a pull or a LaTeX build, writes the open editors first and gets a `NotSavedError` naming the file when one can't be.

Only a missing file reads as empty. A file that exists but can't be read or parsed (a hand edit, leftover conflict markers) throws `DocReadError`. The document isn't loaded, its view says why, and a save that finds the file unparseable leaves it and writes the edits to a conflicted copy.

Boards, spaces, graphs and the calendar write no document-level `updatedAt`. A line every save rewrote made two devices editing different cards of one board a git conflict. Files that still have it read as before.

## Multiple windows

Desktop windows are labeled `main` and `main-N`. They're separate webviews with separate stores, sharing one Rust process and one localStorage origin.

```mermaid
flowchart TD
  W1[Window main] -- "subscribe, mutate" --> A[Workspace actor]
  W2[Window main-2] -- "subscribe, mutate" --> A
  A -- "workspace:state-changed" --> W1
  A -- "workspace:state-changed" --> W2
  W1 -- "rp:settings-changed, re-read localStorage" --> W2
  W1 -- "rp:doc-changed, re-read sidecar" --> W2
  W1 -- "rp:activate-entity-tab, focus existing tab" --> W2
  W1 --> LS[(Shared localStorage)]
  W2 --> LS
```

- **Workspace state** goes through the actor, as above. The window's label is its subscription key.
- **Settings** have no Rust side. `src/lib/crossWindowSettings.ts` sends a small ping, and siblings re-read localStorage, because webviews don't reliably fire the `storage` event across windows.
- **Tabs that show one thing are single-instance.** `src/lib/crossWindowTabs.ts` reads each live window's persisted tab list, and opening a paper, note or space that's open elsewhere focuses that window. This stops two windows fighting over one `.space` file or colliding on a webview label.
- **Annotations** use `src/lib/crossWindowDocs.ts`. The writer broadcasts the paper id and siblings re-read `annotations.json`, merging by id with anything they haven't saved yet (see [open documents](#open-documents-and-their-files)).
- **Per-window state** keeps a label-suffixed key, for the tab list (`research-platform.library-tabs.v1::<label>`) and the window's universe (`rp:window-root::<label>`). `main` uses the unsuffixed tab key.
- **Session restore.** Open `main-N` labels are saved to `windows.json` and recreated at launch. Geometry comes from the window-state plugin.
- **Menus** are app-global on macOS. Each window reports its universe status through `menu_set_universe_state`, and `LastFocusedWindow` tracks focus as it happens, because `is_focused()` can read false for every window at the moment an accelerator fires.

`universe_close` in [`universe/close.rs`](source:src-tauri/src/universe/close.rs) tears down the lock, the git loop and the README scheduler after a final flush. It does nothing while another window reports the same root, using the registry in [`app_menu.rs`](source:src-tauri/src/commands/app_menu.rs).

:::note[Desktop only]
Mobile is single-window, so none of the cross-window code runs there.
:::

## Why it's built this way

An actor gives multi-window state one owner, so concurrent edits serialize instead of racing on a file. Moving spaces into the tree made them ordinary documents that sync, rename and sit beside notes, at the price of per-file saves with no shared owner. Keeping the lock advisory favors never locking a user out over strictly preventing two writers. See the [decision records](../decisions/index.md).

## Where to look

- [`universe/lock.rs`](source:src-tauri/src/universe/lock.rs) for the lockfile and heartbeat.
- [`universe/git_autocommit.rs`](source:src-tauri/src/universe/git_autocommit.rs) for the autocommit pass on desktop.
- [`syncConflictResolver.ts`](source:src/lib/syncConflictResolver.ts) for settling a conflicting merge file by file.
- [`universe/repo_clones.rs`](source:src-tauri/src/universe/repo_clones.rs) for keeping repo node clones with their nodes.
- [`workspace/state.rs`](source:src-tauri/src/workspace/state.rs) and [`workspace/actions.rs`](source:src-tauri/src/workspace/actions.rs) for the actor and its reducer.
- `src/stores/workspace.ts` and `src/stores/spaceDocs.ts` for the renderer's halves.
- `src/components/Bootstrap.tsx`, `src/lib/bootOrchestrator.ts` and `src/lib/universeLifecycle.ts` for opening and closing.
- `src/lib/crossWindowTabs.ts`, `src/lib/crossWindowSettings.ts` and `src/lib/crossWindowDocs.ts` for window sync.
