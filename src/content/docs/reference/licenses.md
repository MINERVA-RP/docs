---
title: "Third-party licenses"
description: "The licenses of what Minerva depends on, read from the lockfiles. This is an inventory, not legal advice."
editUrl: false
---

The licenses of what Minerva depends on, read from the lockfiles. This is an inventory, not legal advice. This page is generated from the app's source, so it always matches the code.

The Rust list covers all targets, including build and test dependencies. The npm list leaves out dev-only packages.

## Bundled outside the lockfiles

| Component | License | Notes |
| --- | --- | --- |
| pdf.js (modified fork) | Apache-2.0 | The `vendor/pdf.js` submodule (MINERVA-RP/minerva.pdf.js). Our changes are listed in `vendor/README.md`. |
| PDFium | BSD-3-Clause and Apache-2.0 | Downloaded at build time from bblanchon/pdfium-binaries. |
| Instrument Sans | SIL OFL 1.1 | The documentation site’s font. |
| whisper.cpp models | MIT | Downloaded on request, for speech to text on desktop. |
| Kokoro-82M | Apache-2.0 | Downloaded on request, for natural read-aloud voices on desktop. |

## npm packages

| License | Packages |
| --- | --- |
| `MIT` | 709 |
| `ISC` | 50 |
| `Apache-2.0` | 17 |
| `BSD-3-Clause` | 13 |
| `0BSD` | 11 |
| `OFL-1.1` | 5 |
| `MPL-2.0` | 4 |
| `BSD-2-Clause` | 4 |
| `MIT OR Apache-2.0` | 4 |
| `unknown` | 3 |
| `(MIT AND Zlib)` | 2 |
| `Apache-2.0 OR MIT` | 1 |
| `(MPL-2.0 OR Apache-2.0)` | 1 |
| `CC0-1.0` | 1 |
| `(MIT OR GPL-3.0-or-later)` | 1 |
| `Unlicense` | 1 |
| `(MIT OR CC0-1.0)` | 1 |

### Needs review

These carry conditions beyond attribution, or have no declared license. Dual-licensed entries may already allow a permissive option.

| Package | Version | License |
| --- | --- | --- |
| `@blocknote/code-block` | 0.50.0 | `MPL-2.0` |
| `@blocknote/core` | 0.50.0 | `MPL-2.0` |
| `@blocknote/mantine` | 0.50.0 | `MPL-2.0` |
| `@blocknote/react` | 0.50.0 | `MPL-2.0` |
| `@schedule-x/resize` | 2.36.0 | `unknown` |
| `dompurify` | 3.4.5 | `(MPL-2.0 OR Apache-2.0)` |
| `fuzzy` | 0.1.3 | `unknown` |
| `jszip` | 3.10.1 | `(MIT OR GPL-3.0-or-later)` |
| `khroma` | 2.1.0 | `unknown` |

<details>
<summary>All 828 packages</summary>

