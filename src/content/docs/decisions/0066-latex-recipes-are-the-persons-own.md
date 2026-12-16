---
title: "LaTeX build recipes are the person's own"
description: "A LaTeX folder can build with a recipe of commands in place of latexmk. The commands live in the person's settings, and the folder's .minerva/latex.json only names the recipe, so opening a folder never runs commands it chose. The same change adds a build folder, cleaning, missing package installs, ChkTeX, latexindent, TeXcount and a math preview."
sidebar:
  label: "0066 LaTeX build recipes are the person's own"
decision:
  number: "0066"
  status: "accepted"
  date: "2026-12-16"
---

## Context

[0065](0065-latex-build-settings-live-in-the-folder.md) moved what a LaTeX folder builds into the folder. The next tools people expect from a LaTeX editor all hang off that build. They want to build with something other than latexmk, keep the generated files out of the source and delete them, and get help when a package is missing. They also want a style checker, a formatter, a word count and a rendered view of the math being written.

A recipe is a list of commands, and the app runs them. Where those commands come from matters. A folder is often someone else's, such as a co-author's repository, a template or a project cloned from a link.

## Decision

- **Recipes are kept in the person's settings.** Settings, LaTeX, Recipes holds each recipe's name and its commands, one per line, synced like the other settings. [`latexRecipes.ts`](source:src/lib/latexRecipes.ts) checks them when they're read.
- **The folder only names one.** `recipe` in `.minerva/latex.json` is a name. When the reader has no recipe by that name, the folder builds with latexmk and the Compile menu says why.
- **Steps run without a shell.** `run_recipe` in [`latex.rs`](source:src-tauri/src/commands/latex.rs) splits each line into words with plain quoting, fills in `%DOC%`, `%DOCFILE%`, `%OUTDIR%` and `%DIR%`, finds the program on the TeX PATH, and runs it in the document's folder. It stops at the first step that fails, and the engine's log is read for Problems as after a latexmk build.
- **The build folder is a folder setting.** `outDir` names it, relative to the document, and the build passes it to latexmk as `-outdir`. A value that leaves the document's folder is ignored on both sides. When the PDF isn't where the build was told to put it, the build follows the path the engine reports, which covers a `.latexmkrc` with its own `$out_dir`.
- **The other tools run on demand.** In [`latex_tools.rs`](source:src-tauri/src/commands/latex_tools.rs), `latex_clean` runs `latexmk -c`, which keeps the PDF and its SyncTeX data. `latex_lint` runs ChkTeX on the open file's text. `latex_format` runs latexindent on the text in a scratch folder, so its log and backups stay out of the project. `latex_word_count` runs TeXcount on the document and the files it includes.
- **A missing package installs through the system's prompt.** [`missingTexFiles`](source:src/lib/monaco/latexLog.ts) finds the file a build stopped for. `latex_find_package` asks tlmgr which package has it, and `latex_install_packages` installs that package. A TeX Live the system owns, such as MacTeX, is installed into through `osascript` with administrator privileges on macOS and `pkexec` on Linux, so the password goes to the system and never to the app. A TeX Live older than the current repository installs from its year's final archive.
- **The math preview renders in the editor.** [`latexMath.ts`](source:src/lib/monaco/latexMath.ts) finds the math spans in the source and turns environments KaTeX lacks into ones it has. [`latexMathPreview.ts`](source:src/lib/monaco/latexMathPreview.ts) shows the span under the pointer in a content widget, with the project's own commands as KaTeX macros. Monaco's hover can't carry KaTeX's markup and fonts.

## Alternatives considered

- **Recipes in the folder's file.** Teams could share them, but opening a folder would make the app run commands chosen by whoever made it. A folder that wants its own build already has `.latexmkrc`, which latexmk reads.
- **Recipes run through a shell.** Pipes and variables would work, and so would anything else a line could say. Plain words keep a recipe to the programs it names.
- **Asking for the administrator password in the app.** The app would hold the password, even briefly. The system's own dialog shows who is asking and keeps the password to itself.
- **MathJax for the preview.** Its SVG output would fit in a Monaco hover, but it is a second, much larger math library beside the KaTeX the app already ships.

## Consequences

- A folder built with a recipe on one computer builds with latexmk on a computer whose owner has no recipe by that name, until they add one.
- ChkTeX and latexindent are only as good as the reader's TeX installation. On macOS latexindent needs a Perl module the system doesn't include, and Settings, LaTeX names the module.
- Finding a package takes a few seconds, since tlmgr asks the online repository.
