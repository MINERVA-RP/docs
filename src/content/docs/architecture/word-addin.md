---
title: "Word add-in"
description: "How the Microsoft Word add-in reaches the app over loopback, pairs, formats citations with the core crate's citations module, and stores citations inside the document."
---

The Word add-in lets someone cite papers from their Minerva library in Microsoft Word, keep the citations in a CSL style and build the bibliography. It's an Office.js web page served from the website, running inside Word on the Mac, Windows and the web, and it talks to the desktop app on the same computer through a small HTTP API. The app does the searching and the formatting. The document holds everything needed to format it again.

```mermaid
flowchart LR
  Site["aboutminerva.com/word<br/>task pane, commands"] -- loads into --> Word["Word<br/>WKWebView, WebView2, browser"]
  Word -- "HTTPS :53119 (Mac)<br/>HTTP :53117 (Windows, web)" --> API["/word/v1<br/>commands/word_addin"]
  API -- "pair-request event" --> UI["Pairing dialog<br/>in Minerva"]
  API --> DB[(index.db search)]
  API --> Cit["core citations<br/>hayagriva + CSL styles"]
  Cit --> Side[(metadata.yaml,<br/>crossref.json, openalex.json)]
```

## Transport

The task pane is an HTTPS page, so where it can call the app depends on the web engine Word uses:

- **Word on the Mac** shows add-ins in WKWebView, and WebKit blocks an HTTPS page's request to plain `http://127.0.0.1` or `http://localhost` as mixed content before it leaves the page. So the app also serves the API over TLS on `127.0.0.1`, on the first free port from 53119 to 53123, with a certificate it makes on the computer (below).
- **Word on Windows** uses WebView2, and **Word on the web** runs in the browser. Chromium allows an HTTPS page to reach `http://127.0.0.1`, so the same routes are served under `/word/v1` on the import bridge's port, 53117. Chromium's Local Network Access asks the person's permission first, and for Word on the web Office has to delegate that permission to the add-in's frame.