| Package | Version | License |
| --- | --- | --- |
| `@antfu/install-pkg` | 1.1.0 | `MIT` |
| `@assistant-ui/core` | 0.1.17 | `MIT` |
| `@assistant-ui/react` | 0.12.28 | `MIT` |
| `@assistant-ui/react-markdown` | 0.12.11 | `MIT` |
| `@assistant-ui/store` | 0.2.9 | `MIT` |
| `@assistant-ui/styles` | 0.3.7 | `MIT` |
| `@assistant-ui/tap` | 0.5.10 | `MIT` |
| `@babel/runtime` | 7.29.2 | `MIT` |
| `@blocknote/code-block` | 0.50.0 | `MPL-2.0` |
| `@blocknote/core` | 0.50.0 | `MPL-2.0` |
| `@blocknote/mantine` | 0.50.0 | `MPL-2.0` |
| `@blocknote/react` | 0.50.0 | `MPL-2.0` |
| `@braintree/sanitize-url` | 6.0.2 | `MIT` |
| `@braintree/sanitize-url` | 7.1.2 | `MIT` |
| `@chevrotain/cst-dts-gen` | 11.0.3 | `Apache-2.0` |
| `@chevrotain/gast` | 11.0.3 | `Apache-2.0` |
| `@chevrotain/regexp-to-ast` | 11.0.3 | `Apache-2.0` |
| `@chevrotain/types` | 11.0.3 | `Apache-2.0` |
| `@chevrotain/types` | 11.1.2 | `Apache-2.0` |
| `@chevrotain/utils` | 11.0.3 | `Apache-2.0` |
| `@codemirror/autocomplete` | 6.20.3 | `MIT` |
| `@codemirror/commands` | 6.10.3 | `MIT` |
| `@codemirror/lang-css` | 6.3.1 | `MIT` |
| `@codemirror/lang-html` | 6.4.11 | `MIT` |
| `@codemirror/lang-javascript` | 6.2.5 | `MIT` |
| `@codemirror/lang-json` | 6.0.2 | `MIT` |
| `@codemirror/lang-markdown` | 6.5.0 | `MIT` |
| `@codemirror/lang-python` | 6.2.1 | `MIT` |
| `@codemirror/lang-xml` | 6.1.0 | `MIT` |
| `@codemirror/language` | 6.12.3 | `MIT` |
| `@codemirror/legacy-modes` | 6.5.3 | `MIT` |
| `@codemirror/lint` | 6.9.7 | `MIT` |
| `@codemirror/search` | 6.7.1 | `MIT` |
| `@codemirror/state` | 6.6.0 | `MIT` |
| `@codemirror/view` | 6.43.1 | `MIT` |
| `@emoji-mart/data` | 1.2.1 | `MIT` |
| `@excalidraw/excalidraw` | 0.18.1 | `MIT` |
| `@excalidraw/laser-pointer` | 1.3.1 | `MIT` |
| `@excalidraw/markdown-to-text` | 0.1.2 | `MIT` |
| `@excalidraw/mermaid-to-excalidraw` | 2.2.2 | `MIT` |
| `@excalidraw/random-username` | 1.1.0 | `MIT` |
| `@floating-ui/core` | 1.7.5 | `MIT` |
| `@floating-ui/dom` | 1.7.6 | `MIT` |
| `@floating-ui/react` | 0.27.19 | `MIT` |
| `@floating-ui/react-dom` | 2.1.8 | `MIT` |
| `@floating-ui/utils` | 0.2.11 | `MIT` |
| `@fontsource/dm-mono` | 5.2.7 | `OFL-1.1` |
| `@fontsource/geist-sans` | 5.2.5 | `OFL-1.1` |
| `@fontsource/ibm-plex-sans` | 5.2.8 | `OFL-1.1` |
| `@fontsource/lora` | 5.2.8 | `OFL-1.1` |
| `@fontsource/source-serif-4` | 5.2.9 | `OFL-1.1` |
| `@handlewithcare/prosemirror-inputrules` | 0.1.4 | `MIT` |
| `@hpcc-js/wasm-graphviz` | 1.22.1 | `Apache-2.0` |
| `@iconify/types` | 2.0.0 | `MIT` |
| `@iconify/utils` | 3.1.3 | `MIT` |
| `@lexical/clipboard` | 0.44.0 | `MIT` |
| `@lexical/code-core` | 0.44.0 | `MIT` |
| `@lexical/devtools-core` | 0.44.0 | `MIT` |
| `@lexical/dragon` | 0.44.0 | `MIT` |
| `@lexical/extension` | 0.44.0 | `MIT` |
| `@lexical/hashtag` | 0.44.0 | `MIT` |
| `@lexical/history` | 0.44.0 | `MIT` |
| `@lexical/html` | 0.44.0 | `MIT` |
| `@lexical/link` | 0.44.0 | `MIT` |
| `@lexical/list` | 0.44.0 | `MIT` |
| `@lexical/mark` | 0.44.0 | `MIT` |
| `@lexical/markdown` | 0.44.0 | `MIT` |
| `@lexical/overflow` | 0.44.0 | `MIT` |
| `@lexical/plain-text` | 0.44.0 | `MIT` |
| `@lexical/react` | 0.44.0 | `MIT` |
| `@lexical/rich-text` | 0.44.0 | `MIT` |
| `@lexical/selection` | 0.44.0 | `MIT` |
| `@lexical/table` | 0.44.0 | `MIT` |
| `@lexical/text` | 0.44.0 | `MIT` |
| `@lexical/utils` | 0.44.0 | `MIT` |
| `@lexical/yjs` | 0.44.0 | `MIT` |
| `@lezer/common` | 1.5.2 | `MIT` |
| `@lezer/css` | 1.3.3 | `MIT` |
| `@lezer/highlight` | 1.2.3 | `MIT` |
| `@lezer/html` | 1.3.13 | `MIT` |
| `@lezer/javascript` | 1.5.4 | `MIT` |
| `@lezer/json` | 1.0.3 | `MIT` |
| `@lezer/lr` | 1.4.10 | `MIT` |
| `@lezer/markdown` | 1.6.4 | `MIT` |
| `@lezer/python` | 1.1.19 | `MIT` |
| `@lezer/xml` | 1.0.6 | `MIT` |
| `@mantine/core` | 8.3.18 | `MIT` |
| `@mantine/hooks` | 8.3.18 | `MIT` |
| `@marijn/find-cluster-break` | 1.0.2 | `MIT` |
| `@mermaid-js/parser` | 0.6.3 | `MIT` |
| `@mermaid-js/parser` | 1.1.1 | `MIT` |
| `@mixmark-io/domino` | 2.2.0 | `BSD-2-Clause` |
| `@monaco-editor/loader` | 1.7.0 | `MIT` |
| `@monaco-editor/react` | 4.7.0 | `MIT` |
| `@pdf-lib/standard-fonts` | 1.0.0 | `MIT` |
| `@pdf-lib/upng` | 1.0.1 | `MIT` |
| `@preact/signals` | 2.9.2 | `MIT` |
| `@preact/signals-core` | 1.14.3 | `MIT` |
| `@radix-ui/number` | 1.1.1 | `MIT` |
| `@radix-ui/primitive` | 1.1.1 | `MIT` |
| `@radix-ui/primitive` | 1.0.0 | `MIT` |
| `@radix-ui/primitive` | 1.0.0 | `MIT` |
| `@radix-ui/primitive` | 1.1.3 | `MIT` |
| `@radix-ui/react-accessible-icon` | 1.1.7 | `MIT` |
| `@radix-ui/react-accordion` | 1.2.12 | `MIT` |
| `@radix-ui/react-alert-dialog` | 1.1.15 | `MIT` |
| `@radix-ui/react-arrow` | 1.1.2 | `MIT` |
| `@radix-ui/react-arrow` | 1.1.7 | `MIT` |
| `@radix-ui/react-aspect-ratio` | 1.1.7 | `MIT` |
| `@radix-ui/react-avatar` | 1.1.10 | `MIT` |
| `@radix-ui/react-checkbox` | 1.3.3 | `MIT` |
| `@radix-ui/react-collapsible` | 1.1.12 | `MIT` |
| `@radix-ui/react-collection` | 1.0.1 | `MIT` |
| `@radix-ui/react-collection` | 1.1.7 | `MIT` |
| `@radix-ui/react-compose-refs` | 1.0.0 | `MIT` |
| `@radix-ui/react-compose-refs` | 1.1.1 | `MIT` |
| `@radix-ui/react-compose-refs` | 1.0.0 | `MIT` |
| `@radix-ui/react-compose-refs` | 1.0.0 | `MIT` |
| `@radix-ui/react-compose-refs` | 1.1.2 | `MIT` |
| `@radix-ui/react-context` | 1.0.0 | `MIT` |
| `@radix-ui/react-context` | 1.1.1 | `MIT` |
| `@radix-ui/react-context` | 1.0.0 | `MIT` |
| `@radix-ui/react-context` | 1.0.0 | `MIT` |
| `@radix-ui/react-context` | 1.1.2 | `MIT` |
| `@radix-ui/react-context` | 1.1.2 | `MIT` |
| `@radix-ui/react-context` | 1.1.2 | `MIT` |
| `@radix-ui/react-context` | 1.1.2 | `MIT` |
| `@radix-ui/react-context` | 1.1.2 | `MIT` |
| `@radix-ui/react-context` | 1.1.2 | `MIT` |
| `@radix-ui/react-context` | 1.1.3 | `MIT` |
| `@radix-ui/react-context` | 1.1.2 | `MIT` |
| `@radix-ui/react-context` | 1.1.2 | `MIT` |
| `@radix-ui/react-context` | 1.1.2 | `MIT` |
| `@radix-ui/react-context` | 1.1.2 | `MIT` |
| `@radix-ui/react-context` | 1.1.2 | `MIT` |
| `@radix-ui/react-context` | 1.1.2 | `MIT` |
| `@radix-ui/react-context` | 1.1.2 | `MIT` |
| `@radix-ui/react-context` | 1.1.2 | `MIT` |
| `@radix-ui/react-context` | 1.1.2 | `MIT` |
| `@radix-ui/react-context` | 1.1.2 | `MIT` |
| `@radix-ui/react-context` | 1.1.2 | `MIT` |
| `@radix-ui/react-context` | 1.1.2 | `MIT` |
| `@radix-ui/react-context` | 1.1.2 | `MIT` |
| `@radix-ui/react-context` | 1.1.2 | `MIT` |
| `@radix-ui/react-context` | 1.1.2 | `MIT` |
| `@radix-ui/react-context` | 1.1.2 | `MIT` |
| `@radix-ui/react-context` | 1.1.2 | `MIT` |
| `@radix-ui/react-context` | 1.1.2 | `MIT` |
| `@radix-ui/react-context` | 1.1.2 | `MIT` |
| `@radix-ui/react-context` | 1.1.2 | `MIT` |
| `@radix-ui/react-context` | 1.1.2 | `MIT` |
| `@radix-ui/react-context` | 1.1.2 | `MIT` |
| `@radix-ui/react-context` | 1.1.2 | `MIT` |
| `@radix-ui/react-context` | 1.1.2 | `MIT` |
| `@radix-ui/react-context` | 1.1.2 | `MIT` |
| `@radix-ui/react-context-menu` | 2.2.16 | `MIT` |
| `@radix-ui/react-dialog` | 1.1.15 | `MIT` |
| `@radix-ui/react-direction` | 1.0.0 | `MIT` |
| `@radix-ui/react-direction` | 1.1.1 | `MIT` |
| `@radix-ui/react-dismissable-layer` | 1.1.5 | `MIT` |
| `@radix-ui/react-dismissable-layer` | 1.1.11 | `MIT` |
| `@radix-ui/react-dropdown-menu` | 2.1.16 | `MIT` |
| `@radix-ui/react-focus-guards` | 1.1.1 | `MIT` |
| `@radix-ui/react-focus-guards` | 1.1.3 | `MIT` |
| `@radix-ui/react-focus-scope` | 1.1.2 | `MIT` |
| `@radix-ui/react-focus-scope` | 1.1.7 | `MIT` |
| `@radix-ui/react-form` | 0.1.8 | `MIT` |
| `@radix-ui/react-hover-card` | 1.1.15 | `MIT` |
| `@radix-ui/react-id` | 1.1.0 | `MIT` |
| `@radix-ui/react-id` | 1.0.0 | `MIT` |
| `@radix-ui/react-id` | 1.0.0 | `MIT` |
| `@radix-ui/react-id` | 1.1.1 | `MIT` |
| `@radix-ui/react-label` | 2.1.7 | `MIT` |
| `@radix-ui/react-menu` | 2.1.16 | `MIT` |
| `@radix-ui/react-menubar` | 1.1.16 | `MIT` |
| `@radix-ui/react-navigation-menu` | 1.2.14 | `MIT` |
| `@radix-ui/react-one-time-password-field` | 0.1.8 | `MIT` |
| `@radix-ui/react-password-toggle-field` | 0.1.3 | `MIT` |
| `@radix-ui/react-popover` | 1.1.6 | `MIT` |
| `@radix-ui/react-popover` | 1.1.15 | `MIT` |
| `@radix-ui/react-popper` | 1.2.2 | `MIT` |
| `@radix-ui/react-popper` | 1.2.8 | `MIT` |
| `@radix-ui/react-portal` | 1.1.4 | `MIT` |
| `@radix-ui/react-portal` | 1.1.9 | `MIT` |
| `@radix-ui/react-presence` | 1.1.2 | `MIT` |
| `@radix-ui/react-presence` | 1.0.0 | `MIT` |
| `@radix-ui/react-presence` | 1.1.5 | `MIT` |
| `@radix-ui/react-primitive` | 1.0.1 | `MIT` |
| `@radix-ui/react-primitive` | 2.0.2 | `MIT` |
| `@radix-ui/react-primitive` | 1.0.1 | `MIT` |
| `@radix-ui/react-primitive` | 1.0.1 | `MIT` |
| `@radix-ui/react-primitive` | 2.1.3 | `MIT` |
| `@radix-ui/react-primitive` | 2.1.3 | `MIT` |
| `@radix-ui/react-primitive` | 2.1.3 | `MIT` |
| `@radix-ui/react-primitive` | 2.1.3 | `MIT` |
| `@radix-ui/react-primitive` | 2.1.3 | `MIT` |
| `@radix-ui/react-primitive` | 2.1.3 | `MIT` |
| `@radix-ui/react-primitive` | 2.1.3 | `MIT` |
| `@radix-ui/react-primitive` | 2.1.3 | `MIT` |
| `@radix-ui/react-primitive` | 2.1.3 | `MIT` |
| `@radix-ui/react-primitive` | 2.1.3 | `MIT` |
| `@radix-ui/react-primitive` | 2.1.3 | `MIT` |
| `@radix-ui/react-primitive` | 2.1.3 | `MIT` |
| `@radix-ui/react-primitive` | 2.1.3 | `MIT` |
| `@radix-ui/react-primitive` | 2.1.3 | `MIT` |
| `@radix-ui/react-primitive` | 2.1.3 | `MIT` |
| `@radix-ui/react-primitive` | 2.1.3 | `MIT` |
| `@radix-ui/react-primitive` | 2.1.3 | `MIT` |
| `@radix-ui/react-primitive` | 2.1.3 | `MIT` |
| `@radix-ui/react-primitive` | 2.1.3 | `MIT` |
| `@radix-ui/react-primitive` | 2.1.3 | `MIT` |
| `@radix-ui/react-primitive` | 2.1.3 | `MIT` |
| `@radix-ui/react-primitive` | 2.1.3 | `MIT` |
| `@radix-ui/react-primitive` | 2.1.3 | `MIT` |
| `@radix-ui/react-primitive` | 2.1.3 | `MIT` |
| `@radix-ui/react-primitive` | 2.1.4 | `MIT` |
| `@radix-ui/react-primitive` | 2.1.3 | `MIT` |
| `@radix-ui/react-primitive` | 2.1.3 | `MIT` |
| `@radix-ui/react-primitive` | 2.1.3 | `MIT` |
| `@radix-ui/react-primitive` | 2.1.3 | `MIT` |
| `@radix-ui/react-primitive` | 2.1.3 | `MIT` |
| `@radix-ui/react-primitive` | 2.1.3 | `MIT` |
| `@radix-ui/react-primitive` | 2.1.3 | `MIT` |
| `@radix-ui/react-primitive` | 2.1.3 | `MIT` |
| `@radix-ui/react-primitive` | 2.1.3 | `MIT` |
| `@radix-ui/react-primitive` | 2.1.3 | `MIT` |
| `@radix-ui/react-primitive` | 2.1.3 | `MIT` |
| `@radix-ui/react-primitive` | 2.1.3 | `MIT` |
| `@radix-ui/react-primitive` | 2.1.3 | `MIT` |
| `@radix-ui/react-primitive` | 2.1.3 | `MIT` |
| `@radix-ui/react-primitive` | 2.1.3 | `MIT` |
| `@radix-ui/react-primitive` | 2.1.3 | `MIT` |
| `@radix-ui/react-progress` | 1.1.7 | `MIT` |
| `@radix-ui/react-radio-group` | 1.3.8 | `MIT` |
| `@radix-ui/react-roving-focus` | 1.0.2 | `MIT` |
| `@radix-ui/react-roving-focus` | 1.1.11 | `MIT` |
| `@radix-ui/react-scroll-area` | 1.2.10 | `MIT` |
| `@radix-ui/react-select` | 2.2.6 | `MIT` |
| `@radix-ui/react-separator` | 1.1.7 | `MIT` |
| `@radix-ui/react-slider` | 1.3.6 | `MIT` |
| `@radix-ui/react-slot` | 1.0.1 | `MIT` |
| `@radix-ui/react-slot` | 1.0.1 | `MIT` |
| `@radix-ui/react-slot` | 1.1.2 | `MIT` |
| `@radix-ui/react-slot` | 1.0.1 | `MIT` |
| `@radix-ui/react-slot` | 1.2.3 | `MIT` |
| `@radix-ui/react-slot` | 1.2.3 | `MIT` |
| `@radix-ui/react-slot` | 1.2.3 | `MIT` |
| `@radix-ui/react-slot` | 1.2.3 | `MIT` |
| `@radix-ui/react-slot` | 1.2.3 | `MIT` |
| `@radix-ui/react-slot` | 1.2.3 | `MIT` |
| `@radix-ui/react-slot` | 1.2.3 | `MIT` |
| `@radix-ui/react-slot` | 1.2.3 | `MIT` |
| `@radix-ui/react-slot` | 1.2.3 | `MIT` |
| `@radix-ui/react-slot` | 1.2.3 | `MIT` |
| `@radix-ui/react-slot` | 1.2.3 | `MIT` |
| `@radix-ui/react-slot` | 1.2.3 | `MIT` |
| `@radix-ui/react-slot` | 1.2.3 | `MIT` |
| `@radix-ui/react-slot` | 1.2.3 | `MIT` |
| `@radix-ui/react-slot` | 1.2.3 | `MIT` |
| `@radix-ui/react-slot` | 1.2.3 | `MIT` |
| `@radix-ui/react-slot` | 1.2.3 | `MIT` |
| `@radix-ui/react-slot` | 1.2.3 | `MIT` |
| `@radix-ui/react-slot` | 1.2.3 | `MIT` |
| `@radix-ui/react-slot` | 1.2.3 | `MIT` |
| `@radix-ui/react-slot` | 1.2.3 | `MIT` |
| `@radix-ui/react-slot` | 1.2.3 | `MIT` |
| `@radix-ui/react-slot` | 1.2.3 | `MIT` |
| `@radix-ui/react-slot` | 1.2.3 | `MIT` |
| `@radix-ui/react-slot` | 1.2.3 | `MIT` |
| `@radix-ui/react-slot` | 1.2.3 | `MIT` |
| `@radix-ui/react-slot` | 1.2.3 | `MIT` |
| `@radix-ui/react-slot` | 1.2.3 | `MIT` |
| `@radix-ui/react-slot` | 1.2.3 | `MIT` |
| `@radix-ui/react-slot` | 1.2.3 | `MIT` |
| `@radix-ui/react-slot` | 1.2.3 | `MIT` |
| `@radix-ui/react-slot` | 1.2.4 | `MIT` |
| `@radix-ui/react-slot` | 1.2.3 | `MIT` |
| `@radix-ui/react-slot` | 1.2.3 | `MIT` |
| `@radix-ui/react-slot` | 1.2.3 | `MIT` |
| `@radix-ui/react-slot` | 1.2.3 | `MIT` |
| `@radix-ui/react-slot` | 1.2.3 | `MIT` |
| `@radix-ui/react-slot` | 1.2.3 | `MIT` |
| `@radix-ui/react-slot` | 1.2.3 | `MIT` |
| `@radix-ui/react-slot` | 1.2.3 | `MIT` |
| `@radix-ui/react-slot` | 1.2.3 | `MIT` |
| `@radix-ui/react-switch` | 1.2.6 | `MIT` |
| `@radix-ui/react-tabs` | 1.0.2 | `MIT` |
| `@radix-ui/react-tabs` | 1.1.13 | `MIT` |
| `@radix-ui/react-toast` | 1.2.15 | `MIT` |
| `@radix-ui/react-toggle` | 1.1.10 | `MIT` |
| `@radix-ui/react-toggle-group` | 1.1.11 | `MIT` |
| `@radix-ui/react-toolbar` | 1.1.11 | `MIT` |
| `@radix-ui/react-tooltip` | 1.2.8 | `MIT` |
| `@radix-ui/react-use-callback-ref` | 1.0.0 | `MIT` |
| `@radix-ui/react-use-callback-ref` | 1.0.0 | `MIT` |
| `@radix-ui/react-use-callback-ref` | 1.1.0 | `MIT` |
| `@radix-ui/react-use-callback-ref` | 1.1.1 | `MIT` |
| `@radix-ui/react-use-controllable-state` | 1.0.0 | `MIT` |
| `@radix-ui/react-use-controllable-state` | 1.0.0 | `MIT` |
| `@radix-ui/react-use-controllable-state` | 1.1.0 | `MIT` |
| `@radix-ui/react-use-controllable-state` | 1.2.2 | `MIT` |
| `@radix-ui/react-use-effect-event` | 0.0.2 | `MIT` |
| `@radix-ui/react-use-escape-keydown` | 1.1.0 | `MIT` |
| `@radix-ui/react-use-escape-keydown` | 1.1.1 | `MIT` |
| `@radix-ui/react-use-is-hydrated` | 0.1.0 | `MIT` |
| `@radix-ui/react-use-layout-effect` | 1.0.0 | `MIT` |
| `@radix-ui/react-use-layout-effect` | 1.0.0 | `MIT` |
| `@radix-ui/react-use-layout-effect` | 1.1.0 | `MIT` |
| `@radix-ui/react-use-layout-effect` | 1.1.1 | `MIT` |
| `@radix-ui/react-use-previous` | 1.1.1 | `MIT` |
| `@radix-ui/react-use-rect` | 1.1.0 | `MIT` |
| `@radix-ui/react-use-rect` | 1.1.1 | `MIT` |
| `@radix-ui/react-use-size` | 1.1.0 | `MIT` |
| `@radix-ui/react-use-size` | 1.1.1 | `MIT` |
| `@radix-ui/react-visually-hidden` | 1.2.3 | `MIT` |
| `@radix-ui/rect` | 1.1.0 | `MIT` |
| `@radix-ui/rect` | 1.1.1 | `MIT` |
| `@replit/codemirror-vim` | 6.3.0 | `MIT` |
| `@schedule-x/calendar` | 2.36.0 | `MIT` |
| `@schedule-x/current-time` | 2.36.0 | `MIT` |
| `@schedule-x/drag-and-drop` | 2.36.0 | `MIT` |
| `@schedule-x/event-recurrence` | 2.36.0 | `MIT` |
| `@schedule-x/events-service` | 2.36.0 | `MIT` |
| `@schedule-x/react` | 2.36.0 | `MIT` |
| `@schedule-x/resize` | 2.36.0 | `unknown` |
| `@schedule-x/theme-default` | 2.36.0 | `MIT` |
| `@shikijs/core` | 4.2.0 | `MIT` |
| `@shikijs/engine-javascript` | 4.2.0 | `MIT` |
| `@shikijs/langs-precompiled` | 4.2.0 | `MIT` |
| `@shikijs/primitive` | 4.2.0 | `MIT` |
| `@shikijs/themes` | 4.2.0 | `MIT` |
| `@shikijs/types` | 4.2.0 | `MIT` |
| `@shikijs/vscode-textmate` | 10.0.2 | `MIT` |
| `@standard-schema/spec` | 1.1.0 | `MIT` |
| `@tanstack/react-store` | 0.7.7 | `MIT` |
| `@tanstack/store` | 0.7.7 | `MIT` |
| `@tauri-apps/api` | 2.12.4 | `Apache-2.0 OR MIT` |
| `@tauri-apps/plugin-biometric` | 2.3.2 | `MIT OR Apache-2.0` |
| `@tauri-apps/plugin-deep-link` | 2.4.9 | `MIT OR Apache-2.0` |
| `@tauri-apps/plugin-haptics` | 2.3.2 | `MIT OR Apache-2.0` |
| `@tauri-apps/plugin-notification` | 2.3.3 | `MIT OR Apache-2.0` |
| `@tiptap/core` | 3.22.5 | `MIT` |
| `@tiptap/extension-bold` | 3.22.5 | `MIT` |
| `@tiptap/extension-bubble-menu` | 3.22.5 | `MIT` |
| `@tiptap/extension-code` | 3.22.5 | `MIT` |
| `@tiptap/extension-floating-menu` | 3.22.5 | `MIT` |
| `@tiptap/extension-horizontal-rule` | 3.22.5 | `MIT` |
| `@tiptap/extension-italic` | 3.22.5 | `MIT` |
| `@tiptap/extension-paragraph` | 3.22.5 | `MIT` |
| `@tiptap/extension-strike` | 3.22.5 | `MIT` |
| `@tiptap/extension-text` | 3.22.5 | `MIT` |
| `@tiptap/extension-underline` | 3.22.5 | `MIT` |
| `@tiptap/extensions` | 3.22.5 | `MIT` |
| `@tiptap/pm` | 3.22.5 | `MIT` |
| `@tiptap/react` | 3.22.5 | `MIT` |
| `@types/d3` | 7.4.3 | `MIT` |
| `@types/d3-array` | 3.2.2 | `MIT` |
| `@types/d3-axis` | 3.0.6 | `MIT` |
| `@types/d3-brush` | 3.0.6 | `MIT` |
| `@types/d3-chord` | 3.0.6 | `MIT` |
| `@types/d3-color` | 3.1.3 | `MIT` |
| `@types/d3-contour` | 3.0.6 | `MIT` |
| `@types/d3-delaunay` | 6.0.4 | `MIT` |
| `@types/d3-dispatch` | 3.0.7 | `MIT` |
| `@types/d3-drag` | 3.0.7 | `MIT` |
| `@types/d3-dsv` | 3.0.7 | `MIT` |
| `@types/d3-ease` | 3.0.2 | `MIT` |
| `@types/d3-fetch` | 3.0.7 | `MIT` |
| `@types/d3-force` | 3.0.10 | `MIT` |
| `@types/d3-format` | 3.0.4 | `MIT` |
| `@types/d3-geo` | 3.1.0 | `MIT` |
| `@types/d3-hierarchy` | 3.1.7 | `MIT` |
| `@types/d3-interpolate` | 3.0.4 | `MIT` |
| `@types/d3-path` | 3.1.1 | `MIT` |
| `@types/d3-polygon` | 3.0.2 | `MIT` |
| `@types/d3-quadtree` | 3.0.6 | `MIT` |
| `@types/d3-random` | 3.0.3 | `MIT` |
| `@types/d3-scale` | 4.0.9 | `MIT` |
| `@types/d3-scale-chromatic` | 3.1.0 | `MIT` |
| `@types/d3-selection` | 3.0.11 | `MIT` |
| `@types/d3-shape` | 3.1.8 | `MIT` |
| `@types/d3-time` | 3.0.4 | `MIT` |
| `@types/d3-time-format` | 4.0.3 | `MIT` |
| `@types/d3-timer` | 3.0.2 | `MIT` |
| `@types/d3-transition` | 3.0.9 | `MIT` |
| `@types/d3-zoom` | 3.0.8 | `MIT` |
| `@types/debug` | 4.1.13 | `MIT` |
| `@types/estree` | 1.0.8 | `MIT` |
| `@types/estree-jsx` | 1.0.5 | `MIT` |
| `@types/geojson` | 7946.0.16 | `MIT` |
| `@types/hast` | 3.0.4 | `MIT` |
| `@types/katex` | 0.16.8 | `MIT` |
| `@types/localforage` | 0.0.34 | `MIT` |
| `@types/mdast` | 4.0.4 | `MIT` |
| `@types/ms` | 2.1.0 | `MIT` |
| `@types/prop-types` | 15.7.15 | `MIT` |
| `@types/react` | 18.3.28 | `MIT` |
| `@types/react-dom` | 18.3.7 | `MIT` |
| `@types/trusted-types` | 2.0.7 | `MIT` |
| `@types/unist` | 3.0.3 | `MIT` |
| `@types/unist` | 2.0.11 | `MIT` |
| `@types/use-sync-external-store` | 0.0.6 | `MIT` |
| `@types/use-sync-external-store` | 1.5.0 | `MIT` |
| `@ungap/structured-clone` | 1.3.0 | `ISC` |
| `@upsetjs/venn.js` | 2.0.0 | `MIT` |
| `@xmldom/xmldom` | 0.7.13 | `MIT` |
| `@xterm/addon-clipboard` | 0.2.0 | `MIT` |
| `@xterm/addon-fit` | 0.11.0 | `MIT` |
| `@xterm/addon-search` | 0.16.0 | `MIT` |
| `@xterm/addon-unicode11` | 0.9.0 | `MIT` |
| `@xterm/addon-web-links` | 0.12.0 | `MIT` |
| `@xterm/addon-webgl` | 0.19.0 | `MIT` |
| `@xterm/xterm` | 6.0.0 | `MIT` |
| `anymatch` | 3.1.3 | `ISC` |
| `aria-hidden` | 1.2.6 | `MIT` |
| `assistant-cloud` | 0.1.27 | `MIT` |
| `assistant-stream` | 0.3.12 | `MIT` |
| `bail` | 2.0.2 | `MIT` |
| `binary-extensions` | 2.3.0 | `MIT` |
| `braces` | 3.0.3 | `MIT` |
| `browser-fs-access` | 0.29.1 | `Apache-2.0` |
| `canvas-roundrect-polyfill` | 0.0.1 | `MIT` |
| `ccount` | 2.0.1 | `MIT` |
| `character-entities` | 2.0.2 | `MIT` |
| `character-entities-html4` | 2.1.0 | `MIT` |
| `character-entities-legacy` | 3.0.0 | `MIT` |
| `character-reference-invalid` | 2.0.1 | `MIT` |
| `chevrotain` | 11.0.3 | `Apache-2.0` |
| `chevrotain-allstar` | 0.3.1 | `MIT` |
| `chokidar` | 3.6.0 | `MIT` |
| `classnames` | 2.5.1 | `MIT` |
| `clsx` | 1.1.1 | `MIT` |
| `clsx` | 2.1.1 | `MIT` |
| `comma-separated-tokens` | 2.0.3 | `MIT` |
| `commander` | 7.2.0 | `MIT` |
| `commander` | 8.3.0 | `MIT` |
| `core-js` | 3.49.0 | `MIT` |
| `core-util-is` | 1.0.3 | `MIT` |
| `cose-base` | 1.0.3 | `MIT` |
| `cose-base` | 2.2.0 | `MIT` |
| `crc-32` | 0.3.0 | `Apache-2.0` |
| `crelt` | 1.0.6 | `MIT` |
| `cross-env` | 7.0.3 | `MIT` |
| `cross-spawn` | 7.0.6 | `MIT` |
| `csstype` | 3.2.3 | `MIT` |
| `cytoscape` | 3.33.4 | `MIT` |
| `cytoscape-cose-bilkent` | 4.1.0 | `MIT` |
| `cytoscape-fcose` | 2.2.0 | `MIT` |
| `d` | 1.0.2 | `ISC` |
| `d3` | 7.9.0 | `ISC` |
| `d3-array` | 3.2.4 | `ISC` |
| `d3-array` | 2.12.1 | `BSD-3-Clause` |
| `d3-axis` | 3.0.0 | `ISC` |
| `d3-brush` | 3.0.0 | `ISC` |
| `d3-chord` | 3.0.1 | `ISC` |
| `d3-color` | 3.1.0 | `ISC` |
| `d3-contour` | 4.0.2 | `ISC` |
| `d3-delaunay` | 6.0.4 | `ISC` |
| `d3-dispatch` | 3.0.1 | `ISC` |
| `d3-drag` | 3.0.0 | `ISC` |
| `d3-dsv` | 3.0.1 | `ISC` |
| `d3-ease` | 3.0.1 | `BSD-3-Clause` |
| `d3-fetch` | 3.0.1 | `ISC` |
| `d3-force` | 3.0.0 | `ISC` |
| `d3-format` | 3.1.2 | `ISC` |
| `d3-geo` | 3.1.1 | `ISC` |
| `d3-hierarchy` | 3.1.2 | `ISC` |
| `d3-interpolate` | 3.0.1 | `ISC` |
| `d3-path` | 3.1.0 | `ISC` |
| `d3-path` | 1.0.9 | `BSD-3-Clause` |
| `d3-polygon` | 3.0.1 | `ISC` |
| `d3-quadtree` | 3.0.1 | `ISC` |
| `d3-random` | 3.0.1 | `ISC` |
| `d3-sankey` | 0.12.3 | `BSD-3-Clause` |
| `d3-scale` | 4.0.2 | `ISC` |
| `d3-scale-chromatic` | 3.1.0 | `ISC` |
| `d3-selection` | 3.0.0 | `ISC` |
| `d3-shape` | 1.3.7 | `BSD-3-Clause` |
| `d3-shape` | 3.2.0 | `ISC` |
| `d3-time` | 3.1.0 | `ISC` |
| `d3-time-format` | 4.1.0 | `ISC` |
| `d3-timer` | 3.0.1 | `ISC` |
| `d3-transition` | 3.0.1 | `ISC` |
| `d3-zoom` | 3.0.0 | `ISC` |
| `dagre-d3-es` | 7.0.14 | `MIT` |
| `dayjs` | 1.11.20 | `MIT` |
| `debug` | 4.4.3 | `MIT` |
| `decode-named-character-reference` | 1.3.0 | `MIT` |
| `delaunator` | 5.1.0 | `ISC` |
| `dequal` | 2.0.3 | `MIT` |
| `detect-node-es` | 1.1.0 | `MIT` |
| `devlop` | 1.1.0 | `MIT` |
| `diff` | 9.0.0 | `BSD-3-Clause` |
| `dockview` | 6.6.1 | `MIT` |
| `dockview-core` | 6.6.1 | `MIT` |
| `dockview-react` | 6.6.1 | `MIT` |
| `docx-preview` | 0.3.7 | `Apache-2.0` |
| `dompurify` | 3.4.5 | `(MPL-2.0 OR Apache-2.0)` |
| `echarts` | 5.6.0 | `Apache-2.0` |
| `emoji-mart` | 5.6.0 | `MIT` |
| `entities` | 6.0.1 | `BSD-2-Clause` |
| `entities` | 9.0.0 | `BSD-2-Clause` |
| `epubjs` | 0.3.93 | `BSD-2-Clause` |
| `es-toolkit` | 1.46.1 | `MIT` |
| `es5-ext` | 0.10.64 | `ISC` |
| `es6-iterator` | 2.0.3 | `MIT` |
| `es6-promise-pool` | 2.5.0 | `MIT` |
| `es6-symbol` | 3.1.4 | `ISC` |
| `escape-string-regexp` | 5.0.0 | `MIT` |
| `esniff` | 2.0.1 | `ISC` |
| `estree-util-is-identifier-name` | 3.0.0 | `MIT` |
| `event-emitter` | 0.3.5 | `MIT` |
| `ext` | 1.7.0 | `ISC` |
| `extend` | 3.0.2 | `MIT` |
| `fast-deep-equal` | 3.1.3 | `MIT` |
| `fast-equals` | 5.4.0 | `MIT` |
| `fast-plist` | 0.1.3 | `MIT` |
| `fill-range` | 7.1.1 | `MIT` |
| `fractional-indexing` | 3.2.0 | `CC0-1.0` |
| `fsevents` | 2.3.3 | `MIT` |
| `fuzzy` | 0.1.3 | `unknown` |
| `get-nonce` | 1.0.1 | `MIT` |
| `glob-parent` | 5.1.2 | `ISC` |
| `glur` | 1.1.2 | `MIT` |
| `hachure-fill` | 0.5.2 | `MIT` |
| `hast-util-embedded` | 3.0.0 | `MIT` |
| `hast-util-format` | 1.1.0 | `MIT` |
| `hast-util-from-dom` | 5.0.1 | `ISC` |
| `hast-util-from-html` | 2.0.3 | `MIT` |
| `hast-util-from-html-isomorphic` | 2.0.0 | `MIT` |
| `hast-util-from-parse5` | 8.0.3 | `MIT` |
| `hast-util-has-property` | 3.0.0 | `MIT` |
| `hast-util-is-body-ok-link` | 3.0.1 | `MIT` |
| `hast-util-is-element` | 3.0.0 | `MIT` |
| `hast-util-minify-whitespace` | 1.0.1 | `MIT` |
| `hast-util-parse-selector` | 4.0.0 | `MIT` |
| `hast-util-phrasing` | 3.0.1 | `MIT` |
| `hast-util-raw` | 9.2.1 | `MIT` |
| `hast-util-sanitize` | 5.0.2 | `MIT` |
| `hast-util-to-html` | 9.0.5 | `MIT` |
| `hast-util-to-jsx-runtime` | 2.3.6 | `MIT` |
| `hast-util-to-mdast` | 10.1.2 | `MIT` |
| `hast-util-to-parse5` | 8.0.1 | `MIT` |
| `hast-util-to-text` | 4.0.2 | `MIT` |
| `hast-util-whitespace` | 3.0.0 | `MIT` |
| `hastscript` | 9.0.1 | `MIT` |
| `highlight.js` | 11.11.1 | `BSD-3-Clause` |
| `html-parse-stringify` | 3.0.1 | `MIT` |
| `html-url-attributes` | 3.0.1 | `MIT` |
| `html-void-elements` | 3.0.0 | `MIT` |
| `html-whitespace-sensitive-tag-names` | 3.0.1 | `MIT` |
| `i18next` | 23.16.8 | `MIT` |
| `iconv-lite` | 0.6.3 | `MIT` |
| `image-blob-reduce` | 3.0.1 | `MIT` |
| `immediate` | 3.0.6 | `MIT` |
| `immutable` | 4.3.8 | `MIT` |
| `import-meta-resolve` | 4.2.0 | `MIT` |
| `inherits` | 2.0.4 | `ISC` |
| `inline-style-parser` | 0.2.7 | `MIT` |
| `internmap` | 1.0.1 | `ISC` |
| `internmap` | 2.0.3 | `ISC` |
| `is-alphabetical` | 2.0.1 | `MIT` |
| `is-alphanumerical` | 2.0.1 | `MIT` |
| `is-binary-path` | 2.1.0 | `MIT` |
| `is-decimal` | 2.0.1 | `MIT` |
| `is-extglob` | 2.1.1 | `MIT` |
| `is-glob` | 4.0.3 | `MIT` |
| `is-hexadecimal` | 2.0.1 | `MIT` |
| `is-number` | 7.0.0 | `MIT` |
| `is-plain-obj` | 4.1.0 | `MIT` |
| `isarray` | 1.0.0 | `MIT` |
| `isexe` | 2.0.0 | `ISC` |
| `isomorphic.js` | 0.2.5 | `MIT` |
| `jotai` | 2.11.0 | `MIT` |
| `jotai-scope` | 0.7.2 | `MIT` |
| `js-base64` | 3.7.8 | `BSD-3-Clause` |
| `js-tokens` | 4.0.0 | `MIT` |
| `jszip` | 3.10.1 | `(MIT OR GPL-3.0-or-later)` |
| `katex` | 0.16.45 | `MIT` |
| `khroma` | 2.1.0 | `unknown` |
| `langium` | 3.3.1 | `MIT` |
| `layout-base` | 2.0.1 | `MIT` |
| `layout-base` | 1.0.2 | `MIT` |
| `lexical` | 0.44.0 | `MIT` |
| `lib0` | 0.2.117 | `MIT` |
| `lie` | 3.3.0 | `MIT` |
| `lie` | 3.1.1 | `MIT` |
| `localforage` | 1.10.0 | `Apache-2.0` |
| `lodash` | 4.18.1 | `MIT` |
| `lodash-es` | 4.17.21 | `MIT` |
| `lodash.debounce` | 4.0.8 | `MIT` |
| `lodash.merge` | 4.6.2 | `MIT` |
| `lodash.throttle` | 4.1.1 | `MIT` |
| `longest-streak` | 3.1.0 | `MIT` |
| `loose-envify` | 1.4.0 | `MIT` |
| `lowlight` | 3.3.0 | `MIT` |
| `lucide-react` | 0.460.0 | `ISC` |
| `markdown-table` | 3.0.4 | `MIT` |
| `marked` | 16.4.2 | `MIT` |
| `marks-pane` | 1.0.9 | `MIT` |
| `mathjax` | 3.2.2 | `Apache-2.0` |
| `mdast-util-find-and-replace` | 3.0.2 | `MIT` |
| `mdast-util-from-markdown` | 2.0.3 | `MIT` |
| `mdast-util-gfm` | 3.1.0 | `MIT` |
| `mdast-util-gfm-autolink-literal` | 2.0.1 | `MIT` |
| `mdast-util-gfm-footnote` | 2.1.0 | `MIT` |
| `mdast-util-gfm-strikethrough` | 2.0.0 | `MIT` |
| `mdast-util-gfm-table` | 2.0.0 | `MIT` |
| `mdast-util-gfm-task-list-item` | 2.0.0 | `MIT` |
| `mdast-util-math` | 3.0.0 | `MIT` |
| `mdast-util-mdx-expression` | 2.0.1 | `MIT` |
| `mdast-util-mdx-jsx` | 3.2.0 | `MIT` |
| `mdast-util-mdxjs-esm` | 2.0.1 | `MIT` |
| `mdast-util-phrasing` | 4.1.0 | `MIT` |
| `mdast-util-to-hast` | 13.2.1 | `MIT` |
| `mdast-util-to-markdown` | 2.1.2 | `MIT` |
| `mdast-util-to-string` | 4.0.0 | `MIT` |
| `mermaid` | 11.15.0 | `MIT` |
| `micromark` | 4.0.2 | `MIT` |
| `micromark-core-commonmark` | 2.0.3 | `MIT` |
| `micromark-extension-gfm` | 3.0.0 | `MIT` |
| `micromark-extension-gfm-autolink-literal` | 2.1.0 | `MIT` |
| `micromark-extension-gfm-footnote` | 2.1.0 | `MIT` |
| `micromark-extension-gfm-strikethrough` | 2.1.0 | `MIT` |
| `micromark-extension-gfm-table` | 2.1.1 | `MIT` |
| `micromark-extension-gfm-tagfilter` | 2.0.0 | `MIT` |
| `micromark-extension-gfm-task-list-item` | 2.1.0 | `MIT` |
| `micromark-extension-math` | 3.1.0 | `MIT` |
| `micromark-factory-destination` | 2.0.1 | `MIT` |
| `micromark-factory-label` | 2.0.1 | `MIT` |
| `micromark-factory-space` | 2.0.1 | `MIT` |
| `micromark-factory-title` | 2.0.1 | `MIT` |
| `micromark-factory-whitespace` | 2.0.1 | `MIT` |
| `micromark-util-character` | 2.1.1 | `MIT` |
| `micromark-util-chunked` | 2.0.1 | `MIT` |
| `micromark-util-classify-character` | 2.0.1 | `MIT` |
| `micromark-util-combine-extensions` | 2.0.1 | `MIT` |
| `micromark-util-decode-numeric-character-reference` | 2.0.2 | `MIT` |
| `micromark-util-decode-string` | 2.0.1 | `MIT` |
| `micromark-util-encode` | 2.0.1 | `MIT` |
| `micromark-util-html-tag-name` | 2.0.1 | `MIT` |
| `micromark-util-normalize-identifier` | 2.0.1 | `MIT` |
| `micromark-util-resolve-all` | 2.0.1 | `MIT` |
| `micromark-util-sanitize-uri` | 2.0.1 | `MIT` |
| `micromark-util-subtokenize` | 2.1.0 | `MIT` |
| `micromark-util-symbol` | 2.0.1 | `MIT` |
| `micromark-util-types` | 2.0.2 | `MIT` |
| `monaco-editor` | 0.52.2 | `MIT` |
| `monaco-themes` | 0.4.8 | `MIT` |
| `monaco-vim` | 0.4.4 | `MIT` |
| `ms` | 2.1.3 | `MIT` |
| `multimath` | 2.0.0 | `MIT` |
| `nanoid` | 5.1.11 | `MIT` |
| `nanoid` | 5.1.11 | `MIT` |
| `nanoid` | 3.3.3 | `MIT` |
| `nanoid` | 4.0.2 | `MIT` |
| `nanoid` | 5.1.11 | `MIT` |
| `next-tick` | 1.1.0 | `ISC` |
| `normalize-path` | 3.0.0 | `MIT` |
| `object-assign` | 4.1.1 | `MIT` |
| `oniguruma-parser` | 0.12.2 | `MIT` |
| `oniguruma-to-es` | 4.3.6 | `MIT` |
| `open-color` | 1.9.1 | `MIT` |
| `orderedmap` | 2.1.1 | `MIT` |
| `package-manager-detector` | 1.6.0 | `MIT` |
| `pako` | 2.0.3 | `(MIT AND Zlib)` |
| `pako` | 1.0.11 | `(MIT AND Zlib)` |
| `parse-entities` | 4.0.2 | `MIT` |
| `parse5` | 8.1.1 | `MIT` |
| `parse5` | 7.3.0 | `MIT` |
| `path-data-parser` | 0.1.0 | `MIT` |
| `path-key` | 3.1.1 | `MIT` |
| `path-webpack` | 0.0.3 | `MIT` |
| `pdf-lib` | 1.17.1 | `MIT` |
| `perfect-freehand` | 1.2.0 | `MIT` |
| `pica` | 7.1.1 | `MIT` |
| `picomatch` | 2.3.2 | `MIT` |
| `png-chunk-text` | 1.0.0 | `MIT` |
| `png-chunks-encode` | 1.0.0 | `MIT` |
| `png-chunks-extract` | 1.0.0 | `MIT` |
| `points-on-curve` | 0.2.0 | `MIT` |
| `points-on-curve` | 1.0.1 | `MIT` |
| `points-on-curve` | 0.2.0 | `MIT` |
| `points-on-curve` | 0.2.0 | `MIT` |
| `points-on-path` | 0.2.1 | `MIT` |
| `pptx-preview` | 1.0.7 | `ISC` |
| `preact` | 10.29.2 | `MIT` |
| `process-nextick-args` | 2.0.1 | `MIT` |
| `property-information` | 7.1.0 | `MIT` |
| `prosemirror-changeset` | 2.4.1 | `MIT` |
| `prosemirror-commands` | 1.7.1 | `MIT` |
| `prosemirror-dropcursor` | 1.8.2 | `MIT` |
| `prosemirror-gapcursor` | 1.4.1 | `MIT` |
| `prosemirror-highlight` | 0.15.1 | `MIT` |
| `prosemirror-history` | 1.5.0 | `MIT` |
| `prosemirror-keymap` | 1.2.3 | `MIT` |
| `prosemirror-model` | 1.25.4 | `MIT` |
| `prosemirror-schema-list` | 1.5.1 | `MIT` |
| `prosemirror-state` | 1.4.4 | `MIT` |
| `prosemirror-tables` | 1.8.5 | `MIT` |
| `prosemirror-transform` | 1.12.0 | `MIT` |
| `prosemirror-view` | 1.41.8 | `MIT` |
| `pseudocode` | 2.4.1 | `MIT` |
| `pwacompat` | 2.0.17 | `Apache-2.0` |
| `radix-ui` | 1.4.3 | `MIT` |
| `react` | 18.3.1 | `MIT` |
| `react-dom` | 18.3.1 | `MIT` |
| `react-error-boundary` | 6.1.1 | `MIT` |
| `react-i18next` | 15.7.4 | `MIT` |
| `react-icons` | 5.6.0 | `MIT` |
| `react-markdown` | 10.1.0 | `MIT` |
| `react-number-format` | 5.4.5 | `MIT` |
| `react-remove-scroll` | 2.7.2 | `MIT` |
| `react-remove-scroll-bar` | 2.3.8 | `MIT` |
| `react-style-singleton` | 2.2.3 | `MIT` |
| `react-textarea-autosize` | 8.5.9 | `MIT` |
| `react-virtuoso` | 4.18.7 | `MIT` |
| `react-zoom-pan-pinch` | 4.0.3 | `MIT` |
| `readable-stream` | 2.3.8 | `MIT` |
| `readdirp` | 3.6.0 | `MIT` |
| `regex` | 6.1.0 | `MIT` |
| `regex-recursion` | 6.0.2 | `MIT` |
| `regex-utilities` | 2.3.0 | `MIT` |
| `rehype-format` | 5.0.1 | `MIT` |
| `rehype-highlight` | 7.0.2 | `MIT` |
| `rehype-katex` | 7.0.1 | `MIT` |
| `rehype-minify-whitespace` | 6.0.2 | `MIT` |
| `rehype-parse` | 9.0.1 | `MIT` |
| `rehype-raw` | 7.0.0 | `MIT` |
| `rehype-remark` | 10.0.1 | `MIT` |
| `rehype-sanitize` | 6.0.0 | `MIT` |
| `rehype-stringify` | 10.0.1 | `MIT` |
| `remark-gfm` | 4.0.1 | `MIT` |
| `remark-math` | 6.0.0 | `MIT` |
| `remark-parse` | 11.0.0 | `MIT` |
| `remark-rehype` | 11.1.2 | `MIT` |
| `remark-stringify` | 11.0.0 | `MIT` |
| `robust-predicates` | 3.0.3 | `Unlicense` |
| `rope-sequence` | 1.3.4 | `MIT` |
| `roughjs` | 4.6.6 | `MIT` |
| `roughjs` | 4.6.4 | `MIT` |
| `rrule` | 2.8.1 | `BSD-3-Clause` |
| `rw` | 1.3.3 | `BSD-3-Clause` |
| `safe-buffer` | 5.1.2 | `MIT` |
| `safer-buffer` | 2.1.2 | `MIT` |
| `sass` | 1.51.0 | `MIT` |
| `scheduler` | 0.23.2 | `MIT` |
| `secure-json-parse` | 4.1.0 | `BSD-3-Clause` |
| `setimmediate` | 1.0.5 | `MIT` |
| `shebang-command` | 2.0.0 | `MIT` |
| `shebang-regex` | 3.0.0 | `MIT` |
| `sliced` | 1.0.1 | `MIT` |
| `source-map-js` | 1.2.1 | `BSD-3-Clause` |
| `space-separated-tokens` | 2.0.2 | `MIT` |
| `state-local` | 1.0.7 | `MIT` |
| `string_decoder` | 1.1.1 | `MIT` |
| `stringify-entities` | 4.0.4 | `MIT` |
| `style-mod` | 4.1.3 | `MIT` |
| `style-to-js` | 1.1.21 | `MIT` |
| `style-to-object` | 1.0.14 | `MIT` |
| `stylis` | 4.4.0 | `MIT` |
| `tabbable` | 6.4.0 | `MIT` |
| `temporal-polyfill` | 0.3.0 | `MIT` |
| `temporal-spec` | 0.3.0 | `ISC` |
| `tinyexec` | 1.2.1 | `MIT` |
| `to-regex-range` | 5.0.1 | `MIT` |
| `trim-lines` | 3.0.1 | `MIT` |
| `trim-trailing-lines` | 2.1.0 | `MIT` |
| `trough` | 2.2.0 | `MIT` |
| `ts-dedent` | 2.2.0 | `MIT` |
| `tslib` | 2.8.1 | `0BSD` |
| `tslib` | 2.3.0 | `0BSD` |
| `tslib` | 2.8.1 | `0BSD` |
| `tslib` | 2.8.1 | `0BSD` |
| `tslib` | 2.8.1 | `0BSD` |
| `tslib` | 2.8.1 | `0BSD` |
| `tslib` | 2.8.1 | `0BSD` |
| `tslib` | 1.14.1 | `0BSD` |
| `tslib` | 2.8.1 | `0BSD` |
| `tslib` | 2.8.1 | `0BSD` |
| `tslib` | 2.3.0 | `0BSD` |
| `tunnel-rat` | 0.1.2 | `MIT` |
| `turndown` | 7.2.4 | `MIT` |
| `turndown-plugin-gfm` | 1.0.2 | `MIT` |
| `type` | 2.7.3 | `ISC` |
| `type-fest` | 4.41.0 | `(MIT OR CC0-1.0)` |
| `typescript` | 5.9.3 | `Apache-2.0` |
| `unified` | 11.0.5 | `MIT` |
| `unist-util-find-after` | 5.0.0 | `MIT` |
| `unist-util-is` | 6.0.1 | `MIT` |
| `unist-util-position` | 5.0.0 | `MIT` |
| `unist-util-remove-position` | 5.0.0 | `MIT` |
| `unist-util-stringify-position` | 4.0.0 | `MIT` |
| `unist-util-visit` | 5.1.0 | `MIT` |
| `unist-util-visit-parents` | 6.0.2 | `MIT` |
| `use-callback-ref` | 1.3.3 | `MIT` |
| `use-composed-ref` | 1.4.0 | `MIT` |
| `use-effect-event` | 2.0.3 | `MIT` |
| `use-isomorphic-layout-effect` | 1.2.1 | `MIT` |
| `use-latest` | 1.3.0 | `MIT` |
| `use-sidecar` | 1.1.3 | `MIT` |
| `use-sync-external-store` | 1.6.0 | `MIT` |
| `util-deprecate` | 1.0.2 | `MIT` |
| `uuid` | 10.0.0 | `MIT` |
| `uuid` | 11.1.1 | `MIT` |
| `vfile` | 6.0.3 | `MIT` |
| `vfile-location` | 5.0.3 | `MIT` |
| `vfile-message` | 4.0.3 | `MIT` |
| `void-elements` | 3.1.0 | `MIT` |
| `vscode-jsonrpc` | 8.2.0 | `MIT` |
| `vscode-languageserver` | 9.0.1 | `MIT` |
| `vscode-languageserver-protocol` | 3.17.5 | `MIT` |
| `vscode-languageserver-textdocument` | 1.0.12 | `MIT` |
| `vscode-languageserver-types` | 3.17.5 | `MIT` |
| `vscode-uri` | 3.0.8 | `MIT` |
| `w3c-keyname` | 2.2.8 | `MIT` |
| `web-namespaces` | 2.0.1 | `MIT` |
| `webworkify` | 1.5.0 | `MIT` |
| `which` | 2.0.2 | `ISC` |
| `xlsx` | 0.20.3 | `Apache-2.0` |
| `y-prosemirror` | 1.3.7 | `MIT` |
| `y-protocols` | 1.0.7 | `MIT` |
| `yjs` | 13.6.30 | `MIT` |
| `zod` | 4.4.2 | `MIT` |
| `zrender` | 5.6.1 | `BSD-3-Clause` |
| `zustand` | 4.5.7 | `MIT` |
| `zustand` | 5.0.12 | `MIT` |
| `zwitch` | 2.0.4 | `MIT` |

