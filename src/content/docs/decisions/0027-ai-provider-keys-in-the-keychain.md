---
title: "AI provider keys live in the keychain"
description: "Provider API keys move from localStorage to the OS keychain, one entry per provider, and stay in localStorage only where the keychain refuses them."
sidebar:
  label: "0027 AI provider keys live in the keychain"
decision:
  number: "0027"
  status: "accepted"
  date: "2026-11-06"
---

## Context

[0020](0020-credentials-in-the-os-keychain.md) left AI provider keys in plain text in localStorage, and noted that moving them was a separate, larger change. Stripping them from the settings backup also meant a reinstall lost them.

[Routines](0026-routines-run-in-the-app.md) changed the balance. A paid key now gets used with nobody present, so it was worth protecting at rest before unattended runs shipped.

## Decision

Each provider's key is its own keychain entry, `ai-provider-key:<provider id>`, because Windows Credential Manager caps one value at about 2.5 KB. Existing keys migrate automatically at startup. The rest of the provider config stays in localStorage. AI features wait on `whenProviderKeysReady` so nothing runs with a blank key during startup.

If the keychain refuses a key, as it does on Linux with no Secret Service running, that key stays in localStorage. The assistant keeps working, and the app logs a warning once.

## Alternatives considered

Neither of these was built, so their costs are analysis.

- **One entry holding all keys.** Simpler, but it could hit the Windows size cap.
- **Refusing to store a key when the keychain fails.** Safer at rest, but the assistant would ask for the key on every launch on those machines.

## Consequences

- A key survives a reinstall, as long as the keychain does.
- The fallback leaves a key in plain text on a machine with no working keychain, which is the state every machine was in before.
- Screenshot runs use an in-memory store, so they don't exercise a real keychain.

## Evidence

[`providerKeys.ts`](source:src/lib/ai/providerKeys.ts), [`aiSettings.ts`](source:src/stores/aiSettings.ts), [`secret_store.rs`](source:src-tauri/src/commands/secret_store.rs).
