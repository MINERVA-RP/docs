---
title: "OpenReview sign-in, a device-only cache, and replies only the person posts"
description: "Minerva signs in to OpenReview with the person's password and keeps only the session in the keychain, caches reviews outside every universe, and posts a reply only from the person's own click."
sidebar:
  label: "0032 OpenReview sign-in, a device-only cache, and replies only the person posts"
decision:
  number: "0032"
  status: "accepted"
  date: "2026-11-14"
---

## Context

Minerva imported OpenReview papers anonymously through the public API. In mid-2026 OpenReview started answering guest reads of `/notes` and `/pdf` with `403 ChallengeRequiredError`, a browser check aimed at scrapers, so a signed-out import fails, and reviews were never readable anonymously for papers under submission anyway.

OpenReview has no personal access tokens. Its "Sign in with OpenReview" is OpenID Connect with identity scopes only (`openid`, `profile`, `email`), and it registers clients by hand. The one way a client reads reviews is the one its own Python client uses, which is `POST /login` with email and password, then `/mfa/verify` when the account has two-factor sign-in. The session it returns lasts at most a week.

Reviews of a paper under submission are confidential. Venues share them with the authors, and several (NeurIPS, ICML) ask that confidential material go only to tools that don't keep it. A universe can sync to a cloud workspace whose members aren't all authors of a given paper. OpenReview's terms ask users not to let a third party use the system on their behalf.

## Decision

- **Sign in with the password, keep the session.** [`openreview_account.rs`](source:src-tauri/src/commands/openreview_account.rs) sends the password to openreview.net and stores only the returned session in the OS keychain. With **Remember my password**, which is off by default, the password goes in the keychain too, so the session renews itself before it lapses. Without a working keychain (Linux with no Secret Service) the session lasts the run and nothing falls back to a plain file. Every request goes through one client in core, [`openreview_api.rs`](source:src-tauri/core/src/fetch/openreview_api.rs), which holds the session and reads errors by their `name` before their status, because OpenReview answers 403 for "sign in", "not allowed" and "prove you're human" alike.
- **Cache reviews on the device, outside every universe.** [`openreview_cache.rs`](source:src-tauri/core/src/fetch/openreview_cache.rs) keeps each forum under `<userData>/openreview/<profile hash>/`. Nothing about a review enters a universe unless the person writes it into a note, and each co-author signs in on their own computer. Reply drafts are the person's own notes in the paper folder and sync like any note.
- **Only the person posts.** [`openreview_post_reply`](source:src-tauri/src/commands/openreview.rs) runs from the room's Post dialog, which shows the exact text, the signature and the readers. No AI tool posts. The read tool, `read_openreview_discussion`, is left out of the MCP server, where read tools run without approval.

## Alternatives considered

- **Signing in through an embedded OpenReview page and reading its cookie.** It would avoid handling the password, but the app's embedded webviews share no cookie API with Rust today, and the page's own Turnstile check would sit in the middle. Analysis, not built.
- **Asking OpenReview for an OAuth scope or a registered client.** Not available to request through any documented process when this was written. Worth asking for. See Consequences.
- **Storing the forum in the paper folder**, so it syncs with the universe and co-authors share one copy. Rejected with the person who asked for the feature, because it puts confidential reviews in a cloud workspace and in front of members who aren't authors.
- **Letting the assistant post through an approval card**, like other write tools. Rejected, because a reply to a reviewer is outward-facing and can't be unsent, and an approval card is one click from a model's suggestion.

## Consequences

- A person without **Remember my password** signs in again about weekly, and alerts stop until they do. A session needing a 2FA code to renew raises one notification.
- Score history is what this device saw. Another computer starts its own history from its first look.
- Whether `/refreshToken` honours a bearer-only request is unconfirmed. Renewal falls back to a password sign-in when it doesn't.
- The approach depends on OpenReview's login endpoints and on its terms continuing to allow a client on the person's own device. If OpenReview offers a client registration or token, sign-in should move to it.

## Evidence

[`openreview_api.rs`](source:src-tauri/core/src/fetch/openreview_api.rs), [`openreview_account.rs`](source:src-tauri/src/commands/openreview_account.rs), [`openreview_cache.rs`](source:src-tauri/core/src/fetch/openreview_cache.rs), [`SubmissionRoom.tsx`](source:src/components/openreview/SubmissionRoom.tsx).
