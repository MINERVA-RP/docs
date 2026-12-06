---
title: "The launch intro paints from index.html and runs on the compositor"
description: "The owl-and-name intro is markup and CSS inlined into index.html at build time, animating only opacity and transform, so it shows on the first frame and stays smooth while the bundle loads."
sidebar:
  label: "0057 The launch intro paints from index.html and runs on the compositor"
decision:
  number: "0057"
  status: "accepted"
  date: "2026-11-26"
---

## Context

Minerva's window showed nothing of its own until the bundle had loaded and React had rendered, and the loading screen after that was a list of boot steps in small type. A short brand intro on launch, the owl and the name, should cover that wait rather than add to it. The bundle is large enough that parsing and evaluating it keeps the main thread busy for a noticeable part of a second on a desktop, and longer on a phone, which is exactly when the intro plays.

## Decision

- **The stage is in the page, not the bundle.** The `rp-boot-stage` Vite plugin inlines the lockup's markup, a small inline script and `src/brand/boot.css` into `index.html`, so the stage paints on the window's first frame. The markup comes from the same path data (`src/brand/marks.ts`) that `BrandLockup.tsx` renders for the loading screen, so the two match exactly and the stage can hand over to it without a visible change.
- **Vector paths, not images or text.** The owl is traced from the app icon, one path per piece of the drawing, and the wordmark is outlined from Newsreader, the display face. Nothing waits for a font or an image, and both follow the theme's ink colour.
- **Opacity and transform only.** Each piece of the owl and each letter is its own `<svg>` layer that moves about its own origin. WebKit, WebView2 and WebKitGTK run those animations on the compositor, so the intro doesn't stall while the bundle evaluates.
- **The stage never outlasts both the intro and the first render.** `releaseBootStage()` from `App`'s first effect (or from the error boundary) waits only for the intro to end. A launch whose first screen renders before the intro ends waits for the rest of it, at most about 1.25 seconds from the first frame.
- **Only the launch gets the intro.** The inline script plays it on the main window, with no reduced-motion preference. Other windows get the still lockup. Builds for the screenshot harness and the website's demo leave it out.

## Alternatives considered

- **A React component.** It would paint only once the bundle had loaded, after the wait it is meant to cover.
- **Lottie or a video.** Either brings a runtime or a file to load before the first frame, and a video can't follow the theme.
- **Drawing the outline in** (animated `stroke-dashoffset`, or a `clip-path` wipe). WebKit animates those on the main thread, so the intro would stutter while the bundle parses.
- **Native launch animations per platform.** Android can animate its splash icon, but the iOS launch screen is static and the desktop has none, so there would be several implementations that still had to hand over to the page.

## Consequences

- On a fast machine a launch can show the intro for up to about 1.25 seconds longer than the app needed to render.
- Changing the logo means tracing it again into `marks.ts`. `boot.css` repeats the lockup's aspect ratios.
- `agent.screenshot()`, which uses WKWebView's own snapshot, can't capture the intro mid-animation.
- Android's native splash now gives way when the stage paints rather than when React renders.

## Evidence

[`bootStage.ts`](source:src/brand/bootStage.ts), [`boot.css`](source:src/brand/boot.css), [`lib/bootStage.ts`](source:src/lib/bootStage.ts), [`Splash.tsx`](source:src/components/Splash.tsx), [`vite.config.mts`](source:vite.config.mts).
