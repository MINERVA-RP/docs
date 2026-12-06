---
title: "An auto-release watcher replaced GitHub Actions"
description: "Dedicated machines watch main and release every substantive change, and the GitHub Actions workflows were deleted, so there is no hosted CI."
sidebar:
  label: "0017 An auto-release watcher replaced GitHub Actions"
decision:
  number: "0017"
  status: "accepted"
  date: "2026-06-13"
---

## Context

Early releases ran from the `release.yml` GitHub Actions workflow. `61550a6f` (2026-05-16) added `npm run release` for local builds, with the tag still firing the workflow as what its header called a cross-platform safety net. `5f00737e` commented out that trigger on 2026-05-29. `a0e27f98` added the watcher on 2026-06-13. `fe9b0014` deleted both workflows on 2026-08-17.

The reasons weren't recorded. Those commits have no bodies, and the last is titled `workflow-remove`. Two details in the deleted files hint at the pressure, as inference only. `ci.yml` cancelled superseded runs to save "matrix minutes", and it ran a full bundle on three operating systems, while its lint, format and clippy steps were advisory and blocked nothing.

## Decision

[`scripts/auto-release.py`](source:scripts/auto-release.py) runs on a dedicated clone on a Mac and on a Windows machine, checking `origin/main` every 10 minutes by default.

- **Mac.** When `main` has unreleased commits, it runs `npm run release`, then the Linux build in Docker, then the Android release. Each step resumes after a failure, and a release lands even if a later step can't run.
- **Windows.** When the version in `package.json` changes, it builds and publishes the Windows manifest.

It skips commits that are only release or build-output noise, which stops it releasing its own commits in a loop. iOS builds separately through Xcode Cloud.

## Consequences

- Every substantive push to `main` ships to users as a patch release, with no review step in between.
- The tests gate a release. Before anything is built, each pipeline runs `npm run typecheck`, `npm test` and `npm run test:rust`, and a failure stops the release until a commit that passes lands. This was added on 2026-11-23, after a failing Rust test had shipped in six releases. On 2026-11-24 the Mac pipeline added Biome and clippy ahead of the tests. Nothing runs the iOS cross-compile, so it has to be run by hand before pushing.
- Action cycles run `git reset --hard`, with local changes stashed first, so the watcher must never point at a checkout you develop in. The build-output commit takes only the generated schemas and `Cargo.lock`. Any other change fails the step and the build runs again, because unfinished source edits had been committed and shipped as build output five times.
- Releases depend on specific machines being on, with Docker running and signing keys in the environment.
- State and logs live outside the repository, so the force-sync can't delete them.

## Evidence

`61550a6f`, `5f00737e`, `a0e27f98`, `fe9b0014`, `780da518`. [`auto-release.py`](source:scripts/auto-release.py), [`release.mjs`](source:scripts/release.mjs).
