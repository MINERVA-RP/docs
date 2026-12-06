---
title: "The assistant asks the user to choose through a tool that waits for the answer"
description: "When a request leaves a choice open, the model calls ask_user with two to four options and carries on from the answer, in chat and by voice. A document's own notes become reachable as `paper:<id>`, so \"notes on this paper\" has somewhere to go."
sidebar:
  label: "0050 The assistant asks the user to choose through a tool that waits for the answer"
decision:
  number: "0050"
  status: "accepted"
  date: "2026-11-23"
---

## Context

Asked by voice for notes on the paper on screen, the assistant wrote a new note in `notes/AI/Research/` and opened it in a split beside the paper. The user expected the paper's own notes, the ones in the reader's Artefacts tab, or at least to be asked which they wanted. Two things were missing:

- **The paper's notes were out of reach.** They live in the paper's folder (`<paper folder>/notes.md`, and `artefacts/` for the others), and the note tools are confined to the notes folder. The "On screen" section named the document but not its notes. `write_note` was the only tool that could make a note there.
- **The model had no way to ask and continue.** It could ask in its reply, but that ends the turn, and the voice layer told it to ask only when a request is "truly ambiguous" and otherwise go ahead. So it went ahead with the one thing it could do.

The same gap shows up wherever a request leaves a real choice open, such as which of two open notes, add to a note or start a new one, which board a task goes on, or a folder and a space with the same name.

## Decision

- **A tool, `ask_user`.** The model gives a question and two to four short options, its own pick first. The call waits on the questions store ([`aiQuestions.ts`](source:src/stores/aiQuestions.ts)) and returns the answer as its result, so the turn carries on from it. The answer is `{answer, option, said}`, which holds the option chosen and its number, or the user's own words. Skipping, or stopping the run, returns an error telling the model to choose and say which.
- **Shown in place of the call.** In chat, the call's chip becomes a card with the options, a field for another answer and **Skip**. In Ultraresearch, and in the panel's conversation mode, the question is read out with its options and shown above the capsule, and any utterance answers it. [`questionMatch.ts`](source:src/lib/ai/questionMatch.ts) maps words to an option only when they clearly pick one, and the words always reach the model.
- **Only where someone can answer.** The tool is marked `needsPerson`. Plans, routines and the MCP server never offer it, and its handler refuses a call that has no chat tool-call id.
- **A document's notes as `paper:<id>`.** [`paperNoteRefs.ts`](source:src/lib/ai/paperNoteRefs.ts) names a library document's own note `paper:<id>` and its other notes `paper:<id>/<name>`. `read_note`, `note_outline` and `edit_note` take them, the own note reads as empty until its first write creates it, and `open_note` shows them in the paper's Artefacts tab instead of a note tab. The "On screen" section names a visible document's ref and tells the model to ask, with `ask_user`, where notes on it should go when the user hasn't said.

## Alternatives considered

- **Asking in the reply.** It needs no new code, but it ends the turn. The user's answer is a new message, the model has to reconstruct what it was doing, and by voice an unanswered question just hangs in the conversation. A tool keeps the turn and gives the voice loop something structured to read out and match against.
- **An approval card with a choice field.** Approvals answer "may I do this", and a declined approval tells the model not to retry. A question has no default action to decline, and its answer steers what happens next.
- **Always writing to the paper's notes.** That fixes the case that prompted this, but the user asked to be asked, and other open choices have no obvious default.
- **Widening the note tools to the whole universe.** Paper folders hold sidecars the pipeline owns (`metadata.yaml`, `annotations.json`, `fulltext.txt`). The ref reaches exactly the notes the Artefacts tab shows.

## Consequences

- Asking is the model's call, steered by the tool description and the screen context. A model can still guess when it shouldn't, or ask when it needn't.
- A question raised alongside approvals is asked by voice after them, one at a time.
- A spoken answer that turns an option down ("not the paper's notes") isn't matched to an option. The model gets the words and interprets them.

## Evidence

[`askUser.ts`](source:src/lib/ai/tools/builtin/askUser.ts), [`QuestionCard.tsx`](source:src/components/ai/QuestionCard.tsx), [`machine.ts`](source:src/lib/ultra/machine.ts), [`session.ts`](source:src/lib/ultra/session.ts), [`noteTools.ts`](source:src/lib/ai/tools/builtin/noteTools.ts), [`openNote.ts`](source:src/lib/ai/tools/builtin/openNote.ts), [`screenContext.ts`](source:src/lib/ai/screenContext.ts).
