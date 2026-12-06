---
title: "The assistant works in project files, inside the notes folder"
description: "Three file tools replace edit_active_file, reach any file under the notes folder, edit by exact find and replace, and keep an open editor in step with what they write. @ attach offers projects and their files."
sidebar:
  label: "0037 The assistant works in project files, inside the notes folder"
decision:
  number: "0037"
  status: "accepted"
  date: "2026-11-15"
---

## Context

With `main.tex` of a LaTeX project open, or an imported repository, the assistant couldn't help with it. The "On screen" section named a project only as its folder. The open file reached the prompt only after a click into the editor text, and then only as a path. Notes search reads Markdown and skips repository clones, library search covers imported documents, and no tool listed or read a project's files. The one editing tool, `edit_active_file`, replaced the focused file whole, so the model rewrote a file it had never read. It also lost edits. The backend watcher drops the app's own writes, so the open editor never reloaded, and its next autosave wrote the old text back.

## Decision

- **Three tools.** They are `list_files`, `read_file` and `edit_file`. `read_file` also reads a PDF's text. `edit_file` takes exact find/replace pairs that must each match once, or a whole file to create one, behind the usual approval diff. `edit_active_file` is removed.
- **Scope is the notes folder**, where LaTeX projects and repository clones live. A relative path means the project on screen, then the notes folder. `..`, `.git` and the app's own documents are refused. Projects that reference a folder elsewhere are out of reach, as the user asked.
- **The screen section describes projects** from the editor widget's config. It gives the folder, open file and built PDF, as absolute paths. It covers the side pane too.
- **Writes keep editors in step** through a registry of open files. The tool flushes the editor's autosave, writes the file, then reloads the editor.
- **@ attach offers projects and the files in them.** A project attaches as a brief, made of its path, its file list and its main file. Attaching a whole folder would flood the context, and the model can read the rest with `read_file`. A file attaches as its text, named by its path under the notes folder, which the file tools accept as is.

## Alternatives considered

None of these was built, so their costs are analysis.

- **Widening `read_note` and `edit_note`** to every text file. Their names and descriptions are about notes, and routines may propose `edit_note`, so widening it would let unattended routines propose changes to code too.
- **Applying edits through the editor's buffer** instead of the disk. It would work only while the file is open, so a second write path would still be needed. The flush-write-reload sequence covers both cases with one path.
- **Any file in the universe.** The library's folders hold sidecars the index is built from, and they have their own tools.

## Consequences

- A few milliseconds pass between flushing the editor and reloading it. Typing in that window gets autosaved over the edit.
- `edit_file` doesn't compile. After editing a `.tex` file it tells the model the PDF updates on the next compile.
- Analytics count the three new tools. The site's schema lists them too and keeps `edit_active_file` for older versions.