</details>

## Rust crates

| License | Packages |
| --- | --- |
| `MIT OR Apache-2.0` | 443 |
| `MIT` | 237 |
| `Apache-2.0 OR MIT` | 91 |
| `MIT/Apache-2.0` | 56 |
| `Zlib OR Apache-2.0 OR MIT` | 31 |
| `Unicode-3.0` | 24 |
| `Apache-2.0 WITH LLVM-exception OR Apache-2.0 OR MIT` | 17 |
| `BSD-3-Clause` | 15 |
| `Apache-2.0` | 15 |
| `Apache-2.0/MIT` | 11 |
| `ISC` | 10 |
| `Unlicense OR MIT` | 9 |
| `MPL-2.0` | 8 |
| `MIT OR Apache-2.0 OR Zlib` | 6 |
| `Unlicense` | 4 |
| `Apache-2.0 OR ISC OR MIT` | 3 |
| `BSL-1.0` | 2 |
| `MIT / Apache-2.0` | 2 |
| `Zlib` | 2 |
| `BSD-2-Clause OR MIT OR Apache-2.0` | 2 |
| `BSD-3-Clause OR Apache-2.0` | 2 |
| `CC0-1.0` | 2 |
| `BSD-3-Clause OR MIT OR Apache-2.0` | 2 |
| `MIT OR Apache-2.0 OR LGPL-2.1-or-later` | 2 |
| `Unlicense/MIT` | 2 |
| `CDLA-Permissive-2.0` | 2 |
| `BSD-2-Clause OR Apache-2.0 OR MIT` | 2 |
| `BSD-2-Clause` | 1 |
| `0BSD OR MIT OR Apache-2.0` | 1 |
| `BSD-3-Clause AND MIT` | 1 |
| `BSD-3-Clause/MIT` | 1 |
| `Apache-2.0 AND MIT` | 1 |
| `CC0-1.0 OR MIT-0 OR Apache-2.0` | 1 |
| `(Apache-2.0 OR MIT) AND BSD-3-Clause` | 1 |
| `MIT OR Apache-2.0 OR BSD-1-Clause` | 1 |
| `Apache-2.0 / MIT` | 1 |
| `unknown` | 1 |
| `MIT AND BSD-3-Clause` | 1 |
| `MIT OR Zlib OR Apache-2.0` | 1 |
| `0BSD OR Unlicense` | 1 |
| `Apache-2.0 AND ISC` | 1 |
| `0BSD OR CC0-1.0` | 1 |
| `Apache-2.0 OR BSL-1.0` | 1 |
| `BSD-2-Clause OR Apache-2.0` | 1 |
| `Apache-2.0 WITH LLVM-exception` | 1 |
| `(MIT OR Apache-2.0) AND Unicode-3.0` | 1 |

