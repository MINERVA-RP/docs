---
title: "PDFium loaded dynamically for PDF extraction"
description: "The desktop pipeline reads PDFs with PDFium, bound at runtime from a prebuilt library, while iOS and Android use their own text backends."
sidebar:
  label: "0005 PDFium loaded dynamically for PDF extraction"
decision:
  number: "0005"
  status: "accepted"
  date: "2026-05-04"
---

## Context

Before the Tauri migration, extraction ran in JavaScript, where pdf.js walked image objects and text, with `pdftoppm` from poppler as an optional fallback (`4a6bcc74`). The migration moved the pipeline to Rust and needed a PDF engine there.

Why PDFium specifically wasn't recorded. The README only notes that it is the engine Chromium ships.

## Decision

`pdfium-render` binds to `libpdfium` at runtime rather than linking it. The binary comes from the `bblanchon/pdfium-binaries` releases through [`install-pdfium.mjs`](source:scripts/install-pdfium.mjs). At first users installed it themselves. Since `1a936e3b` (2026-05-14), `npm run install-pdfium-bundled` puts it inside the app bundle, so a production build doesn't depend on whatever the host has installed. [`pdf/mod.rs`](source:src-tauri/core/src/pdf/mod.rs) documents the lookup order.

All PDFium calls go through `with_pdfium`, behind a global mutex. The library has process-wide state, and release builds crashed inside it without the lock.

Other platforms use other backends, because PDFium isn't an option there:

| Platform | Backend | Why |
| --- | --- | --- |
| iOS | PDFKit, through `objc2` | The sandbox forbids runtime dynamic loading. |
| Android | `pdf-extract`, pure Rust | No `libpdfium` in the APK, and `PdfRenderer` only rasterizes. |

On-screen rendering is separate on every platform. See [0024](0024-vendored-pdfjs.md).

## Alternatives considered

Two are named in the source. Homebrew has no canonical formula, and third-party taps lag upstream, so the install script pulls from upstream directly. PDFKit also exists on macOS, but [`Cargo.toml`](source:src-tauri/Cargo.toml) says desktop stayed on PDFium for parity with the rasterization and figure code.

## Consequences

- Figure extraction, part of the original plan, was removed on 2026-05-22 in a commit titled `cleanup` (`da4cb8ee`), with no reason given. PDFium's main jobs are text, the title fallback, and checking that a compressed PDF still opens ([`compress.rs`](source:src-tauri/core/src/pdf/compress.rs)). That also removes most of the parity argument against PDFKit, which is analysis rather than history.
- Without the library the app still boots, and only the extraction commands fail.
- The three backends differ in fidelity. `pdf-extract` is weaker on complex and CJK layouts, and the title heuristic based on font metrics only runs on desktop.

## Evidence

`4a6bcc74`, `7a16d044`, `1a936e3b`, `da4cb8ee`, `677aeccf`. [`pdf/mod.rs`](source:src-tauri/core/src/pdf/mod.rs), [`pdf/text.rs`](source:src-tauri/core/src/pdf/text.rs), [`Cargo.toml`](source:src-tauri/Cargo.toml).
