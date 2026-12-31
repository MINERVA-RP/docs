---
title: "Online services"
description: "The boundary between the app and the online services it uses, and what each one does."
---

Minerva keeps a universe in files on your disk, but the app isn't self-contained. It talks to the Minerva site (a Laravel app), a static host for update files, and third-party APIs called directly from the device.

The hard dependency is sign-in. A build with no access to the site stops at the login screen, because there's no guest or local-only mode. Everything else on the site is optional, and everything behind the login screen that doesn't need the site keeps working without it.

```mermaid
flowchart LR
  subgraph Device
    App[Minerva app]
    Ext[Browser and VS Code extensions]
    Clients[Claude and other MCP clients]
  end
  Ext -- loopback --> App
  Clients -- loopback --> App
  App -- "sign-in, shares, links, telemetry, feedback" --> Site[Minerva site]
  App -- "git over HTTPS" --> Site
  App -- "any other remote" --> Git[Other git hosts]
  App -- "signed updates" --> Updates[Updates host]
  App -- "direct HTTPS" --> APIs[arXiv, OpenAlex, Crossref, Semantic Scholar, Hugging Face]
  App -- "your keys" --> AI[AI providers]
  Ext -- "version list" --> Site
  Viewer[Link viewer's browser] -- "ciphertext only" --> Site
```

## The sign-in gate

[`App.tsx`](source:src/App.tsx) renders only `AuthScreen` until `isSessionValid(session)` is true. That check is local. A session must exist, its email must be verified, and its `expiresAt` must be in the future. Once past it, the app works offline.

Accounts are created on the website, with an invite code. **Forgot your password?** and **Don't have an account? Register** open it in the browser. Sign-in posts to `/api/auth/login` and gets a bearer token, which every other call to the site carries. See [Security and privacy](security-and-privacy.md#where-secrets-live) for where it's kept.

Two consequences of how this is written:

- **The local expiry doesn't renew.** Requests such as the heartbeat push the server's expiry forward (60 days by default), but the app only updates its copy in `refreshMe`, and only the email verification view calls that. So the app returns to the login screen when the expiry recorded at sign-in passes, even on an active install, and signing in again needs the site.
- **A revoked token doesn't end the session.** Only `refreshMe` clears a session on a 401. Heartbeat and analytics ignore a refusal, and git reports it as a failed pull or push. The app stays open, and calls that need the site fail until the local expiry passes or the person logs out.

### Cloud workspaces and organizations are per account

The site keeps organizations, cloud workspaces and organization sharing off for an account until an admin turns them on. Until then, their routes (`/git`, `/api/repositories`, `/api/organizations`, `/api/shares`) answer 403, with `{"error": "cloud_not_enabled"}` on the API. The account reply from `/api/auth/*` carries the flag as `user.cloud_enabled`, and `hasCloud(session)` in [`minerva.ts`](source:src/stores/minerva.ts) reads it. A session saved before the site sent the flag counts as off.

While it's off, the app hides what would be refused (the cloud workspace list in the universe picker, the cloud workspace details in Settings, and **Send in Minerva**). The share inbox stops polling. Web links and device awareness don't depend on it.

[`accountRefresh.ts`](source:src/lib/accountRefresh.ts) keeps the flag current. It reads `/api/auth/me` at launch, every 15 minutes, and on window focus once 5 minutes have passed, and keeps only the reply's `user` (`refreshAccount` in [`auth.ts`](source:src/lib/auth.ts)). A refusal or an error changes nothing, so this doesn't alter the two consequences above.

## Minerva services

