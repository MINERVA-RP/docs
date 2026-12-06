---
title: "Native tool calling where it's reliable, text markers elsewhere"
description: "Providers with dependable function calling use it, and everything else, including agent CLIs, drives Minerva's tools through markers in the text."
sidebar:
  label: "0013 Native tool calling where it's reliable, text markers elsewhere"
decision:
  number: "0013"
  status: "accepted"
  date: "2026-06-06"
---

## Context

The tool registry started with one protocol (`b78d8aa0`). The system prompt describes the tools, the model emits a `<tool_call>` marker, and the app feeds a `<tool_result>` back. [`prompt.ts`](source:src/lib/ai/tools/prompt.ts) gives the reason. No provider-side function calling is involved, so the same registry works across every provider.

Native function calling followed the same day for Anthropic (`3fc6afbb`), behind a per-provider flag. OpenAI and OpenRouter joined on 2026-06-09 (`556fc4a7`).

## Decision

`PROVIDER_META[kind].supportsNativeTools` picks the strategy. [`modelCaps.ts`](source:src/lib/ai/modelCaps.ts) refines it per model where a catalogue says so, which only OpenRouter's does, falling back to the text-marker path instead of sending a `tools` array the provider would reject.

- **Native.** Anthropic, OpenAI and OpenRouter use it.
- **Text markers.** Ollama, whose tool surface the source calls "model-by-model and unreliable", and agent CLIs use them.

**Agent CLIs as providers.** `56490b4b` (2026-06-14) added Claude Code and Codex, and others followed. They run headless and sign in through their own `login` command, so no API key is needed. That is the benefit the settings UI states. The motive for adding them wasn't recorded. They don't run as independent agents. Each call is one model turn with the CLI's own tools off (`--tools ""` for Claude Code, a read-only sandbox for Codex), so the model acts through Minerva's tools. See the notes in [`ai_chat.rs`](source:src-tauri/src/commands/ai_chat.rs).

Apple's on-device model is the exception. Its framework runs a native tool loop inside a Swift helper, against a small curated set of tools that Rust executes.

## Consequences

- [`tools/loop.ts`](source:src/lib/ai/tools/loop.ts) has to normalize both strategies. It exists because the chat adapter and the research runner had drifted apart on exactly these details.
- Text-marker models learn a tool's arguments only from the prompt, so the prompt has to carry the full schema.
- Agent CLIs are desktop-only, and each turn starts a process. Each has its own argument list and event parser, so a change in a CLI's output can break that provider.
- The Apple tool set is mirrored by hand between `applefm/main.swift` and `execute_on_device_tool`.

## Evidence

`b78d8aa0`, `3fc6afbb`, `556fc4a7`, `1555cb86`, `56490b4b`. [`aiSettings.ts`](source:src/stores/aiSettings.ts), [`prompt.ts`](source:src/lib/ai/tools/prompt.ts), [`modelCaps.ts`](source:src/lib/ai/modelCaps.ts), [`ai_chat.rs`](source:src-tauri/src/commands/ai_chat.rs), [`main.swift`](source:src-tauri/applefm/main.swift).
