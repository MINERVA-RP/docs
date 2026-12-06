---
title: "The website's demo runs the renderer over a fake backend"
description: "The live demo on the website is the real React renderer in a browser, answered by an in-page fake backend over a seeded universe, with the backend's derived data computed at build time."
sidebar:
  label: "0034 The website's demo runs the renderer over a fake backend"
decision:
  number: "0034"
  status: "accepted"
  date: "2026-11-15"
---

## Context

The website had screenshots and a demo reel but nothing a visitor could use. Trying Minerva meant an invite, an account and a download.

The renderer can't run on its own. Every feature calls Rust through Tauri IPC, about 370 commands in all. A real web version would need a server that runs those commands, which raises hosting, multi-user and security questions ([0025](0025-only-app-webviews-call-commands.md) keeps file, git and shell commands away from anything but the app's own webviews). A demo doesn't need any of that. It needs the app to look and behave like itself over a known universe.

## Decision

The demo is a separate build of the same renderer (`VITE_WEB_DEMO`, `npm run demo:build`). It's served as static files from the website at `/demo/`.

- A small stand-in for Tauri's page-side runtime handles invoke, callbacks, events and the window plugins.
- Every member of the generated `commands` object is replaced by a fake, typed against the real signatures.
- Files live in memory, seeded from the screenshot run's fictional universe. Visitors can edit them, and a reload resets everything.
- What the backend derives (index rows, connections, the research graph) comes from running the real Rust code over that universe once, at build time, in an ignored cargo test. Rust never runs in the browser or on a server.
- The assistant has no model. It says so, and the seeded conversations show the real thing.

User decisions recorded on 2026-11-15:
- The build is committed into the website repository's public/demo folder, since a push deploys that repository.
- Edits reset on every reload.

## Alternatives considered

- **A server that runs the backend.** It needs a host that can run Rust (the website's shared host can't), one process per visitor, and an answer to 0025. That's the right shape for a real web version, not for a demo.
- **Reimplementing the backend in the website's Laravel app.** That's a second backend to keep in step with the first.
- **Streaming the Linux build from a container.** Quick to set up, but every interaction is a video frame, which is poor on phones.
- **Recording a tour of the real app and replaying the responses.** Only the recorded path would work, and paths in the arguments would have to match. Running the real commands over the seeded universe at build time gives the same fidelity for every paper and note.
- **Hosting the build on the updates host or its own subdomain over SFTP.** That keeps 40 MB per publish out of the site's git history. The user chose the site repository so the demo deploys like the rest of the site.

## Consequences

- A new or changed command fails the typecheck in `src/webDemo/fakes/defaults.ts` until someone decides how the demo answers it.
- The demo shows only what the snapshot and the fakes cover. Discover's feeds list the demo's own papers. Discover search, import, git, LaTeX, OCR, speech and the website's sharing features answer "not available in the web demo".
- Visitor edits don't reach derived data. A new citation won't change the graph, and a new note won't appear in library search.
- The seed dates everything from the day it's built, so the demo has to be republished to stay current. Each publish adds to the site's git history.
- The demo shares an origin with the website. The demo clears all localStorage except the site's keys, so a key the site adds must be listed in `boot.ts`.

## Evidence

[`src/webDemo/`](source:src/webDemo/boot.ts), [`scripts/web-demo/`](source:scripts/web-demo/build.mjs), [`demo_snapshot.rs`](source:src-tauri/src/demo_snapshot.rs), [`vite.config.mts`](source:vite.config.mts).
