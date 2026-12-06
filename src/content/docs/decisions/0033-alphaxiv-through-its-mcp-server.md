---
title: "alphaXiv comes in through its MCP server, as a built-in integration"
description: "Discover, the paper sidebar and the assistant reach alphaXiv through its documented MCP server, with a browser sign-in or an API key kept in the keychain, rather than as an outside MCP server or through its website's private API."
sidebar:
  label: "0033 alphaXiv comes in through its MCP server, as a built-in integration"
decision:
  number: "0033"
  status: "accepted"
  date: "2026-11-15"
---

## Context

[alphaXiv](https://www.alphaxiv.org) is an arXiv reader with community voting and discussion, a Hot list, a personal For you list, per-person folders and notes, researcher profiles with follows, and an AI paper search. Its only documented programmatic interface is an MCP server at `https://api.alphaxiv.org/mcp/v1` ([its docs](https://www.alphaxiv.org/docs/mcp)). There's no documented REST API, and the server refuses browser origins other than alphaXiv's own.

Minerva could already reach it. An outside MCP server with an alphaXiv API key works under **Settings → AI assistant → Tools & connections**. That covers only the assistant, on desktop, with an approval card for every call, including reads ([`clientTools.ts`](source:src/lib/ai/mcp/clientTools.ts)). It does nothing for Discover or a paper's page.

What the live server showed when this was built:

- It's stateless. It never sends `Mcp-Session-Id`, so every tool call is one POST.
- It offers OAuth 2.1 with PKCE and dynamic client registration, and it advertises the device-code grant. Self-registered clients are refused that grant ("This client may not use device authorization"), so a sign-in needs a browser redirect.
- Registration accepts a loopback redirect (`http://127.0.0.1:<port>/callback`) and the app's own `research-platform://` scheme.
- The two feeds return paper ids only. Some ids are papers alphaXiv hosts itself (`2611.some-title`) rather than arXiv papers. Those have `citation_*` meta tags on their alphaXiv page and a PDF at the page's address plus `.pdf`.
- Search, paper reading and researcher tools count against the account's assistant quota. Feeds, the library and notes don't.

## Decision

**alphaXiv is a built-in integration that speaks MCP.** [`commands/alphaxiv.rs`](source:src-tauri/src/commands/alphaxiv.rs) calls alphaXiv's tools over the Streamable HTTP transport, which moved out of the desktop-only part of [`mcp_client.rs`](source:src-tauri/src/commands/mcp_client.rs) so phones can use it too. On top of the tools it builds:

- a Discover feed with alphaXiv's Hot and For you lists, recent papers by the people you follow, and each of your alphaXiv folders. arXiv papers are filled in from one batched arXiv lookup, and papers alphaXiv hosts from their page's meta tags.
- an opt-in Discover search source, `alphaxiv`. A deep search sends it only the first query, so one search spends one quota unit.
- a paper sidebar section that shows which folders hold the paper, a toggle per folder, and your notes and highlights.
- the assistant's alphaXiv tools, registered while connected ([`tools.ts`](source:src/lib/ai/alphaxiv/tools.ts)). The ones on our own read-only list run without a card and are open to routines and plans. Every other tool, including any alphaXiv adds later, asks first. None of them is passed on through Minerva's own MCP server.

**Connecting is per device, like OpenReview.** **Settings → alphaXiv** signs in through the browser or takes an API key. Desktop registers a client for each sign-in with that sign-in's loopback port as its redirect. Phones redirect to `research-platform://oauth/alphaxiv`. The key or tokens are kept in the keychain as `alphaxiv-credentials`, or in memory for the run where there's no keychain. A refused token is refreshed once, then the account is marked refused so every surface points back at Settings.

## Alternatives considered

- **Keep it an outside MCP server.** It needs no code, but it only reaches the assistant and puts every read behind a card.
- **alphaXiv's website API.** The site calls JSON endpoints of its own, but they aren't documented or offered to other apps, so they could change without notice.
- **Device-code sign-in.** It suits a phone, but alphaXiv refuses it to self-registered clients.
- **One registration per install.** That would need a fixed loopback port, which can be taken. Registering at each sign-in costs one request.
- **The key in universe settings, like EPO's.** An alphaXiv key also reaches the person's folders and notes and can change them, and it's personal rather than per universe, so it goes in the keychain.

## Consequences

- alphaXiv tools are available on phones, which outside MCP servers aren't.
- The integration follows alphaXiv's tool names and text formats. Search and researcher replies are formatted text, not JSON, so their parsers are tested against captured replies. A wording change on alphaXiv's side shows up as missing fields, not an error.
- The browser sign-in was checked only up to alphaXiv's sign-in page. The API key path was checked end to end against the live server.
- Android declares a second deep-link host, `oauth`, in [`tauri.android.conf.json`](source:src-tauri/tauri.android.conf.json). iOS already accepts any `research-platform://` link.

## Evidence

[`alphaxiv.rs`](source:src-tauri/src/commands/alphaxiv.rs), [`tools.ts`](source:src/lib/ai/alphaxiv/tools.ts), [`alphaxivAccount.ts`](source:src/stores/alphaxivAccount.ts), [`AlphaxivAccountPanel.tsx`](source:src/components/settings/AlphaxivAccountPanel.tsx).
