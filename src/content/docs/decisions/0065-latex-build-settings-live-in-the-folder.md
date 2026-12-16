---
title: "A LaTeX folder's build settings live in the folder"
description: "The document a LaTeX folder builds, its engine and whether it builds at all are saved in .minerva/latex.json inside the folder, written only on a choice, and shared by every editor open on it. App-wide LaTeX options and a check of the TeX installation get their own Settings page."
sidebar:
  label: "0065 A LaTeX folder's build settings live in the folder"
decision:
  number: "0065"
  status: "accepted"
  date: "2026-12-16"
---

## Context

The Documents widget builds LaTeX. Until this change, what it built lived in each widget's config, beside the file tree's width, the split sizes, the open panel and the PDF highlights. That config is saved in the `.space` document holding the widget, or for a LaTeX project in the hidden `.workspace.space` inside the folder.

- **Two editors on one folder could build it two ways.** A Documents widget on a dashboard and the folder's own project editor each had a main file and an engine, and changing one left the other as it was.
- **The settings were mixed with the layout.** The widget's settings dialog put the main file and the engine next to the folder, Git and the editor's theme, which is shared by every editor in the app.
- **The app-wide LaTeX options were spread out.** AI suggestions were one row under Settings, Editor. Auto-sync scroll was only a toolbar button. Nothing said which TeX programs the app could find.
- **TeX was looked for in a fixed list of folders,** ending at TeX Live 2025, with nothing for TinyTeX or MiKTeX.

## Decision

- **The folder's build settings are a file in the folder.** `.minerva/latex.json` holds `root`, the document to build relative to the folder with `/` separators, `engine`, and `build`, which is false once someone stops the build. [`latexProjectSettings.ts`](source:src/lib/latexProjectSettings.ts) reads and writes it, and keeps keys it doesn't know.
- **It is written only on a choice.** Picking a document in the Compile menu or with Set as main, picking an engine, and Stop compiling this folder write it. Renaming or deleting the document updates it once it names one. A document the widget finds by itself is not written there, so opening a folder doesn't add a file to someone's repository.
- **Every editor on the folder shares one copy.** A store keyed by folder path reads the file once, watches it while an editor is open on it, and tells every subscriber when it changes. Writes run in order, and a failed write shows the file as it is.
- **The folder wins over the widget.** [`resolveLatexBuild`](source:src/lib/latexProjectSettings.ts) takes the folder's document over the widget's. The widget keeps a copy of the document, so it opens on the right one before the file has been read, and it still remembers there a document it found by itself. The engine is the `% !TEX program` line's, then the folder's, then an engine other than pdfLaTeX that a widget saved before, then the default in Settings.
- **Settings has a LaTeX page,** on desktop. It lists latexmk, the three engines, BibTeX, Biber and SyncTeX with the version each reports, and tells a program that is missing from one that is found but doesn't run. It holds the default engine, AI suggestions as you type and Auto-sync scroll. The Compile menu opens it.
- **TeX is looked for wherever the distributions install it.** `tex_bin_dirs` in [`latex.rs`](source:src-tauri/src/commands/latex.rs) lists every TeX Live year newest first, TinyTeX, MiKTeX on Windows and MacTeX's link on macOS, ahead of the app's own PATH. `latex_toolchain_status` uses the same search.

## Alternatives considered

- **`.latexmkrc`.** latexmk reads it, and Overleaf honors it, so it would be the most portable place. It is Perl. Writing a main file or an engine into a file people edit by hand would mean editing their code.
- **A per-device store keyed by folder path.** It writes nothing into the folder, but the choice wouldn't travel with a synced project, and a path differs from one device to the next.
- **The existing `.workspace.space`.** It already travels with a LaTeX project, but it is the editor's layout. It has no place for a folder that isn't a project, and its view state changes all the time.
- **Writing the document the widget finds by itself.** It would keep one widget's guess in every editor. It would also put a file into every folder someone only opened.

## Consequences

- A choice made in one editor shows in every other editor open on the folder, and on other devices once the folder syncs.
- A folder with no file builds as before. A widget's saved engine still applies there, unless it is pdfLaTeX, which was every widget's default and so can't be told from a choice.
- Changing the default engine in Settings changes every folder that names none, including one whose widget had pdfLaTeX saved.
- A file created by a sync while no editor watches the folder is read the next time an editor opens it. The watcher needs the `.minerva` folder to exist, so a file that appears there with the folder is read on the next open.
- A program that is installed but doesn't start, such as a Biber whose wrapper fails, shows in Settings before a build with biblatex fails on it.

## Evidence

[`latexProjectSettings.ts`](source:src/lib/latexProjectSettings.ts) and its tests, [`useLatexProjectSettings.ts`](source:src/components/widgets/types/shared/useLatexProjectSettings.ts), [`DocumentsWidget.tsx`](source:src/components/widgets/types/DocumentsWidget.tsx), [`LatexSettingsPage.tsx`](source:src/components/settings/LatexSettingsPage.tsx), and [`latex.rs`](source:src-tauri/src/commands/latex.rs) with its tests for TeX Live years and version banners.
