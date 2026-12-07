---
title: "pdf.js is a public fork, checked out as a submodule"
description: "Our pdf.js changes live on the main branch of the public MINERVA-RP/minerva.pdf.js fork, which the app checks out as the vendor/pdf.js submodule."
sidebar:
  label: "0060 pdf.js is a public fork, checked out as a submodule"
decision:
  number: "0060"
  status: "accepted"
  date: "2026-12-05"
---

## Context

[0024](0024-vendored-pdfjs.md) put a full copy of the pdf.js source in `vendor/pdf.js`, changed directly. By December 2026 the changes ran to about 5,000 lines in 40 files, and we wanted to publish them as open source. The vendored copy had no history of its own. Our changes were mixed into app commits with messages like "pdf", the upstream base lived in `vendor/pdfjs-upstream.json`, and merging a newer upstream went through a scratch repository that rebuilt a two-commit history each time. Meanwhile the copy had fallen 2,215 commits behind upstream.

## Decision

The changes live on the `main` branch of [MINERVA-RP/minerva.pdf.js](https://github.com/MINERVA-RP/minerva.pdf.js), a public fork whose `master` mirrors upstream. The app checks the branch out as the `vendor/pdf.js` submodule, over HTTPS, so any clone and CI can fetch it without credentials.

- The branch started from the upstream commit 0024 pinned. The vendored history was replayed onto it, one commit per app commit, with its author and date. The fork's tree matched the vendored copy except for the copy's own `.gitignore` rules.
- `minerva-upstream.json` in the fork pins the upstream base. The build still numbers pdf.js with that version.
- Upstream is merged in, never rebased, because every app commit records a fork commit, which must stay reachable.
- The fork's comments and commit messages are written for pdf.js readers. The app-side context of each change (the workaround it replaced, the app tests that cover it) stays in `vendor/README.md` in the app's repository, because that repository is private.
- `npm run pdfjs:build` checks the submodule out when it's missing, and the release paths check out the recorded commit. `npm run release` refuses one that isn't on the fork's `origin/main`.

## Alternatives considered

- **Keep the vendored copy and mirror it to the fork.** Two copies of the same code would drift, and the fork's history would be synthetic.
- **Publish a built package from the fork** (npm or GitHub releases). The app wouldn't need pdf.js's build tooling, but every pdf.js change would need a release before the app could use it, and the edit-and-watch loop (`npm run pdfjs:watch`) would be lost.
- **A subtree.** It keeps the code in the app's repository, but publishing it means splitting history back out of a private repository, and upstream merges go through the subtree's synthetic history.

## Consequences

- pdf.js changes and upstream merges are ordinary Git work in `vendor/pdf.js`, with real history. `npm run pdfjs:update` is a `git merge`, and `npm run pdfjs:diff` is a `git diff` against the pinned upstream commit.
- A pdf.js change takes two commits, one in the fork, pushed, and one in the app's repository recording it. Forgetting the push leaves the app pointing at a commit nobody else can fetch, which the release preflight catches.
- A pull doesn't move the submodule's checkout. `npm run pdfjs:build` points out the mismatch, and `git config submodule.recurse true` avoids it.
- A fresh clone fetches the whole fork, about 230 MB including upstream's test PDFs, which 0024 left out. Xcode Cloud checks it out with `--depth 1`.
- The `pdfjs:fetch-test-pdfs` script is gone, because the test PDFs are part of the checkout.

## Evidence

[`vendor/README.md`](source:vendor/README.md), [`build-pdfjs.mjs`](source:scripts/build-pdfjs.mjs), [`pdfjs-upstream.mjs`](source:scripts/pdfjs-upstream.mjs), `.gitmodules`.
