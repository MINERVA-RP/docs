---
title: "Frontend"
description: "The React renderer and its boot, IPC, Zustand stores, layout, keep-alive tabs, history, layers, undo, canvas, lazy loading, embedded webviews, theming and i18n."
---

The renderer is a React 18 app built with Vite and styled with Tailwind, running inside the OS webview of each window. It owns the UI and all interaction, and it reaches files and native features only through commands on the [Rust core](backend.md).

```mermaid
flowchart LR
  C[Components] --> S[Zustand stores]
  C --> F["window.rp facade<br/>rp-shim.ts"]
  S --> F
  C --> G["commands.*<br/>bindings.ts"]
  F --> G
  F -- "raw bytes" --> I[invoke]
  G --> I
  I --> R[Rust commands]
  R -- "emit" --> L[listen]
  L --> F
  L --> S
```

## Boot

`src/main.tsx` is deliberately tiny. It first calls `restoreDurableState()`, which refills a wiped localStorage from the OS keychain and the app-data settings file. Only then does it dynamically import `src/appBoot.tsx`. Every store and the i18n and theme modules read localStorage when they load, so importing them statically would read it before the restore ran.

`appBoot.tsx` installs the `window.rp` shim, i18n, error capture, capabilities, theme and font, then renders `App`. `App.tsx` calls `registerBuiltins()` once at module load and gates what shows (the auth screen, onboarding, the universe picker in `Bootstrap`, or the shell in `Layout`).

### Launch stage and loading screen

Before any of that loads, `index.html` paints the launch stage, the owl over the name, on the window's first frame. The `rp-boot-stage` Vite plugin inlines its markup and inline script ([`src/brand/bootStage.ts`](source:src/brand/bootStage.ts)) and its styles ([`src/brand/boot.css`](source:src/brand/boot.css)) into the page at build time. The owl and the wordmark are vector paths in [`src/brand/marks.ts`](source:src/brand/marks.ts), traced from the app icon and outlined from Newsreader, because no font or stylesheet has loaded yet.

On the main window at launch the stage plays a short intro, about 1.25 seconds. The brows fold down into the owl's glare, the tail swings in, the feet land and the name rises letter by letter. Extra windows and reduced motion get the still lockup. The intro animates only opacity and transform, each piece in its own `<svg>`, so the compositor keeps it smooth while the main thread parses and evaluates the bundle. The screenshot harness and the website's demo are built without it.

`App`'s first effect calls `releaseBootStage()` ([`lib/bootStage.ts`](source:src/lib/bootStage.ts)), and so does `AppErrorBoundary`. The stage waits for the intro to finish, then fades. The loading screen, `Splash.tsx`, draws the same lockup in the same place through `BrandLockup`, so when a universe is still opening only its progress appears. That is a hairline bar filled by the boot steps in `stores/bootProgress.ts`, the running step's name, and any step that failed. Over the sign-in screen or the picker the lockup eases forward as the stage fades, the same exit the loading screen makes onto the workspace. The dot grid behind both is `.rp-dot-backdrop`, which `BrandedBackdrop` uses on the sign-in, picker, onboarding and lock screens, so the sequence stays continuous.

The phones play the same intro. Android's launch splash, the owl drawn natively, hands over as soon as the stage has painted (see [the Android shell](../mobile/android-shell.md#launch-splash)). The iOS launch screen is the app's background color, light or dark with the system. The reasoning is in [0057](../decisions/0057-the-launch-intro-paints-from-index-html.md).

## IPC

There are two ways to call Rust, and both end at the same `invoke`:

- **`commands.*` in `src/lib/bindings.ts`.** A typed client generated from the Rust signatures by tauri-specta. Regenerate it with `npm run bindings`. `npm run check:bindings` regenerates and fails on any difference. Never edit it by hand.
- **`window.rp`, installed by `src/lib/rp-shim.ts`.** A hand-written facade typed in `src/lib/rp-types.ts`, reached through `requireRp()` in `src/lib/ipc.ts`. It routes calls through a Proxy over the generated client, which logs each rejection and keeps the generated types, so renaming a Rust command breaks this file's compile. It also wraps what bindings can't express (event subscriptions such as `subscribeWorkspace`, terminal handles, and the raw-bytes commands).

`fs_read_binary`, `tts_synth` and `preview_cache_get` return bytes as an `ArrayBuffer` and stay hand-invoked, since specta can't type them. Fields the renderer owns, such as widget config and dockview layout, cross the bridge as `unknown`. Rust stores them without looking inside. Event names and payloads are hand-written on both sides.

