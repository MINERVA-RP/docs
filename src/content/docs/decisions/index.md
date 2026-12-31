---
title: "Decision records"
description: "One short record per significant technical decision in Minerva, with what was decided, why, and the evidence behind it."
---

A decision record explains why a part of Minerva is the way it is. It covers the situation, what was chosen, what it costs, and how we know. The code shows what the system does. These pages exist for the questions it can't answer.

The first set was written after the fact from commit history, code comments and project documents. Many early commits have one-word messages, so several records say plainly that the reason wasn't recorded, and mark what follows as inference. Treat those as a best reading of the evidence. If you know the real reason, correct the record.

Minerva's own terms, such as universe and sidecar, are defined in the [glossary](../architecture/index.md#glossary).

## When to add one

Add a record when a choice would be expensive to reverse, or when someone reading the code would reasonably ask "why not the obvious thing?" Good triggers are adopting or dropping a major dependency, moving work across the Rust and TypeScript boundary, changing where data lives, or changing how releases reach users.

Skip it for choices that are easy to change, or that the code explains well by itself.

## How to write one

Use the decision record template in the [writing guide](https://github.com/MINERVA-RP/docs/blob/main/CONTRIBUTING.md#decision-records). Numbers follow the decision's date and are never reused. The sidebar picks up new files by itself, but add a row to the table below.

- **State the real reason.** If it wasn't written down, say so, and label your guess as a guess.
- **Only list alternatives that were weighed.** If you're estimating what an unchosen path would cost, label it as analysis.
- **Name the evidence** on a last line, with commits by short hash and source files by relative link.
- **Keep replaced records.** Set the old one's status to `Superseded by 00NN`, and link the new record.

## Records

| Number | Decision | Status |
| --- | --- | --- |
| [0001](0001-ai-runs-on-user-configured-providers.md) | AI runs on providers the user configures | Accepted |
| [0002](0002-tauri-rather-than-electron.md) | Tauri 2 rather than Electron | Accepted |
| [0003](0003-sidecars-canonical-sqlite-derived.md) | Sidecar files are canonical and SQLite is a rebuildable index | Accepted |
| [0004](0004-rust-actor-owns-workspace-state.md) | A Rust actor owns workspace state per universe | Accepted |
| [0005](0005-pdfium-loaded-dynamically.md) | PDFium loaded dynamically for PDF extraction | Accepted |
| [0006](0006-graph-layout-in-rust.md) | Graph layout runs in native Rust | Accepted |
| [0007](0007-analytics-consent-separate-database.md) | Analytics only with consent, in a separate database | Accepted |
| [0008](0008-git-engines-per-platform.md) | Git uses the system binary on desktop, gix and libgit2 on mobile | Accepted |
| [0009](0009-chat-requests-run-in-rust.md) | Chat requests run in Rust, not in the webview | Accepted |
| [0010](0010-dockview-replaced-free-form-grid.md) | dockview replaced the free-form widget grid | Accepted |
| [0011](0011-generated-ipc-bindings.md) | IPC bindings are generated with tauri-specta | Accepted |
| [0012](0012-ai-tools-reuse-search-backends.md) | AI tools reuse existing search backends | Accepted |
| [0013](0013-tool-calling-strategy-per-provider.md) | Native tool calling where it's reliable, text markers elsewhere | Accepted |
| [0014](0014-online-search-fusion-with-rrf.md) | Online search is fused with Reciprocal Rank Fusion, in Rust | Accepted |
| [0015](0015-hybrid-semantic-search.md) | Hybrid semantic search over the library | Superseded by [0023](0023-semantic-search-removed.md) |
| [0016](0016-notes-search-reads-files-in-rust.md) | Notes stay out of the SQLite index, and search reads files in Rust | Accepted |
| [0017](0017-auto-release-watcher-replaces-github-actions.md) | An auto-release watcher replaced GitHub Actions | Accepted |
| [0018](0018-sftp-releases-per-platform-manifests.md) | Updates publish over SFTP with per-platform manifests | Accepted |
| [0019](0019-english-only-with-i18n-structure.md) | English only, with the i18n structure kept | Accepted |
| [0020](0020-credentials-in-the-os-keychain.md) | Git and login credentials live in the OS keychain | Accepted, AI keys superseded by [0027](0027-ai-provider-keys-in-the-keychain.md) |
| [0021](0021-local-mcp-server-with-approval.md) | A local MCP server, with changes needing approval in the app | Accepted |
| [0022](0022-core-and-git-trust-crates.md) | A Tauri-free core crate, and a separate git-trust crate | Accepted |
| [0023](0023-semantic-search-removed.md) | Semantic search was removed | Accepted |
| [0024](0024-vendored-pdfjs.md) | A vendored, modified copy of pdf.js | Superseded by [0060](0060-pdfjs-is-a-fork-in-a-submodule.md) |
| [0025](0025-only-app-webviews-call-commands.md) | Only the app's own webviews can call app commands | Accepted |
| [0026](0026-routines-run-in-the-app.md) | Routines run in the app, and what they change waits for approval | Accepted |
| [0027](0027-ai-provider-keys-in-the-keychain.md) | AI provider keys live in the keychain | Accepted |
| [0028](0028-discovery-effort-is-depth-patents-through-epo.md) | Effort sets discovery depth, not catalogues, and patents come from EPO | Accepted |
| [0029](0029-phone-tab-bar.md) | The phone app navigates with a tab bar | Accepted |
| [0030](0030-pdf-dark-mode-behind-an-optional-permission.md) | PDF dark mode sits behind an optional permission | Accepted |
| [0031](0031-the-app-keeps-the-chrome-extension-up-to-date.md) | The app keeps the Chrome extension up to date | Accepted |
| [0032](0032-openreview-session-and-device-cache.md) | OpenReview sign-in, a device-only cache, and replies only the person posts | Accepted |
| [0033](0033-alphaxiv-through-its-mcp-server.md) | alphaXiv comes in through its MCP server, as a built-in integration | Accepted |
| [0034](0034-web-demo-on-a-fake-backend.md) | The website's demo runs the renderer over a fake backend | Accepted |
| [0035](0035-splits-are-tabs.md) | A split is a tab, and spaces are saved splits | Accepted |
| [0036](0036-openrouter-fallbacks-server-side.md) | OpenRouter fallback models run on OpenRouter's side | Accepted |
| [0037](0037-assistant-works-in-project-files.md) | The assistant works in project files, inside the notes folder | Accepted |
| [0038](0038-web-links-without-a-password.md) | Web links without a password carry their key after the # | Accepted |
| [0039](0039-mac-releases-signed-with-developer-id.md) | Mac releases are signed with a Developer ID | Accepted |
| [0040](0040-pdf-objects-found-by-heuristics-in-the-viewer.md) | The reader finds figures and equations by heuristics, in the viewer | Accepted |
| [0041](0041-account-sign-in-through-the-browser-with-emailed-codes.md) | The account signs in through the browser, and passwords need an emailed code | Accepted |
| [0042](0042-voice-engine-in-rust.md) | Voice conversations run in one Rust session that owns the microphone and the speaker | Accepted |
| [0043](0043-ultraresearch-voice-mode.md) | Ultraresearch is the ordinary chat, driven by a pure voice loop | Accepted, turn cap superseded by [0051](0051-voice-turns-finish-and-library-search-forgives.md) |
| [0044](0044-anchored-note-edits.md) | The assistant edits notes with anchored ops and sends only the change | Accepted, the guard without `expected_rev` superseded by [0062](0062-edits-held-to-the-text-last-seen.md) |
| [0045](0045-device-awareness-through-the-account.md) | Devices know about each other through the account, by short polling | Accepted |
| [0046](0046-sync-conflicts-settled-file-by-file.md) | A sync conflict is settled file by file, never by discarding a device's work | Accepted |
| [0047](0047-export-runs-pandoc-and-typst-downloaded-on-first-use.md) | Export runs Pandoc and Typst, downloaded on first use | Accepted |
| [0048](0048-word-citations-through-a-hosted-add-in.md) | Word citations come from a hosted Office add-in, formatted by hayagriva over HTTPS on loopback | Accepted |
| [0049](0049-agent-clis-get-tools-over-mcp.md) | Agent CLIs get Minerva's tools over a per-turn MCP endpoint, with text markers as the fallback | Accepted |
| [0050](0050-the-assistant-asks-through-a-tool.md) | The assistant asks the user to choose through a tool that waits for the answer | Accepted |
| [0051](0051-voice-turns-finish-and-library-search-forgives.md) | Voice turns get their own tool cap, and library search forgives an extra word | Accepted, the fallback to some of the words superseded by [0064](0064-the-assistants-library-search-ranks-by-any-word.md) |
| [0052](0052-intel-macs-get-a-separate-build-without-onnx-runtime.md) | Intel Macs get a separate build, without ONNX Runtime | Accepted |
| [0053](0053-new-notes-go-where-the-user-keeps-them.md) | The assistant saves a new note in the user's folders, and asks which when they haven't said | Accepted |
| [0054](0054-the-menu-bar-shows-the-pages-shortcuts.md) | The menu bar shows the page's shortcuts, and the burger menu draws the native bar | Accepted |
| [0055](0055-updates-never-restart-the-app-on-their-own.md) | Updates never restart the app on their own | Accepted |
| [0056](0056-windows-caption-hit-test-window.md) | The Windows caption gets a native hit-test window for Snap Layouts | Accepted |
| [0057](0057-the-launch-intro-paints-from-index-html.md) | The launch intro paints from index.html and runs on the compositor | Accepted |
| [0059](0059-notes-render-html-as-github-does.md) | Notes render HTML as GitHub does, through its allowlist | Accepted |
| [0060](0060-pdfjs-is-a-fork-in-a-submodule.md) | pdf.js is a public fork, checked out as a submodule | Accepted |
| [0061](0061-the-extensions-live-in-their-own-repositories.md) | The extensions live in their own repositories | Accepted |
| [0062](0062-edits-held-to-the-text-last-seen.md) | Edits that depend on a read are held to the text the assistant last saw | Accepted |
| [0063](0063-a-papers-search-row-is-found-by-rowid.md) | A paper's search row is found by rowid, and a rebuild writes the same citation rows | Accepted |
| [0064](0064-the-assistants-library-search-ranks-by-any-word.md) | The assistant's library search ranks by any word and fuses two rankings | Accepted |
| [0065](0065-latex-build-settings-live-in-the-folder.md) | A LaTeX folder's build settings live in the folder | Accepted |
| [0066](0066-latex-recipes-are-the-persons-own.md) | LaTeX build recipes are the person's own | Accepted |
| [0067](0067-extensions-run-in-sandboxed-frames.md) | Extensions run in sandboxed frames | Accepted |
| [0068](0068-library-items-on-a-canvas-are-excalidraw-embeds.md) | Library items on a canvas are Excalidraw embeds | Accepted, ink over cards, **Find on canvas** and drops in a space superseded by [0070](0070-a-passage-on-a-canvas-is-a-papers-card-with-a-place.md) |
| [0069](0069-synced-files-name-items-relative-to-the-universe.md) | Synced files name items relative to the universe | Accepted |
| [0070](0070-a-passage-on-a-canvas-is-a-papers-card-with-a-place.md) | A passage on a canvas is a paper's card with a place in it | Accepted |
| [0071](0071-one-undo-for-the-app.md) | One undo for the app, behind the question before a deletion | Accepted |
| [0072](0072-one-rule-decides-which-panels-fit.md) | One rule decides which panels fit the window | Accepted |
| [0073](0073-highlights-are-read-from-each-documents-own-file.md) | Highlights are read from each document's own file | Accepted |
| [0074](0074-the-calendar-library-only-draws.md) | The calendar library only draws the calendar | Accepted |
| [0075](0075-file-names-use-look-alike-characters.md) | File names use look-alike characters for the ones disks refuse | Accepted |