| Service | What uses it | Optional | Code |
| --- | --- | --- | --- |
| Accounts and sign-in | The gate above. `/api/auth/*` | No | [`auth.ts`](source:src/lib/auth.ts), [`minerva.ts`](source:src/stores/minerva.ts), [`AuthScreen.tsx`](source:src/components/auth/AuthScreen.tsx) |
| Universe sync (cloud workspaces) | Git smart HTTP at `/git/<uuid>.git`, plus `/api/repositories` for the universe picker and Settings | Yes. Any git remote works, or none | [`session.rs`](source:src-tauri/src/commands/session.rs), [`git_push_relay.rs`](source:src-tauri/src/git_push_relay.rs), [`git_autocommit.rs`](source:src-tauri/src/universe/git_autocommit.rs), [`CloudWorkspaces.tsx`](source:src/components/auth/CloudWorkspaces.tsx) |
| Web share links | **Share as web link**. `/api/web-shares`, viewers at `/s/<slug>` | Yes | [`webShare.ts`](source:src/lib/webShare.ts), [`web_share.rs`](source:src-tauri/src/commands/web_share.rs), [`WebShareDialog.tsx`](source:src/components/share/WebShareDialog.tsx) |
| Organization sharing | **Send in Minerva**. `/api/organizations`, `/api/shares`. The inbox polls at launch, at sign-in, every 5 minutes and on window focus | Yes | [`orgShare.ts`](source:src/lib/orgShare.ts), [`orgShareInbox.ts`](source:src/stores/orgShareInbox.ts), [`org_share.rs`](source:src-tauri/src/commands/org_share.rs) |
| Device awareness | **Settings → Devices**, the Dashboard's Devices block, and the assistant's device tools. `PUT /api/devices/{id}` from the main window at the pace the site sets (2 s to 5 min), `/api/device-commands` for commands between devices. See [Device awareness](#device-awareness) | Off until the person turns it on | [`presence.ts`](source:src/lib/devices/presence.ts), [`api.ts`](source:src/lib/devices/api.ts), [`devices.ts`](source:src/stores/devices.ts) |
| Update manifests | The desktop updater, 30 seconds after launch and then every 30 minutes. Static files on `updates.aboutminerva.com`, not the Laravel app | Yes. No account needed | [`updater.rs`](source:src-tauri/src/commands/updater.rs), [`updateStore.ts`](source:src/stores/updateStore.ts), [`tauri.conf.json`](source:src-tauri/tauri.conf.json) |
| Analytics | `emit()` into a local queue, flushed to `/api/events/batch` | Off until the person opts in | [`analyticsEmit.ts`](source:src/lib/analyticsEmit.ts), [`analytics.ts`](source:src/lib/analytics.ts), [`analytics.rs`](source:src-tauri/src/commands/analytics.rs) |
| Heartbeat | `/api/heartbeat` at launch and every 30 minutes | No switch. Analytics consent doesn't cover it | [`heartbeat.ts`](source:src/lib/heartbeat.ts) |
| Feedback | The **Send feedback** dialog. `/api/feedback` | Yes. Only when someone sends one | [`FeedbackDialog.tsx`](source:src/components/feedback/FeedbackDialog.tsx), [`feedback.rs`](source:src-tauri/src/commands/feedback.rs) |
| Crash reports | No service of their own. They reach the site through analytics and feedback | Yes | [`crash_watch.rs`](source:src-tauri/src/crash_watch.rs), [`crash_report.rs`](source:src-tauri/src/commands/crash_report.rs), [`errorCapture.ts`](source:src/lib/errorCapture.ts) |
| Claude skill | A zip at `/minerva-skill.zip`, installed into Claude by hand. The app never fetches it | Yes | The site builds it. It drives [`mcp_server.rs`](source:src-tauri/src/commands/mcp_server.rs) |
| Extension updates | Each extension reads `/extensions/latest.json`. The Firefox manifest also names an `update_url` on the updates host. The Chrome extension also gets updates with the desktop app, from the folder the app keeps up to date | Yes. VS Code has `minerva.checkForUpdates` | [`chrome-extension/updates.js`](source:chrome-extension/updates.js), [`browser_extension.rs`](source:src-tauri/src/commands/browser_extension.rs), [`firefox-extension/background.js`](source:firefox-extension/background.js), [`updates.js`](source:vscode-extension/src/updates.js) |

Signed out, the app shows only the login screen, so the last column below mostly covers a token the app holds but the site refuses. The checks still matter if the gate ever changes.

| Service | Site unreachable | No token, or token refused |
| --- | --- | --- |
| Accounts and sign-in | The form shows **Can't reach the server.** A session already held keeps working | Login screen. A 401 is only acted on in `refreshMe` |
| Universe sync | Commits stay local. Pull and push failures notify once per distinct message. The picker shows **Couldn't load your cloud workspaces** | No bearer header is added, so git fails with no prompt (`GIT_TERMINAL_PROMPT=0`). Settings shows **Synced with the cloud. Sign in or reconnect to see its details.** |
| Web share links | Creating fails with an error in the dialog. Remembered links stay listed. Viewers can't open a link while the site is down | **Web link** is disabled with the reason as its tooltip, and the menu entry is hidden |
| Organization sharing | The inbox keeps its last list and tries again on the next tick. Sending fails with an error | Polling stops, the inbox empties and **Send in Minerva** is hidden. The same happens while organizations are off for the account |
| Device awareness | Settings shows **Couldn't reach the Minerva server. Retrying…** and keeps the last list. Requests back off from 5 seconds to 5 minutes, and a focus retries early | Presence stops until the session changes. Settings shows why, and the device tools say to sign in |
| Update manifests | A background check fails silently and tries again. A manual check shows the error | Not applicable |
| Analytics | Rows stay in the local queue, oldest dropped past the cap | The flusher does nothing while it has no token. A rejected batch stays queued |
| Heartbeat | Ignored | Skipped with no token. A refusal is ignored |
| Feedback | The dialog says why beside its button, and the draft is kept | Sending is disabled with the reason shown. A refusal shows as an error |
| Crash reports | As analytics and feedback | As analytics and feedback |
| Claude skill | Can't be downloaded. An installed copy keeps working, since it only uses the local MCP server | Not applicable |
| Extension updates | The extension stays on its version, silently | Not applicable |

## Device awareness

Each device the person opts in keeps one row on the account ([0045](../decisions/0045-device-awareness-through-the-account.md)). The main window's presence loop sends a `PUT /api/devices/{id}` with the device's name, kind, app version, whether its window is visible, whether it runs Ultraresearch, and one sync entry for the open universe. The reply lists the account's devices, says which one holds the Ultraresearch controller lease, hands over any commands waiting for this device, and sets `poll_after_ms`.

```mermaid
sequenceDiagram
  participant Mac as Mac (Ultraresearch)
  participant Site as Minerva site
  participant iPad
  Mac->>Site: PUT /devices/mac {controller: true}
  Site-->>Mac: devices, lease, poll_after_ms 2000
  Mac->>Site: POST /devices/ipad/commands {open paper}
  iPad->>Site: PUT /devices/ipad
  Site-->>iPad: commands [open paper]
  iPad->>Site: POST /device-commands/{id}/ack {done}
  Mac->>Site: GET /device-commands/{id}
  Site-->>Mac: done
```

- **The sync entry** comes from `universe_git_sync_status`, read on start, on focus, after every autocommit event and every 2 minutes, not on each request. The universe is a hash of its normalized remote URL. Peers' heads go back into the same command, which places them in this repository's history for the comparison Settings and the assistant show ([`syncReport.ts`](source:src/lib/devices/syncReport.ts)).
- **Commands** are `open` (a route from [`appRoutes.ts`](source:src/lib/appRoutes.ts), notes-relative), `sync_now` and `ping`. The target handles each once and acks it. A paper or note is refused when the target has another universe open.
- **A sync pass is judged by what it leaves behind.** On desktop `universe_git_autocommit_now` resolves whether or not the pull and the push went through, so [`syncPass.ts`](source:src/lib/devices/syncPass.ts) reads `universe_git_sync_status` after the pass and treats an error kind (a conflict, or a failed commit, pull or push) as not synced, both for **Sync now** here and for a `sync_now` from another device. Being ahead or behind afterwards isn't a failure, because a universe with no remote stays that way.
- **An ack is a status and a reason code.** Its body is `{device, status: "done", result: {}}` or `{device, status: "failed", result: {reason}}`, where `reason` is one of `COMMAND_FAILURE_REASONS` in [`types.ts`](source:src/lib/devices/types.ts). The title of what was opened and the text of an error stay in the target's own notification. The sender reads only the code, turns it into a sentence, and names what it sent from its own library ([`send.ts`](source:src/lib/devices/send.ts)).
- **The loop starts after boot.** The first request collects the commands queued for this device, and the site hands each one over once. So presence waits until the app has opened its universe or shown the picker, and a command is checked against the universe open when it's handled, not the one the request reported.
- **Other windows** don't run presence. Settings or the assistant there fetch `GET /api/devices` when they need the list.

The backend also has `/api/universes` routes for syncing individual objects and blobs. This app doesn't call them, because cloud workspaces are git.

## Third-party APIs

None of these go through the Minerva site or need a Minerva account. Each is called directly from the device.

| API | Used for | Credential | Code |
| --- | --- | --- | --- |
| arXiv | Import, discovery search, the newest-papers feed | None | [`fetch/arxiv.rs`](source:src-tauri/core/src/fetch/arxiv.rs), [`search.rs`](source:src-tauri/src/commands/search.rs), [`feeds.rs`](source:src-tauri/src/commands/feeds.rs) |
| OpenAlex | Metadata and references, discovery search, an author's works, recommendations, the rising-papers feed | Optional key per universe | [`pipeline/openalex.rs`](source:src-tauri/core/src/pipeline/openalex.rs), [`search.rs`](source:src-tauri/src/commands/search.rs), [`recommendations.rs`](source:src-tauri/src/commands/recommendations.rs) |
| Crossref | Metadata, discovery search | Optional contact email per universe | [`pipeline/crossref.rs`](source:src-tauri/core/src/pipeline/crossref.rs), [`search.rs`](source:src-tauri/src/commands/search.rs) |
| Semantic Scholar | Discovery search | Optional key per universe | [`search.rs`](source:src-tauri/src/commands/search.rs) |
| Hugging Face | Daily Papers feed. On desktop, downloads of Whisper and Kokoro models | None | [`feeds.rs`](source:src-tauri/src/commands/feeds.rs), [`local_models.rs`](source:src-tauri/src/commands/local_models.rs) |
| Hacker News, Europe PMC | Discovery feeds | None | [`feeds.rs`](source:src-tauri/src/commands/feeds.rs) |
| GitHub releases | On desktop, the Pandoc and Typst downloads Export offers when neither is installed | None | [`tools.rs`](source:src-tauri/src/commands/export/tools.rs). See [Export](export.md) |
| OpenReview | Import by link, the person's submissions and their reviews, posting replies | The person's OpenReview session. Guests are refused since mid-2026 | [`fetch/openreview_api.rs`](source:src-tauri/core/src/fetch/openreview_api.rs), [`openreview_service.rs`](source:src-tauri/core/src/fetch/openreview_service.rs). See [0032](../decisions/0032-openreview-session-and-device-cache.md) |
| alphaXiv | Its Hot, For you and Following feeds and the person's folders in Discover, an opt-in search source, the folders and notes in a paper's details panel, and the assistant's alphaXiv tools, all through its MCP server | The person's alphaXiv sign-in or API key, per device | [`alphaxiv.rs`](source:src-tauri/src/commands/alphaxiv.rs), [`tools.ts`](source:src/lib/ai/alphaxiv/tools.ts). See [0033](../decisions/0033-alphaxiv-through-its-mcp-server.md) |
| NeurIPS, PMLR | Import by link | None | [`src-tauri/core/src/fetch`](source:src-tauri/core/src/fetch) |
| DuckDuckGo, Wikipedia | The assistant's `web_search` tool | None | [`webSearch.ts`](source:src/lib/ai/tools/builtin/webSearch.ts) |
| Zotero | Import, sync and export, when configured | The person's key | [`fetch/zotero`](source:src-tauri/core/src/fetch/zotero), [`zotero_export.rs`](source:src-tauri/src/commands/zotero_export.rs) |
| AI providers | The assistant, when configured | The person's key or CLI login | [`ai_chat.rs`](source:src-tauri/src/commands/ai_chat.rs). See [AI subsystem](ai.md) |

A failure here stays with that source. Discovery reports per-catalog errors in `source_errors` while the others return results. Enrichment records the failure against that paper and moves on to the next step.

## Why it's built this way

- **Sync is plain git.** A universe is a folder and a cloud workspace is a bare repository served over smart HTTP, so moving away from the site means changing a remote.
- **Web links are encrypted on the device,** so the site stores ciphertext and can serve a viewer without ever holding the content.
- **Pushes go through a local relay** because the site's host cuts any request at 2.5 MiB without reporting an error. The relay uploads a big pack in chunks and git never knows.
- **Third-party keys belong to the person.** They live in the universe and calls go direct, so the site never sees them.

See the [decision records](../decisions/index.md) for the wider reasoning.

## Where to look

- [`src/lib/auth.ts`](source:src/lib/auth.ts) for sign-in, session refresh, and links out to the website.
- [`src/stores/minerva.ts`](source:src/stores/minerva.ts) for the session and the site URL.
- [`src-tauri/src/commands/session.rs`](source:src-tauri/src/commands/session.rs) for how the token reaches git.
- [`src-tauri/src/git_push_relay.rs`](source:src-tauri/src/git_push_relay.rs) for chunked pushes to the site.
- [`src-tauri/src/chunked_upload.rs`](source:src-tauri/src/chunked_upload.rs) does the same chunking for blobs and web link files.
- [`src/lib/siteApi.ts`](source:src/lib/siteApi.ts) for the JSON client sharing and device awareness use.
- [`src/lib/devices/`](source:src/lib/devices) for device identity, presence, sync comparison and commands between devices.
- [`src-tauri/src/universe/sync_status.rs`](source:src-tauri/src/universe/sync_status.rs) for the sync snapshot both git engines report.
- [`scripts/screenshots/mock-site.mjs`](source:scripts/screenshots/mock-site.mjs) for the smallest stand-in for the site's API.
