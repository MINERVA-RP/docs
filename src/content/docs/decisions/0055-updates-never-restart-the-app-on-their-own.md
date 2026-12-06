---
title: "Updates never restart the app on their own"
description: "A downloaded update waits for the user to click Restart now, with Later and Skip this version beside it, and there is no setting to install automatically."
sidebar:
  label: "0055 Updates never restart the app on their own"
decision:
  number: "0055"
  status: "accepted"
  date: "2026-11-25"
---

## Context

**Settings → About & Updates** had an opt-in **Install updates automatically** switch. Once a background download finished, a 30-second countdown banner appeared, and the app installed and restarted unless the user clicked **Cancel** in time.

A restart ends the process, and with it every running terminal. The shells are children of the app, so a long build, a dev server or an agent session in a terminal tab dies mid-run. Minerva ships about fifteen releases a week ([0052](0052-intel-macs-get-a-separate-build-without-onnx-runtime.md)), so with the switch on the app restarted several times a day, under running terminals. A countdown only protects the user if they're looking at the app when it starts.

## Decision

- **Nothing installs without a click.** `updater_install` restarts the app, and it runs only from **Restart now** in the prompt, **Install & restart** in Settings, or **Install update** on the error screen. There's no timer, no idle detection and no setting that calls it.
- **The switch is gone.** Its stored value is dropped on load, so an old opt-in isn't honoured.
- **A downloaded update raises a prompt instead** ([`UpdatePrompt.tsx`](source:src/components/updates/UpdatePrompt.tsx)), in the bottom-right corner. It doesn't block the app and stays until answered:
  - **Restart now** installs and relaunches.
  - **Later** hides it for this version until the next launch. It's held in memory only.
  - **Skip this version** hides it for that version for good. The version is stored, and a skipped version isn't downloaded in the background, notified or badged. A newer version doesn't match, so it's offered as usual.
- **Background downloads stay on by default.** Downloading doesn't disturb anything, and it makes **Restart now** quick. With downloads off, the prompt offers **Download** first.
- **The prompt doesn't hide embedded web pages.** A modal holds the overlay that hides native webviews, but this prompt can stay up for hours, and blanking every web tab for that long would be worse than the prompt sitting behind one. The sidebar badge stays lit either way.

## Alternatives considered

- **Keep the switch, off by default.** That's what shipped, and it's the switch that restarted the app under running terminals. A setting that ends running work isn't worth offering.
- **A longer countdown, or waiting until the app is idle.** Neither knows whether a terminal or an import is still working, and an idle user is often the one waiting on a long job.
- **Installing when the user quits.** No prompt at all, but the install would have to run from the app's exit path on every platform. Not built. It could sit beside the prompt later.

## Consequences

- People on old versions stay there until they click. The badge, the prompt on each launch and the error screen's **Install update** are what move them along.
- Every release asks again, including after **Later**, as soon as it's newer than the one answered. **Skip this version** quiets only the version it was clicked on.
- Anything that adds a call to `install()` in the update store, or to `updater_install`, must hang off a user's click. [`updateStore.test.ts`](source:src/stores/updateStore.test.ts) checks that a finished download never installs.

## Evidence

[`updateStore.ts`](source:src/stores/updateStore.ts), [`UpdatePrompt.tsx`](source:src/components/updates/UpdatePrompt.tsx), [`UpdateSection.tsx`](source:src/components/settings/UpdateSection.tsx), [`updater.rs`](source:src-tauri/src/commands/updater.rs).
