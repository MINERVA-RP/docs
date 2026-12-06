---
title: "PDF dark mode sits behind an optional permission"
description: "The Chrome extension's PDF dark mode registers its content script at runtime, once the user grants access to all sites, instead of declaring it in the manifest."
sidebar:
  label: "0030 PDF dark mode sits behind an optional permission"
decision:
  number: "0030"
  status: "accepted"
  date: "2026-11-10"
---

## Context

PDF dark mode came from a standalone extension, PDF Invert, which declared a content script for `<all_urls>`, in every frame, in its manifest. A PDF can open from any address, so the script has to be able to run anywhere.

The Minerva extension could only reach arXiv, OpenReview, PMLR and the local import bridge. A manifest content script for every site would make Chrome ask for access to all sites at install. For an install from the Chrome Web Store, Chrome would also disable the extension on update until the user accepted, including for people who never wanted dark mode.

## Decision

`<all_urls>` is an optional host permission. The popup requests it when the user switches PDF dark mode on. The service worker then registers the content script with `chrome.scripting.registerContentScripts`, and unregisters it when the switch goes off or the permission is withdrawn. The only new required permissions are `scripting` and `storage`, and neither shows a warning.

## Alternatives considered

- **A manifest content script, as PDF Invert had.** The simplest, and dark mode would need no prompt. Rejected for the install and update prompts above, and because every user's pages would run the script.
- **`activeTab` only.** It reaches a tab only after a click on the extension, so no PDF would open dark by itself. This is analysis, not something that was built.

## Consequences

- Someone who never switches dark mode on sees no prompt, and no page runs the script.
- Switching it on shows Chrome's warning about all websites. The popup says why before the click.
- Tabs opened before the switch went on have no script. The popup injects one into the current tab when it opens.
- The registration is checked on install, browser start, permission changes and switch changes, so it can't outlive the permission or the setting.

## Evidence

[`pdf-dark/background.js`](source:chrome-extension/pdf-dark/background.js), [`pdf-dark/popup.js`](source:chrome-extension/pdf-dark/popup.js), [`manifest.json`](source:chrome-extension/manifest.json).
