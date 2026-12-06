---
title: "The extensions live in their own repositories"
description: "The Chrome, Firefox and VS Code extensions moved into public repositories under MINERVA-RP, checked out in the app's repository as submodules at their old paths."
sidebar:
  label: "0061 The extensions live in their own repositories"
decision:
  number: "0061"
  status: "accepted"
  date: "2026-12-05"
---

## Context

The Chrome, Firefox and VS Code extensions were folders of the app's repository. They stand apart from the app. The browser extensions reach it only through the import bridge on 127.0.0.1, and the VS Code extension through the MCP server and the bridge. Their code ships to everyone who downloads them, but its history lived in a private repository, mixed into app commits. pdf.js had just moved to a public fork checked out as a submodule ([0060](0060-pdfjs-is-a-fork-in-a-submodule.md)).

## Decision

Each extension is a public repository under MINERVA-RP. They are [chrome-extension](https://github.com/MINERVA-RP/chrome-extension), [firefox-extension](https://github.com/MINERVA-RP/firefox-extension) and [vscode-extension](https://github.com/MINERVA-RP/vscode-extension). Each is checked out in the app's repository at its old path, as a submodule on its `main` branch, over HTTPS.

- Each repository's history was replayed from the app's repository, one commit per app commit that changed the folder, with its author and date and a message about that folder's change. Its tree matched the folder. Later commits made the README stand on its own, and added the `.gitignore` rules the app's repository's own had covered.
- The paths didn't change. The app embeds `chrome-extension/` as before, and `extensions-site.mjs` and `deploy-firefox.mjs` read the folders as before.
- `scripts/submodules.mjs` checks out any missing submodule, pdf.js included. Tauri's dev and build commands run it, because the desktop crate embeds `chrome-extension/`. The iOS build doesn't compile that code, so Xcode Cloud still fetches only pdf.js.
- `npm run release` checks each submodule out at the recorded commit, and refuses one that isn't on its repository's `origin/main`, as it does for pdf.js.

## Alternatives considered

- **Keep them in the app's repository.** Nothing to set up, but code that ships to every user would keep its history in a private repository.
- **Separate repositories the app doesn't check out,** with the Chrome extension's files copied in to embed. The two copies would drift, and a release couldn't say which version it embeds.
- **One repository for all three.** They share little (Firefox's import code is a copy of Chrome's, kept in step by hand), and each is released on its own.

## Consequences

- An extension change takes two commits, one in its repository, pushed, and one in the app's repository recording it. A Chrome extension change still reaches the copies the app keeps only through the next app release.
- Biome still lints the extensions from the app's repository. The VS Code extension's tests run in its folder.
- `cargo build` in a clone without the submodules can't read `chrome-extension/`. The Tauri commands and `npm run submodules` check it out.

## Evidence

[`submodules.mjs`](source:scripts/submodules.mjs), [`browser_extension.rs`](source:src-tauri/src/commands/browser_extension.rs), `.gitmodules`.
