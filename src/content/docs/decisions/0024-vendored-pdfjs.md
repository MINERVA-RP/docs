---
title: "A vendored, modified copy of pdf.js"
description: "The PDF viewer runs on a full copy of the pdf.js source in the app's repository, changed directly, rather than on the npm package with runtime patches."
sidebar:
  label: "0024 A vendored, modified copy of pdf.js"
decision:
  number: "0024"
  status: "superseded"
  date: "2026-10-06"
---

Superseded by [0060](0060-pdfjs-is-a-fork-in-a-submodule.md).

## Context

The app started on `@react-pdf-viewer`, and moved to the `pdfjs-dist` npm package directly on 2026-05-20 (`600cb89b`). Running pdf.js inside webviews it wasn't tuned for produced fixes that could only be made from outside it. The code those fixes replaced shows the pressure:

- **A polyfill that couldn't reach the worker.** WebKit can't async-iterate a `ReadableStream`, and pdf.js's `for await` threw there. A main-thread polyfill fixed find. In the worker, nothing could reach it, so every Flate stream silently fell back to the slow JavaScript inflater.
- **A monkey-patch of the document.** pdf.js wrote `--viewer-container-height` to `<html>` on every resize, which made WebKit recompute style for the whole document, a measured 1.7 s stall with several papers open. The app's fix shadowed `setProperty` on the root's style object.
- **CSS overrides** in `index.css` for layout assumptions that a Tailwind reset broke.

## Decision

`7168316b` vendored the full upstream source at `vendor/pdf.js`, to be changed directly "whenever the right fix for the app's PDF viewer lives in pdf.js itself." A gulp task builds it into a `pdfjs-dist`-shaped package, which the app imports under the same name through aliases. With no local changes the output matches the published package, apart from one deliberate import change.

Every change carries a `[minerva]` comment saying why, and is listed in [`vendor/README.md`](source:vendor/README.md). Upstream's unit tests run against the copy with `npm run pdfjs:test`.

## Alternatives considered

Runtime patches and CSS overrides were the real alternative. That was the existing approach, and the worker case shows its limit. The README rules out a submodule and a subtree without saying why. As analysis rather than history, a fork in a submodule would keep the same patches behind a second repository to keep in step.

## Consequences

- Fixes land where the bug is, with upstream's tests beside them, and app-side workarounds could be deleted.
- Updating is a three-way merge (`npm run pdfjs:update`), only as clean as the patch is small, so changes should stay small and additive. `npm run pdfjs:diff` shows the patch.
- Nothing brings upstream fixes automatically. That includes security fixes, so someone has to watch upstream releases.
- Each build pre-hook runs `npm run pdfjs:build`, a fast no-op when nothing changed, but a fresh clone pays for a second `npm ci`.
- Biome ignores `vendor/`, so changes there follow pdf.js's own ESLint and Prettier setup.

## Evidence

`600cb89b`, `7168316b` (including the deleted `pdfjsRootVarGuard.ts` and the `pdfjsSetup.ts` diff). [`vendor/README.md`](source:vendor/README.md), [`build-pdfjs.mjs`](source:scripts/build-pdfjs.mjs), [`pdfjs-upstream.mjs`](source:scripts/pdfjs-upstream.mjs).
