---
title: "AI runs on providers the user configures"
description: "Minerva ships no hosted model. The assistant talks to a provider the user sets up with their own key, a local runtime, or a command-line agent."
sidebar:
  label: "0001 AI runs on providers the user configures"
decision:
  number: "0001"
  status: "accepted"
  date: "2026-05-02"
---

## Context

The assistant arrived on the project's first day with four provider kinds, which were Ollama, OpenRouter, OpenAI and Anthropic. Each one took an API key, a base URL and a model from settings. No Minerva-run model service appears anywhere in the history.

The reason wasn't recorded. The commit is titled `ai-features` and has no body. The likely driver, from the code, is that a local-first app with no model backend has no inference bill and no server that sees the user's documents. That is inference.

## Decision

A provider is a record the user creates, with a kind, a key, an endpoint and a model. Several can share a kind, and any agent (a persona and its settings) can pair with any provider. Requests go from the device to the provider directly.

The kinds cover hosted APIs, a local Ollama daemon, command-line coding agents and Apple's on-device model. [`PROVIDER_META`](source:src/stores/aiSettings.ts) is the list.

## In-process models were tried and removed

An in-process GGUF provider built on `mistralrs` was added on 2026-06-03 (`4bb1b32b`). It was removed on 2026-06-09 (`556fc4a7`) along with its model catalogue and hardware scoring, which cut about 2,800 lines from `Cargo.lock`. The reason wasn't recorded. Chat with a local model goes through Ollama or Apple's on-device model instead. Speech still runs in-process, through `whisper-rs` and Kokoro.

## Consequences

- The project pays for no inference and runs no proxy, so there is no central place to add quotas, caching or model upgrades.
- A new user can't chat until they configure something, so onboarding has a step for it.
- Providers differ in what they can do, so the app has to handle the gaps. See [0013](0013-tool-calling-strategy-per-provider.md).
- Keys are held on the device. Where exactly, and the gap that leaves, is in [0020](0020-credentials-in-the-os-keychain.md).

## Evidence

`931cc62d`, `4bb1b32b`, `556fc4a7`. [`aiSettings.ts`](source:src/stores/aiSettings.ts), [`ai_chat.rs`](source:src-tauri/src/commands/ai_chat.rs).
