---
title: "Notes render HTML as GitHub does, through its allowlist"
description: "The note preview, embeds and exports parse a note's HTML with rehype-raw and keep only GitHub's allowlist through rehype-sanitize. AI replies and OpenReview posts still show HTML as text."
sidebar:
  label: "0059 Notes render HTML as GitHub does, through its allowlist"
decision:
  number: "0059"
  status: "accepted"
  date: "2026-12-01"
---

## Context

The markdown pipeline turned every piece of literal HTML into text. That kept the renderer, which has full authority over files, the terminal and the keychain, out of reach of markup in a note. But Markdown written for GitHub leans on HTML, such as a README's centered logo and badges, `<details>` sections, `<kbd>`, `<sub>` and `<br>` in table cells. Notes, Obsidian vaults and cloned repositories brought that markup in, and the preview showed tags where GitHub shows the layout. Notion's toggle blocks arrive the same way.

## Decision

- **Note surfaces parse HTML, then sanitize it.** The `note` and `preview` variants in [`markdownProcessor.ts`](source:src/lib/markdownProcessor.ts) run rehype-raw and then rehype-sanitize with its default schema, which is GitHub's allowlist. There's no script, style, event handler, iframe or form, and URLs keep to `http`, `https` and the mail and chat protocols, as for Markdown links. The schema adds only the classes the Markdown itself puts on math before KaTeX runs.
- **Sanitizing comes first.** Source positions, heading ids, KaTeX and highlight.js run after the sanitizer, so what they add isn't stripped, and the sanitizer never has to allow it.
- **Ids from the note are prefixed.** As on GitHub, an `id` or `name` written in the note becomes `user-content-…`, so `<a name="querySelector">` can't shadow `document.querySelector`. A link to `#setup` is pointed at `#user-content-setup` when that's the only match. Footnote ids leave remark-rehype unprefixed, so they're prefixed once.
- **Only notes.** The preview pane, note embeds, callouts, print, Zotero notes and shared web links use it. AI replies, OpenReview posts and the change view of an edit keep the `default` and `diff` variants, which still show HTML as text.

## Alternatives considered

- **Keep HTML as text.** Safe, but Markdown from GitHub stays unreadable in the preview.
- **Sanitize with DOMPurify after rendering.** It needs a DOM, so it can't run in the markdown worker, and it would sanitize KaTeX's and highlight.js's output along with the note's.
- **Allow `style`.** GitHub doesn't, and CSS from a note could restyle or cover the app around the preview.
- **Render HTML in AI replies too.** A reply can carry text from a paper or web page the model read. Sanitized HTML can't run script, but replies have no use for it that Markdown doesn't already cover.

## Consequences

- HTML comments in a note no longer show in the preview, as on GitHub.
- An element GitHub doesn't allow, such as `<iframe>` or a custom tag, disappears and leaves its text.
- An id written in the note has to be linked by its own name or by `#user-content-…`. CSS can't select it by the name the note gave it.
- rehype-raw brings parse5 into the main bundle and the markdown worker.
- The rich-text editor still shows a top-level HTML block as its source, because an element like `<details>` is split across several blocks there.

## Evidence

[`markdownProcessor.ts`](source:src/lib/markdownProcessor.ts), [`markdownProcessor.test.ts`](source:src/lib/markdownProcessor.test.ts), [`exportNotes.ts`](source:src/lib/exportNotes.ts), [`markdown.tsx`](source:src/lib/markdown.tsx).
