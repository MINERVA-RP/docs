---
title: "Agent CLIs get Minerva's tools over a per-turn MCP endpoint, with text markers as the fallback"
description: "Claude Code, Codex and opencode chats load Minerva's tools from a loopback MCP endpoint that lives for one turn, so the CLI calls them natively in one process. A CLI that can't load it, and Cursor Agent and OpenClaw, keep the tools described in the prompt."
sidebar:
  label: "0049 Agent CLIs get Minerva's tools over a per-turn MCP endpoint, with text markers as the fallback"
decision:
  number: "0049"
  status: "accepted"
  date: "2026-11-23"
---

## Context

The agent-CLI providers (Claude Code, Codex, opencode, Cursor Agent, OpenClaw) used Minerva's tools through text markers. The whole catalogue was described in the system prompt, and a `<tool_call>` the CLI wrote ended its process so the adapter could run the call and start the next pass with the conversation replayed. Measured on Claude Code 2.1.330 with its own tools off:

- Its own prompt is about 7.8K tokens, and Minerva's catalogue of 38 tools about 9K more, sent again on every pass.
- Each start costs about 1.8 s before the model does anything (2.6 s for a one-line reply, 0.7 s of it in the API).
- The replayed conversation is one growing message, which no prompt cache can reuse, and the marker protocol allows one call per pass. A research turn with ten lookups was ten sequential processes.

Minerva already serves the same tools to outside clients over MCP ([`mcp_server.rs`](source:src-tauri/src/commands/mcp_server.rs)), and most of these CLIs can load an MCP server for a single run.

## Decision

- **A per-turn endpoint.** [`cli_mcp.rs`](source:src-tauri/src/commands/cli_mcp.rs) opens a loopback listener on a random port the first time a turn needs it. Each turn registers its tool list under a fresh bearer token, and dropping the registration closes it, so nothing is reachable between turns. It is separate from the user-facing MCP server, which stays off unless the user turns it on.
- **Calls run in the chat.** A call the CLI makes reaches the adapter as an `inline-tool-call` event while the stream is open, and runs through the same code as a native call (card, approval, effort budget) before `ai_chat_tool_result` hands the result back. The CLI runs its own loop for the whole turn, so the adapter's push rounds don't apply.
- **Per CLI.** Claude Code (`--mcp-config`, `--allowedTools mcp__minerva`), Codex (`-c mcp_servers.minerva.*`, `required`, tools approved up front because `exec` never asks) and opencode (`OPENCODE_CONFIG_CONTENT`) take the MCP route. Cursor Agent reads MCP servers only from `.cursor/mcp.json` in its working folder, needs workspace trust, and can deny but not remove its own tools. OpenClaw's `agent --local` takes no per-run config. Both stay on text markers.
- **Chosen by what works.** A CLI on the MCP route that never reaches the endpoint (an older version, a setting it rejects, a server reported as failed) ends the turn with `cli-mcp-unavailable`. The adapter runs the turn again with text markers and keeps that binary on them until the app restarts ([`cliToolRoute.ts`](source:src/lib/ai/cliToolRoute.ts)).
- **Claude Code sees no other MCP servers.** `--strict-mcp-config` and `ENABLE_CLAUDEAI_MCP_SERVERS=false` on every turn. `--tools ""` doesn't remove MCP tools, so before this the user's own servers and claude.ai connectors joined Minerva's chats, and on text markers the model sometimes called Minerva's tool names natively instead of writing a marker.

## Alternatives considered

- **Keeping one Claude Code process per turn with `--input-format stream-json`.** It removes the restarts and the replay while keeping text markers. Every Claude Code version that has it can also load MCP, which also gives native and parallel calls, so it would never be the route chosen.
- **`--resume` for each pass.** Same reasoning, and the session would have to be re-pointed at the tools on every resume.
- **Turning on the user-facing MCP server for chats.** It would expose the tools to every local client whenever a CLI chat runs, and its single token lives in the settings file.

## Consequences

- Only the Claude Code route was run end to end here, with a real CLI against the screenshot harness. The run covered a search, a write that waited 40 seconds for approval, and the fallback with a stand-in that ignored its MCP config. The Codex and opencode routes follow their documentation and source (Codex rust-v0.122.0 for `default_tools_approval_mode`, opencode 1.19.6) and were not run. The fallback covers a version that doesn't connect.
- opencode's MCP client gives up on a request after its own timeout, so an approval left for a long time can come back to opencode as a failed call even though Minerva still shows the card.
- The endpoint's token is in a temp file (Claude Code), an environment variable (Codex) or the environment's config (opencode) for the length of a turn, readable by other processes running as the user.

## Evidence

[`cli_mcp.rs`](source:src-tauri/src/commands/cli_mcp.rs), [`ai_chat.rs`](source:src-tauri/src/commands/ai_chat.rs), [`adapter.ts`](source:src/lib/ai/adapter.ts), [`adapter.cliMcp.test.ts`](source:src/lib/ai/adapter.cliMcp.test.ts).
