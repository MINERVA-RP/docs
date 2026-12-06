---
title: "Ultraresearch is the ordinary chat, driven by a pure voice loop"
description: "The voice-first assistant mode is an ordinary chat thread with per-surface adapter options, driven by a pure state machine over the voice engine's events, with speech planned from the cumulative reply and approvals answered by voice."
sidebar:
  label: "0043 Ultraresearch is the ordinary chat, driven by a pure voice loop"
decision:
  number: "0043"
  status: "partly superseded"
  date: "2026-11-22"
---

[0051](0051-voice-turns-finish-and-library-search-forgives.md) supersedes the part about the two-call cap per turn.

## Context

The panel's conversation mode ([`useConversationLoop.ts`](source:src/lib/ai/useConversationLoop.ts)) decided turns in the renderer. It stitched whisper partials together, waited out a 1400 ms autosend timer after each final, and screened its own echo by comparing transcripts. Its state lived in a dozen refs spread over React callbacks, so it couldn't be tested, and its timing problems couldn't be seen until someone sat at a microphone. The reply was chunked for speech before its markdown was stripped, so code, TeX and URLs leaked into the voice.

The voice engine now does the timing-critical work in Rust (echo cancellation, speech detection, endpointing and barge-in), as [0042](0042-voice-engine-in-rust.md) records. A voice-first mode still has to decide everything above that. It decides when a turn is sent, what is spoken and when, how tools and approvals work when nobody is looking at the screen, and how it ends.

## Decision

- **The loop is a pure state machine.** [`machine.ts`](source:src/lib/ultra/machine.ts) takes events (engine events, the reply so far, tool status, timers, buttons) and returns the next state and the effects to run. [`session.ts`](source:src/lib/ultra/session.ts) runs the effects through small ports for the engine, the thread, the approvals store and the undo ledger. Tests drive the whole loop with a fake engine and a scripted thread.
- **The engine's utterance ends the turn.** It is sent at once, with no timer. If the user starts speaking again within two seconds and before any reply was queued, the run is cancelled and the two utterances go as one, replacing the first message in the thread rather than adding a second.
- **Speech is planned from the cumulative reply.** [`speechPlanner.ts`](source:src/lib/voice/speechPlanner.ts) strips markdown from the whole text before segmenting, holds back anything still open, starts at the first clause and tracks progress as an offset into the cleaned text, so a reply rebuilt after a tool call is never spoken twice.
- **It is an ordinary chat.** Ultraresearch runs its own runtime on a thread listed in the panel's history, like the reader's ask bubbles. `makeAiSdkAdapter` gained per-surface options. They are a spoken-style layer placed after the agent's prompt (inside the cached prefix), a narrow tool filter, a fixed low effort, no push rounds, and an approval policy.
- **Approvals are answered by voice.** Note edits run without a card and are snapshotted first, so each can be undone. Other approval-gated calls are asked out loud, several calls from one pass as one question, and the next utterance is classified as yes, no or something else by [`phrases.ts`](source:src/lib/ultra/phrases.ts), a closed set of phrases, not the model.
- **The panel's conversation mode uses the same loop** on the engine where the build has it. The older loop remains for builds without the engine, and for a conversation whose engine session has no voice or fails to start. It speaks through the tts store, which can fall back to the system's speech.
- **A dev build without the engine simulates it.** [`fakeVoiceEngine.ts`](source:src/lib/ultra/fakeVoiceEngine.ts) implements the engine contract with timed playback, and typed text stands in for speech, so the overlay and the agent loop run end to end without audio.

## Alternatives considered

- **Keep deciding turns in the renderer.** That was the failing design. A timer can't tell a pause from an ending, and the IPC round trips cost the latency budget.
- **Ask the model whether "yes, but only the first" means yes.** A model call costs a round trip and money, and its answer varies. Approving a write on a guess is worse than asking again.
- **Show approvals as the usual cards.** Nobody reads a diff mid-conversation. Every edit would stall the turn until someone looked.
- **A native floating panel for the overlay**, like the laser pointer's NSPanel, which would sit above embedded web pages. It would need code per platform and couldn't share the app's React and theme. The capsule is DOM, and a web page open over it can cover it.

## Consequences

- Low effort caps a turn at two tool calls. "Find it and open it" fits, and a longer job is a second request or a note.
- Undo lasts only for the session, and refuses once the note has changed since the edit.
- An acknowledgement ("okay", "mm-hmm", "got it") heard while the assistant still has speech queued, when the engine didn't count it as an interruption, is ignored. It is a closed set in [`phrases.ts`](source:src/lib/ultra/phrases.ts). The engine turns speech under playback into a barge-in or drops it, so what reaches this rule began in a silence, and a short command said there ("open the first") is a turn.
- Builds without the engine hide Ultraresearch or show it disabled with the reason, and the phone apps don't show it.
