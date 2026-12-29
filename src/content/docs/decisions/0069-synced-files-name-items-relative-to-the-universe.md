---
title: "Synced files name items relative to the universe"
description: "Concept maps, boards, the calendar, saved connections, canvas cards and the widgets of a space store an item's path relative to the universe folder, and convert to this device's absolute path in memory."
sidebar:
  label: "0069 Synced files name items relative to the universe"
decision:
  number: "0069"
  status: "accepted"
  date: "2026-12-29"
---

## Context

Concept maps, boards, the calendar, spaces and `notes/.universe-links.json` point at notes, canvases and other files. They stored each one as the absolute path on the device that wrote it. A universe syncs between devices that keep it in different places, so on the next device a concept map showed its notes as missing and their connections were gone. An app update on an iPhone moves the app's folder, which broke the paths there with no second device involved.

Documents weren't affected, because they are referred to by id.

## Decision

- **On disk a path is relative to the universe folder,** joined with `/` on every platform, such as `notes/Reading/ideas.md`. A path outside the universe stays absolute.
- **In memory it is this device's absolute path,** as before. The tree, the tabs and the Rust side all key on that, so nothing else had to change. [`storedRefs.ts`](source:src/lib/storedRefs.ts) converts where the files are read and written.
- **The field keeps the name `absPath`.** An older build drops a reference that has no `absPath`, and its next save would lose it for every device.
- **Old files are repaired on load.** For an absolute path from another device, the longest end of it that names a file in this universe shows where that device kept the universe. Every path under that folder is then moved under this one, including those whose file is gone.
- **A space's widgets go through a table.** Each widget type has its own settings, and nothing in a `.space` marks which of them are paths. [`widgetPaths.ts`](source:src/lib/widgetPaths.ts) names them. A widget may also point at a folder outside the universe, so an absolute path that exists on this device is left alone. The universe folder itself is written `.`, except in a project's own space, where `.` already means the project.
- **Repairing doesn't write.** The file changes at its next real edit, so opening a universe on several devices doesn't make each one rewrite and commit the same files.

## Alternatives considered

- **Relative paths in memory too.** It would remove the conversion, but every place that compares a reference with an open tab or a tree node would have to change.
- **An id for every note.** It would survive a rename without rewriting anything. Notes are plain Markdown files that other apps create and move, and most have no id to refer to.
- **A new field name.** It would say what it holds, but an older build on another device would delete the references it didn't recognise.

## Consequences

- A concept map, a board or a space opens with its items in place on any device, and after an app update on a phone.
- An older build reads a relative path as an item it can't find and shows it as missing until it's updated. It keeps the reference when it saves.
- A new widget setting that holds a path works on another device only once it's in the table. The settings of an extension's widget aren't covered.
- Splits are kept in this device's local storage with absolute paths, since they never sync.

## Evidence

[`storedRefs.ts`](source:src/lib/storedRefs.ts) and its tests, [`universeRoot.ts`](source:src/lib/universeRoot.ts), [`graphDoc.ts`](source:src/lib/graphDoc.ts), [`kanbanDoc.ts`](source:src/lib/kanbanDoc.ts), [`calendarDoc.ts`](source:src/lib/calendarDoc.ts), [`spaceDoc.ts`](source:src/lib/spaceDoc.ts), [`widgetPaths.ts`](source:src/lib/widgetPaths.ts) and [`entityLinks.ts`](source:src/lib/entityLinks.ts).
