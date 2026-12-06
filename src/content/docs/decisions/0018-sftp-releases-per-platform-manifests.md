---
title: "Updates publish over SFTP with per-platform manifests"
description: "Update artifacts upload to a self-hosted site over SFTP, with one manifest per target so each platform can ship its own version."
sidebar:
  label: "0018 Updates publish over SFTP with per-platform manifests"
decision:
  number: "0018"
  status: "accepted"
  date: "2026-06-14"
---

## Context

The updater has always pointed at a self-hosted site, not at GitHub Releases. Its endpoint arrived with the updater itself (`7a69c2b6`, 2026-05-08). `release.yml` did publish to GitHub, but only as draft releases and as a fallback.

The path to the site changed twice:

1. **One shared manifest, then one per platform.** A single `latest.json` meant a Mac-only release could drop the Windows entry. `3f1e8941` (2026-05-19) split it, so that macOS and Windows "ship at independent versions."
2. **A git repository, then SFTP.** Until `dd5d4f25` (2026-06-14), a release copied installers into the website's repository, then committed and pushed it. That commit moved to SFTP. Its only stated reason is the comment "no more git site repo." The likely driver is the cost of storing installers in a repository whose pushes deploy the site. That is inference.

## Decision

[`release.mjs`](source:scripts/release.mjs) uploads a versioned folder of artifacts and rewrites only the manifests for platforms built in that run, at `updates/app/{{target}}-{{arch}}/latest.json`. Connection details come from `.env`. Tauri's updater verifies each download against the public key in [`tauri.conf.json`](source:src-tauri/tauri.conf.json).

## Alternatives considered

Nothing records GitHub Releases being weighed as the update source. The deleted `release.yml` only ever produced drafts.

## Consequences

- A release can be a single platform, and platforms can sit at different versions.
- Moving to per-platform manifests stranded installed builds on the old path, so `--bridge-legacy` wrote the old file once for builds at v0.3.16 and earlier.
- The endpoint is compiled in. The updater accepts a stored override per check, but no setting in the app exposes it. It has already changed host several times, so a new host needs a bridge from the old one.
- Each release machine holds SFTP credentials and the signing key. A compromised host can't forge an update without that key.
- The release flow prunes only local artifacts, keeping three versions. Uploaded versions stay on the host unless someone runs `prune-releases.mjs --remote`.
- iOS and Android update through their stores and don't use this path.

## Evidence

`7a69c2b6`, `3f1e8941`, `dd5d4f25`, `91c855a8`, `fe9b0014`. [`release.mjs`](source:scripts/release.mjs), [`deploy-lib.mjs`](source:scripts/deploy-lib.mjs), [`prune-releases.mjs`](source:scripts/prune-releases.mjs), [`build-update-manifest.mjs`](source:scripts/build-update-manifest.mjs).
