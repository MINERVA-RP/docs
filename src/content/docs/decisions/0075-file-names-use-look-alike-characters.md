---
title: "File names use look-alike characters for the ones disks refuse"
description: "A colon, a slash or a question mark in a title becomes a character that looks the same in the file's name, and the app reads the name back as it was typed."
sidebar:
  label: "0075 File names use look-alike characters for the ones disks refuse"
decision:
  number: "0075"
  status: "accepted"
  date: "2026-12-31"
---

## Context

A note's title is the name of its file. Titles of papers, and so of the notes about them, often have a colon, a slash or a question mark, and no file on every system can. Windows refuses nine such characters, and a universe can be synced to any system.

The app left them out, so a note called `TCP/IP: a review` became `TCPIP a review`.

## Decision

- **Each refused character has a stand-in that looks the same.** [`fileNames.ts`](source:src/lib/fileNames.ts) puts one in the file's name for `: / \ ? * " < > |`, and for a dot at the start or the end of the name.
- **A name is read back as it was typed** wherever the app shows it, in the tree, on tabs, in links and in search. The note search in Rust has the same list ([`notes_search.rs`](source:src-tauri/src/commands/notes_search.rs)).
- **The name is the only place the title is kept.** There is no second title inside the file to get out of step with it.
- **Folders that came from a title before this keep working.** `isNamedFor` accepts a folder with the characters left out, so an older version and this one don't rename a Zotero collection back and forth between them.
- **The folder of a LaTeX project gets a plain name.** Programs run in it, and some of them read a path in their own way.

## Alternatives considered

- **Leaving the characters out.** Words run together, and the title can't be read back.
- **A dash in their place.** This was built first, and keeps the words apart. The title still isn't the one that was typed, and `v1/v2` can't be told from `v1-v2`.

## Consequences

- Older versions, other apps and the system's file browser show the name with the stand-ins, which reads the same. Someone who types a plain colon there to find a file may not find it.
- Code that shows a name taken from a path has to pass it through `typedName`, and code that makes a name has to use `sanitizeNodeName`.
- The lists in TypeScript and Rust have to stay the same. A stand-in that is changed later has to go on being read, since files with it exist.
- A stand-in typed as itself is read back as the character it stands for.

## Evidence

[`fileNames.ts`](source:src/lib/fileNames.ts) and [`fileNames.test.ts`](source:src/lib/fileNames.test.ts), and [`notes_search.rs`](source:src-tauri/src/commands/notes_search.rs). Commits `c546502d`, `bc6a1669` and `9c413f07`, and `aae41933` for the dash.
