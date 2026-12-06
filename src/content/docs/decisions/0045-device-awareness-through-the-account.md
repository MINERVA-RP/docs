---
title: "Devices know about each other through the account, by short polling"
description: "Each device opted in reports its presence and its universe's sync state to the Minerva site, and picks up commands from the user's other devices, in one adaptive poll. A check-in gives the site hashes and counts, never a title, path or remote URL. A request to open something names it by id, note path or search text, and is deleted ten minutes later."
sidebar:
  label: "0045 Devices know about each other through the account, by short polling"
decision:
  number: "0045"
  status: "accepted"
  date: "2026-11-22"
---

## Context

A person with Minerva on a Mac, an iPad and a phone had no way to ask "are my devices in sync?" or "open this on my iPad". The voice assistant (Ultraresearch) makes both natural things to say, and it must run on one device at a time. Nothing in the app knew the other devices existed:

- The site's "devices" were sessions. Every sign-in minted a new one, named `macos • 1.1.105`.
- Sync state was a stream of fire-and-forget events (`universe:autocommit`). Nothing could be asked where a repository stood after the fact.
- The renderer's install id fell back to the literal `'this-device'` when storage failed, so two such devices were one.

The site runs on a shared PHP host. It has no websockets, no queue worker and no push service, and every held request ties up a PHP worker. Phones are only reachable while Minerva is in the foreground, since the app has no APNs or FCM registration.

## Decision

- **One registry on the account, opt-in.** Device awareness is off until the person turns it on in **Settings → Devices**. Then the main window, and only the main window, calls `PUT /api/devices/{id}` ([`presence.ts`](source:src/lib/devices/presence.ts)). One request registers the device, reports its state, returns the account's devices and the controller lease, and hands over the commands waiting for it. Turning it off deletes the device.
- **The opt-in stays with the machine it was given on.** Settings travel. The durable backup restores them into a fresh install, a roaming Windows profile carries them between PCs, and Migration Assistant copies them to a new Mac. So the machine the switch was turned on at is recorded beside it, as a hash of the computer's name ([`optInMachine.ts`](source:src/lib/devices/optInMachine.ts)). A machine that finds another machine's record turns the switch off and sends nothing, not even the request that removes a device, because the row under that id belongs to the other machine.
- **Short polling, paced by the site.** The reply's `poll_after_ms` is 2 seconds while any device runs Ultraresearch or a command waits, 15 seconds while the window is visible, and 60 seconds hidden. The app clamps it to 2 seconds to 5 minutes, backs off from 5 seconds on failure, and sends a request at once on focus, on a visibility change, when the universe or its sync state changes, on a rename, and when Ultraresearch starts or stops ([`cadence.ts`](source:src/lib/devices/cadence.ts)).
- **The universe is identified by its remote, hashed.** Two devices hold the same universe when their git remotes match. The site gets the first 16 hex characters of the SHA-256 of the normalized remote URL ([`syncReport.ts`](source:src/lib/devices/syncReport.ts)), plus commit ids, counts and the error kind. It never gets the URL, a path, a title or a git error message. Normalizing drops the scheme, credentials, default port and a trailing `.git`, and lowercases the host. The path keeps its case, except on github.com, gitlab.com and bitbucket.org, where `Ada/Thesis` and `ada/thesis` are one repository. A self-hosted server may hold both, so its paths are compared as written.
- **Sync state is a command, not a cache.** `universe_git_sync_status` reads the repository on demand. It reads HEAD and its upstream, ahead and behind, uncommitted changes, and what the autocommit loop remembers about its last fetch, push and error ([`sync_status.rs`](source:src-tauri/src/universe/sync_status.rs)). It also places other devices' heads in this repository's history, which turns "the heads differ" into "your iPad is 2 commits behind".
- **Commands are short-lived and acknowledged.** `open`, `sync_now` and `ping` wait on the site for two minutes. An `open` names what to open (a document id, a notes-relative path, a page or a search). That is the one place a path or a person's words reach the site, and only when they ask for it. The target handles each once, checks a paper or note belongs to the universe it has open, and acks with done, or failed and a reason code ([`commands.ts`](source:src/lib/devices/commands.ts)). The ack carries nothing else, with no title, file name, search text or error message. The sender polls the command for about 10 seconds so the assistant can say what happened, and names what it sent from its own library ([`send.ts`](source:src/lib/devices/send.ts)). The site deletes a command ten minutes after it was sent. Routes are notes-relative, so a path means the same note on every device.
- **One controller.** A device running Ultraresearch asks for a 45-second lease on each request, which the site grants to one device per account. Ultraresearch is offered only in the main window, the one that runs presence, so the session that wants the lease and the request that asks for it are never in different windows ([`availability.ts`](source:src/lib/ultra/availability.ts)).

## Alternatives considered

- **Websockets or server-sent events.** They would bring latency well under a second, but the host can't hold connections, and a broker such as Pusher adds a third party that would see every device's traffic.
- **Long polling.** Each waiting request occupies a PHP worker for its whole length on a shared host, and the app's HTTP client times out at 60 seconds.
- **Commits as the signal.** Devices could infer each other's state from git alone, with no new server code. Git can't say whether a device is online, can't carry an "open this" command, and can't tell a device that hasn't synced from one that's off.
- **A device id from Rust.** `universe/lock.rs` keeps a machine id, but not on Windows or Android, and routines already record the renderer's id in files that sync. That id moved to [`identity.ts`](source:src/lib/devices/identity.ts) and joined the durable backup instead.

## Consequences

- With Ultraresearch running on one device, the others reach the site every 2 seconds while they're open. That is about 30 requests a minute per device, inside the site's per-token limit.
- Without it, a command can take up to 15 seconds to land on a visible device, and longer on a hidden one. The assistant says "queued for 2 minutes" rather than waiting.
- A phone in the background doesn't poll, so it reads as asleep, and gets a command when it comes back within two minutes.
- `ahead` and `behind` are as of each device's last fetch. A device that hasn't fetched recently can read as in sync when it isn't. The local-history comparison corrects for this once the heads have been fetched here.
- Machines are told apart by name only, because the renderer has nothing better. The machine id in `universe/lock.rs` is a file in the app's data folder, so a copied profile carries it along. Two machines with the same name look like one, a phone has no name to compare, and renaming a computer turns awareness off there until it's turned on again.
- Two machines that share a profile still share one device id, the one routines record. If both opt in, they share one row on the account and overwrite each other. Giving presence an id of its own needs a fingerprint a copied profile can't carry, such as a hardware id read in Rust.
- Every device must normalize a remote the same way. A change to the rules changes the hash, and devices on the old and the new version then read as different universes until they update. The tests beside `syncReport.ts` pin the hash for a set of remotes.
- The site's privacy terms describe the registry. Changing what a device reports means updating them.
