---
title: "A local MCP server, with changes needing approval in the app"
description: "External AI clients can call the assistant's tools over a loopback server that is off by default and requires in-app approval for anything that writes."
sidebar:
  label: "0021 A local MCP server, with changes needing approval in the app"
decision:
  number: "0021"
  status: "accepted"
  date: "2026-06-23"
---

## Context

External agents such as Claude Code and Claude Desktop can speak the Model Context Protocol (MCP), and Minerva already had a tool registry for its own assistant. `0553021e` connected the two. The motive for adding it wasn't recorded, and the commit's title is about something else, but the design reasoning is in the header of [`mcp_server.rs`](source:src-tauri/src/commands/mcp_server.rs).

The tools live in the renderer and depend on live app state, such as the focused canvas and the open library, so they can't run headless.

## Decision

The Rust server is only a transport. It answers `tools/list` from a catalog the renderer pushes, and forwards each `tools/call` to the running renderer, which runs the same tool code as the assistant ([`useMcpBridge.ts`](source:src/lib/ai/mcp/useMcpBridge.ts)).

The security posture is deliberate:

- It binds to `127.0.0.1` only, with a loopback-only `Host` check to defeat DNS rebinding from web pages.
- Every request needs a bearer token, which a web page can't read.
- It is off by default. Nothing binds until the user enables it in Settings.
- Any tool that declares a `write` permission or asks for approval pauses for an in-app card, where the user can edit the arguments before approving.

## Alternatives considered

The import server is the comparison the source draws. [`import_server.rs`](source:src-tauri/src/commands/import_server.rs) is unauthenticated on purpose for the browser extension, and this server is deliberately stricter.

## Consequences

- The app has to be running for clients to do anything.
- A write call blocks on a person. The server allows five minutes, then returns an error result so the client doesn't hang.
- Read tools run without a prompt, so enabling the server gives any local client holding the token read access to the library.
- Tools that need chat context, such as `load_skill` and the planning tools, aren't advertised. See [`catalog.ts`](source:src/lib/ai/mcp/catalog.ts).
- It is desktop-only.

## Evidence

`0553021e`. [`mcp_server.rs`](source:src-tauri/src/commands/mcp_server.rs), [`catalog.ts`](source:src/lib/ai/mcp/catalog.ts), [`useMcpBridge.ts`](source:src/lib/ai/mcp/useMcpBridge.ts).
