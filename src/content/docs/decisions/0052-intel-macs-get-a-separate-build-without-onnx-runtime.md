---
title: "Intel Macs get a separate build, without ONNX Runtime"
description: "The Intel Mac app is its own x86_64 build, cross-compiled on the Apple Silicon release Mac after the Apple Silicon release, not half of a universal binary. ONNX Runtime has no Intel Mac build, so Kokoro and the voice engine are compiled out there."
sidebar:
  label: "0052 Intel Macs get a separate build, without ONNX Runtime"
decision:
  number: "0052"
  status: "accepted"
  date: "2026-11-24"
---

## Context

Releases shipped one Mac build, for Apple Silicon (`darwin-aarch64`). The site's one-line installer already asked for a `darwin-x86_64` manifest on Intel Macs and found none.

There were two ways to add Intel. A universal binary puts both architectures in one app. The Apple Silicon binary alone is 141 MB, and the updater tarball 58 MB, so a universal app would roughly double every Mac update for the Apple Silicon majority, at around fifteen releases a week. A separate x86_64 build leaves the Apple Silicon one as it is.

Either way, one dependency had no Intel Mac build. `ort`, the ONNX Runtime binding, fails on `x86_64-apple-darwin` with "ort does not provide prebuilt binaries for the target". ONNX Runtime no longer publishes an Intel Mac build, and Homebrew's bottles are Apple Silicon and Linux only. Two features run on it. They are Kokoro read-aloud ([`tts.rs`](source:src-tauri/src/commands/tts.rs)) and the voice engine's speech detection, Silero ([`vad.rs`](source:src-tauri/src/voice/vad.rs)), on which turn-taking, interrupting and the wake phrase depend. Everything else cross-compiles, whisper.cpp included.

## Decision

- **A separate build.** [`build-mac-intel.mjs`](source:scripts/build-mac-intel.mjs) (`npm run build:mac-intel`) cross-compiles `x86_64-apple-darwin` on the Apple Silicon Mac. It builds PDFium, the widget and the Apple model helper for x86_64 into `src-tauri/binaries/x86_64/`, and [`tauri.macos-intel.conf.json`](source:src-tauri/tauri.macos-intel.conf.json) points the bundle at them, so the Apple Silicon helpers in `src-tauri/binaries/` that dev builds and tests load are never replaced.
- **Published as its own platform.** `release --skip-build --only darwin-x86_64` writes the `darwin-x86_64` manifest. Both Mac builds name their updater tarball `Minerva.app.tar.gz`, so the Intel one is staged as `Minerva_x64.app.tar.gz`, next to `Minerva_<version>_x64.dmg` in the same release folder.
- **After the Apple Silicon release.** The Mac watcher runs it right after `npm run release` and before Linux. A failed Intel build never holds back the Apple Silicon release, and Docker being down doesn't hold up the Intel one.
- **No ONNX Runtime on Intel.** `src-tauri/build.rs` sets `cfg(onnx_runtime)` on every desktop target but Intel Macs, and `ort` is declared only for those targets. Without it:
  - `tts.rs` keeps its commands, but a synth returns an error.
  - The voice engine swaps in the stub commands the mobile builds use ([`commands_mobile.rs`](source:src-tauri/src/voice/commands_mobile.rs)), so the `voiceEngine` capability is false. Conversation mode falls back to the older loop, which pauses the microphone while the assistant speaks, and Ultraresearch and "Hey Minerva" are unavailable.
  - The `kokoro` capability is false. `kokoroEnabled()` hides the Kokoro choice, its download and its voices, and reading aloud uses the system voice.

## Alternatives considered

- **A universal binary.** One app and one DMG, and no change to the site's download page, but every Apple Silicon user would download both architectures on every update. An x86_64 compile failure would also stop the Apple Silicon release.
- **Building ONNX Runtime from source for x86_64.** Full feature parity, but a long C++ build on the release Mac, to redo with every `ort` upgrade, for a small and shrinking share of Macs.
- **Loading ONNX Runtime at run time (`ort`'s `load-dynamic`).** There's no maintained Intel Mac library to ship.
- **A different inference backend on Intel, such as tract.** Kokoro and Silero would need validating on it, for audio correctness and speed, on one platform only.
- **No Intel build.** Intel Macs on macOS 11 to 26 couldn't install Minerva at all.

## Consequences

- Each Mac release cycle adds an x86_64 compile (about 5 minutes once its cache is warm) and a ~90 MB upload (a 44 MB updater tarball and a 44 MB disk image), and the release Mac keeps a second Rust build cache under `src-tauri/target/x86_64-apple-darwin/`.
- Intel Macs have no Kokoro, no full-duplex voice conversations, no Ultraresearch and no wake phrase. Dictation and the older conversation mode work. Apple Intelligence doesn't run on Intel Macs, so the Apple model helper there only reports the model unavailable.
- whisper.cpp builds for baseline x86-64, without AVX, so dictation on an Intel Mac's CPU is slower than it could be. Metal still runs on the GPU.
- The site's download page lists only `darwin-aarch64` and links the first `.dmg` in that release folder, which now holds both. It needs its own Intel entry. Until then, Intel Macs install with the one-line installer.

## Evidence

[`build-mac-intel.mjs`](source:scripts/build-mac-intel.mjs), [`build-update-manifest.mjs`](source:scripts/build-update-manifest.mjs), [`auto-release.py`](source:scripts/auto-release.py), [`build.rs`](source:src-tauri/build.rs), [`voice/mod.rs`](source:src-tauri/src/voice/mod.rs), [`tts.rs`](source:src-tauri/src/commands/tts.rs), [`localInference.ts`](source:src/lib/localInference.ts).