`rp.capabilities` holds what the host can do. The shim seeds a desktop-shaped default and fills in the real values from `app_capabilities` during boot, so reads never block first paint.

## State

Each concern has its own Zustand store in `src/stores/`. A few patterns recur:

- **Persisted preferences** read localStorage at module load and write through keys from `src/lib/storageKeys.ts`. `src/lib/durableState.ts` mirrors an allow-list of them to the keychain or the app-data settings file. See [data and storage](data-and-storage.md#device-and-app-level-state).
- **Open-document stores** (`spaceDocs`, `kanbanBoards`, `graphDocs`, `calendar`) pair a framework-free reducer in `src/lib/` with a debounced save. Timers and the last-written JSON live outside the reactive store so they can't trigger renders, and a content diff skips no-op writes.
- **The workspace store** applies each action optimistically with the reducer in `src/lib/workspace-actions.ts`, sends it to the Rust actor, and takes the broadcast snapshot as the answer. See [universes and workspace state](workspace.md#workspace-state-actor).
- **Scoped stores.** `createScopedStore` in `src/stores/scopedStore.ts` gives each Discover tab its own state, kept in a module-level registry so it survives its tab body unmounting.

Rendering stays cheap through narrow selectors. The widget registry wraps each widget component in `React.memo`, and `useWidget` selects one widget by reference so an edit to one doesn't re-render its neighbors.

## Layout

`src/components/Layout.tsx` is the shell (the sidebar, the tab strip, and the AI and pinned-space docks). Content comes in two kinds. Most tabs render in `LibraryView`, which switches on `LibraryTabKind`. Space tabs share the same strip, but `Layout` renders them as `WorkspaceView` instances.

`WidgetGrid` picks the engine for a space:

- **Desktop.** The engine is `DockviewWorkspace`, on dockview. The serialized split tree is stored opaquely in the space's `layout`, and `widgets` remains the truth for which widgets exist. One dockview instance stays mounted per open space, with `defaultRenderer="always"` so panels aren't re-created on a move.
- **Compact.** The engine is `CompactSpaceDeck`, a deck of full-height cards using native horizontal scroll with snap points. Every card stays mounted. Reordering and hiding write only the space's `compact` field.

### Room for the page

The sidebar, the tab rail, the assistant and the side pane each have a width the person gave them, and a window doesn't always have room for all of them beside the page. `fitWindow` in [`windowRoom.ts`](source:src/lib/windowRoom.ts) is the one place that decides who gives way, and [`stores/windowRoom.ts`](source:src/stores/windowRoom.ts) keeps the widths that are drawn. The page keeps 480 pixels while anything else can give way, in this order:

1. The assistant and the side pane narrow to 400 pixels.
2. The sidebar and the tab rail narrow to their minimum.
3. The sidebar steps aside, then the tab rail, unless the tabs have no other place. Both open again from the icon rail, and come back by themselves when there's room.
4. The assistant and the side pane narrow to 280 pixels.
5. Only then does the page get less.

A column that is opened again while it is aside stays, and the panels narrow around it. A panel stores the width the person set and never the fitted one, so a window that grows again puts everything back. Code that asks whether the sidebar can be seen reads the fitted room (`sidebarShown`) and not the sidebar's own store. The details panel of a paper or a note follows a rule of its own inside the page (`useDetailsPanel` in `src/components/knowledge/paperDetails/detailsPanel.ts`). On a wide page it is beside the document, on a tighter one only when it's asked for, and below that it opens over the document. The phone shell docks nothing and skips all of this. The decision is recorded in [0072](../decisions/0072-one-rule-decides-which-panels-fit.md).

### Compact

`useIsCompactLayout` in `src/lib/useIsCompactLayout.ts` decides which layout applies. Below 768 px is compact and below 600 px very compact, mirrored onto `<html>` as `data-compact` and `data-very-compact` so CSS can use them. It reads the viewport rather than `rp.capabilities`, so an iPad gets the desktop layout and a narrow desktop window gets the compact one. The one exception is a pin for phones in landscape, detected by coarse pointer and a short physical screen side, so rotating doesn't flip the chrome.

Compact swaps more than the widget layout. It's the phone shell in `src/components/phone/`. `PhoneTabBar` (Home, Library, Assistant, You) and `PhoneTopBar` replace the sidebar, icon rail and tab strip. The assistant appears as a `research-assistant` tab rather than a dock, `src/components/ui/CodeEditor.tsx` uses CodeMirror in place of Monaco, and `Modal` presents as a bottom sheet.

The shell keeps the tab model. `src/stores/phoneNav.ts` maps each tab-bar section to a root tab:

| Section | Root tab | Rendered by |
| --- | --- | --- |
| Home | `dashboard` | `PhoneHome` |
| Library | `home:papers` | `PhoneLibrary` around `KnowledgeBaseView` |
| Assistant | `research-assistant` | `ResearchAssistantTab` |
| You | `you` | `PhoneYou` |

Inside Library, `PhoneLibrary` has four segments (the documents, `PhoneNotes`, a board list and the lists). `PhoneNotes` reuses the sidebar tree, `NotesTreePane`, in its `browse` mode. That mode shows one folder's children at a time, with a tap on a folder pushing it on a stack local to the segment, and the tree's **+** menu aimed at that folder. So rename, delete and every other item action come from the same code as on desktop. On a phone, `ResultList` draws library documents as `PhonePaperRow`s, a third the height of the desktop card, with the card's ⋯ menu behind a press-and-hold.

Every app-drawn menu (`ui/ContextMenu`, and `showContextMenu` on mobile) presents as a bottom action sheet when the host is mobile, with thumb-height rows, and a group opening as a page of the sheet. `useDoubleClickGuard` in `src/lib/clickIntent.ts` skips its 250 ms single-click wait when the press was a finger, since a touch has no double-click to wait for.

`phoneNav` watches the active tab. Any other tab that becomes active is a page pushed on the current section's stack, and `back()` pops it and closes its tab once the slide has played, so a phone's tab list doesn't fill with everything read. A pushed preview tab is made permanent first. `transition` and `held` tell `LibraryView` which pages to keep painted while `phoneMotion.ts` slides them, and the same file drives the iOS swipe-back that follows the finger. Pages add actions to the top bar by portaling into `docChromeSlot`. The library and workspace column runs up under the top bar by `--rp-phone-top`. Tabs that `phoneTabBleeds` (the Home feed and the reader) get that height as `--rp-bleed-top` and pad their scroll content with it. Every other tab is placed below the bar. Only the bleeding pages can hide the bar. `phoneBars.ts` hides it on scroll and toggles it on a tap in the reader. `lib/androidBack.ts` routes Android's back through `phoneNav` the same way. On a phone at most `PHONE_MAX_MOUNTED_TABS` tab bodies stay mounted. The decision is recorded in [0029](../decisions/0029-phone-tab-bar.md).

The AI panel is mounted directly by `Layout` because it moves between the right and bottom docks and can't remount without losing its runtime and webviews. `useAiPanelMountLatch` defers it until first needed and then keeps it mounted.

## Keep-alive tabs

Switching tabs must keep scroll positions, editor state and PDF rendering intact, so tab bodies stay mounted:

- `useLibraryTabsStore` keeps `mountedTabIds`, an LRU of bodies to render, capped by a setting (`DEFAULT_MAX_MOUNTED_TABS`). Bodies past the cap unmount and release their memory.
- `keepAliveHiddenStyle` in `src/lib/utils.ts` hides the others with `visibility: hidden` and `content-visibility: hidden` instead of `display: none`, so they skip style, layout and paint while keeping their scroll offsets.
- `warmTabs` seeds the LRU at boot from the active tab's neighbors, and battery saver clamps it to the active tab alone.
- A PDF in a hidden tab doesn't render. `PdfViewerCore` pauses pdf.js as soon as the tab is hidden, in the middle of a page if need be, and carries on from there when the tab is shown. After five seconds it lets go of the pages around the ones it was showing. On a desktop it keeps the ones on screen, so coming back is immediate, and `src/lib/hiddenPdfPages.ts` caps what all hidden tabs hold between them, dropping the longest hidden first. A phone or tablet lets go of everything.
- `useShownStore` in `src/lib/shownStore.ts` reads a store the way its own hook does, except that a component in a hidden tab keeps its last value and doesn't render again until the tab is shown. The paper pages and the dashboard read the library through it, so a change to one paper costs the same with one tab open as with fifteen.

A switch paints in two steps. The strip's highlight answers at once. The pages are drawn a step behind it from one snapshot of the tabs, in `src/components/library/shownTabs.ts`, so a heavy page doesn't hold up the highlight and no half of the window shows one tab while the rest shows another. A page that opens empty and then fills, such as a paper or the calendar, is mounted out of sight while the page before it stays up. It takes over when it calls `usePageReady` (`src/lib/pageReady.ts`), or after 400 ms. The phone shell doesn't do this, since its pages slide.

Cmd/Ctrl+Shift+F and the rail's Search can't wait for a deferred render. `goToLibrarySearch` in `src/lib/librarySearchLanding.ts` paints the Library from the live state and holds the landing for a moment. It activates the tab again and puts the cursor back in its search box if anything takes them, until the person clicks or types. Pressed inside an embedded page, it also takes the keyboard back from that page's native webview.

A hidden tab keeps its full-size rectangle underneath the visible one. Code that hit-tests or measures by geometry has to account for that. Native webviews can't rely on geometry at all, so `WorkspaceVisibilityContext` tells them directly.

### Back and Forward

[`navHistory.ts`](source:src/stores/navHistory.ts) keeps where the person has been in this window, as one line of places across every tab and kind of page. It follows the active tab, so nothing that opens a page has to report to it. A place outlives its tab, and going back to one that was closed opens it again. A jump inside a page, such as a citation followed to its entry, is a step too.

Each place comes back where it was left. A page registers with `keepPosition` in `src/lib/pagePositions.ts` and says what it needs to find the spot again, which is a scroll offset for a list, a block for a note and a point on a page for a PDF. The positions stay on this device. A new kind of page has to keep its position, and call `usePageReady` if it opens empty.

## Command palette

The palette (`src/components/CommandPalette.tsx`) finds things as well as commands. What is typed is matched against everything in the universe with `rankUniverse` (see [quick surfaces](search.md#quick-surfaces)), and before anything is typed the list starts with what was opened last.

It lists two kinds of command. Global ones come from the shortcut registry in `src/components/shortcuts/`, where every registered shortcut is a command, with or without a key. Commands for the active tab come first, under their own headers:

- **From the tab's surface.** What a board, a calendar, a PDF reader or a note editor can do lives in that component's state, which no module-level command can reach. The component calls `usePaletteCommands` from `src/lib/paletteContext.ts` with a provider that builds its commands from that state. `LibraryView` and `Layout` wrap each tab body and space in `PaletteScopeContext` with the tab's id, so a provider registers under its tab. The palette calls only the providers of `activeTabId` when it opens, so a kept-alive tab never adds commands while another tab is in front.
- **From the tab itself.** `src/components/library/tabPaletteCommands.ts` builds what needs only the tab and the stores. That is the tab pill's menu (pin, close, move to a window, add to a group or space) and per-kind actions such as a space's **Add widget**.

The two sources merge by `PALETTE_ORDER`. A tab's surfaces lead its kind group, except in a space, where the space's own group (**Add widget**) leads the groups its widgets register. A tab command that sets `shortcutId` stands in for the global command with that id. The palette drops the global one and shows the shortcut's key beside the tab's. When searching, a tab's command ranks above a global one in the same `scoreFuzzy` tier.

## Keyboard shortcuts

App shortcuts listen on `window` in the capture phase. These are the registry's handler in `ShortcutProvider`, the palette and library-search keys in `App.tsx`, and a few scoped to a widget, such as the save key and the file palette of the Files widget. They run before any element sees the key, xterm included. So a terminal claims its keys by being asked. Each of those handlers returns early when `keyBelongsToTerminal` in `src/components/terminal/terminalKeys.ts` says the key was made in a terminal and belongs to it. The same file decides the terminal's own find, copy and paste keys. It keeps the zoom keys from the program but leaves them unhandled, so the View menu's Zoom items take them, as they do everywhere else. On macOS the program gets everything but Cmd and Ctrl+Tab. On Windows and Linux, where Ctrl is also the app's modifier, it gets Ctrl with a letter or a control-character key, and Ctrl+Shift stays with the app. A new window-level handler that acts on Control, Option or Esc should make the same check.

Linux matches the native menu's accelerators in GTK, before the webview sees the key (`src-tauri/src/linux_gestures.rs`). The terminal reports its focus with `pty_key_focus`, and while it has focus Ctrl+W goes on to the webview instead of closing the tab.

## Layers

Dialogs, the palette, menus, popovers, peeks, phone sheets and messages are all layers, on the one stack in [`layers.ts`](source:src/components/ui/layers.ts). The stack settles three things that each of them would otherwise decide alone:

- **Escape** closes the topmost layer and nothing else. What is inside it gets the key first, such as a search that clears.
- **The keyboard** goes into a layer when it opens and back to exactly where it was when it closes, caret included. WebKit types where the caret is and not where the focus is, so a caret left behind a dialog would take what's typed in it.
- **While a dialog is up,** nothing behind it answers a key. Cmd/Ctrl+W closes the dialog, other app shortcuts wait, and undo reaches only what was done since it opened.

A dialog uses `useDialog`, which adds the backdrop, the Tab trap and the exit animation. Anything lighter calls `useLayer` and says whether it takes the keyboard. A pane or a reader in full screen is a layer as well, one that waits for what's on the page to take Escape first.

## Undo

Text editors and canvases have an undo history of their own. Everything else a person deletes, removes or moves goes through `offerUndo` in [`undo.ts`](source:src/lib/undo.ts), which shows a message with an **Undo** button and makes Cmd/Ctrl+Z do the same. `useUndoKey` in `src/components/shortcuts/` decides whose key it is. The field, editor or canvas that was used since the last offer gets it, and otherwise the app does.

- **The key takes back the last thing done,** and pressed again the one before it. A change that can't be undone is reported with `noteChange`, after which the key leaves the steps before it alone.
- **An undo outlives the page it was made on.** It goes through stores and files and reads them again when it runs, so it merges into what changed meanwhile instead of writing an old copy back. It follows files that were renamed since.
- **An offer lasts ten minutes,** or until the universe closes. There is no redo.

Deleting something a person made asks first, with `confirmAction`. The question passes `undoable: true` when an undo follows it, since agreeing to any other question counts as a change that can't be undone. Deleted files wait in the universe's own folder until they can't be put back any more (see [deleted items](data-and-storage.md#deleted-items)). [0071](../decisions/0071-one-undo-for-the-app.md) has the reasoning.

The message is drawn by `MessageHost` from `src/stores/messages.ts`, which holds the short messages about what an action just did or what went wrong. They leave by themselves. What should still be readable later goes through `src/stores/notifications.ts` to the bell, which shows a message as well when it's worth one.

## Drags and drops

Library items, passages and files can be dropped on most things. A canvas makes cards of them, a board makes cards of its own, a concept map makes nodes, a calendar makes events, a note makes links, and a list takes the documents. The same drag over the edge of a pane or a half of a page opens the item beside what's there. [`paneDropSurface.ts`](source:src/components/widgets/paneDropSurface.ts) settles which is which. A surface that takes drops registers with it and gets the middle, and the dock keeps a band at the edges. Files from outside go to `FileDropLayer`, which adds them to the library wherever nothing closer takes them.

## Canvas

`CanvasEditorPane` in `src/components/notes/` is Excalidraw with the library on it. A card is an Excalidraw embed that names the item, and `CanvasCard` draws its face as React over the drawing ([0068](../decisions/0068-library-items-on-a-canvas-are-excalidraw-embeds.md)). [`canvasCards.ts`](source:src/lib/canvasCards.ts) reads and builds the elements.

- **Passages and figures.** A card can show a passage or a figure of a paper instead of the paper. `PassageFace` draws the figure from the PDF at the size it's seen at. Opening it goes through `openPaperAt` in [`paperPlace.ts`](source:src/lib/paperPlace.ts), which shows the place in the paper where that is on screen already, and otherwise in its tab. `src/lib/addToCanvas.ts` puts cards on a canvas from the reader, through its editor when it's open and in its file when it isn't.
- **Ink over cards.** Excalidraw paints all its shapes on one bitmap, and the cards are HTML above it. So each card carries the part of the shapes that crosses it as SVG (`cardInk.ts`, `InkLayer.tsx` in `src/components/notes/canvasCards/`), which moves and turns with the card and needs nothing kept in step.
- **Excalidraw's own App.** A few things aren't in its public interface, such as what is under a point or what the eraser is about to take. [`excalidrawApp.ts`](source:src/components/notes/canvasCards/excalidrawApp.ts) reaches the component through the record React keeps on its element. That ties it to the pinned build, so everything that uses it has to work, if less well, without it. Check the cards, the menus, the keys and pasting when Excalidraw is upgraded.
- **Fonts.** The `excalidrawFonts` plugin in `vite.config.mts` ships Excalidraw's fonts with the app, about 13 MB. Without them Excalidraw asks a public server, and a canvas drawn offline would change its letters.
- **Saving.** The scene is written out only when something in it changed, judged by the versions of its elements, its files and the saved view settings, so opening a canvas doesn't write to it.

## Calendar

`CalendarTab` in `src/components/calendar/` draws the grid with Schedule-X, which only lays out and draws what it's given ([0074](../decisions/0074-the-calendar-library-only-draws.md)). [`calendarRecurrence.ts`](source:src/lib/calendarRecurrence.ts) works out when events happen. The page, the Dashboard, the phone's Home, search, the reminders and the assistant all ask it, so they agree about a date. `useGridEntries` turns the occurrences on show, the due tasks and the scheduled routines into entries, and `useGridDrag` and `useGridKeys` change them by pointer and by keyboard. A change made on the grid goes through `useCalendarChanges`, which asks whether a change to a repeating event is for one of them or for all, and offers the undo.

## Menu bar

The native menu bar is built in Rust, in `src-tauri/src/menu.rs`, by one builder for every desktop. Each item says who owns its keys. A few have accelerators the OS fires itself (Settings, Close Tab and Close Window, the zoom keys and F11). The rest belong to the page, such as the editing keys, the palette's key and every shortcut in the registry, which the user can rebind. macOS shows these as the items' key equivalents. WKWebView gives a command key to the page first and passes it to the menu bar only when the page leaves it unhandled, so the page's own handler still runs, and the item catches only a keystroke nothing took, like one made in an embedded web page. Windows fires a hidden bar's accelerators as well as the page's handler, so there the keys are only drawn. [0054](../decisions/0054-the-menu-bar-shows-the-pages-shortcuts.md) has the reasoning.

The plain zoom items (Cmd/Ctrl with `=`, `-` or `0`) zoom one surface, the one holding the zoom claim in `src/stores/zoomTarget.ts`. An embedded web page claims by its webview label, which is mirrored to Rust, and `commands/zoom.rs` zooms that webview directly. Anything drawn in the page (a PDF, the code editor, a note, a canvas, a graph, the terminal) claims with a callback when you click or focus into it, and Rust sends `app:zoom-intent` for `src/lib/zoomIntent.ts` to run it. A claim survives clicks on chrome such as a tab or the sidebar, but focusing a text field that no surface claims for drops it, so the keys do nothing in the chat box instead of zooming a PDF you've left. A new zoomable surface should claim on pointer-down and focus, in the capture phase, and release on unmount. While a dialog is open they do nothing in the page behind it. The Shift items zoom the whole app and skip the claim. [`appZoom.ts`](source:src/lib/appZoom.ts) keeps that level on the device, and **Text size** in Settings sets the same one.

The bar is app-global, but windows differ. Each can be in another universe, on another tab, with its own bindings. So each window's renderer reports what its items should show, and Rust (`commands/app_menu.rs`) applies the focused window's report. `src/lib/menuSync.ts` sends which items can run now, check marks, the live shortcut bindings and the active tab's export commands. Availability reuses what already decides it (a shortcut's `when`, or the commands the active tab gives the palette), so **File → Print** and **File → Export** run a tab's own `print` and `export` palette commands.

Items added after the bar grew past File reach the renderer on one `menu:action` event, carrying the item's id. `src/lib/menuActions.ts` runs the handler registered for that id, or else the registry shortcut the item stands for. App registers the handlers that work without a universe, the editing commands and the theme, and Layout those that need one.

Windows and Linux don't show the native bar. The **Menu** button in their title bar draws it with the app's own menu. `menu_snapshot` returns the bar as Rust has it, and a pick runs through `menu_invoke`, the bar's own dispatch. The Edit commands run in `src/lib/editCommands.ts` instead, inside the click, because a browser lets a page cut and copy only during a user gesture. Undo, Redo and Select All replay their key at the focused element, so an editor with its own history handles them as it would the key, and the app's own undo does otherwise. macOS's bar sends those three there too, and keeps AppKit's own Cut, Copy and Paste.

## Window chrome

macOS keeps its native traffic lights over an overlay title bar. Windows and Linux run borderless (`decorations(false)` in `build_minerva_window`), so `src/components/shell/WindowChrome.tsx` draws the caption (a drag region, the **Menu** button and the window controls). `Layout`'s top bar hosts it once a universe is open, and `PreWorkspaceChrome` before that. While a widget or document is fullscreened inside a windowed app, the bar stays as a caption-only strip and the fullscreen surfaces (`FullscreenContainer`, a maximized `WidgetFrame`, the graph) start below it, at `--rp-fullscreen-top`. In OS fullscreen there's no caption to keep.

The Windows controls copy Windows 11's. They are 46 by 32 pixels, flush with the window's top-right corner so a maximized window's corner pixel is Close, with glyphs from the system's own icon font, and the native fills (`.rp-caption-btn` in `src/index.css`). Windows 11 offers Snap Layouts when a window's maximize button answers `HTMAXBUTTON` to hit-testing, which HTML inside WebView2 can't. So `src-tauri/src/windows_shell.rs` puts a transparent native child window over the button, at the rect the renderer reports through `window_set_maximize_button_rect`. That window takes the button's mouse input, so it also clicks it natively and reports hover and press back as `rp:caption-button`. [0056](../decisions/0056-windows-caption-hit-test-window.md) has the reasoning.

`useMenuBarKey` opens the Menu from the keyboard, with F10, and on Windows with Alt pressed and released on its own. `set_native_appearance` gives Windows the app's resolved theme for the window and for Win32 popup menus, which otherwise follow the system. `src/lib/windowsShell.ts` follows two Windows settings. They are **Always show scrollbars**, which brings the system's own scrollbars back in place of the overlay thumb, and the opt-in Mica material, which needs a window created transparent and so applies from the next launch.

## Lazy loading

The first paint can't pull in Monaco, xterm, Excalidraw or the assistant runtime:

- **Pages.** Vite builds two HTML entries, so the quick entry bar doesn't load the app.
- **Chunks.** `manualChunks` in `vite.config.mts` splits heavy dependencies into `vendor-*` chunks.
- **Widgets.** A module's metadata is eager and its component is `React.lazy`. `WidgetBody` gives each widget its own `Suspense` boundary and error boundary, so one slow or broken widget can't affect its siblings.
- **Surfaces.** `LibraryView` and `Layout` lazy-load the Kanban board, graph canvas, calendar, chat runtime and pinned-space pane.
- **Workers.** Markdown parsing runs in a pool over `src/workers/markdown.worker.ts`, and PDF annotation baking runs in `pdfAnnotationBaking.worker.ts`, with a main-thread fallback if the worker fails.

## Embedded webviews

`WebviewHost` in `src/components/embedded/WebviewHost.tsx` renders a placeholder `div`, asks Rust to create a child webview over it, and keeps the bounds in sync as the layout moves. Rust caches the CSS-pixel bounds so a host zoom change can reposition children, because the renderer's `ResizeObserver` doesn't fire on zoom. The commands live in [`embedded_webview.rs`](source:src-tauri/src/commands/embedded_webview.rs).

A native child paints above the DOM whatever its z-index, and that has consequences:

- **Overlays hide webviews.** `src/stores/uiOverlay.ts` keeps a reference count of open dialogs, drags and similar surfaces. While it's above zero, every webview hides. Solo mode hides all but one for a maximized widget.
- **Keyboard shortcuts need a side channel.** Focus inside a child doesn't bubble keys to the host. An injected script forwards shortcuts through a sentinel page title, which `WebviewHost` parses and re-dispatches.
- **Create and destroy are serialized per label,** so a quick close and reopen can't collide on a label that's still alive.
- **Stray navigation is diverted.** `installExternalUrlGuard` and the window's `on_navigation` keep clicks from replacing the app's document, and send external pages to the in-app browser.

:::note[Desktop only]
Child webviews have no iOS or Android equivalent. On mobile `embeddedWebview` is false and `WebviewHost` renders an "open in browser" card instead.
:::

## Settings

`SettingsModal` in `src/components/settings/` is one modal for every setting. It has a nav of categories on the left (App, Universe, AI) and the page on the right, or on compact it is a bottom sheet with a push stack. The sheet keeps a section mounted after Back so its drafts survive, and `SettingsPageCurrentContext` tells the section whether it's the page on screen. Pages are built from the vocabulary in `SettingsLayout.tsx`. It has `SettingsPageHeader`, `SettingsGroup` (a borderless card a tone off the page, or the sheet's inset group on compact) and `SettingRow` (label and description on the left, control on the right). Multi-step flows, such as adding a provider, use the steps, folds and status lines in `settingsKit.tsx`. There are no hairlines on desktop. Spacing and tone separate everything.

Global rules in `src/index.css` shape the classes used here. Any `hover:bg-bg-*` class is repainted to the accent hover tint, a resting `bg-bg-overlay` on a `<button>` becomes solid accent, and a `<button>` with a `rounded-*` step gets a 4px corner. The nav pills in `src/components/ui/navPill.ts` therefore use `bg-fg-base/[…]` washes and an arbitrary `rounded-[8px]`, and follow the pointer through `hoverHeal` (`data-hoverable`), which the modal installs itself because it also opens before the app shell exists.

Search is `settingsSearchIndex.ts`, which has one entry per setting, matched with `fuzzyRank`, whose `id` is the DOM id of the row it jumps to. An entry can carry `available()` for a row that only some builds show, such as the voice engine's, or that only shows in some states, such as the device list. `settingsAnchors.test.tsx` renders each page and fails on an entry whose row is missing.

## Theming

Colors are CSS variables holding RGB triplets, defined in `src/index.css` under `:root` (light) and `:root.dark`. `tailwind.config.mjs` maps them to classes such as `bg-bg-base` and `text-fg-muted` with `<alpha-value>` support, and uses `darkMode: 'class'`.

`src/lib/theme.ts` offers `system`, `light` and `dark`, and applying one toggles the `dark` class. The control is `ThemeCycleButton` (`src/components/ui/ThemeCycleButton.tsx`), a sun, moon or both that moves light, dark, Auto on each click. An inline script in `index.html` does the same before first paint to avoid a flash of the wrong palette, so it has to stay in step with `theme.ts`, and likewise with `src/lib/font.ts` for fonts. Monaco and xterm paint from JavaScript and take their colors separately.

## Internationalization

`src/i18n/index.ts` sets up i18next with bundled resources. The app ships `en-US` only, with the namespaces `common`, `bootstrap` and `settings`. A new namespace must be registered in `resources` and `NAMESPACES` and typed in `src/i18n/types.ts`. The language resolves synchronously at load, so first render has its strings. Much of the UI uses literal strings rather than `t()`.

## Dev-only code

`src/agent` (a bridge that lets a coding agent drive the app in development) and `src/demo` (the replay driver) load only behind `VITE_AGENT` and `VITE_DEMO`. Those flags are replaced statically, so normal builds tree-shake both out.

## Why it's built this way

Generated bindings catch a changed Rust signature at compile time, and the facade keeps call sites free of event and byte-handling details. Keep-alive exists because remounting a PDF or a note on every tab switch would discard the reader's place. The webview workarounds are the cost of showing web pages in native webviews. See the [decision records](../decisions/index.md).

## Where to look

- `src/lib/rp-shim.ts`, `src/lib/rp-types.ts` and `src/lib/bindings.ts` for the IPC layers.
- `src/components/Layout.tsx` for the shell and its mount decisions.
- `src/components/library/LibraryView.tsx`, `shownTabs.ts` beside it and `src/stores/libraryTabs.ts` for tabs, what is on screen and the keep-alive LRU.
- `src/lib/windowRoom.ts` for which panels fit the window.
- `src/components/ui/layers.ts`, `src/lib/undo.ts` and `src/stores/messages.ts` for layers, undo and messages.
- `src/components/notes/CanvasEditorPane.tsx` and `canvasCards/` beside it for canvases.
- `src/components/CommandPalette.tsx` and `src/lib/paletteContext.ts` for the palette and the commands tabs add to it.
- `src-tauri/src/menu.rs`, `src/lib/menuSync.ts`, `src/lib/menuActions.ts` and `src/lib/menuBar.ts` for the menu bar, the state each window reports to it, and the burger menu that draws it.
- `src/components/shell/WindowChrome.tsx`, `src-tauri/src/windows_shell.rs` and `src/lib/windowsShell.ts` for the Windows and Linux caption, and the Windows shell features behind it.
- `src/components/widgets/WidgetGrid.tsx`, `DockviewWorkspace.tsx` and `CompactSpaceDeck.tsx` for space layout.
- `src/components/embedded/WebviewHost.tsx` and `src/stores/uiOverlay.ts` for native webviews.
- `src/components/settings/SettingsModal.tsx`, `SettingsLayout.tsx` and `settingsSearchIndex.ts` for the settings modal, its page vocabulary and its search.
- `vite.config.mts` for entries, chunks and aliases.
