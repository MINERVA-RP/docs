---
title: "Git and login credentials live in the OS keychain"
description: "Git tokens, SSH keys, the passcode hash and a backup of the login token go to the OS keychain. AI provider keys stay in localStorage."
sidebar:
  label: "0020 Git and login credentials live in the OS keychain"
decision:
  number: "0020"
  status: "partly superseded"
  date: "2026-06-19"
---

[0027](0027-ai-provider-keys-in-the-keychain.md) supersedes the part about AI provider keys.

## Context

Cloning and pushing third-party git remotes needs a credential the app can hold itself (`eddb9f18`). [`git_credentials.rs`](source:src-tauri/src/commands/git_credentials.rs) states the rule that came with it. The secret lives only in the OS keychain, and never touches `localStorage` or `.git/config`.

A second force arrived on 2026-06-23 (`b5bbd8db`). On Windows, `localStorage` sits in the WebView2 data folder, so a reinstall or an antivirus quarantine wipes it and logs the user out ([`secret_store.rs`](source:src-tauri/src/commands/secret_store.rs)). The keychain is a separate subsystem that survives.

## Decision

Secrets go through `keyring-core` with a store per platform. The stores are the login keychain on macOS, the data-protection keychain on iOS, Windows Credential Manager, Linux Secret Service, and Android Keystore. Until 2026-11-15 macOS used the data-protection keychain too. It refuses apps without a Team ID and a keychain-access-groups entitlement (errSecMissingEntitlement), and the release was ad-hoc signed, so no secret was ever saved on a Mac. Releases are Developer ID signed since [0039](0039-mac-releases-signed-with-developer-id.md), but the entitlement also needs a provisioning profile. What's stored differs by secret:

| Secret | Where it lives |
| --- | --- |
| Git tokens and on-device SSH private keys | Keychain only |
| App lock passcode | Keychain, as an Argon2id hash |
| Login session token | `localStorage`, backed up to the keychain |
| AI provider API keys | `localStorage` only |
| Per-universe API keys, such as OpenAlex | `.research-platform/settings.json`, in plaintext |

:::caution[AI provider keys were left out]
AI provider keys aren't protected at rest. [`durableState.ts`](source:src/lib/durableState.ts) strips them from the settings backup so they never reach a plaintext file, which also means a reinstall loses them. Moving them to the keychain is noted there as a separate, larger change.
:::

## Alternatives considered

These are recorded in the source. One is an OAuth app per git provider, which the personal-token approach avoids, and the other is the `keyring` umbrella crate, which has no iOS arm in its store selector.

## Consequences

- A wedged keychain is a real failure mode, so the boot-time restore runs under a timeout.
- Android's store reads its context from the `ndk_context` global. tao 0.37+ populates it. Before that the app had to bridge it in, and once tao did, the app's own second initialization aborted the process on the first keychain use (see [Android git](../mobile/android-git.md)).
- Screenshot runs use an in-memory store so they can't touch real credentials.
- Universe settings travel with the folder, so `.research-platform/` must stay out of git. The autocommit loop enforces that.

## Evidence

`eddb9f18`, `b5bbd8db`, `8a182384`, `48f03f30`. [`git_credentials.rs`](source:src-tauri/src/commands/git_credentials.rs), [`secret_store.rs`](source:src-tauri/src/commands/secret_store.rs), [`applock.rs`](source:src-tauri/src/commands/applock.rs), [`durableState.ts`](source:src/lib/durableState.ts), [`universe_settings.rs`](source:src-tauri/core/src/universe_settings.rs).