### Needs review

These carry conditions beyond attribution, or have no declared license. Dual-licensed entries may already allow a permissive option.

| Package | Version | License |
| --- | --- | --- |
| `cssparser` | 0.31.2 | `MPL-2.0` |
| `cssparser` | 0.37.0 | `MPL-2.0` |
| `cssparser-macros` | 0.6.1 | `MPL-2.0` |
| `cssparser-macros` | 0.7.1 | `MPL-2.0` |
| `dtoa-short` | 0.3.5 | `MPL-2.0` |
| `language-tokenizer` | 0.1.0 | `unknown` |
| `option-ext` | 0.2.0 | `MPL-2.0` |
| `r-efi` | 5.3.0 | `MIT OR Apache-2.0 OR LGPL-2.1-or-later` |
| `r-efi` | 6.0.0 | `MIT OR Apache-2.0 OR LGPL-2.1-or-later` |
| `selectors` | 0.25.0 | `MPL-2.0` |
| `selectors` | 0.38.0 | `MPL-2.0` |

<details>
<summary>All 1021 packages</summary>

| Package | Version | License |
| --- | --- | --- |
| `adler2` | 2.0.1 | `0BSD OR MIT OR Apache-2.0` |
| `adobe-cmap-parser` | 0.4.1 | `MIT` |
| `aes` | 0.8.4 | `MIT OR Apache-2.0` |
| `ahash` | 0.8.12 | `MIT OR Apache-2.0` |
| `aho-corasick` | 1.1.4 | `Unlicense OR MIT` |
| `alloc-no-stdlib` | 3.0.0 | `BSD-3-Clause` |
| `alloc-stdlib` | 0.3.0 | `BSD-3-Clause` |
| `allocator-api2` | 0.2.21 | `MIT OR Apache-2.0` |
| `alsa` | 0.9.1 | `Apache-2.0/MIT` |
| `alsa-sys` | 0.3.1 | `MIT` |
| `android_system_properties` | 0.1.5 | `MIT/Apache-2.0` |
| `android-build` | 0.1.4 | `MIT` |
| `android-native-keyring-store` | 1.0.0 | `MIT OR Apache-2.0` |
| `anyhow` | 1.0.102 | `MIT OR Apache-2.0` |
| `apple-native-keyring-store` | 1.0.0 | `MIT OR Apache-2.0` |
| `arbitrary` | 1.4.2 | `MIT OR Apache-2.0` |
| `arboard` | 3.6.1 | `MIT OR Apache-2.0` |
| `arc-swap` | 1.9.1 | `MIT OR Apache-2.0` |
| `argon2` | 0.5.3 | `MIT OR Apache-2.0` |
| `asn1-rs` | 0.7.2 | `MIT OR Apache-2.0` |
| `asn1-rs-derive` | 0.6.0 | `MIT OR Apache-2.0` |
| `asn1-rs-impl` | 0.2.0 | `MIT/Apache-2.0` |
| `async-broadcast` | 0.7.2 | `MIT OR Apache-2.0` |
| `async-channel` | 2.5.0 | `Apache-2.0 OR MIT` |
| `async-executor` | 1.14.0 | `Apache-2.0 OR MIT` |
| `async-io` | 2.6.0 | `Apache-2.0 OR MIT` |
| `async-lock` | 3.4.2 | `Apache-2.0 OR MIT` |
| `async-process` | 2.5.0 | `Apache-2.0 OR MIT` |
| `async-recursion` | 1.1.1 | `MIT OR Apache-2.0` |
| `async-signal` | 0.2.14 | `Apache-2.0 OR MIT` |
| `async-task` | 4.7.1 | `Apache-2.0 OR MIT` |
| `async-trait` | 0.1.89 | `MIT OR Apache-2.0` |
| `atk` | 0.18.2 | `MIT` |
| `atk-sys` | 0.18.2 | `MIT` |
| `atomic-waker` | 1.1.2 | `Apache-2.0 OR MIT` |
| `auto-launch` | 0.6.0 | `MIT` |
| `autocfg` | 1.5.0 | `Apache-2.0 OR MIT` |
| `axum` | 0.7.9 | `MIT` |
| `axum-core` | 0.4.5 | `MIT` |
| `base16ct` | 0.2.0 | `Apache-2.0 OR MIT` |
| `base64` | 0.21.7 | `MIT OR Apache-2.0` |
| `base64` | 0.22.1 | `MIT OR Apache-2.0` |
| `base64` | 0.23.1 | `MIT OR Apache-2.0` |
| `base64ct` | 1.8.3 | `Apache-2.0 OR MIT` |
| `biblatex` | 0.10.0 | `MIT OR Apache-2.0` |
| `bindgen` | 0.72.1 | `BSD-3-Clause` |
| `bit-set` | 0.5.3 | `MIT/Apache-2.0` |
| `bit-set` | 0.8.0 | `Apache-2.0 OR MIT` |
| `bit-vec` | 0.6.3 | `MIT/Apache-2.0` |
| `bit-vec` | 0.8.0 | `Apache-2.0 OR MIT` |
| `bit-vec` | 0.9.1 | `Apache-2.0 OR MIT` |
| `bitflags` | 1.3.2 | `MIT/Apache-2.0` |
| `bitflags` | 2.11.1 | `MIT OR Apache-2.0` |
| `blake2` | 0.10.6 | `MIT OR Apache-2.0` |
| `block-buffer` | 0.10.4 | `MIT OR Apache-2.0` |
| `block-padding` | 0.3.3 | `MIT OR Apache-2.0` |
| `block2` | 0.5.1 | `MIT` |
| `block2` | 0.6.2 | `MIT` |
| `blocking` | 1.6.2 | `Apache-2.0 OR MIT` |
| `brotli` | 9.1.1 | `BSD-3-Clause AND MIT` |
| `brotli-decompressor` | 6.2.0 | `BSD-3-Clause/MIT` |
| `bstr` | 1.12.1 | `MIT OR Apache-2.0` |
| `bumpalo` | 3.20.2 | `MIT OR Apache-2.0` |
| `bytecount` | 0.6.9 | `Apache-2.0/MIT` |
| `bytemuck` | 1.25.0 | `Zlib OR Apache-2.0 OR MIT` |
| `bytemuck_derive` | 1.12.1 | `Zlib OR Apache-2.0 OR MIT` |
| `byteorder` | 1.5.0 | `Unlicense OR MIT` |
| `byteorder-lite` | 0.1.0 | `Unlicense OR MIT` |
| `bytes` | 1.11.1 | `MIT` |
| `cairo-rs` | 0.18.5 | `MIT` |
| `cairo-sys-rs` | 0.18.2 | `MIT` |
| `calamine` | 0.26.1 | `MIT` |
| `camino` | 1.2.2 | `MIT OR Apache-2.0` |
| `cargo_metadata` | 0.19.2 | `MIT` |
| `cargo_toml` | 1.0.1 | `Apache-2.0 OR MIT` |
| `cargo-platform` | 0.1.9 | `MIT OR Apache-2.0` |
| `cbc` | 0.1.2 | `MIT OR Apache-2.0` |
| `cc` | 1.2.61 | `MIT OR Apache-2.0` |
| `cesu8` | 1.1.0 | `Apache-2.0/MIT` |
| `cexpr` | 0.6.0 | `Apache-2.0/MIT` |
| `cfb` | 0.7.3 | `MIT` |
| `cfb` | 0.14.0 | `MIT` |
| `cff-parser` | 0.1.0 | `MIT OR Apache-2.0` |
| `cfg_aliases` | 0.1.1 | `MIT` |
| `cfg_aliases` | 0.2.1 | `MIT` |
| `cfg-expr` | 0.15.8 | `MIT OR Apache-2.0` |
| `cfg-if` | 1.0.4 | `MIT OR Apache-2.0` |
| `chardetng` | 0.1.17 | `Apache-2.0 OR MIT` |
| `chrono` | 0.4.44 | `MIT OR Apache-2.0` |
| `ciborium` | 0.2.2 | `Apache-2.0` |
| `ciborium-io` | 0.2.2 | `Apache-2.0` |
| `ciborium-ll` | 0.2.2 | `Apache-2.0` |
| `cipher` | 0.4.4 | `MIT OR Apache-2.0` |
| `citationberg` | 0.7.0 | `MIT OR Apache-2.0` |
| `clang-sys` | 1.8.1 | `Apache-2.0` |
| `clipboard-win` | 5.4.1 | `BSL-1.0` |
| `clru` | 0.6.3 | `MIT` |
| `cmake` | 0.1.58 | `MIT OR Apache-2.0` |
| `codepage` | 0.1.2 | `Apache-2.0 OR MIT` |
| `combine` | 4.6.7 | `MIT` |
| `concurrent-queue` | 2.5.0 | `Apache-2.0 OR MIT` |
| `console_error_panic_hook` | 0.1.7 | `Apache-2.0/MIT` |
| `console_log` | 1.0.0 | `MIT/Apache-2.0` |
| `const-oid` | 0.9.6 | `Apache-2.0 OR MIT` |
| `const-random` | 0.1.18 | `MIT OR Apache-2.0` |
| `const-random-macro` | 0.1.16 | `MIT OR Apache-2.0` |
| `cookie` | 0.18.1 | `MIT OR Apache-2.0` |
| `core-foundation` | 0.9.4 | `MIT OR Apache-2.0` |
| `core-foundation` | 0.10.1 | `MIT OR Apache-2.0` |
| `core-foundation-sys` | 0.8.7 | `MIT OR Apache-2.0` |
| `core-graphics` | 0.25.0 | `MIT OR Apache-2.0` |
| `core-graphics-types` | 0.2.0 | `MIT OR Apache-2.0` |
| `coreaudio-rs` | 0.11.3 | `MIT/Apache-2.0` |
| `coreaudio-sys` | 0.2.18 | `MIT` |
| `cpal` | 0.15.3 | `Apache-2.0` |
| `cpufeatures` | 0.2.17 | `MIT OR Apache-2.0` |
| `cpufeatures` | 0.3.1 | `MIT OR Apache-2.0` |
| `crc` | 3.4.0 | `MIT OR Apache-2.0` |
| `crc-catalog` | 2.5.0 | `MIT OR Apache-2.0` |
| `crc32fast` | 1.5.0 | `MIT OR Apache-2.0` |
| `crossbeam-channel` | 0.5.15 | `MIT OR Apache-2.0` |
| `crossbeam-deque` | 0.8.6 | `MIT OR Apache-2.0` |
| `crossbeam-epoch` | 0.9.18 | `MIT OR Apache-2.0` |
| `crossbeam-utils` | 0.8.21 | `MIT OR Apache-2.0` |
| `crunchy` | 0.2.4 | `MIT` |
| `crypto-bigint` | 0.5.5 | `Apache-2.0 OR MIT` |
| `crypto-common` | 0.1.7 | `MIT OR Apache-2.0` |
| `cssparser` | 0.31.2 | `MPL-2.0` |
| `cssparser` | 0.37.0 | `MPL-2.0` |
| `cssparser-macros` | 0.6.1 | `MPL-2.0` |
| `cssparser-macros` | 0.7.1 | `MPL-2.0` |
| `ctor` | 1.0.13 | `Apache-2.0 OR MIT` |
| `curve25519-dalek` | 4.1.3 | `BSD-3-Clause` |
| `curve25519-dalek-derive` | 0.1.1 | `MIT/Apache-2.0` |
| `darling` | 0.23.0 | `MIT` |
| `darling_core` | 0.23.0 | `MIT` |
| `darling_macro` | 0.23.0 | `MIT` |
| `dashmap` | 6.1.0 | `MIT` |
| `dasp_sample` | 0.11.0 | `MIT OR Apache-2.0` |
| `data-encoding` | 2.11.1 | `MIT` |
| `dbus` | 0.9.11 | `Apache-2.0/MIT` |
| `der` | 0.7.10 | `Apache-2.0 OR MIT` |
| `der` | 0.8.0 | `Apache-2.0 OR MIT` |
| `der-parser` | 10.0.0 | `MIT OR Apache-2.0` |
| `deranged` | 0.5.8 | `MIT OR Apache-2.0` |
| `derive_arbitrary` | 1.4.2 | `MIT OR Apache-2.0` |
| `derive_more` | 0.99.20 | `MIT` |
| `derive_more` | 2.1.1 | `MIT` |
| `derive_more-impl` | 2.1.1 | `MIT` |
| `digest` | 0.10.7 | `MIT OR Apache-2.0` |
| `dirs` | 5.0.1 | `MIT OR Apache-2.0` |
| `dirs` | 6.0.0 | `MIT OR Apache-2.0` |
| `dirs` | 7.0.0 | `MIT OR Apache-2.0` |
| `dirs-sys` | 0.4.1 | `MIT OR Apache-2.0` |
| `dirs-sys` | 0.5.0 | `MIT OR Apache-2.0` |
| `dispatch2` | 0.3.1 | `Zlib OR Apache-2.0 OR MIT` |
| `displaydoc` | 0.2.5 | `MIT OR Apache-2.0` |
| `dlopen2` | 0.8.2 | `MIT` |
| `dlopen2_derive` | 0.4.3 | `MIT` |
| `dlv-list` | 0.5.2 | `MIT OR Apache-2.0` |
| `dom_query` | 0.28.0 | `MIT` |
| `downcast-rs` | 1.2.1 | `MIT/Apache-2.0` |
| `dpi` | 0.1.2 | `Apache-2.0 AND MIT` |
| `dtoa` | 1.0.11 | `MIT OR Apache-2.0` |
| `dtoa-short` | 0.3.5 | `MPL-2.0` |
| `dunce` | 1.0.5 | `CC0-1.0 OR MIT-0 OR Apache-2.0` |
| `dyn-clone` | 1.0.20 | `MIT OR Apache-2.0` |
| `ecb` | 0.1.2 | `MIT` |
| `ecdsa` | 0.16.9 | `Apache-2.0 OR MIT` |
| `ed25519` | 2.2.3 | `Apache-2.0 OR MIT` |
| `ed25519-dalek` | 2.2.0 | `BSD-3-Clause` |
| `ego-tree` | 0.6.3 | `ISC` |
| `either` | 1.15.0 | `MIT OR Apache-2.0` |
| `elliptic-curve` | 0.13.8 | `Apache-2.0 OR MIT` |
| `embed_plist` | 1.2.2 | `MIT OR Apache-2.0` |
| `embed-resource` | 3.0.9 | `MIT` |
| `encoding_rs` | 0.8.35 | `(Apache-2.0 OR MIT) AND BSD-3-Clause` |
| `endi` | 1.1.1 | `MIT` |
| `enumflags2` | 0.7.12 | `MIT OR Apache-2.0` |
| `enumflags2_derive` | 0.7.12 | `MIT OR Apache-2.0` |
| `equivalent` | 1.0.2 | `Apache-2.0 OR MIT` |
| `erased-serde` | 0.4.10 | `MIT OR Apache-2.0` |
| `errno` | 0.3.14 | `MIT OR Apache-2.0` |
| `error-code` | 3.3.2 | `BSL-1.0` |
| `euclid` | 0.20.14 | `MIT / Apache-2.0` |
| `event-listener` | 5.4.1 | `Apache-2.0 OR MIT` |
| `event-listener-strategy` | 0.5.4 | `Apache-2.0 OR MIT` |
| `fallible-iterator` | 0.3.0 | `MIT/Apache-2.0` |
| `fallible-streaming-iterator` | 0.1.9 | `MIT/Apache-2.0` |
| `fancy-regex` | 0.13.0 | `MIT` |
| `faster-hex` | 0.9.0 | `MIT` |
| `fastrand` | 2.4.1 | `Apache-2.0 OR MIT` |
| `fax` | 0.2.7 | `MIT` |
| `fdeflate` | 0.3.7 | `MIT OR Apache-2.0` |
| `ff` | 0.13.1 | `MIT/Apache-2.0` |
| `fiat-crypto` | 0.2.9 | `MIT OR Apache-2.0 OR BSD-1-Clause` |
| `field-offset` | 0.3.6 | `MIT OR Apache-2.0` |
| `file-id` | 0.2.3 | `MIT OR Apache-2.0` |
| `filedescriptor` | 0.8.3 | `MIT` |
| `filetime` | 0.2.27 | `MIT/Apache-2.0` |
| `find-msvc-tools` | 0.1.9 | `MIT OR Apache-2.0` |
| `flate2` | 1.1.9 | `MIT OR Apache-2.0` |
| `fnv` | 1.0.7 | `Apache-2.0 / MIT` |
| `foldhash` | 0.1.5 | `Zlib` |
| `foldhash` | 0.2.0 | `Zlib` |
| `foreign-types` | 0.3.2 | `MIT/Apache-2.0` |
| `foreign-types` | 0.5.0 | `MIT/Apache-2.0` |
| `foreign-types-macros` | 0.2.3 | `MIT/Apache-2.0` |
| `foreign-types-shared` | 0.1.1 | `MIT/Apache-2.0` |
| `foreign-types-shared` | 0.3.1 | `MIT/Apache-2.0` |
| `form_urlencoded` | 1.2.2 | `MIT OR Apache-2.0` |
| `fs_extra` | 1.3.0 | `MIT` |
| `fsevent-sys` | 4.1.0 | `MIT` |
| `futf` | 0.1.5 | `MIT / Apache-2.0` |
| `futures-channel` | 0.3.32 | `MIT OR Apache-2.0` |
| `futures-core` | 0.3.32 | `MIT OR Apache-2.0` |
| `futures-executor` | 0.3.32 | `MIT OR Apache-2.0` |
| `futures-io` | 0.3.32 | `MIT OR Apache-2.0` |
| `futures-lite` | 2.6.1 | `Apache-2.0 OR MIT` |
| `futures-macro` | 0.3.32 | `MIT OR Apache-2.0` |
| `futures-sink` | 0.3.32 | `MIT OR Apache-2.0` |
| `futures-task` | 0.3.32 | `MIT OR Apache-2.0` |
| `futures-timer` | 3.0.3 | `MIT/Apache-2.0` |
| `futures-util` | 0.3.32 | `MIT OR Apache-2.0` |
| `fxhash` | 0.2.1 | `Apache-2.0/MIT` |
| `gdk` | 0.18.2 | `MIT` |
| `gdk-pixbuf` | 0.18.5 | `MIT` |
| `gdk-pixbuf-sys` | 0.18.0 | `MIT` |
| `gdk-sys` | 0.18.2 | `MIT` |
| `gdkwayland-sys` | 0.18.2 | `MIT` |
| `gdkx11` | 0.18.2 | `MIT` |
| `gdkx11-sys` | 0.18.2 | `MIT` |
| `generic-array` | 0.14.7 | `MIT` |
| `gethostname` | 1.1.0 | `Apache-2.0` |
| `getopts` | 0.2.24 | `MIT OR Apache-2.0` |
| `getrandom` | 0.2.17 | `MIT OR Apache-2.0` |
| `getrandom` | 0.3.4 | `MIT OR Apache-2.0` |
| `getrandom` | 0.4.2 | `MIT OR Apache-2.0` |
| `gio` | 0.17.0 | `MIT` |
| `gio` | 0.18.4 | `MIT` |
| `gio-sys` | 0.17.10 | `MIT` |
| `gio-sys` | 0.18.1 | `MIT` |
| `git2` | 0.21.0 | `MIT OR Apache-2.0` |
| `gix` | 0.66.0 | `MIT OR Apache-2.0` |
| `gix-actor` | 0.32.0 | `MIT OR Apache-2.0` |
| `gix-attributes` | 0.22.5 | `MIT OR Apache-2.0` |
| `gix-bitmap` | 0.2.16 | `MIT OR Apache-2.0` |
| `gix-chunk` | 0.4.12 | `MIT OR Apache-2.0` |
| `gix-command` | 0.3.11 | `MIT OR Apache-2.0` |
| `gix-commitgraph` | 0.24.3 | `MIT OR Apache-2.0` |
| `gix-config` | 0.40.0 | `MIT OR Apache-2.0` |
| `gix-config-value` | 0.14.12 | `MIT OR Apache-2.0` |
| `gix-credentials` | 0.24.5 | `MIT OR Apache-2.0` |
| `gix-date` | 0.9.4 | `MIT OR Apache-2.0` |
| `gix-diff` | 0.46.0 | `MIT OR Apache-2.0` |
| `gix-discover` | 0.35.0 | `MIT OR Apache-2.0` |
| `gix-features` | 0.38.2 | `MIT OR Apache-2.0` |
| `gix-filter` | 0.13.0 | `MIT OR Apache-2.0` |
| `gix-fs` | 0.11.3 | `MIT OR Apache-2.0` |
| `gix-glob` | 0.16.5 | `MIT OR Apache-2.0` |
| `gix-hash` | 0.14.2 | `MIT OR Apache-2.0` |
| `gix-hashtable` | 0.5.2 | `MIT OR Apache-2.0` |
| `gix-ignore` | 0.11.4 | `MIT OR Apache-2.0` |
| `gix-index` | 0.35.0 | `MIT OR Apache-2.0` |
| `gix-lock` | 14.0.0 | `MIT OR Apache-2.0` |
| `gix-negotiate` | 0.15.0 | `MIT OR Apache-2.0` |
| `gix-object` | 0.44.0 | `MIT OR Apache-2.0` |
| `gix-odb` | 0.63.0 | `MIT OR Apache-2.0` |
| `gix-pack` | 0.53.0 | `MIT OR Apache-2.0` |
| `gix-packetline` | 0.17.6 | `MIT OR Apache-2.0` |
| `gix-packetline-blocking` | 0.17.5 | `MIT OR Apache-2.0` |
| `gix-path` | 0.10.22 | `MIT OR Apache-2.0` |
| `gix-pathspec` | 0.7.7 | `MIT OR Apache-2.0` |
| `gix-prompt` | 0.8.9 | `MIT OR Apache-2.0` |
| `gix-protocol` | 0.45.3 | `MIT OR Apache-2.0` |
| `gix-quote` | 0.4.15 | `MIT OR Apache-2.0` |
| `gix-ref` | 0.47.0 | `MIT OR Apache-2.0` |
| `gix-refspec` | 0.25.0 | `MIT OR Apache-2.0` |
| `gix-revision` | 0.29.0 | `MIT OR Apache-2.0` |
| `gix-revwalk` | 0.15.0 | `MIT OR Apache-2.0` |
| `gix-sec` | 0.10.12 | `MIT OR Apache-2.0` |
| `gix-submodule` | 0.14.0 | `MIT OR Apache-2.0` |
| `gix-tempfile` | 14.0.2 | `MIT OR Apache-2.0` |
| `gix-trace` | 0.1.19 | `MIT OR Apache-2.0` |
| `gix-transport` | 0.42.3 | `MIT OR Apache-2.0` |
| `gix-traverse` | 0.41.0 | `MIT OR Apache-2.0` |
| `gix-url` | 0.27.5 | `MIT OR Apache-2.0` |
| `gix-utils` | 0.1.14 | `MIT OR Apache-2.0` |
| `gix-validate` | 0.9.4 | `MIT OR Apache-2.0` |
| `gix-validate` | 0.10.1 | `MIT OR Apache-2.0` |
| `gix-worktree` | 0.36.0 | `MIT OR Apache-2.0` |
| `gix-worktree-state` | 0.13.0 | `MIT OR Apache-2.0` |
| `glib` | 0.17.10 | `MIT` |
| `glib` | 0.18.5 | `MIT` |
| `glib-macros` | 0.17.10 | `MIT` |
| `glib-macros` | 0.18.5 | `MIT` |
| `glib-sys` | 0.17.10 | `MIT` |
| `glib-sys` | 0.18.1 | `MIT` |
| `glob` | 0.3.3 | `MIT OR Apache-2.0` |
| `gobject-sys` | 0.17.10 | `MIT` |
| `gobject-sys` | 0.18.0 | `MIT` |
| `governor` | 0.7.0 | `MIT` |
| `group` | 0.13.0 | `MIT/Apache-2.0` |
| `gtk` | 0.18.2 | `MIT` |
| `gtk-sys` | 0.18.2 | `MIT` |
| `gtk3-macros` | 0.18.2 | `MIT` |
| `h2` | 0.4.14 | `MIT` |
| `half` | 2.7.1 | `MIT OR Apache-2.0` |
| `hashbrown` | 0.12.3 | `MIT OR Apache-2.0` |
| `hashbrown` | 0.14.5 | `MIT OR Apache-2.0` |
| `hashbrown` | 0.15.5 | `MIT OR Apache-2.0` |
| `hashbrown` | 0.16.1 | `MIT OR Apache-2.0` |
| `hashbrown` | 0.17.0 | `MIT OR Apache-2.0` |
| `hashlink` | 0.9.1 | `MIT OR Apache-2.0` |
| `hayagriva` | 0.10.1 | `MIT OR Apache-2.0` |
| `heck` | 0.4.1 | `MIT OR Apache-2.0` |
| `heck` | 0.5.0 | `MIT OR Apache-2.0` |
| `hermit-abi` | 0.5.2 | `MIT OR Apache-2.0` |
| `hex` | 0.4.3 | `MIT OR Apache-2.0` |
| `hkdf` | 0.12.4 | `MIT OR Apache-2.0` |
| `hmac` | 0.12.1 | `MIT OR Apache-2.0` |
| `hmac-sha256` | 1.1.14 | `ISC` |
| `home` | 0.5.12 | `MIT OR Apache-2.0` |
| `html5ever` | 0.27.0 | `MIT OR Apache-2.0` |
| `html5ever` | 0.39.0 | `MIT OR Apache-2.0` |
| `http` | 1.4.0 | `MIT OR Apache-2.0` |
| `http-body` | 1.0.1 | `MIT` |
| `http-body-util` | 0.1.3 | `MIT` |
| `httparse` | 1.10.1 | `MIT OR Apache-2.0` |
| `httpdate` | 1.0.3 | `MIT OR Apache-2.0` |
| `hyper` | 1.9.0 | `MIT` |
| `hyper-rustls` | 0.27.9 | `Apache-2.0 OR ISC OR MIT` |
| `hyper-util` | 0.1.20 | `MIT` |
| `iana-time-zone` | 0.1.65 | `MIT OR Apache-2.0` |
| `iana-time-zone-haiku` | 0.1.2 | `MIT OR Apache-2.0` |
| `ico` | 0.6.0 | `MIT` |
| `icu_collator` | 2.4.0 | `Unicode-3.0` |
| `icu_collator_data` | 2.4.0 | `Unicode-3.0` |
| `icu_collections` | 2.4.0 | `Unicode-3.0` |
| `icu_locale` | 2.4.0 | `Unicode-3.0` |
| `icu_locale_core` | 2.4.0 | `Unicode-3.0` |
| `icu_locale_data` | 2.4.0 | `Unicode-3.0` |
| `icu_locale_fallback` | 2.4.0 | `Unicode-3.0` |
| `icu_locale_fallback_data` | 2.4.0 | `Unicode-3.0` |
| `icu_normalizer` | 2.4.0 | `Unicode-3.0` |
| `icu_normalizer_data` | 2.4.0 | `Unicode-3.0` |
| `icu_properties` | 2.4.0 | `Unicode-3.0` |
| `icu_properties_data` | 2.4.0 | `Unicode-3.0` |
| `icu_provider` | 2.4.0 | `Unicode-3.0` |
| `id-arena` | 2.3.0 | `MIT/Apache-2.0` |
| `ident_case` | 1.0.1 | `MIT/Apache-2.0` |
| `idna` | 1.1.0 | `MIT OR Apache-2.0` |
| `idna_adapter` | 1.2.2 | `Apache-2.0 OR MIT` |
| `image` | 0.25.10 | `MIT OR Apache-2.0` |
| `indexmap` | 1.9.3 | `Apache-2.0 OR MIT` |
| `indexmap` | 2.14.0 | `Apache-2.0 OR MIT` |
| `infer` | 0.19.0 | `MIT` |
| `infer` | 0.22.0 | `MIT` |
| `Inflector` | 0.11.4 | `BSD-2-Clause` |
| `inotify` | 0.11.1 | `ISC` |
| `inotify-sys` | 0.1.5 | `ISC` |
| `inout` | 0.1.4 | `MIT OR Apache-2.0` |
| `io-close` | 0.3.7 | `MIT OR Apache-2.0` |
| `ipnet` | 2.12.0 | `MIT OR Apache-2.0` |
| `iri-string` | 0.7.12 | `MIT OR Apache-2.0` |
| `is-docker` | 0.2.0 | `MIT` |
| `is-wsl` | 0.4.0 | `MIT` |
| `itertools` | 0.13.0 | `MIT OR Apache-2.0` |
| `itertools` | 0.14.0 | `MIT OR Apache-2.0` |
| `itoa` | 1.0.18 | `MIT OR Apache-2.0` |
| `javascriptcore-rs` | 1.1.2 | `MIT` |
| `javascriptcore-rs-sys` | 1.1.1 | `MIT` |
| `jiff` | 0.2.24 | `Unlicense OR MIT` |
| `jiff-static` | 0.2.24 | `Unlicense OR MIT` |
| `jiff-tzdb` | 0.1.6 | `Unlicense OR MIT` |
| `jiff-tzdb-platform` | 0.1.3 | `Unlicense OR MIT` |
| `jni` | 0.21.1 | `MIT/Apache-2.0` |
| `jni` | 0.22.4 | `MIT OR Apache-2.0` |
| `jni-macros` | 0.22.4 | `MIT OR Apache-2.0` |
| `jni-sys` | 0.3.1 | `MIT OR Apache-2.0` |
| `jni-sys` | 0.4.1 | `MIT OR Apache-2.0` |
| `jni-sys-macros` | 0.4.1 | `MIT OR Apache-2.0` |
| `jobserver` | 0.1.34 | `MIT OR Apache-2.0` |
| `js-sys` | 0.3.97 | `MIT OR Apache-2.0` |
| `json-patch` | 4.2.0 | `MIT/Apache-2.0` |
| `jsonptr` | 0.7.1 | `MIT OR Apache-2.0` |
| `keyboard-types` | 0.8.3 | `MIT OR Apache-2.0` |
| `keyring-core` | 1.0.0 | `MIT OR Apache-2.0` |
| `kqueue` | 1.1.1 | `MIT` |
| `kqueue-sys` | 1.1.0 | `MIT` |
| `ksni` | 0.3.6 | `Unlicense` |
| `kstring` | 2.0.2 | `MIT OR Apache-2.0` |
| `language-tokenizer` | 0.1.0 | `unknown` |
| `lazy_static` | 1.5.0 | `MIT OR Apache-2.0` |
| `lazycell` | 1.3.0 | `MIT/Apache-2.0` |
| `leb128fmt` | 0.1.0 | `MIT OR Apache-2.0` |
| `libappindicator` | 0.9.0 | `Apache-2.0 OR MIT` |
| `libappindicator-sys` | 0.9.0 | `Apache-2.0 OR MIT` |
| `libc` | 0.2.186 | `MIT OR Apache-2.0` |
| `libdbus-sys` | 0.2.7 | `Apache-2.0/MIT` |
| `libgit2-sys` | 0.18.5+1.9.4 | `MIT OR Apache-2.0` |
| `libloading` | 0.7.4 | `ISC` |
| `libloading` | 0.8.9 | `ISC` |
| `libm` | 0.2.16 | `MIT` |
| `libredox` | 0.1.16 | `MIT` |
| `libsqlite3-sys` | 0.30.1 | `MIT` |
| `libssh2-sys` | 0.3.1 | `MIT OR Apache-2.0` |
| `libz-sys` | 1.1.29 | `MIT OR Apache-2.0` |
| `linux-raw-sys` | 0.4.15 | `Apache-2.0 WITH LLVM-exception OR Apache-2.0 OR MIT` |
| `linux-raw-sys` | 0.12.1 | `Apache-2.0 WITH LLVM-exception OR Apache-2.0 OR MIT` |
| `litemap` | 0.8.2 | `Unicode-3.0` |
| `lock_api` | 0.4.14 | `MIT OR Apache-2.0` |
| `log` | 0.4.29 | `MIT OR Apache-2.0` |
| `lopdf` | 0.38.0 | `MIT` |
| `lru-slab` | 0.1.2 | `MIT OR Apache-2.0 OR Zlib` |
| `lzma-rs` | 0.3.0 | `MIT` |
| `lzma-rust2` | 0.15.8 | `Apache-2.0` |
| `mac` | 0.1.1 | `MIT/Apache-2.0` |
| `mac-notification-sys` | 0.6.12 | `MIT/Apache-2.0` |
| `mach2` | 0.4.3 | `BSD-2-Clause OR MIT OR Apache-2.0` |
| `mach2` | 0.5.0 | `BSD-2-Clause OR MIT OR Apache-2.0` |
| `malloc_buf` | 0.0.6 | `MIT` |
| `markup5ever` | 0.12.1 | `MIT OR Apache-2.0` |
| `markup5ever` | 0.39.0 | `MIT OR Apache-2.0` |
| `matchers` | 0.2.0 | `MIT` |
| `matchit` | 0.7.3 | `MIT AND BSD-3-Clause` |
| `matrixmultiply` | 0.3.10 | `MIT/Apache-2.0` |
| `maybe-async` | 0.2.10 | `MIT` |
| `maybe-owned` | 0.3.4 | `MIT OR Apache-2.0` |
| `md-5` | 0.10.6 | `MIT OR Apache-2.0` |
| `memchr` | 2.8.0 | `Unlicense OR MIT` |
| `memmap2` | 0.9.10 | `MIT OR Apache-2.0` |
| `memoffset` | 0.9.1 | `MIT` |
| `mime` | 0.3.17 | `MIT OR Apache-2.0` |
| `mime_guess` | 2.0.5 | `MIT` |
| `minimal-lexical` | 0.2.1 | `MIT/Apache-2.0` |
| `minisign-verify` | 0.2.5 | `MIT` |
| `miniz_oxide` | 0.8.9 | `MIT OR Zlib OR Apache-2.0` |
| `mio` | 1.2.0 | `MIT` |
| `misaki-rs` | 0.3.0 | `MIT` |
| `moxcms` | 0.8.1 | `BSD-3-Clause OR Apache-2.0` |
| `muda` | 0.20.0 | `Apache-2.0 OR MIT` |
| `native-tls` | 0.2.18 | `MIT OR Apache-2.0` |
| `ndarray` | 0.17.2 | `MIT OR Apache-2.0` |
| `ndk` | 0.8.0 | `MIT OR Apache-2.0` |
| `ndk` | 0.9.0 | `MIT OR Apache-2.0` |
| `ndk-context` | 0.1.1 | `MIT OR Apache-2.0` |
| `ndk-sys` | 0.5.0+25.2.9519653 | `MIT OR Apache-2.0` |
| `ndk-sys` | 0.6.0+11769913 | `MIT OR Apache-2.0` |
| `new_debug_unreachable` | 1.0.6 | `MIT` |
| `nix` | 0.28.0 | `MIT` |
| `nix` | 0.30.1 | `MIT` |
| `nix` | 0.31.3 | `MIT` |
| `no-std-compat` | 0.4.1 | `MIT` |
| `nom` | 7.1.3 | `MIT` |
| `nom` | 8.0.0 | `MIT` |
| `nom_locate` | 5.0.0 | `MIT` |
| `nonzero_ext` | 0.3.0 | `Apache-2.0` |
| `notify` | 8.2.0 | `CC0-1.0` |
| `notify-debouncer-full` | 0.6.0 | `MIT OR Apache-2.0` |
| `notify-rust` | 4.17.0 | `MIT/Apache-2.0` |
| `notify-types` | 2.1.0 | `MIT OR Apache-2.0` |
| `ntapi` | 0.4.3 | `Apache-2.0 OR MIT` |
| `nu-ansi-term` | 0.50.3 | `MIT` |
| `num` | 0.4.3 | `MIT OR Apache-2.0` |
| `num_enum` | 0.7.6 | `BSD-3-Clause OR MIT OR Apache-2.0` |
| `num_enum_derive` | 0.7.6 | `BSD-3-Clause OR MIT OR Apache-2.0` |
| `num-bigint` | 0.4.6 | `MIT OR Apache-2.0` |
| `num-bigint-dig` | 0.8.6 | `MIT/Apache-2.0` |
| `num-complex` | 0.4.6 | `MIT OR Apache-2.0` |
| `num-conv` | 0.2.1 | `MIT OR Apache-2.0` |
| `num-derive` | 0.4.2 | `MIT OR Apache-2.0` |
| `num-integer` | 0.1.46 | `MIT OR Apache-2.0` |
| `num-iter` | 0.1.45 | `MIT OR Apache-2.0` |
| `num-rational` | 0.4.2 | `MIT OR Apache-2.0` |
| `num-traits` | 0.2.19 | `MIT OR Apache-2.0` |
| `num2words` | 0.4.1 | `MIT OR Apache-2.0` |
| `numerals` | 0.1.4 | `MIT` |
| `objc` | 0.2.7 | `MIT` |
| `objc-sys` | 0.3.5 | `MIT` |
| `objc2` | 0.5.2 | `MIT` |
| `objc2` | 0.6.4 | `MIT` |
| `objc2-app-kit` | 0.3.2 | `Zlib OR Apache-2.0 OR MIT` |
| `objc2-av-foundation` | 0.3.2 | `Zlib OR Apache-2.0 OR MIT` |
| `objc2-cloud-kit` | 0.3.2 | `Zlib OR Apache-2.0 OR MIT` |
| `objc2-core-audio` | 0.3.2 | `Zlib OR Apache-2.0 OR MIT` |
| `objc2-core-audio-types` | 0.3.2 | `Zlib OR Apache-2.0 OR MIT` |
| `objc2-core-data` | 0.3.2 | `Zlib OR Apache-2.0 OR MIT` |
| `objc2-core-foundation` | 0.3.2 | `Zlib OR Apache-2.0 OR MIT` |
| `objc2-core-graphics` | 0.3.2 | `Zlib OR Apache-2.0 OR MIT` |
| `objc2-core-image` | 0.3.2 | `Zlib OR Apache-2.0 OR MIT` |
| `objc2-core-location` | 0.3.2 | `Zlib OR Apache-2.0 OR MIT` |
| `objc2-core-media` | 0.3.2 | `Zlib OR Apache-2.0 OR MIT` |
| `objc2-core-ml` | 0.3.2 | `Zlib OR Apache-2.0 OR MIT` |
| `objc2-core-text` | 0.3.2 | `Zlib OR Apache-2.0 OR MIT` |
| `objc2-core-video` | 0.3.2 | `Zlib OR Apache-2.0 OR MIT` |
| `objc2-encode` | 4.1.0 | `MIT` |
| `objc2-exception-helper` | 0.1.1 | `Zlib OR Apache-2.0 OR MIT` |
| `objc2-foundation` | 0.2.2 | `MIT` |
| `objc2-foundation` | 0.3.2 | `MIT` |
| `objc2-image-io` | 0.3.2 | `Zlib OR Apache-2.0 OR MIT` |
| `objc2-io-surface` | 0.3.2 | `Zlib OR Apache-2.0 OR MIT` |
| `objc2-javascript-core` | 0.3.2 | `Zlib OR Apache-2.0 OR MIT` |
| `objc2-local-authentication` | 0.2.2 | `MIT` |
| `objc2-osa-kit` | 0.3.2 | `Zlib OR Apache-2.0 OR MIT` |
| `objc2-pdf-kit` | 0.3.2 | `Zlib OR Apache-2.0 OR MIT` |
| `objc2-quartz-core` | 0.3.2 | `Zlib OR Apache-2.0 OR MIT` |
| `objc2-security` | 0.3.2 | `Zlib OR Apache-2.0 OR MIT` |
| `objc2-service-management` | 0.3.2 | `Zlib OR Apache-2.0 OR MIT` |
| `objc2-ui-kit` | 0.3.2 | `Zlib OR Apache-2.0 OR MIT` |
| `objc2-user-notifications` | 0.3.2 | `Zlib OR Apache-2.0 OR MIT` |
| `objc2-vision` | 0.3.2 | `Zlib OR Apache-2.0 OR MIT` |
| `objc2-web-kit` | 0.3.2 | `Zlib OR Apache-2.0 OR MIT` |
| `oboe` | 0.6.1 | `Apache-2.0` |
| `oboe-sys` | 0.6.1 | `Apache-2.0` |
| `oid-registry` | 0.8.1 | `MIT OR Apache-2.0` |
| `once_cell` | 1.21.4 | `MIT OR Apache-2.0` |
| `open` | 5.3.4 | `MIT` |
| `openssl` | 0.10.80 | `Apache-2.0` |
| `openssl-macros` | 0.1.1 | `MIT/Apache-2.0` |
| `openssl-probe` | 0.1.6 | `MIT/Apache-2.0` |
| `openssl-probe` | 0.2.1 | `MIT OR Apache-2.0` |
| `openssl-src` | 300.6.1+3.6.3 | `MIT/Apache-2.0` |
| `openssl-sys` | 0.9.116 | `MIT` |
| `option-ext` | 0.2.0 | `MPL-2.0` |
| `ordered-multimap` | 0.7.3 | `MIT` |
| `ordered-stream` | 0.2.0 | `MIT OR Apache-2.0` |
| `ort` | 2.0.0-rc.12 | `MIT OR Apache-2.0` |
| `ort-sys` | 2.0.0-rc.12 | `MIT OR Apache-2.0` |
| `os_info` | 3.15.0 | `MIT` |
| `os_pipe` | 1.2.3 | `MIT` |
| `osakit` | 0.3.1 | `MIT OR Apache-2.0` |
| `p256` | 0.13.2 | `Apache-2.0 OR MIT` |
| `p384` | 0.13.1 | `Apache-2.0 OR MIT` |
| `p521` | 0.13.3 | `Apache-2.0 OR MIT` |
| `pango` | 0.18.3 | `MIT` |
| `pango-sys` | 0.18.0 | `MIT` |
| `parking` | 2.2.1 | `Apache-2.0 OR MIT` |
| `parking_lot` | 0.12.5 | `MIT OR Apache-2.0` |
| `parking_lot_core` | 0.9.12 | `MIT OR Apache-2.0` |
| `password-hash` | 0.5.0 | `MIT OR Apache-2.0` |
| `paste` | 1.0.15 | `MIT OR Apache-2.0` |
| `pastey` | 0.2.3 | `MIT OR Apache-2.0` |
| `pathdiff` | 0.2.3 | `MIT/Apache-2.0` |
| `pdf-extract` | 0.10.0 | `MIT` |
| `pdfium-render` | 0.8.37 | `MIT OR Apache-2.0` |
| `pem` | 4.0.0 | `MIT` |
| `pem-rfc7468` | 0.7.0 | `Apache-2.0 OR MIT` |
| `pem-rfc7468` | 1.0.0 | `Apache-2.0 OR MIT` |
| `percent-encoding` | 2.3.2 | `MIT OR Apache-2.0` |
| `phf` | 0.10.1 | `MIT` |
| `phf` | 0.11.3 | `MIT` |
| `phf` | 0.13.1 | `MIT` |
| `phf_codegen` | 0.10.0 | `MIT` |
| `phf_codegen` | 0.11.3 | `MIT` |
| `phf_codegen` | 0.13.1 | `MIT` |
| `phf_generator` | 0.10.0 | `MIT` |
| `phf_generator` | 0.11.3 | `MIT` |
| `phf_generator` | 0.13.1 | `MIT` |
| `phf_macros` | 0.11.3 | `MIT` |
| `phf_macros` | 0.13.1 | `MIT` |
| `phf_shared` | 0.10.0 | `MIT` |
| `phf_shared` | 0.11.3 | `MIT` |
| `phf_shared` | 0.13.1 | `MIT` |
| `pin-project-lite` | 0.2.17 | `Apache-2.0 OR MIT` |
| `piper` | 0.2.5 | `MIT OR Apache-2.0` |
| `piston-float` | 1.0.1 | `MIT` |
| `pkcs1` | 0.7.5 | `Apache-2.0 OR MIT` |
| `pkcs8` | 0.10.2 | `Apache-2.0 OR MIT` |
| `pkg-config` | 0.3.33 | `MIT OR Apache-2.0` |
| `plain` | 0.2.3 | `MIT/Apache-2.0` |
| `plist` | 1.8.0 | `MIT` |
| `png` | 0.18.1 | `MIT OR Apache-2.0` |
| `polkit` | 0.17.0 | `Unlicense` |
| `polkit-sys` | 0.17.1 | `0BSD OR Unlicense` |
| `polling` | 3.11.0 | `Apache-2.0 OR MIT` |
| `pom` | 1.1.0 | `MIT` |
| `portable-atomic` | 1.13.1 | `Apache-2.0 OR MIT` |
| `portable-atomic-util` | 0.2.7 | `Apache-2.0 OR MIT` |
| `portable-pty` | 0.9.0 | `MIT` |
| `postscript` | 0.14.1 | `Apache-2.0/MIT` |
| `potential_utf` | 0.1.5 | `Unicode-3.0` |
| `powerfmt` | 0.2.0 | `MIT OR Apache-2.0` |
| `ppv-lite86` | 0.2.21 | `MIT OR Apache-2.0` |
| `precomputed-hash` | 0.1.1 | `MIT` |
| `prettyplease` | 0.2.37 | `MIT OR Apache-2.0` |
| `primeorder` | 0.13.6 | `Apache-2.0 OR MIT` |
| `proc-macro-crate` | 1.3.1 | `MIT OR Apache-2.0` |
| `proc-macro-crate` | 2.0.2 | `MIT OR Apache-2.0` |
| `proc-macro-crate` | 3.5.0 | `MIT OR Apache-2.0` |
| `proc-macro-error` | 1.0.4 | `MIT OR Apache-2.0` |
| `proc-macro-error-attr` | 1.0.4 | `MIT OR Apache-2.0` |
| `proc-macro2` | 1.0.106 | `MIT OR Apache-2.0` |
| `prodash` | 28.0.0 | `MIT` |
| `pxfm` | 0.1.29 | `BSD-3-Clause OR Apache-2.0` |
| `quanta` | 0.12.6 | `MIT` |
| `quick-error` | 2.0.1 | `MIT/Apache-2.0` |
| `quick-xml` | 0.31.0 | `MIT` |
| `quick-xml` | 0.36.2 | `MIT` |
| `quick-xml` | 0.37.5 | `MIT` |
| `quick-xml` | 0.38.4 | `MIT` |
| `quinn` | 0.11.9 | `MIT OR Apache-2.0` |
| `quinn-proto` | 0.11.14 | `MIT OR Apache-2.0` |
| `quinn-udp` | 0.5.14 | `MIT OR Apache-2.0` |
| `quote` | 1.0.45 | `MIT OR Apache-2.0` |
| `r-efi` | 5.3.0 | `MIT OR Apache-2.0 OR LGPL-2.1-or-later` |
| `r-efi` | 6.0.0 | `MIT OR Apache-2.0 OR LGPL-2.1-or-later` |
| `rand` | 0.8.6 | `MIT OR Apache-2.0` |
| `rand` | 0.9.4 | `MIT OR Apache-2.0` |
| `rand_chacha` | 0.3.1 | `MIT OR Apache-2.0` |
| `rand_chacha` | 0.9.0 | `MIT OR Apache-2.0` |
| `rand_core` | 0.6.4 | `MIT OR Apache-2.0` |
| `rand_core` | 0.9.5 | `MIT OR Apache-2.0` |
| `rangemap` | 1.7.1 | `MIT/Apache-2.0` |
| `raw-cpuid` | 11.6.0 | `MIT` |
| `raw-window-handle` | 0.6.2 | `MIT OR Apache-2.0 OR Zlib` |
| `rawpointer` | 0.2.1 | `MIT/Apache-2.0` |
| `rayon` | 1.12.0 | `MIT OR Apache-2.0` |
| `rayon-core` | 1.13.0 | `MIT OR Apache-2.0` |
| `rcgen` | 0.14.10 | `MIT OR Apache-2.0` |
| `redox_syscall` | 0.5.18 | `MIT` |
| `redox_syscall` | 0.7.4 | `MIT` |
| `redox_users` | 0.4.6 | `MIT` |
| `redox_users` | 0.5.2 | `MIT` |
| `ref-cast` | 1.0.25 | `MIT OR Apache-2.0` |
| `ref-cast-impl` | 1.0.25 | `MIT OR Apache-2.0` |
| `regex` | 1.12.3 | `MIT OR Apache-2.0` |
| `regex-automata` | 0.4.14 | `MIT OR Apache-2.0` |
| `regex-syntax` | 0.8.10 | `MIT OR Apache-2.0` |
| `reqwest` | 0.12.28 | `MIT OR Apache-2.0` |
| `reqwest` | 0.13.3 | `MIT OR Apache-2.0` |
| `retry` | 2.2.0 | `MIT` |
| `rfc6979` | 0.4.0 | `Apache-2.0 OR MIT` |
| `rfd` | 0.16.0 | `MIT` |
| `ring` | 0.17.14 | `Apache-2.0 AND ISC` |
| `robius-android-env` | 0.2.0 | `MIT` |
| `robius-authentication` | 0.1.1 | `MIT` |
| `roman-numerals-rs` | 3.1.0 | `0BSD OR CC0-1.0` |
| `rsa` | 0.9.10 | `MIT OR Apache-2.0` |
| `rtrb` | 0.4.1 | `MIT OR Apache-2.0` |
| `rusqlite` | 0.32.1 | `MIT` |
| `rust-ini` | 0.21.3 | `MIT` |
| `rustc_version` | 0.4.1 | `MIT OR Apache-2.0` |
| `rustc-hash` | 2.1.2 | `Apache-2.0 OR MIT` |
| `rusticata-macros` | 4.1.0 | `MIT/Apache-2.0` |
| `rustix` | 0.38.44 | `Apache-2.0 WITH LLVM-exception OR Apache-2.0 OR MIT` |
| `rustix` | 1.1.4 | `Apache-2.0 WITH LLVM-exception OR Apache-2.0 OR MIT` |
| `rustls` | 0.23.40 | `Apache-2.0 OR ISC OR MIT` |
| `rustls-native-certs` | 0.8.3 | `Apache-2.0 OR ISC OR MIT` |
| `rustls-pki-types` | 1.14.1 | `MIT OR Apache-2.0` |
| `rustls-platform-verifier` | 0.7.0 | `MIT OR Apache-2.0` |
| `rustls-platform-verifier-android` | 0.1.1 | `MIT OR Apache-2.0` |
| `rustls-webpki` | 0.103.13 | `ISC` |
| `rustversion` | 1.0.22 | `MIT OR Apache-2.0` |
| `ryu` | 1.0.23 | `Apache-2.0 OR BSL-1.0` |
| `same-file` | 1.0.6 | `Unlicense/MIT` |
| `schannel` | 0.1.29 | `MIT` |
| `schemars` | 0.8.22 | `MIT` |
| `schemars` | 0.9.0 | `MIT` |
| `schemars` | 1.2.1 | `MIT` |
| `schemars_derive` | 0.8.22 | `MIT` |
| `scopeguard` | 1.2.0 | `MIT OR Apache-2.0` |
| `scraper` | 0.20.0 | `ISC` |
| `sec1` | 0.7.3 | `Apache-2.0 OR MIT` |
| `secret-service` | 5.1.0 | `MIT OR Apache-2.0` |
| `security-framework` | 3.7.0 | `MIT OR Apache-2.0` |
| `security-framework-sys` | 2.17.0 | `MIT OR Apache-2.0` |
| `selectors` | 0.25.0 | `MPL-2.0` |
| `selectors` | 0.38.0 | `MPL-2.0` |
| `semver` | 1.0.28 | `MIT OR Apache-2.0` |
| `serde` | 1.0.228 | `MIT OR Apache-2.0` |
| `serde_core` | 1.0.228 | `MIT OR Apache-2.0` |
| `serde_derive` | 1.0.228 | `MIT OR Apache-2.0` |
| `serde_derive_internals` | 0.29.1 | `MIT OR Apache-2.0` |
| `serde_json` | 1.0.149 | `MIT OR Apache-2.0` |
| `serde_path_to_error` | 0.1.20 | `MIT OR Apache-2.0` |
| `serde_repr` | 0.1.20 | `MIT OR Apache-2.0` |
| `serde_spanned` | 0.6.9 | `MIT OR Apache-2.0` |
| `serde_spanned` | 1.1.1 | `MIT OR Apache-2.0` |
| `serde_urlencoded` | 0.7.1 | `MIT/Apache-2.0` |
| `serde_with` | 3.19.0 | `MIT OR Apache-2.0` |
| `serde_with_macros` | 3.19.0 | `MIT OR Apache-2.0` |
| `serde_yaml` | 0.9.34+deprecated | `MIT OR Apache-2.0` |
| `serde-untagged` | 0.1.9 | `MIT OR Apache-2.0` |
| `serial2` | 0.2.36 | `BSD-2-Clause OR Apache-2.0` |
| `serialize-to-javascript` | 0.1.2 | `MIT OR Apache-2.0` |
| `serialize-to-javascript-impl` | 0.1.2 | `MIT OR Apache-2.0` |
| `servo_arc` | 0.3.0 | `MIT/Apache-2.0` |
| `servo_arc` | 0.4.3 | `MIT OR Apache-2.0` |
| `sha1_smol` | 1.0.1 | `BSD-3-Clause` |
| `sha2` | 0.10.9 | `MIT OR Apache-2.0` |
| `sharded-slab` | 0.1.7 | `MIT` |
| `shared_child` | 1.1.1 | `MIT` |
| `shared_library` | 0.1.9 | `Apache-2.0/MIT` |
| `shell-words` | 1.1.1 | `MIT/Apache-2.0` |
| `shlex` | 1.3.0 | `MIT OR Apache-2.0` |
| `sigchld` | 0.2.4 | `MIT` |
| `signal-hook` | 0.3.18 | `Apache-2.0/MIT` |
| `signal-hook-registry` | 1.4.8 | `MIT OR Apache-2.0` |
| `signature` | 2.2.0 | `Apache-2.0 OR MIT` |
| `simd_cesu8` | 1.1.1 | `Apache-2.0 OR MIT` |
| `simd-adler32` | 0.3.9 | `MIT` |
| `simdutf8` | 0.1.5 | `MIT OR Apache-2.0` |
| `siphasher` | 0.3.11 | `MIT/Apache-2.0` |
| `siphasher` | 1.0.3 | `MIT/Apache-2.0` |
| `slab` | 0.4.12 | `MIT` |
| `smallvec` | 1.15.1 | `MIT OR Apache-2.0` |
| `smappservice-rs` | 0.1.3 | `MIT` |
| `socket2` | 0.6.3 | `MIT OR Apache-2.0` |
| `socks` | 0.3.4 | `MIT/Apache-2.0` |
| `softbuffer` | 0.4.8 | `MIT OR Apache-2.0` |
| `sonora` | 0.3.0 | `BSD-3-Clause` |
| `sonora-aec3` | 0.3.0 | `BSD-3-Clause` |
| `sonora-agc2` | 0.3.0 | `BSD-3-Clause` |
| `sonora-common-audio` | 0.3.0 | `BSD-3-Clause` |
| `sonora-fft` | 0.3.0 | `BSD-3-Clause` |
| `sonora-ns` | 0.3.0 | `BSD-3-Clause` |
| `sonora-simd` | 0.3.0 | `BSD-3-Clause` |
| `soup3` | 0.5.0 | `MIT` |
| `soup3-sys` | 0.5.0 | `MIT` |
| `specta` | 2.0.0-rc.25 | `MIT` |
| `specta-macros` | 2.0.0-rc.25 | `MIT` |
| `specta-serde` | 0.0.12 | `MIT` |
| `specta-typescript` | 0.0.12 | `MIT` |
| `specta-util` | 0.0.12 | `MIT` |
| `spin` | 0.9.8 | `MIT` |
| `spinning_top` | 0.3.0 | `MIT/Apache-2.0` |
| `spki` | 0.7.3 | `Apache-2.0 OR MIT` |
| `ssh-cipher` | 0.2.0 | `Apache-2.0 OR MIT` |
| `ssh-encoding` | 0.2.0 | `Apache-2.0 OR MIT` |
| `ssh-key` | 0.6.7 | `Apache-2.0 OR MIT` |
| `stable_deref_trait` | 1.2.1 | `MIT OR Apache-2.0` |
| `starship-battery` | 0.10.3 | `ISC` |
| `static_assertions` | 1.1.0 | `MIT OR Apache-2.0` |
| `static_vcruntime` | 3.0.0 | `MIT OR Apache-2.0 OR Zlib` |
| `string_cache` | 0.8.9 | `MIT OR Apache-2.0` |
| `string_cache` | 0.9.0 | `MIT OR Apache-2.0` |
| `string_cache_codegen` | 0.5.4 | `MIT OR Apache-2.0` |
| `string_cache_codegen` | 0.6.1 | `MIT OR Apache-2.0` |
| `stringprep` | 0.1.5 | `MIT/Apache-2.0` |
| `strsim` | 0.11.1 | `MIT` |
| `strum` | 0.26.3 | `MIT` |
| `strum` | 0.27.2 | `MIT` |
| `strum_macros` | 0.26.4 | `MIT` |
| `strum_macros` | 0.27.2 | `MIT` |
| `subtle` | 2.6.1 | `BSD-3-Clause` |
| `swift-rs` | 1.0.9 | `MIT OR Apache-2.0` |
| `symlink` | 0.1.0 | `MIT/Apache-2.0` |
| `syn` | 1.0.109 | `MIT OR Apache-2.0` |
| `syn` | 2.0.117 | `MIT OR Apache-2.0` |
| `syn` | 3.0.10 | `MIT OR Apache-2.0` |
| `sync_wrapper` | 1.0.2 | `Apache-2.0` |
| `synstructure` | 0.13.2 | `MIT` |
| `synstructure` | 0.14.0 | `MIT` |
| `sysinfo` | 0.32.1 | `MIT` |
| `system-configuration` | 0.7.0 | `MIT OR Apache-2.0` |
| `system-configuration-sys` | 0.6.0 | `MIT OR Apache-2.0` |
| `system-deps` | 6.2.2 | `MIT OR Apache-2.0` |
| `tao` | 0.37.2 | `Apache-2.0` |
| `tao-macros` | 0.1.4 | `MIT OR Apache-2.0` |
| `tar` | 0.4.45 | `MIT OR Apache-2.0` |
| `target-lexicon` | 0.12.16 | `Apache-2.0 WITH LLVM-exception` |
| `task-local` | 0.1.1 | `MIT OR Apache-2.0` |
| `tauri` | 2.12.5 | `Apache-2.0 OR MIT` |
| `tauri-build` | 2.7.4 | `Apache-2.0 OR MIT` |
| `tauri-codegen` | 2.7.4 | `Apache-2.0 OR MIT` |
| `tauri-macros` | 2.7.4 | `Apache-2.0 OR MIT` |
| `tauri-plugin` | 2.7.2 | `Apache-2.0 OR MIT` |
| `tauri-plugin-autostart` | 2.7.0 | `Apache-2.0 OR MIT` |
| `tauri-plugin-biometric` | 2.3.2 | `Apache-2.0 OR MIT` |
| `tauri-plugin-deep-link` | 2.4.9 | `Apache-2.0 OR MIT` |
| `tauri-plugin-dialog` | 2.7.1 | `Apache-2.0 OR MIT` |
| `tauri-plugin-fs` | 2.5.1 | `Apache-2.0 OR MIT` |
| `tauri-plugin-haptics` | 2.3.2 | `Apache-2.0 OR MIT` |
| `tauri-plugin-notification` | 2.3.3 | `Apache-2.0 OR MIT` |
| `tauri-plugin-opener` | 2.5.4 | `Apache-2.0 OR MIT` |
| `tauri-plugin-shell` | 2.3.5 | `Apache-2.0 OR MIT` |
| `tauri-plugin-single-instance` | 2.4.2 | `Apache-2.0 OR MIT` |
| `tauri-plugin-store` | 2.4.3 | `Apache-2.0 OR MIT` |
| `tauri-plugin-updater` | 2.10.1 | `Apache-2.0 OR MIT` |
| `tauri-plugin-window-state` | 2.4.1 | `Apache-2.0 OR MIT` |
| `tauri-runtime` | 2.12.2 | `Apache-2.0 OR MIT` |
| `tauri-runtime-wry` | 2.12.3 | `Apache-2.0 OR MIT` |
| `tauri-specta` | 2.0.0-rc.25 | `MIT` |
| `tauri-specta-macros` | 2.0.0-rc.25 | `MIT` |
| `tauri-utils` | 2.10.2 | `Apache-2.0 OR MIT` |
| `tauri-winres` | 0.3.6 | `MIT` |
| `tauri-winrt-notification` | 0.7.2 | `MIT OR Apache-2.0` |
| `tempfile` | 3.27.0 | `MIT OR Apache-2.0` |
| `tendril` | 0.4.3 | `MIT/Apache-2.0` |
| `tendril` | 0.5.0 | `MIT OR Apache-2.0` |
| `thiserror` | 1.0.69 | `MIT OR Apache-2.0` |
| `thiserror` | 2.0.18 | `MIT OR Apache-2.0` |
| `thiserror-impl` | 1.0.69 | `MIT OR Apache-2.0` |
| `thiserror-impl` | 2.0.18 | `MIT OR Apache-2.0` |
| `thread_local` | 1.1.9 | `MIT OR Apache-2.0` |
| `tiff` | 0.11.3 | `MIT` |
| `time` | 0.3.47 | `MIT OR Apache-2.0` |
| `time-core` | 0.1.8 | `MIT OR Apache-2.0` |
| `time-macros` | 0.2.27 | `MIT OR Apache-2.0` |
| `tiny-keccak` | 2.0.2 | `CC0-1.0` |
| `tinystr` | 0.8.5 | `Unicode-3.0` |
| `tinyvec` | 1.11.0 | `Zlib OR Apache-2.0 OR MIT` |
| `tinyvec_macros` | 0.1.1 | `MIT OR Apache-2.0 OR Zlib` |
| `tokio` | 1.52.1 | `MIT` |
| `tokio-macros` | 2.7.0 | `MIT` |
| `tokio-rusqlite` | 0.6.0 | `MIT` |
| `tokio-rustls` | 0.26.4 | `MIT OR Apache-2.0` |
| `tokio-util` | 0.7.18 | `MIT` |
| `toml` | 0.8.2 | `MIT OR Apache-2.0` |
| `toml` | 1.1.2+spec-1.1.0 | `MIT OR Apache-2.0` |
| `toml_datetime` | 0.6.3 | `MIT OR Apache-2.0` |
| `toml_datetime` | 1.1.1+spec-1.1.0 | `MIT OR Apache-2.0` |
| `toml_edit` | 0.19.15 | `MIT OR Apache-2.0` |
| `toml_edit` | 0.20.2 | `MIT OR Apache-2.0` |
| `toml_edit` | 0.25.11+spec-1.1.0 | `MIT OR Apache-2.0` |
| `toml_parser` | 1.1.2+spec-1.1.0 | `MIT OR Apache-2.0` |
| `toml_writer` | 1.1.1+spec-1.1.0 | `MIT OR Apache-2.0` |
| `tower` | 0.5.3 | `MIT` |
| `tower-http` | 0.5.2 | `MIT` |
| `tower-http` | 0.6.8 | `MIT` |
| `tower-layer` | 0.3.3 | `MIT` |
| `tower-service` | 0.3.3 | `MIT` |
| `tracing` | 0.1.44 | `MIT` |
| `tracing-appender` | 0.2.5 | `MIT` |
| `tracing-attributes` | 0.1.31 | `MIT` |
| `tracing-core` | 0.1.36 | `MIT` |
| `tracing-log` | 0.2.0 | `MIT` |
| `tracing-subscriber` | 0.3.23 | `MIT` |
| `trash` | 5.2.6 | `MIT` |
| `tray-icon` | 0.25.1 | `MIT OR Apache-2.0` |
| `try-lock` | 0.2.5 | `MIT` |
| `ttf-parser` | 0.25.1 | `MIT OR Apache-2.0` |
| `type1-encoding-parser` | 0.1.1 | `MIT` |
| `typeid` | 1.0.3 | `MIT OR Apache-2.0` |
| `typenum` | 1.20.0 | `MIT OR Apache-2.0` |
| `uds_windows` | 1.2.1 | `MIT` |
| `unic-langid` | 0.9.6 | `MIT OR Apache-2.0` |
| `unic-langid-impl` | 0.9.6 | `MIT OR Apache-2.0` |
| `unicase` | 2.9.0 | `MIT OR Apache-2.0` |
| `unicode-bidi` | 0.3.18 | `MIT OR Apache-2.0` |
| `unicode-bom` | 2.0.3 | `Apache-2.0` |
| `unicode-ident` | 1.0.24 | `(MIT OR Apache-2.0) AND Unicode-3.0` |
| `unicode-normalization` | 0.1.25 | `MIT OR Apache-2.0` |
| `unicode-properties` | 0.1.4 | `MIT/Apache-2.0` |
| `unicode-segmentation` | 1.13.2 | `MIT OR Apache-2.0` |
| `unicode-width` | 0.2.2 | `MIT OR Apache-2.0` |
| `unicode-xid` | 0.2.6 | `MIT OR Apache-2.0` |
| `unsafe-libyaml` | 0.2.11 | `MIT` |
| `unscanny` | 0.1.0 | `MIT OR Apache-2.0` |
| `untrusted` | 0.9.0 | `ISC` |
| `uom` | 0.37.0 | `Apache-2.0 OR MIT` |
| `ureq` | 3.3.0 | `MIT OR Apache-2.0` |
| `ureq-proto` | 0.6.0 | `MIT OR Apache-2.0` |
| `url` | 2.5.8 | `MIT OR Apache-2.0` |
| `urlencoding` | 2.1.3 | `MIT` |
| `urlpattern` | 0.6.0 | `MIT` |
| `utf_types` | 1.0.0 | `Apache-2.0 OR MIT` |
| `utf-8` | 0.7.6 | `MIT OR Apache-2.0` |
| `utf16_iter` | 1.1.0 | `Apache-2.0 OR MIT` |
| `utf16string` | 0.2.0 | `MIT OR Apache-2.0` |
| `utf8_iter` | 1.0.4 | `Apache-2.0 OR MIT` |
| `utf8-zero` | 0.8.1 | `MIT OR Apache-2.0` |
| `uuid` | 1.23.1 | `Apache-2.0 OR MIT` |
| `valuable` | 0.1.1 | `MIT` |
| `vcpkg` | 0.2.15 | `MIT/Apache-2.0` |
| `vecmath` | 1.0.0 | `MIT` |
| `version_check` | 0.9.5 | `MIT/Apache-2.0` |
| `version-compare` | 0.2.1 | `MIT` |
| `vswhom` | 0.1.0 | `MIT` |
| `vswhom-sys` | 0.1.3 | `MIT` |
| `waken_snowball` | 0.1.0 | `BSD-3-Clause` |
| `walkdir` | 2.5.0 | `Unlicense/MIT` |
| `want` | 0.3.1 | `MIT` |
| `wasi` | 0.11.1+wasi-snapshot-preview1 | `Apache-2.0 WITH LLVM-exception OR Apache-2.0 OR MIT` |
| `wasip2` | 1.0.3+wasi-0.2.9 | `Apache-2.0 WITH LLVM-exception OR Apache-2.0 OR MIT` |
| `wasip3` | 0.4.0+wasi-0.3.0-rc-2026-01-06 | `Apache-2.0 WITH LLVM-exception OR Apache-2.0 OR MIT` |
| `wasm-bindgen` | 0.2.120 | `MIT OR Apache-2.0` |
| `wasm-bindgen-futures` | 0.4.70 | `MIT OR Apache-2.0` |
| `wasm-bindgen-macro` | 0.2.120 | `MIT OR Apache-2.0` |
| `wasm-bindgen-macro-support` | 0.2.120 | `MIT OR Apache-2.0` |
| `wasm-bindgen-shared` | 0.2.120 | `MIT OR Apache-2.0` |
| `wasm-encoder` | 0.244.0 | `Apache-2.0 WITH LLVM-exception OR Apache-2.0 OR MIT` |
| `wasm-metadata` | 0.244.0 | `Apache-2.0 WITH LLVM-exception OR Apache-2.0 OR MIT` |
| `wasm-streams` | 0.4.2 | `MIT OR Apache-2.0` |
| `wasm-streams` | 0.5.0 | `MIT OR Apache-2.0` |
| `wasmparser` | 0.244.0 | `Apache-2.0 WITH LLVM-exception OR Apache-2.0 OR MIT` |
| `web_atoms` | 0.2.4 | `MIT OR Apache-2.0` |
| `web-sys` | 0.3.97 | `MIT OR Apache-2.0` |
| `web-time` | 1.1.0 | `MIT OR Apache-2.0` |
| `webkit2gtk` | 2.0.2 | `MIT` |
| `webkit2gtk-sys` | 2.0.2 | `MIT` |
| `webpki-root-certs` | 1.0.7 | `CDLA-Permissive-2.0` |
| `webpki-roots` | 1.0.7 | `CDLA-Permissive-2.0` |
| `webview2-com` | 0.39.1 | `MIT` |
| `webview2-com-macros` | 0.8.1 | `MIT` |
| `webview2-com-sys` | 0.39.1 | `MIT` |
| `weezl` | 0.1.12 | `MIT OR Apache-2.0` |
| `whisper-rs` | 0.16.0 | `Unlicense` |
| `whisper-rs-sys` | 0.15.0 | `Unlicense` |
| `winapi` | 0.3.9 | `MIT/Apache-2.0` |
| `winapi-i686-pc-windows-gnu` | 0.4.0 | `MIT/Apache-2.0` |
| `winapi-util` | 0.1.11 | `Unlicense OR MIT` |
| `winapi-x86_64-pc-windows-gnu` | 0.4.0 | `MIT/Apache-2.0` |
| `window-vibrancy` | 0.8.1 | `Apache-2.0 OR MIT` |
| `windows` | 0.54.0 | `MIT OR Apache-2.0` |
| `windows` | 0.56.0 | `MIT OR Apache-2.0` |
| `windows` | 0.61.3 | `MIT OR Apache-2.0` |
| `windows` | 0.62.2 | `MIT OR Apache-2.0` |
| `windows_aarch64_gnullvm` | 0.42.2 | `MIT OR Apache-2.0` |
| `windows_aarch64_gnullvm` | 0.48.5 | `MIT OR Apache-2.0` |
| `windows_aarch64_gnullvm` | 0.52.6 | `MIT OR Apache-2.0` |
| `windows_aarch64_gnullvm` | 0.53.1 | `MIT OR Apache-2.0` |
| `windows_aarch64_msvc` | 0.42.2 | `MIT OR Apache-2.0` |
| `windows_aarch64_msvc` | 0.48.5 | `MIT OR Apache-2.0` |
| `windows_aarch64_msvc` | 0.52.6 | `MIT OR Apache-2.0` |
| `windows_aarch64_msvc` | 0.53.1 | `MIT OR Apache-2.0` |
| `windows_i686_gnu` | 0.42.2 | `MIT OR Apache-2.0` |
| `windows_i686_gnu` | 0.48.5 | `MIT OR Apache-2.0` |
| `windows_i686_gnu` | 0.52.6 | `MIT OR Apache-2.0` |
| `windows_i686_gnu` | 0.53.1 | `MIT OR Apache-2.0` |
| `windows_i686_gnullvm` | 0.52.6 | `MIT OR Apache-2.0` |
| `windows_i686_gnullvm` | 0.53.1 | `MIT OR Apache-2.0` |
| `windows_i686_msvc` | 0.42.2 | `MIT OR Apache-2.0` |
| `windows_i686_msvc` | 0.48.5 | `MIT OR Apache-2.0` |
| `windows_i686_msvc` | 0.52.6 | `MIT OR Apache-2.0` |
| `windows_i686_msvc` | 0.53.1 | `MIT OR Apache-2.0` |
| `windows_x86_64_gnu` | 0.42.2 | `MIT OR Apache-2.0` |
| `windows_x86_64_gnu` | 0.48.5 | `MIT OR Apache-2.0` |
| `windows_x86_64_gnu` | 0.52.6 | `MIT OR Apache-2.0` |
| `windows_x86_64_gnu` | 0.53.1 | `MIT OR Apache-2.0` |
| `windows_x86_64_gnullvm` | 0.42.2 | `MIT OR Apache-2.0` |
| `windows_x86_64_gnullvm` | 0.48.5 | `MIT OR Apache-2.0` |
| `windows_x86_64_gnullvm` | 0.52.6 | `MIT OR Apache-2.0` |
| `windows_x86_64_gnullvm` | 0.53.1 | `MIT OR Apache-2.0` |
| `windows_x86_64_msvc` | 0.42.2 | `MIT OR Apache-2.0` |
| `windows_x86_64_msvc` | 0.48.5 | `MIT OR Apache-2.0` |
| `windows_x86_64_msvc` | 0.52.6 | `MIT OR Apache-2.0` |
| `windows_x86_64_msvc` | 0.53.1 | `MIT OR Apache-2.0` |
| `windows-collections` | 0.2.0 | `MIT OR Apache-2.0` |
| `windows-collections` | 0.3.2 | `MIT OR Apache-2.0` |
| `windows-core` | 0.54.0 | `MIT OR Apache-2.0` |
| `windows-core` | 0.56.0 | `MIT OR Apache-2.0` |
| `windows-core` | 0.61.2 | `MIT OR Apache-2.0` |
| `windows-core` | 0.62.2 | `MIT OR Apache-2.0` |
| `windows-future` | 0.2.1 | `MIT OR Apache-2.0` |
| `windows-future` | 0.3.2 | `MIT OR Apache-2.0` |
| `windows-implement` | 0.56.0 | `MIT OR Apache-2.0` |
| `windows-implement` | 0.60.2 | `MIT OR Apache-2.0` |
| `windows-interface` | 0.56.0 | `MIT OR Apache-2.0` |
| `windows-interface` | 0.59.3 | `MIT OR Apache-2.0` |
| `windows-link` | 0.1.3 | `MIT OR Apache-2.0` |
| `windows-link` | 0.2.1 | `MIT OR Apache-2.0` |
| `windows-native-keyring-store` | 1.1.0 | `MIT OR Apache-2.0` |
| `windows-numerics` | 0.2.0 | `MIT OR Apache-2.0` |
| `windows-numerics` | 0.3.1 | `MIT OR Apache-2.0` |
| `windows-registry` | 0.5.3 | `MIT OR Apache-2.0` |
| `windows-registry` | 0.6.1 | `MIT OR Apache-2.0` |
| `windows-result` | 0.1.2 | `MIT OR Apache-2.0` |
| `windows-result` | 0.3.4 | `MIT OR Apache-2.0` |
| `windows-result` | 0.4.1 | `MIT OR Apache-2.0` |
| `windows-strings` | 0.4.2 | `MIT OR Apache-2.0` |
| `windows-strings` | 0.5.1 | `MIT OR Apache-2.0` |
| `windows-sys` | 0.45.0 | `MIT OR Apache-2.0` |
| `windows-sys` | 0.48.0 | `MIT OR Apache-2.0` |
| `windows-sys` | 0.52.0 | `MIT OR Apache-2.0` |
| `windows-sys` | 0.59.0 | `MIT OR Apache-2.0` |
| `windows-sys` | 0.60.2 | `MIT OR Apache-2.0` |
| `windows-sys` | 0.61.2 | `MIT OR Apache-2.0` |
| `windows-targets` | 0.42.2 | `MIT OR Apache-2.0` |
| `windows-targets` | 0.48.5 | `MIT OR Apache-2.0` |
| `windows-targets` | 0.52.6 | `MIT OR Apache-2.0` |
| `windows-targets` | 0.53.5 | `MIT OR Apache-2.0` |
| `windows-threading` | 0.1.0 | `MIT OR Apache-2.0` |
| `windows-threading` | 0.2.1 | `MIT OR Apache-2.0` |
| `windows-version` | 0.1.7 | `MIT OR Apache-2.0` |
| `winnow` | 0.5.40 | `MIT` |
| `winnow` | 0.6.26 | `MIT` |
| `winnow` | 1.0.2 | `MIT` |
| `winreg` | 0.10.1 | `MIT` |
| `winreg` | 0.55.0 | `MIT` |
| `wit-bindgen` | 0.51.0 | `Apache-2.0 WITH LLVM-exception OR Apache-2.0 OR MIT` |
| `wit-bindgen` | 0.57.1 | `Apache-2.0 WITH LLVM-exception OR Apache-2.0 OR MIT` |
| `wit-bindgen-core` | 0.51.0 | `Apache-2.0 WITH LLVM-exception OR Apache-2.0 OR MIT` |
| `wit-bindgen-rust` | 0.51.0 | `Apache-2.0 WITH LLVM-exception OR Apache-2.0 OR MIT` |
| `wit-bindgen-rust-macro` | 0.51.0 | `Apache-2.0 WITH LLVM-exception OR Apache-2.0 OR MIT` |
| `wit-component` | 0.244.0 | `Apache-2.0 WITH LLVM-exception OR Apache-2.0 OR MIT` |
| `wit-parser` | 0.244.0 | `Apache-2.0 WITH LLVM-exception OR Apache-2.0 OR MIT` |
| `write16` | 1.0.0 | `Apache-2.0 OR MIT` |
| `writeable` | 0.6.4 | `Unicode-3.0` |
| `wry` | 0.57.1 | `Apache-2.0 OR MIT` |
| `x11` | 2.21.0 | `MIT` |
| `x11-dl` | 2.21.0 | `MIT` |
| `x11rb` | 0.13.2 | `MIT OR Apache-2.0` |
| `x11rb-protocol` | 0.13.2 | `MIT OR Apache-2.0` |
| `x509-parser` | 0.18.1 | `MIT OR Apache-2.0` |
| `xattr` | 1.6.1 | `MIT OR Apache-2.0` |
| `yasna` | 0.6.0 | `MIT OR Apache-2.0` |
| `yoke` | 0.8.4 | `Unicode-3.0` |
| `yoke-derive` | 0.8.4 | `Unicode-3.0` |
| `zbus` | 5.15.0 | `MIT` |
| `zbus_macros` | 5.15.0 | `MIT` |
| `zbus_names` | 4.3.2 | `MIT` |
| `zbus-secret-service-keyring-store` | 1.0.0 | `MIT OR Apache-2.0` |
| `zerocopy` | 0.8.48 | `BSD-2-Clause OR Apache-2.0 OR MIT` |
| `zerocopy-derive` | 0.8.48 | `BSD-2-Clause OR Apache-2.0 OR MIT` |
| `zerofrom` | 0.1.7 | `Unicode-3.0` |
| `zerofrom-derive` | 0.1.7 | `Unicode-3.0` |
| `zeroize` | 1.8.2 | `Apache-2.0 OR MIT` |
| `zerotrie` | 0.2.5 | `Unicode-3.0` |
| `zerovec` | 0.11.9 | `Unicode-3.0` |
| `zerovec-derive` | 0.11.7 | `Unicode-3.0` |
| `zip` | 2.4.2 | `MIT` |
| `zip` | 4.6.1 | `MIT` |
| `zmij` | 1.0.21 | `MIT` |
| `zopfli` | 0.8.3 | `Apache-2.0` |
| `zune-core` | 0.5.1 | `MIT OR Apache-2.0 OR Zlib` |
| `zune-jpeg` | 0.5.15 | `MIT OR Apache-2.0 OR Zlib` |
| `zvariant` | 5.11.0 | `MIT` |
| `zvariant_derive` | 5.11.0 | `MIT` |
| `zvariant_utils` | 3.3.1 | `MIT` |

</details>
