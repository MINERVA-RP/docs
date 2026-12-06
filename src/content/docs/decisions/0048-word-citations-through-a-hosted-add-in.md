---
title: "Word citations come from a hosted Office add-in, formatted by hayagriva over HTTPS on loopback"
description: "Microsoft Word cites from the Minerva library through an Office.js add-in served from aboutminerva.com. It reaches the app over HTTPS on 127.0.0.1 with a certificate the app makes and the person trusts, pairs with a confirmation in the app, and has citations formatted in Rust by hayagriva."
sidebar:
  label: "0048 Word citations come from a hosted Office add-in, formatted by hayagriva over HTTPS on loopback"
decision:
  number: "0048"
  status: "accepted"
  date: "2026-11-19"
---

## Context

People write papers in Microsoft Word and wanted to cite from their Minerva library there, with a citation style kept consistent and a bibliography that follows the citations, the way Zotero's Word plugin works. Word runs add-ins as web pages (Office.js) in WKWebView on the Mac, WebView2 on Windows and the browser for Word on the web. The library lives on the person's computer, so the page has to reach the desktop app.

The obvious transport, `fetch("http://127.0.0.1:53117/...")` from the add-in's HTTPS page, doesn't work on the Mac. We tested WKWebView on macOS 27. WebKit blocks it as mixed content before a request leaves the page, for `127.0.0.1`, `localhost` and `ws://` alike. The same page reaches `https://127.0.0.1` once the certificate is trusted. Chromium treats `http://127.0.0.1` as trustworthy, but its Local Network Access check makes a public page ask permission first, and a cross-origin frame (an add-in inside Word on the web) only gets that permission if the embedding page delegates it.

Formatting needs a CSL processor. citeproc-js is the reference one, but it would mean either JavaScript in the backend or the whole processor in the add-in, away from the export feature that needs the same styles.

## Decision

- **An Office.js add-in hosted on the website.** `word-addin/` builds a task pane and ribbon commands to static files, published at `https://aboutminerva.com/word/` with an XML manifest that Word on the Mac, Windows and the web all accept. Settings → Integrations installs the manifest on the Mac, or saves it for upload elsewhere.
- **HTTPS on loopback, with a certificate made on the computer.** When the person sets up the add-in, the app makes an ECDSA key and a self-signed leaf certificate (not a certificate authority) for `localhost` and `127.0.0.1`, valid for at most 825 days and renewed within 30 days of expiry. It serves the add-in's API over TLS on `127.0.0.1:53119`, or the next free port up to 53123. On the Mac, **Add to Word** asks the person to trust that certificate in the login keychain, behind macOS's own password prompt. Windows and Linux skip the certificate. There the add-in falls back to the same routes over plain HTTP on the import bridge's port, 53117, which Chromium allows.
- **Pairing, then a bearer token per Word installation.** The add-in asks to pair, Minerva comes forward with a confirmation and a short code shown in both places, and Allow returns a token. Tokens live in the app's `settings.json` with a label and date, and Settings lists and revokes them. CORS answers only the add-in's origin, the Host check against DNS rebinding stays, and the old routes keep sending no CORS headers.
- **Formatting in Rust with hayagriva.** The core crate's `citations` module renders all of a document's citation clusters at once with [hayagriva](https://github.com/typst/hayagriva), Typst's bibliography library, from official CSL style files bundled in the app. The same module builds each paper's CSL-JSON item and lists the styles, so the document export uses the same code.
- **Everything about a citation is stored in the document.** Each citation is a content control tagged `minerva:c:<id>`, and the cited items' data sits in the document's settings, so a co-author's copy still renders from its snapshots.

## Alternatives considered

- **Plain HTTP on loopback.** Blocked by WebKit, so it can't be the Mac's transport. It stays the fallback where Chromium allows it.
- **A relay through the website.** It would work from any machine with no certificate, but every search and every cited paper's details would pass through the server, and both ends would need an account sign-in.
- **The task pane served by Minerva itself on `https://localhost`.** It removes CORS and Chromium's permission prompt, but needs the same certificate, and Word shows only a generic error when the app isn't running, with no way to say what to do.
- **citeproc-js in the add-in.** The reference processor, but the export feature would need a second engine or a JavaScript runtime in Rust, and the add-in would carry the styles.
- **A COM or VSTO add-in, like Zotero's.** Windows only, a native installer, and nothing for the Mac or the web.

## Consequences

- A process running as the person can read the certificate's private key from the app's data folder and impersonate `https://localhost` to their own browsers. Anything that can do that already controls the account. The certificate isn't a certificate authority, so it can't vouch for any other site.
- A managed Mac may forbid trusting a certificate, and then Word on the Mac can't connect. Settings says so.
- Word on the web in Safari needs the trusted certificate. In Chrome and Edge it depends on Office delegating the local network permission to the add-in's frame, which we can't control.
- The certificate trust can't be tested without Word. `word-addin/src/probe.html`, the add-in's Connection test, checks it from a real task pane.
- hayagriva has gaps against citeproc-js. It has no per-item prefix, suffix or suppress-author (the `citations` module adds them by editing the formatted tree), and it has a few punctuation and capitalization quirks the module corrects. A style that renders oddly is a hayagriva bug or a missing workaround here.
- The bundled styles and hayagriva's locale files are CC BY-SA 3.0, which travels with them.
