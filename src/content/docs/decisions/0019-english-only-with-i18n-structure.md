---
title: "English only, with the i18n structure kept"
description: "Translated locales were deleted, but react-i18next and its namespaces stayed, so another language can be added without touching components."
sidebar:
  label: "0019 English only, with the i18n structure kept"
decision:
  number: "0019"
  status: "accepted"
  date: "2026-06-18"
---

## Context

`react-i18next` arrived on 2026-05-09 (`2301dac7`) with English, British English, Romanian and Simplified Chinese. German followed within days. `e6b338d0` deleted every locale except English on 2026-06-18, about 2,700 lines of translation files, along with the language selector.

The reason wasn't recorded. The commit is titled `editor-pdf-outline` and has no body. The likely driver, from the code, is that translations weren't reaching the interface. At that commit 29 of the 190 component files called `useTranslation`, so most text was hard-coded in English whichever locale was chosen, and the locales needed upkeep on every string change. That is inference.

## Decision

Ship English only, and keep the plumbing. [`i18n/index.ts`](source:src/i18n/index.ts) still loads namespaces through `react-i18next`, and `SUPPORTED_LANGUAGES` has one entry. Its comment describes the way back, which is to add a folder under `locales/`, register it in `resources`, and add it to `SUPPORTED_LANGUAGES`.

Language detection stays too, as a helper that resolves to the default until more locales exist. A stored `en` or `en-GB` from an older version migrates to `en-US`.

## Alternatives considered

Removing i18n entirely isn't recorded as having been weighed. As analysis rather than history, it would drop a dependency and the indirection, at the cost of re-extracting strings later.

## Consequences

- Only a minority of components use `t()`, so adding a language later needs a large extraction pass first, not just a translation file.
- New strings can go either way, which keeps that pass growing. Keep namespace files registered in `src/i18n/index.ts` and typed in `src/i18n/types.ts`.
- Removing the selector means there's no user-visible language setting.

## Evidence

`2301dac7`, `71591c23`, `e6b338d0`. [`i18n/index.ts`](source:src/i18n/index.ts), [`AGENTS.md`](source:AGENTS.md).
