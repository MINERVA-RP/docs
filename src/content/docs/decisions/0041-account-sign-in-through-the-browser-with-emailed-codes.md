---
title: "The account signs in through the browser, and passwords need an emailed code"
description: "The app signs in to the Minerva account on the website, with PKCE, so passkeys work there. Every password sign-in, on the site and in the app, also needs a code emailed to the account, with no way to turn it off."
sidebar:
  label: "0041 The account signs in through the browser, and passwords need an emailed code"
decision:
  number: "0041"
  status: "accepted"
  date: "2026-11-19"
---

## Context

The account was an email and a password, typed into the app or the website. A leaked or reused password was enough to sign in anywhere, and a stolen session token kept working after a password reset. Passkeys were the stronger fix, but the app's screens load from `tauri://localhost`, not from aboutminerva.com, so the webview can't use passkeys for the site's domain. Native passkeys need a different API on each platform. On Apple's they need the Associated Domains entitlement, which is commented out in [`entitlements.plist`](source:src-tauri/entitlements.plist) until releases carry a provisioning profile, and Linux has no passkey provider at all.

## Decision

- **The browser signs the app in.** [`account_sign_in.rs`](source:src-tauri/src/commands/account_sign_in.rs) opens the site's `/app/sign-in` with a PKCE challenge (RFC 7636) and waits for a one-time code, on a loopback port on desktop, and at `research-platform://oauth/minerva` on a phone (RFC 8252). [`auth.ts`](source:src/lib/auth.ts) trades the code and the verifier for the usual session token. Whatever the website asks for works in every app build, on every platform, with no native code, whether that is a passkey, or the password and the emailed code. The plumbing mirrors alphaXiv's sign-in ([0033](0033-alphaxiv-through-its-mcp-server.md)).
- **Email and password stay in the app** as the way around the browser.
- **Every password sign-in needs a 6-digit code emailed to the account,** on the site and through the app's API, and there's no setting to turn it off. A passkey sign-in skips it, because the authenticator has already verified the person. App builds from before the code don't send `mfa: "email"`, and the site tells them to update.
- **A password reset signs out everywhere.**

## Alternatives considered

- **Native passkeys in the app.** Blocked on Apple's entitlement, absent on Linux, and four separate integrations.
- **One-time passwords from an authenticator app (TOTP).** Stronger than email, but it can be switched off or lost, and it needs recovery codes. Every account already has a verified email.
- **A device-code flow** ("enter this code on the website"). It needs no redirect, but it adds a step on every sign-in, and a loopback port or the app's own link already reaches the app.

## Consequences

- When mail is down, nobody can sign in with a password, admins included. Someone with access to the server can then issue a code for a waiting sign-in.
- The code doesn't protect against someone who controls the mailbox, since password resets go to the same inbox. Passkeys do.
- Sessions issued before the code existed stay valid until they expire or are revoked.
- A phone that kills the app while the browser is open loses the waiting sign-in, and the person starts it again.
