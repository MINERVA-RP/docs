---
title: "Chat requests run in Rust, not in the webview"
description: "Model requests moved out of the renderer's fetch and into a Rust command that streams events back over a channel."
sidebar:
  label: "0009 Chat requests run in Rust, not in the webview"
decision:
  number: "0009"
  status: "accepted"
  date: "2026-05-19"
---

## Context

The first assistant used the Vercel AI SDK in the renderer, so every model request was a browser `fetch`. Under WKWebView that failed in ways the chat couldn't handle well. The header of [`ai_chat.rs`](source:src-tauri/src/commands/ai_chat.rs) names them as CORS preflight, opaque "Load failed" errors, and 200 responses with no body.

## Decision

`ai_chat_start` makes the request from Rust with `reqwest`, parses the SSE or NDJSON stream, and sends tagged events to the renderer. `8de55121` added it and removed the `ai` and `@ai-sdk/*` packages.

Events first went over per-stream Tauri events, which needed the renderer to subscribe before starting. `44f0c2ce` (2026-05-29) moved them to a `Channel` passed in the invoke call. The backend can't emit until the callback exists, so the first delta can't be lost to that race.

Cancellation is cooperative. `ai_chat_cancel` flips a flag that each stream loop checks on every chunk.

## Alternatives considered

Staying on the AI SDK was the existing path, and the quirks above are why it lost. No other option is recorded.

## Consequences

- Each provider's wire protocol is written by hand in Rust. Supporting a new API feature, such as a new block type, means a Rust change rather than a package upgrade.
- API keys cross the IPC boundary on each request, because the renderer owns them ([0020](0020-credentials-in-the-os-keychain.md)).
- The same command fits providers that aren't HTTP. Agent CLIs and Apple's on-device model plug into the one channel protocol ([0013](0013-tool-calling-strategy-per-provider.md)).
- The renderer stays in charge of the multi-turn tool loop, so one `ai_chat_start` call is one model turn.

## Evidence

`931cc62d`, `8de55121`, `44f0c2ce`. [`ai_chat.rs`](source:src-tauri/src/commands/ai_chat.rs), [`adapter.ts`](source:src/lib/ai/adapter.ts).
