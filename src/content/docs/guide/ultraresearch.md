---
title: "Ultraresearch"
description: "Talk to the research assistant hands-free. It listens, answers out loud, and searches, opens, imports and edits for you while you work."
---

Ultraresearch is the [research assistant](research-assistant.md) as a voice. Switch it on and Minerva greets you, and from then on you talk. It searches your library, opens papers, notes and anything else in your sidebar by name, finds and imports new papers, and writes and edits your notes, answering in a sentence or two out loud. Listening, the voice and turn-taking all run on your computer.

## Start it

- Click **Ultraresearch** at the top of the [dashboard](dashboard.md), beside **Customize**.
- Press <kbd>Cmd/Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>U</kbd> ([rebindable](../reference/shortcuts.md)), or choose **Ultraresearch** in the command palette. The same shortcut ends it.
- Say "Hey Minerva", with **Listen for "Hey Minerva"** on under **Settings → Voice & audio**. Whatever you say after it in the same breath is your first request, as in "Hey Minerva, open my notes on diffusion."

The first time, a card lists what voice needs, which is speech recognition, the voice and turn detection, each with its size. **Get voice ready** downloads all of it. A microphone check follows, showing the microphone it will use and its level. Choose **Start**.

If a session can't start, or stops because the microphone or speaker was lost, a notification says why.

## Talk to it

A capsule sits at the bottom of the window. Its orb shows whose turn it is. Rings spread from it while you talk, its edge ripples while Minerva speaks, an arc circles it while it thinks, and a dot orbits it while it uses a tool. Your words appear as you say them, then each sentence of the answer as Minerva says it.

- While Minerva is working on something and not speaking, a quiet pulse plays every few seconds, so you know it heard you. **Sound cues** under **Settings → Voice & audio** turns it off.
- There's nothing to press. When you stop talking, your turn is over and your request goes. **Responsiveness** under **Settings → Voice & audio** sets how long a pause that takes.
- If you pause and carry on within about two seconds, before Minerva answers, both halves go as one request.
- Talk over Minerva to interrupt it, with **Interrupt by talking** on. Saying only "stop", "wait" or "never mind" stops it without starting a new request, and a short "okay" while it talks doesn't interrupt.
- "Undo that" puts back the last change it made to a note.
- "Goodbye", "that's all" or "stop listening" ends the session.
- After a minute and a half of silence Minerva stands by. The microphone stays open, but it only acts on what you say to it by name, such as "Minerva, open my outline note", so talk in the room is never sent to your AI provider. Saying just "Minerva", clicking the orb or pressing <kbd>Space</kbd> gives you the floor again. Half an hour of standing by ends the session.

The buttons mute the microphone, open the conversation in the assistant panel, and end the session. The capsule has keyboard focus when the session starts, and while it does <kbd>Esc</kbd> ends the session and <kbd>Space</kbd> stops Minerva talking. After you click somewhere else, <kbd>Esc</kbd> goes to whatever you clicked, such as a menu or a tray, so end the session with its button or <kbd>Cmd/Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>U</kbd>. A session started with "Hey Minerva" leaves the keyboard where it was, so what you were typing isn't interrupted.

## See what it did

Above the capsule, a line appears for each thing Minerva does this turn, such as "Found 12 in your library", "Opened Attention Is All You Need" and "Added 3 lines to Ideas".

Ask for a paper by its title or an author's name, as in "find the Vaswani paper". Asking to import a paper you already have opens your copy.

Ask for a project, repository, folder, board or space by its name, as in "open RLVR KL diagnostics". Hyphens and spacing don't matter. When a name fits more than one item, such as a folder and a space both called World Models, Minerva asks which one you mean. Saying the kind ("the World Models space") settles it.

A search leaves up to five numbered results on screen, each with its first author, year and venue, and whether it's in your library. Say "open the second one" to open number two, or click a result. One in your library opens, and one that isn't is imported.

The stack folds away after a quiet spell and comes back with the next request.

## Changes and approval

Edits to your notes, new notes and new tasks happen without asking, each with **Undo** beside it. Undo puts a note back only while it still holds exactly what Minerva wrote, so it never throws away an edit you made since. Undo lasts for the session.

Anything else that needs your permission is asked out loud, for example "Import these 3 papers?". Say yes or no, or choose **Yes** or **No**. Anything else you say counts as no, and becomes your next request. Replacing the whole of a note that already has text in it is always asked.

Turn off **Edit notes without asking** under **Settings → Voice & audio** to have note edits asked the same way, for example "Change Ideas?".

Long answers, such as a summary or a literature review, go into a note, and Minerva tells you where. Notes on a document go in that document's own notes, the ones in its **Artefacts** tab.

## When Minerva asks

When a request leaves a choice open, Minerva asks and reads out the options, for example "Where should these notes go? Add to this paper's notes or a separate note?". The options also appear above the capsule, numbered.

- Answer in your own words, such as "the second one", "a separate note", or something else entirely, which Minerva takes as your answer. When the options have numbers, such as Chapter 2 and Chapter 3, saying "two" picks Chapter 2.
- Or click an option.
- "Stop" or "never mind" leaves the choice to Minerva.

This works in the assistant panel's conversation mode too.

## The conversation

Each session is an ordinary chat in the assistant panel's history, named "Ultraresearch" with the time it started. **Open the conversation** shows it in the panel while you talk. Once the session is over, read it back there or carry on by typing. A session where nothing was said leaves no chat behind.

It answers at low effort so replies come quickly, and takes as many steps as a request needs, up to six, such as searching, searching again and opening what it found. **Provider**, under **Ultraresearch** in **Settings → Voice & audio**, picks the model, and your active one is the default.

## What stays on your device

Speech recognition, turn detection and the voice run on your computer, so your audio never leaves it. What you say goes to your AI provider as text, like a typed message. See [Models and privacy](models-and-privacy.md#voice).

:::note[Desktop only]
Ultraresearch runs in the desktop app, in Minerva's main window. The iOS and Android apps don't show the Ultraresearch button. Intel Macs have no voice engine, so there the button is disabled.

"Hey Minerva" listens only while the app's window is on screen and Ultraresearch is off. It uses the computer's built-in microphone, so Bluetooth headphones keep their sound quality, and the system's microphone indicator stays on while it listens.
:::

## Related

- [Research assistant](research-assistant.md) is the same assistant, typed.
- [Dashboard](dashboard.md) is where the Ultraresearch button is.
- [Models and privacy](models-and-privacy.md) covers what reaches your provider.
- [AI subsystem](../architecture/ai.md#ultraresearch) explains how this works.
