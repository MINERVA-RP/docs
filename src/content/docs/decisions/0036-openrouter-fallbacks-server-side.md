---
title: "OpenRouter fallback models run on OpenRouter's side"
description: "An OpenRouter provider keeps an ordered list of fallback models, sent as OpenRouter's own `models` parameter rather than retried by the app."
sidebar:
  label: "0036 OpenRouter fallback models run on OpenRouter's side"
decision:
  number: "0036"
  status: "accepted"
  date: "2026-11-15"
---

## Context

The free models on OpenRouter come and go. A provider's free variant can disappear for a while, a busy one rate-limits, and the chat then shows the error. A provider held one model, so the only fix was to edit it by hand and try another.

OpenRouter accepts an ordered `models` list on a chat request. When a model errors before answering, OpenRouter tries the next one in the same request and charges for the model that answered.

## Decision

An OpenRouter provider has an ordered `fallbackModels` list beside its model, set in its settings form. Every request for the provider's main model carries the list, and `run_openai_compat` sends the main model and the fallbacks together as `models`. Other provider kinds don't show or send it. The answering model comes back as a `model` chat event and is shown in the API call trace.

## Alternatives considered

None of these was built, so their costs are analysis.

- **Retrying in the app, across any providers.** It would cover Anthropic, OpenAI and Ollama, and could fall back from OpenRouter to a local model. It costs a round trip per failed model, and it means deciding which errors are worth a retry, which `streamRetry.ts` already does for a single model. OpenRouter makes that decision for its own errors, so its `models` parameter gets the same effect for the case that prompted this, free models, with no extra round trips. A cross-provider chain can come later if someone needs one.
- **Pointing users at `openrouter/free`.** That router picks a random free model that supports the request. It needs no code and still works as a model or fallback id, but the user doesn't choose the models or their order.

## Consequences

- OpenRouter's docs don't give a maximum length for `models`, so the form doesn't cap the list. A long list could be refused.
- With native tools on, a fallback that can't call tools can't answer a chat. The form warns about it, and also about a paid model listed behind free ones.
- The fast model, used for suggestions as you type, has no fallbacks.
