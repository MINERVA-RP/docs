---
title: "The phone app navigates with a tab bar"
description: "A bottom tab bar with a page stack per tab replaces the swipe-in navigation drawer on phones, keeping the tab model underneath."
sidebar:
  label: "0029 The phone app navigates with a tab bar"
decision:
  number: "0029"
  status: "accepted"
  date: "2026-11-14"
---

## Context

On an iPhone, and on Android 14 and later, the compact layout showed no navigation at all, with no tab bar, no title bar and no back button. Every place in the app was a row in a drawer that a swipe in from the left edge opened. On iOS that edge means "back" in every other app, and there was no other way back. A round menu button appeared only where edge swipes couldn't work. Screens were the desktop's, narrowed. The paper reader dropped its header and toolbar, and the assistant kept its chat list beside the conversation. Next to the apps people compare it with, YouTube and alphaXiv, it didn't read as a phone app.

## Decision

Phones get the structure native apps use, which is a bottom tab bar with four places, each with its own stack of pages.

- **Home** is a feed of papers to read next, built from the Discover feeds.
- **Library** is the paper list, with Notes and Lists segments.
- **Assistant** is the chat, full screen.
- **You** holds the account and everything the drawer listed.

A top bar shows the place's title and actions, or back and the page title on a pushed page. Back is a button, the iOS edge swipe (which follows the finger) and Android's back gesture.

The tab model stays. Each section's root is a tab (`dashboard`, `home:papers`, `research-assistant`, and a new `you` kind). `stores/phoneNav` watches the active tab and treats any other tab that becomes active as a page pushed on the current section. Popping a page closes its tab after the slide.

## Alternatives considered

Neither of these was built, so their costs are analysis.

- **Keep the drawer, add a visible menu button everywhere.** Smallest change, but navigation stays two taps away and the left edge still isn't back on iOS.
- **A separate phone router beside the tab model.** Cleaner to reason about on its own, but every "open this paper" call site in the app would need a phone branch. Steering the existing tab activations keeps them working unchanged.

## Consequences

- Narrow desktop windows are compact too, so they get the tab bar.
- A page you leave on a phone is closed, as in native apps. "Reopen closed tab" doesn't record these pops.
- The `you` tab kind is hidden from wide layouts' tab strips (`BAR_HIDDEN_TAB_KINDS`).
- The demo reel's phone pass moves through the tab bar.

## Evidence

[`phoneNav.ts`](source:src/stores/phoneNav.ts), [`components/phone/`](source:src/components/phone/PhoneTabBar.tsx), [`Layout.tsx`](source:src/components/Layout.tsx), [`androidBack.ts`](source:src/lib/androidBack.ts).
