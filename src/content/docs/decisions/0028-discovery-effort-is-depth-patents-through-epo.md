---
title: "Effort sets discovery depth, not catalogues, and patents come from EPO"
description: "Every effort level searches every paper catalogue, effort scales queries and results instead, and patent search goes through EPO Open Patent Services with each user's own key."
sidebar:
  label: "0028 Effort sets discovery depth, not catalogues, and patents come from EPO"
decision:
  number: "0028"
  status: "accepted"
  date: "2026-11-14"
---

## Context

The assistant's `find_papers_online` tool chose its catalogues by effort level. Low searched arXiv alone, Medium (the default) added OpenAlex, High added Crossref, and only Mad Hatter reached Semantic Scholar, which was held back because it rate-limits anonymous use. The model could narrow that set but never widen it. So at the default level the assistant saw half of what the Discover tab searches, and Low allowed a single tool call per turn.

That mixed up two different costs. Searching another catalogue is a parallel HTTP request inside one `discover` call, and costs no model tokens. What does cost tokens and time is how many results come back to the model, extra model calls for re-ranking and query expansion, and more tool calls.

Separately, there was no patent search. None of the four catalogues indexes patents, and no free patent API works without registration. EPO's Open Patent Services, Lens.org and the USPTO's Open Data Portal all need an account and a key.

## Decision

**Effort scales depth.** Every level searches all four paper catalogues. `DiscoveryBudget` in [`aiSettings.ts`](source:src/stores/aiSettings.ts) sets how many of the model's queries fan out, how many results each list pulls, how many fused results reach the model, and whether the assistant re-ranks and adds queries. The model can still narrow the catalogues. Low allows two tool calls instead of one.

**Patents come from EPO Open Patent Services**, a fifth Discover source and a separate `find_patents` tool over the same `discover` command. OPS covers patents worldwide and is free to registered users up to a weekly fair-use limit. Each user brings the consumer key and secret of their own EPO app, kept in the universe's settings like the OpenAlex and Semantic Scholar keys. Patents are off by default in Discover, and the assistant only searches them when it calls `find_patents`. Results from one patent family merge into one.

## Alternatives considered

- **Keep effort-gated catalogues, but let the model widen them.** This still leaves the default level unaware of half the catalogues unless the model thinks to ask.
- **Ship one shared EPO key, or proxy searches through the site.** EPO's terms tie the free allowance to a registration, and a key bundled in the app can be extracted. A proxy would make every user share one weekly allowance.
- **Lens.org.** It returns patents and papers in one JSON API, but access is granted on request and only for non-commercial use.
- **USPTO.** US patents only, and its search API moved into the Open Data Portal during 2026.
- **Patents as another catalogue in `find_papers_online`.** Patent queries filter by applicant, CPC class and date, and every query spends the user's weekly allowance, so a separate tool that runs only when asked fits better.
- **The EPO secret in the keychain.** That would split one universe's catalogue keys across two stores. They stay together in plain text, as [security and privacy](../architecture/security-and-privacy.md) describes.

## Consequences

- At every level the assistant searches what the Discover tab searches. Low and Medium make more catalogue requests per call than before. That costs no model tokens, but Semantic Scholar's anonymous rate limit shows up more often as a failed source.
- Patent search needs one setup step from each user, and fails with a message pointing at **Settings → Integrations** until it's done.
- Patents can't be imported into the library, because it's built around DOIs and arXiv ids. They open on Espacenet.
- The EPO client parses XML, the format the OPS reference guide documents. Its live behavior hasn't been checked against a real key in the tests in the app's repository.

## Evidence

[`epo.rs`](source:src-tauri/src/commands/epo.rs), [`discover.rs`](source:src-tauri/src/commands/discover.rs), [`findPapersOnline.ts`](source:src/lib/ai/tools/builtin/findPapersOnline.ts), [`findPatents.ts`](source:src/lib/ai/tools/builtin/findPatents.ts).