The add-in tries the HTTPS ports in order, then the HTTP one, and remembers what worked. When none answers, it tells the person what to check (Minerva running, the add-in set up in Settings, the certificate trusted, or the browser's local network permission).

### The certificate

**Add to Word** in Settings (Mac only) makes an ECDSA P-256 key and a self-signed leaf certificate for `localhost` and `127.0.0.1`. It isn't a certificate authority, so trusting it vouches for nothing else. It's valid for 820 days, inside Apple's 825-day limit for TLS server certificates, and the app makes a new one when less than 30 days are left. The files are `localhost.pem`, `localhost-key.pem` and `localhost.json` in `word-addin/` beside the app's `settings.json`, with owner-only permissions.

The app then asks macOS to trust it, with `security add-trusted-cert -r trustRoot -p ssl` into the login keychain, and macOS asks for the account password. Settings checks the trust with `security verify-cert -p ssl -n localhost`. A renewed certificate needs trusting again, which Settings offers. **Remove from Word** takes back the trust, deletes the certificate from the keychain and deletes the files.

Windows and Linux don't use the certificate, so nothing touches their certificate stores.

## Routes

Every route is under `/word/v1`. The loopback Host check from the import bridge applies to both listeners, against DNS rebinding.

| Route | Auth | Does |
| --- | --- | --- |
| `GET /status` | None | App version, whether the add-in is set up, whether a library is open, whether the sent token is valid |
| `POST /pair` | None | Ask the person to allow this Word. Waits up to 110 seconds and returns a token on **Allow** |
| `GET /search?q=&limit=` | Bearer | The library's full-text search, the one behind the app's search box. Each hit has its id, title, authors, year, venue and CSL-JSON item. An empty query lists the papers imported last |
| `GET /styles` | Bearer | The bundled styles and the CSL locales |
| `POST /render` | Bearer | Format a document's citation clusters and bibliography |
| `POST /items` | Bearer | CSL-JSON items for a list of ids |
| `POST /open` | Bearer | Open a paper in Minerva and bring it forward |

Until the person sets the add-in up, only `status` answers, and on the Mac nothing listens on the HTTPS ports.

**CORS** goes only to `https://aboutminerva.com`, and to `https://localhost:3000`, the add-in's dev server, in debug builds. A request carrying any other `Origin` is refused with 403. Preflights answer with the allowed methods and headers and `Access-Control-Allow-Private-Network: true`. Chromium no longer asks for that header, but it does no harm. The import bridge's own routes still send no CORS headers.

**Pairing.** The add-in makes a six-character code and shows it, then sends it with a label such as "Word on Mac". The app emits `word-addin:pair-request`, brings the window forward, and the renderer shows a dialog with the code, **Allow** and **Don't allow**. One request can wait at a time, and no more than five can start in ten minutes. If the add-in stops waiting, the dialog closes. While the app lock is up, the dialog waits behind it.

**Tokens.** Allowing mints 256 random bits. The add-in keeps the token in its `localStorage`. The app keeps the SHA-256 of each token in `settings.json` under `wordAddin.connections`, with a label and creation date, and compares in constant time. Settings lists the connections with **Disconnect**. When each one last called is kept in memory only, because writing `settings.json` on every request would race the app's other writers of that file.

**Rendering.** `POST /render` takes the style (`{"id": "apa"}` or `{"xml": "<style …>"}`), an optional locale, every citation cluster in document order, and the CSL-JSON snapshots stored in the document. For each cited id the library has, the app builds a fresh item from the paper's sidecars, which wins over the snapshot. Ids the library doesn't have (a co-author's citations) render from their snapshots. The answer has each cluster's formatted HTML and text, the bibliography, warnings, the fresh items so the add-in can update its snapshots, and the ids that weren't in the library.

## Formatting

The core crate's [`citations`](source:src-tauri/core/src/citations/mod.rs) module does the formatting, and the document export uses the same module. Its public API:

- `styles()` lists the bundled styles, and `style_xml(id)` returns one's CSL file.
- `csl_item_for_paper(folder, id)` builds a paper's CSL-JSON item from `metadata.yaml`, filled in from `crossref.json` and `openalex.json`. Its field choices match the BibTeX and Zotero exports in [`citationExport.ts`](source:src/lib/citationExport.ts). An arXiv preprint is an `article` with `publisher` set to `arXiv` and `number` set to `arXiv:<id>`.
- `render(style, locale, clusters, items)` formats every cluster at once, so numeric styles number by first appearance, author-date styles add "2017a" and "2017b", and note styles shorten repeats.

[hayagriva](https://github.com/typst/hayagriva) does the CSL processing. The module adds what hayagriva lacks per cited item (a prefix, a suffix, leaving the author out) by editing the formatted tree, which tags each item's output. It also cleans every item first, since hayagriva panics on a date range and refuses a whole item over one oddly shaped field. It writes the result as HTML limited to `<i>`, `<b>`, `<sup>`, `<sub>`, a small-caps `<span>` and `http(s)` links, with all text escaped.

The styles are official CSL files from the [CSL style repository](https://github.com/citation-style-language/styles), embedded at build time and listed with their labels in [`styles.rs`](source:src-tauri/core/src/citations/styles.rs). They and hayagriva's CSL locale files are licensed CC BY-SA 3.0. [`styles/README.md`](source:src-tauri/core/src/citations/styles/README.md) records their source commit.

## What the document holds

Every citation is a rich-text content control tagged `minerva:c:<id>`, with a short random id. Word limits a tag's length, so the citation's data lives in the document's add-in settings (`Office.context.document.settings`):

| Key | Holds |
| --- | --- |
| `minerva.document` | The style (an id, or a CSL file's text and title) and the locale |
| `minerva.citations` | For each citation id, its cited items (id, locator and label, prefix, suffix, omit author), and the text last written into it |
| `minerva.items` | A CSL-JSON snapshot of every cited work, by id |
| `minerva.bibliography` | The text last written into the bibliography |

The bibliography is one content control tagged `minerva:bibliography`.

Document settings are part of the Common API's Settings requirement set, which every Word that runs add-ins supports, on the Mac, Windows and the web, including versions before WordApi 1.4, which custom XML parts in the Word API need. They're plain JSON, saved with the document, and scoped to the add-in, so another add-in can't change them by accident. The cost is that they're tied to the add-in's id. A citation pasted into another document arrives without its data, and the add-in reports it as unknown.

**Refresh** reads every citation in document order, renders them in one request, and writes the results back. Before writing, it compares each citation's text with the text it last wrote there. A citation someone edited by hand is left as it is and listed in the task pane, with **Reset** to format it again. The bibliography gets the same check.

**Note styles** put each citation in a footnote, which needs WordApi 1.5. Where Word doesn't have it, note styles are disabled in the style picker with an explanation. A citation's note number is the position of its footnote.

**Unlink citations** removes the content controls, keeping their text, and deletes the add-in's settings from the document.

## Why it's built this way

The add-in is a hosted Office.js page rather than a COM add-in, so one build serves the Mac, Windows and the web. Pairing over the import bridge's port means the MCP server can stay off. HTTPS with a locally made certificate is the only way WebKit lets the Mac's task pane reach the app. Formatting in Rust keeps one CSL engine for the add-in and the document export. See [decision 0048](../decisions/0048-word-citations-through-a-hosted-add-in.md), and [security and privacy](security-and-privacy.md#local-servers) for the threat model.

## Where to look

- [`word-addin/`](source:word-addin/README.md) for the add-in, its manifest, build and mock mode.
- [`src-tauri/src/commands/word_addin/api.rs`](source:src-tauri/src/commands/word_addin/api.rs) for the routes, CORS and auth.
- [`src-tauri/src/commands/word_addin/state.rs`](source:src-tauri/src/commands/word_addin/state.rs) for pairing and tokens.
- [`src-tauri/src/commands/word_addin/cert.rs`](source:src-tauri/src/commands/word_addin/cert.rs) for the certificate, the TLS listener and the keychain.
- [`src-tauri/src/commands/word_addin/mod.rs`](source:src-tauri/src/commands/word_addin/mod.rs) for startup and the Settings commands.
- [`src-tauri/core/src/citations/`](source:src-tauri/core/src/citations/mod.rs) for styles, CSL-JSON items and rendering.
- [`scripts/word-addin/publish-site.mjs`](source:scripts/word-addin/publish-site.mjs) copies the built add-in to the website.
