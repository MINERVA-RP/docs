---
title: "Git uses the system binary on desktop, gix and libgit2 on mobile"
description: "Desktop shells out to git. On iOS and Android, gix handles local operations and libgit2 handles everything over the network."
sidebar:
  label: "0008 Git uses the system binary on desktop, gix and libgit2 on mobile"
decision:
  number: "0008"
  status: "accepted"
  date: "2026-05-11"
---

## Context

A universe, the folder a user opens as their library, can be a git repository, and an autocommit loop commits, pulls and pushes it (`53a5c738`, 2026-05-06). Desktop has shelled out to `git` since the Tauri migration. Phones have no `git` binary, and the sandbox wouldn't allow spawning one, so the mobile ports (`3fed02aa`) needed a library.

## Decision

The engine depends on the platform and the operation. iOS and Android are the same.

| Platform | Operations | Engine |
| --- | --- | --- |
| Desktop | Everything | System `git` through `tokio::process` |
| iOS, Android | Init, status, discover, commit, show | `gix`, pure Rust |
| iOS, Android | Clone, fetch, pull, push | `libgit2` through `git2` |

Commands keep the same names everywhere, so the renderer rarely branches. Where it must, it reads `capabilities.gitSystemBinary`. `git_exec` returns an error on mobile, because arbitrary git commands need a shell.

## Alternatives considered

These are recorded in the source:

- **`gix` on desktop.** [`Cargo.toml`](source:src-tauri/Cargo.toml) rejects it for parity, because it doesn't fully match git's CLI output for the commands `git_exec` accepts.
- **`gix` for mobile push.** Its send-pack protocol isn't production-ready, and its SSH path shells out to a binary mobile can't run. `eddb9f18` added libgit2 for this on 2026-06-19.
- **`gix` for mobile clone.** This shipped first, and `4f5d1ec2` dropped it on 2026-06-21. In iOS File Provider folders its object store couldn't read back the pack it had just written, so checkout failed ([`git_ios.rs`](source:src-tauri/src/commands/git_ios.rs)).

## Consequences

- Mobile builds compile libgit2 and OpenSSL from C. Android's NDK needs `AR` and `RANLIB` pinned ([Android git](../mobile/android-git.md)), and its OpenSSL knows no root certificates, which led to the `git-trust` crate in [0022](0022-core-and-git-trust-crates.md).
- Mobile commits build a tree straight from the worktree, so there is no staging area and the UI hides stage and unstage there (`c5666724`). Each commit then writes its tree into `.git/index`, because libgit2's checkout uses the index to decide which files a pull deletes, and without it files created on the phone survived a delete or move made on another device ([`worktree_commit.rs`](source:src-tauri/src/universe/worktree_commit.rs)).
- A mobile pull writes the incoming files with a safe checkout against the old commit, then moves the branch, so a pull that's cut short can't leave the branch ahead of the folder.
- A mobile sync pass takes a per-repository lock so the `gix` commit and the `libgit2` network step can't interleave. The git widget's commit, pull and push take the same lock.
- Desktop inherits the user's `git`, its config and its SSH setup. Mobile has to supply its own credentials and host-key trust.

## Evidence

`53a5c738`, `3fed02aa`, `eddb9f18`, `4f5d1ec2`, `5beabbe0`, `c5666724`. [`git2_net.rs`](source:src-tauri/src/git2_net.rs), [`git_ios.rs`](source:src-tauri/src/commands/git_ios.rs), [`git_autocommit_ios.rs`](source:src-tauri/src/universe/git_autocommit_ios.rs).
