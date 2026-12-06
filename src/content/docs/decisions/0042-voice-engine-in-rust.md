---
title: "Voice conversations run in one Rust session that owns the microphone and the speaker"
description: "Echo cancellation, speech detection, turn-taking and barge-in move out of the renderer into a Rust voice session with its own audio graph, so they run at audio-frame granularity against the exact samples played."
sidebar:
  label: "0042 Voice conversations run in one Rust session that owns the microphone and the speaker"
decision:
  number: "0042"
  status: "accepted"
  date: "2026-11-22"
---

## Context

Hands-free conversation was assembled in the renderer from parts that each owned a slice of the problem. They were whisper partials and finals from [`stt.rs`](source:src-tauri/src/commands/stt.rs), a fixed-RMS energy detector, a 1.4 s auto-send timer, the webview's WebRTC echo cancellation and a transcript-matching echo guard. Measured against what a voice assistant needs, it failed in ways no tuning could fix:

- Turns ended 2 to 2.6 s after the user stopped. That was 600 ms of silence, a blocking partial decode, a full final decode, then the auto-send timer. There was no speech-end event to react to.
- The segmenter kept every frame of leading silence, so a pause before speaking was decoded as "Thank you." and swallowed the real start. A single loud frame (a key click) started a segment.
- Echo cancellation lived in the webview, so it could only cancel what the webview played. Kokoro played natively, the system voice and the cues were invisible to it, and interrupting by talking silently fell back to half duplex. Capturing with `echoCancellation` also pinned Bluetooth headsets to their call-quality profile, which is why headphones "sounded weird when the mic was on".
- Every timing decision crossed IPC at least once, and audio pushes ran on the main thread about 23 times a second.

## Decision

One voice session in Rust ([`src-tauri/src/voice/`](source:src-tauri/src/voice)) owns the microphone and the speaker for the length of a conversation. The renderer starts it, queues text to speak, and reacts to events. Nothing timing-critical crosses IPC.

- **One duplex graph per session.** cpal input and output streams stay open for the session (the output renders silence when idle). The realtime callbacks only touch lock-free rings and atomics. The output callback is a mixer of the speech queue, the cues, a ducking gain and a stop fade, with the post-gain mix tapped as the echo reference.
- **Echo cancellation against the exact samples played,** with sonora (a pure-Rust port of WebRTC's AEC3). It runs only when the output isn't headphones, and its suppressor is tuned for double talk (eager near-end detection, gentler masking), because the default carved the first words of an interruption.
- **Silero VAD** (v6.2.1, downloaded once, SHA-256 pinned) scores 32 ms windows. An energy detector with an adaptive noise floor stands in until it is installed. An endpointer turns the scores into turns, using a sustained onset, a pre-roll so the first syllable is kept, and a hysteretic offset after quick/balanced/patient silence.
- **Barge-in in Rust.** While the assistant is audible through speakers, an onset must also be well above the echo the canceller leaves behind (a residual learned per room). The voice ducks at once. If the speech adds up to about 300 ms it stops playback, otherwise it comes back up.
- **Recognition on its own thread,** with the newest partial only and finals first, and **synthesis on its own thread,** two segments ahead of playback, cancellable mid-run.
- **Wake and meter sessions** use the same pieces without the speaker. The wake phrase is spotted in short utterances, so the CPU is idle while nobody speaks.

## Alternatives considered

- **Keep the renderer pipeline and tune it.** The failures were structural. The webview can't cancel audio it doesn't play, and turn-taking over IPC adds a round trip to every decision.
- **macOS VoiceProcessingIO.** Apple's duplex unit cancels echo well, but it is macOS only, forces call-quality Bluetooth, and decides its own ducking.
- **The C++ webrtc-audio-processing crate.** The reference implementation, but a C++/meson build on three desktop platforms. sonora is the same algorithm in Rust and built cleanly on Apple silicon.
- **whisper.cpp's own Silero.** It resets the model state on every call, so it can't stream window by window.

## Consequences

- On a MacBook Pro's speakers and microphone, an interruption ducks the voice about 0.2 s after the user starts and stops it about 0.45 s after. There, 48 s of playback with nobody talking produced no false trigger, and the turn's transcript arrives 0.1 to 0.2 s after speech ends. The [`probe`](source:src-tauri/src/voice/probe.rs) reproduces these numbers.
- A lone one-syllable "stop" said over loud speaker playback can still be lost to echo cancellation, but the words after it are not. Headphones mode has no such limit. sonora doesn't expose AEC3's linear output, which would remove it.
- The first three seconds a session plays can't be interrupted, which is usually the greeting. The canceller and the residual estimate are still learning the room, and recordings showed AEC3 leaking a burst of echo about a second in.
- Voice conversations are desktop only. The phone builds keep their native dictation and report the engine unavailable.
- Dictation still uses `stt.rs`, now with a pre-roll, a sustained onset, and the engine's checks for annotation-only text and short text whisper rates as non-speech. The stock-phrase filter stays with the engine, because in a note, "The end." is what the person said.
