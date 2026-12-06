---
title: "Mac releases are signed with a Developer ID"
description: "The Mac app is signed with the Developer ID Application identity, so the keychain keeps trusting it across updates. It isn't notarized yet."
sidebar:
  label: "0039 Mac releases are signed with a Developer ID"
decision:
  number: "0039"
  status: "accepted"
  date: "2026-11-16"
---

## Context

Mac releases were ad-hoc signed (`signingIdentity: "-"`). An ad-hoc signature has no team behind it, so the only thing that identifies the app is the hash of its own code, and every build has a different one.

The login keychain holds the app's secrets on a Mac ([0020](0020-credentials-in-the-os-keychain.md)). An item's access list names the apps it trusts by their designated requirement, and for an ad-hoc build that requirement is `cdhash H"…"`, one build exactly. Its partition list says `cdhash:…` too. After an update the new build matches neither, so macOS asked for the login keychain password. The app reads or writes its session backup at startup, so the prompt appeared on the first launch after every update. With the auto-release watcher shipping several builds a day, people saw it on most launches.

## Decision

`npm run release` signs the Mac app with the Developer ID Application identity named in `APPLE_SIGNING_IDENTITY` in `.env`. Tauri signs the app, its frameworks and the main binary with it, and `build-macos-widget.mjs` signs the widget extension and its shim with the same identity. The release preflight refuses to build without the variable, and signs a throwaway binary first so a locked keychain, a key `codesign` may not use, or no route to Apple's timestamp server stops the release before the build. `--adhoc` builds ad-hoc on purpose. `tauri.conf.json` keeps `"-"`, so local builds still work on machines without the certificate.

A Developer ID build's designated requirement is the bundle identifier plus the team (`certificate leaf[subject.OU] = "<team id>"`), and its partition is `teamid:<team id>`. Both stay the same from one release to the next. A probe signed this way showed it. An item made by one build was read and updated by a second, differently built binary with no prompt. The app's entitlements, `disable-library-validation` and `audio-input`, need no provisioning profile.

The Mac stays on the login keychain. The data-protection keychain, which never prompts, needs a `keychain-access-groups` entitlement, and a probe showed macOS kills a Developer ID binary carrying that entitlement without a provisioning profile.

## Alternatives considered

- **A self-signed certificate.** It gives a stable designated requirement, but no team ID, so the partition list stays `cdhash:` and the password prompt would come back after each update.
- **Touching the keychain less.** Writing the session backup only when it changes would move the prompt from every update to every sign-in. It hides the cause without removing it.
- **The data-protection keychain with a provisioning profile.** No prompts at all, but it needs an App ID and a Developer ID profile from the developer portal, and moving every stored secret across. It remains the next step.

## Consequences

- The first signed release asks for the login password one last time, because items saved by ad-hoc builds trust only those builds. **Always Allow** adds the team's requirement, and later updates don't ask.
- Anything else macOS ties to the code signature, such as microphone permission, is granted to the team rather than one build.
- The signature carries the developer's name, which anyone can read with `codesign -dv`.
- The app isn't notarized. A quarantined download still needs `xattr -dr com.apple.quarantine`, and Gatekeeper calls it an "Unnotarized Developer ID" app. The one-line installer downloads with `curl`, which sets no quarantine flag.
- The release machine needs the certificate and its private key in its login keychain, unlocked, with `codesign` allowed to use the key. From an SSH session the keychain is usually locked, and the preflight says so.
- An ad-hoc release, from `--adhoc` or another machine, brings the prompt back for that update.
