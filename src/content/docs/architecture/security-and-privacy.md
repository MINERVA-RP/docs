---
title: "Security and privacy"
description: "Where Minerva keeps secrets, what the app lock and local servers do and don't protect, and exactly what leaves the device."
---

Minerva is a local app that trusts the person at the computer and the account they run it under. A universe is plain files, and any process running as that user can read them, along with most of the app's settings. The design effort goes into keeping credentials out of the wrong files, keeping web pages away from the local servers, and being explicit about what goes over the network.

For the services themselves, see [Online services](services.md).

## Where secrets live

| Secret | Where | At rest |
| --- | --- | --- |
| Login session token | localStorage (`research-platform.session.v1`), copied to the keychain, and held in memory on the Rust side for git | Plain text in the webview's storage. The keychain copy is a backup that survives a reinstall |
| Git access tokens | Keychain, service `com.research.platform.git`, one entry per host | Keychain |
| SSH private keys (iOS, Android) | Keychain, account `ssh:<host>`. Desktop uses the system's ssh and holds no key | Keychain |
| App-lock passcode | Keychain, service `com.research.platform.app`, account `applock.passcode.v1` | Argon2id hash only |
| AI provider API keys | Keychain, account `ai-provider-key:<provider id>`. If the keychain refuses, localStorage for that session | Keychain, or plain text on the fallback |
| Outside MCP server tokens and environment | Keychain, account `mcp-client:<server id>` | Keychain |
| OpenReview session | Keychain, account `openreview-session`, and held in memory by [`openreview_api.rs`](source:src-tauri/core/src/fetch/openreview_api.rs). Without a keychain, memory only for that run | Keychain |
| OpenReview password | Keychain, account `openreview-password`, only with **Remember my password** | Keychain |
| alphaXiv API key or sign-in tokens | Keychain, account `alphaxiv-credentials`, and held in memory by [`alphaxiv.rs`](source:src-tauri/src/commands/alphaxiv.rs). Without a keychain, memory only for that run | Keychain |
| MCP bearer token | App `settings.json`, field `mcpToken` | Plain text |
| Word add-in tokens | The add-in's `localStorage` in Word, and the app `settings.json`, field `wordAddin.connections` | Plain text in Word. Only a SHA-256 hash in the app |
| Word add-in TLS key (Mac) | `word-addin/localhost-key.pem` beside the app's `settings.json`, readable only by the account | Plain text |
| OpenAlex, Semantic Scholar, EPO and Zotero credentials | `<root>/.research-platform/settings.json` | Plain text |
| Web link keys (link-only shares) | In the link itself, which this device remembers in localStorage (`minerva.webShares`) so **Copy link** works later | Plain text |
| Account password, web link passwords | Never stored | |

The keychain is the login keychain on macOS, the data-protection keychain on iOS, Credential Manager on Windows, the Secret Service on Linux, and SharedPreferences with the Android Keystore on Android. Linux needs a running Secret Service. Without one, storing a token or a passcode fails. The Mac doesn't use the data-protection keychain because it only serves apps with a keychain-access-groups entitlement, which a Developer ID app can carry only with a provisioning profile. The login keychain trusts an app by its code signature. Releases are signed with a Developer ID, so that trust survives updates. An ad-hoc build is trusted one build at a time, so it asks for the login password after each update ([0039](../decisions/0039-mac-releases-signed-with-developer-id.md)).

The app's `settings.json` lives in `research-platform/` under `~/Library/Application Support` on macOS, `~/.config` on Linux and `%APPDATA%` on Windows, and in private app storage on iOS and Android. Beyond the MCP token it holds recent universes and a mirror of an allow-listed set of preferences (`FILE_KEYS` in [`durableState.ts`](source:src/lib/durableState.ts)). The mirror exists because a reinstall can wipe a webview's localStorage. `stripSecretsForMirror` blanks every provider's `apiKey` before it's written, so AI keys don't reach this file. They survive a reinstall through the keychain.

Two limits are accepted:

- The live session token sits unencrypted in localStorage, and so does an AI key on a machine whose keychain refuses it, such as Linux with no Secret Service running. [`providerKeys.ts`](source:src/lib/ai/providerKeys.ts) leaves the key there so the assistant keeps working.
- `.research-platform/` is kept out of git, but a folder sync tool such as Dropbox copies it, API keys included.

## Signing in

The Minerva account is a website account, and the app holds a session token for it (see the table above). The website decides what a sign-in takes, so the app has two ways in, and both end with the same token ([decision 0041](../decisions/0041-account-sign-in-through-the-browser-with-emailed-codes.md)):

- **Through the browser.** [`account_sign_in.rs`](source:src-tauri/src/commands/account_sign_in.rs) opens the site's `/app/sign-in` page with a PKCE challenge, the S256 hash of a verifier that only this run of the app knows. The person signs in there and confirms. The site sends a one-time code to the app, on desktop to a loopback port opened for this sign-in, and on a phone to `research-platform://oauth/minerva`. [`auth.ts`](source:src/lib/auth.ts) then trades the code and the verifier for the token. The site accepts only those two redirects, and the code is worthless without the verifier.
- **Email and password in the app.** The site answers a right password with a challenge and emails a 6-digit code. The token comes back only for the code.

Every password sign-in, on the website and in the app, needs the emailed code, and there's no setting to turn it off. A passkey sign-in on the website skips the code, because the authenticator has already checked the person. The code protects against a leaked or reused password, but not against someone who controls the mailbox, since password resets go to the same inbox. A password reset revokes every session token, so a stolen token stops working.

## App lock

The app lock is a gate over the UI. It encrypts nothing.

[`App.tsx`](source:src/App.tsx) draws [`LockScreen`](source:src/components/security/LockScreen.tsx) over the content rather than replacing it, so a re-lock keeps open tabs. [`PrivacyShade`](source:src/components/security/PrivacyShade.tsx) hides native child webviews, which paint above the DOM regardless of z-index.

- **Passcode.** It must be at least 4 characters, enforced in Rust as well as the UI. [`applock.rs`](source:src-tauri/src/commands/applock.rs) stores an Argon2id hash with a random salt, and the renderer only ever learns whether a candidate matched. After 5 wrong tries the keypad cools down for 30 seconds. That cooldown is in the renderer, and the verify command doesn't throttle.
- **Biometric.** It uses Touch ID and Windows Hello through `robius-authentication`, and Face ID, Touch ID and BiometricPrompt through the Tauri plugin on mobile. On desktop the OS password is deliberately not offered, so a computer login can't stand in for the app passcode. Linux has no backend and uses the passcode.
- **When it locks.** It locks at every launch, and on return from the background past the **Auto-lock** grace. [`appLock.ts`](source:src/lib/security/appLock.ts) watches `visibilitychange` only, because window blur also fires when focus moves into the app's own child webviews. Switching to another app while Minerva's window stays visible doesn't lock it.
- **Privacy screen.** It is an opaque cover on desktop, `FLAG_SECURE` on Android, and a blur overlay on iOS.
- **Forgot passcode.** The lock screen signs in to the account again, through the browser or with the password and emailed code. If it's the same account as the session, the passcode is cleared, the lock turned off and the old token revoked. A different account changes nothing, so someone with their own account can't open the app this way.

What it doesn't do:

- Files on disk, localStorage and `settings.json` stay readable to anyone with access to the account.
- Background work carries on while locked. That is git autocommit, the import bridge, and the MCP server, whose read tools still answer.
- The enabled flag is a localStorage value. If the passcode's keychain entry goes missing, the app switches the lock off rather than trap the person behind it.

## Local servers

All of these bind to `127.0.0.1` only, so nothing on the network reaches them.

| Server | Port | Running | Authentication | Exposes |
| --- | --- | --- | --- | --- |
| Import bridge ([`import_server.rs`](source:src-tauri/src/commands/import_server.rs)) | 53117 | Always on desktop | None, plus a Host check | `GET /status` returns the last universe's path and the app version. `POST /import` opens the import dialog with a link filled in |
| MCP server ([`mcp_server.rs`](source:src-tauri/src/commands/mcp_server.rs)) | 53118 | Desktop, off until enabled | Bearer token, plus a Host check | The assistant's tools, as MCP `tools/list` and `tools/call` |
| Git push relay ([`git_push_relay.rs`](source:src-tauri/src/git_push_relay.rs)) | Random | Every platform | Per-run secret in `X-Minerva-Relay` | Forwards git's requests to the signed-in backend, adding the session token itself |
| Word add-in ([`word_addin`](source:src-tauri/src/commands/word_addin/mod.rs)) | HTTPS on the first free port from 53119 to 53123 (Mac), and `/word/v1` on 53117 | Desktop, off until set up in Settings | Bearer token per paired Word, plus a Host check and CORS for the add-in's origin | Library search, CSL-JSON for papers, citation formatting, opening a paper |
| Browser sign-in callback ([`account_sign_in.rs`](source:src-tauri/src/commands/account_sign_in.rs)) | Random | Desktop, only while a sign-in waits | The sign-in's `state` | `GET /callback` takes the website's one-time code. It's useless without the PKCE verifier, which never leaves the app |

**The Host check** stops DNS rebinding. A remote page can rebind its own hostname to `127.0.0.1`, but its requests still carry that hostname, and `loopback_only` refuses anything not addressed to a loopback host.

**The import bridge** is unauthenticated on purpose, because the browser extensions call it with no token. Its own routes send no CORS headers, so a web page can't read `/status`, and `/import` only accepts `application/json`, which a cross-origin page can't send without a preflight that fails. Any local process can call it, and so learn the universe's path. An import still needs the person to confirm it in the dialog, and the bridge can't start one by itself. The `research-platform://import` deep link takes the same path, so any page or app can raise the dialog, but no further. `POST /extension/setup`, which the Chrome extension's popup sends, has the same defenses. Any local process can call it, and all it does is write the app's own extension files into the app's settings folder and bring Settings forward. The `X-Minerva-Extension` header on `/status` is only displayed in Settings, after the bridge drops values that aren't short words and version numbers.

**The Chrome extension's PDF dark mode** needs access to every site, because a PDF can open from any address. That access is an optional permission, asked for only when the person switches dark mode on, and the content script is registered only while it's granted and the switch is on. The script reads a frame's content type, the type and address of its `<embed>` and `<object>` elements, and its size and URL fragment. It adds an overlay, and tells the extension's own service worker whether the frame holds a PDF. It sends nothing off the device. Its settings, including the sites switched off, sync through the person's Chrome profile. See [decision 0030](../decisions/0030-pdf-dark-mode-behind-an-optional-permission.md).

**The Word add-in** is a web page from `https://aboutminerva.com/word/` running inside Word, so it needs a browser's way in, unlike the extensions. Its routes live under `/word/v1` and answer nothing but `status` until the person sets the add-in up in Settings. CORS is sent only to `https://aboutminerva.com` (and the add-in's dev server, in debug builds), and a request from any other origin is refused outright. A Word installation gets a token by pairing. `POST /word/v1/pair` brings Minerva forward with a confirmation showing a code the add-in also shows, and only **Allow** returns a token. One request can wait at a time, and no more than five can start in ten minutes. The app keeps only each token's SHA-256 and compares in constant time, and Settings lists every paired Word with **Disconnect**. Any local process can ask to pair, but only the person can allow it.

On the Mac, WebKit won't let an HTTPS page fetch plain `http://127.0.0.1`, so the app serves the same routes over HTTPS with a certificate it makes for `localhost` and `127.0.0.1`. It is an ECDSA key and a self-signed leaf certificate, not a certificate authority, valid for at most 825 days and remade within 30 days of expiry. **Add to Word** trusts it in the login keychain for SSL only, which macOS asks the account password for, and **Remove from Word** takes the trust back and deletes it. The key sits in the app's data folder with owner-only permissions. A process running as the person could read it and impersonate `https://localhost` to their own browsers, but such a process already controls the account. A managed Mac may refuse to trust the certificate, and then the add-in can't connect there. Windows and Linux don't touch the certificate store, because Chromium (WebView2, and Chrome or Edge for Word on the web) allows an HTTPS page to reach `http://127.0.0.1`, after its Local Network Access permission, which Word on the web has to delegate to the add-in's frame. See [decision 0048](../decisions/0048-word-citations-through-a-hosted-add-in.md) and [the Word add-in](word-addin.md).

**The MCP server** compares its token in constant time. The token is a random UUID, generated on first use and replaced with **Regenerate**. Any process running as the user can read it from `settings.json`, and the VS Code extension does exactly that. Read tools then run immediately, including networked ones. A tool is treated as a write tool if it declares the `write` permission or `requiresApproval`, and those wait up to 5 minutes for a person to answer an approval card. Tools switched off in Settings aren't advertised. See the [AI tools reference](../reference/ai-tools.md).

## Work that runs unattended

A [routine](ai.md#routines) reads text nobody has looked at, such as abstracts and web pages, with no person watching, so a page could try to instruct the model. [`routines/runner.ts`](source:src/lib/ai/routines/runner.ts) keeps the model's reach read-only. Tools that write aren't offered as tools it can run. A short list of them (`PROPOSABLE_TOOLS`) is intercepted and recorded as a proposal, and only a person approving it on the Routines page runs the call. Deleting isn't on that list, so a routine can't even ask. Tools from outside MCP servers carry `write` and `network` and require approval, so they're never offered.

## Outside MCP servers

[`mcp_client.rs`](source:src-tauri/src/commands/mcp_client.rs) connects to servers the person adds. A stdio server is a program spawned with the person's own rights, and an HTTP server gets the call and any bearer token over the network. Every call to either goes through chat's approval card ([`mcp/clientTools.ts`](source:src/lib/ai/mcp/clientTools.ts)), and [`catalog.ts`](source:src/lib/ai/mcp/catalog.ts) keeps these tools out of Minerva's own MCP server, so one connected app can't reach another through Minerva. A malicious server can still lie about what a tool does, and a stdio server runs code as soon as it's added, which is why Settings warns to connect only servers you trust.

## Webviews and capabilities

**Main windows** load only the bundled frontend. `on_navigation` allows `tauri://localhost`, loopback hosts and `about:`, and hands anything else to [`externalUrlGuard.ts`](source:src/lib/externalUrlGuard.ts) to open outside. `on_new_window` is always denied.

**Embedded pages** exist only on desktop. The web widget and AI panels are Tauri child webviews from [`embedded_webview.rs`](source:src-tauri/src/commands/embedded_webview.rs), each its own document with no access to the host's DOM. They share one cookie store, navigate freely, and can't open native windows. Requests are routed through the host. They also can't call Minerva's commands. [`ipc_guard.rs`](source:src-tauri/src/ipc_guard.rs) lets only the app's own webviews through, by label, and refuses everything else whatever URL the page is on. See [decision 0025](../decisions/0025-only-app-webviews-call-commands.md). Extension code runs in sandboxed frames inside the main window, and [Extensions](extensions.md) explains what keeps it from the commands. On iOS and Android these links open in `SFSafariViewController` or a Chrome Custom Tab instead.

**Capabilities** ([`src-tauri/capabilities`](source:src-tauri/capabilities)) apply to the `main` and `main-*` windows, and they govern Tauri plugin commands such as dialogs, notifications and the updater. Minerva's own commands are registered through `invoke_handler` in [`lib.rs`](source:src-tauri/src/lib.rs) and aren't listed in those files. [`build.rs`](source:src-tauri/build.rs) declares no app manifest, so capabilities don't restrict those commands, and `ipc_guard.rs` is what does.

So the host renderer has full authority, which covers files, PTY, keychain and arbitrary HTTP. Script injected into it would too, and these are what stand in the way:

- **Rendering.** The markdown pipeline ([`markdownProcessor.ts`](source:src/lib/markdownProcessor.ts)) sanitizes URL attributes, and keeps an address inside the app (`rp://`) only on a link. In notes it parses HTML and keeps only GitHub's allowlist. That means no script, style, event handlers, iframes or forms, and ids and names prefixed with `user-content-` so they can't shadow the document's own properties. Everywhere else, AI replies included, HTML stays text. See [decision 0059](../decisions/0059-notes-render-html-as-github-does.md). KaTeX runs with `trust` off and Mermaid with `securityLevel: 'strict'`. Search snippets render as text nodes.
- **Document previews.** Spreadsheets, Word files and slides from the library are drawn in this window. Workbooks are read with `cellHTML: false`, since SheetJS otherwise copies a rich-text cell's text into the table unescaped, and the table is rebuilt from an allowlist by [`sanitizeHtml.ts`](source:src/lib/sanitizeHtml.ts) before it's added. Both are in [`spreadsheetPreview.ts`](source:src/lib/spreadsheetPreview.ts). [`docxPreview.ts`](source:src/lib/docxPreview.ts) turns off docx-preview's embedded HTML parts, which it would show in an unsandboxed same-origin `<iframe srcdoc>`, and cleans symbol codes and link targets that it writes into the page unescaped. pptx-preview never decodes the XML text it puts into `innerHTML`, so slide text arrives as text. EPUBs render in epub.js's sandboxed iframe with scripts off. Untrusted markup is never assigned to `innerHTML`.
- **CSP.** It offers little here. `tauri.conf.json` sets `csp: null`, and the meta policy in `index.html` allows inline script, `eval` and any `https:` source. No app code needs inline script beyond the theme and font boot script in `index.html` and `quick-entry.html`, but removing `'unsafe-inline'` isn't safe yet. In development, the React plugin injects its refresh preamble as an inline script, and on Android WebViews without `DOCUMENT_START_SCRIPT`, wry injects Tauri's initialization scripts as inline `<script>` tags, adding their hashes only to a CSP header, never to a meta policy. Without them the app has no IPC. A strict policy has to come from Tauri's own `csp` setting, with each library's needs checked on every platform, and would also have to drop `https:` from `script-src`, which Excalidraw's tweet and gist embeds load scripts from.
- **File commands.** `fs_*` commands aren't scoped to the universe, by design, because LaTeX projects, git repositories and Obsidian vaults live elsewhere. [`fs.rs`](source:src-tauri/src/commands/fs.rs) denies known credential locations such as `~/.ssh` and browser profiles. Its own comments call this defense in depth, not a boundary.
- **Git commands.** `git_exec` allows a fixed list of subcommands, a rebase only to continue or abort one, and refuses options such as `-c`, `--exec-path` and `--upload-pack`, and the `ext::` and `fd::` transports.

## Updates

Desktop updates are minisign-signed. The public key is in `plugins.updater.pubkey` in [`tauri.conf.json`](source:src-tauri/tauri.conf.json) and repeated as `UPDATER_PUBKEY` in [`updater.rs`](source:src-tauri/src/commands/updater.rs). The private key stays on the release machines. The plugin verifies on download but not on install, so a build reloaded from the on-disk cache is re-verified by `verify_cached_installer` first, which stops a local attacker planting bytes there.

That signature is the only integrity check. The macOS build is signed with a Developer ID but not notarized, and the Windows installer isn't signed. The one-line installers download over HTTPS and don't check the minisign signature. The stored `updateServerUrl` can change where the app looks, but not which key it trusts. Mobile updates come from the stores.

Installed from the download page, the browser extensions don't update themselves. They read a version list and link back to the page. The Chrome extension can instead run from a folder the desktop app keeps ([decision 0031](../decisions/0031-the-app-keeps-the-chrome-extension-up-to-date.md)). The app embeds the extension's files, so they come with the app's minisign-signed update, and the extension reloads itself from that folder. The folder is writable by the person's account, as any unpacked extension's folder is, so a local process could change the code Chrome loads next. The VS Code extension downloads an update, requires its URL to be on the site, and compares its SHA-256 to the same list before installing, after asking.

## Git credentials and git-trust

**The session token** goes only to the Minerva site. On desktop, [`session.rs`](source:src-tauri/src/commands/session.rs) gives each git run that reaches a remote (clone, fetch, pull, push, ls-remote) the override `http.<base>.extraHeader=Authorization: Bearer …`. Git applies it only under the site's URL, so other remotes never receive it, and it never lands in `.git/config`. [`git_cli.rs`](source:src-tauri/src/git_cli.rs) passes it, and every other override, through git's environment (`GIT_CONFIG_COUNT`), not the command line, which any local account can read with `ps`. Only a git older than 2.31, which can't read the environment form, gets them as `-c`. Older remotes with a key in the path are rewritten when a universe opens.

**Git access tokens** ([`git_credentials.rs`](source:src-tauri/src/commands/git_credentials.rs)) are sent as HTTP Basic. On desktop they're passed the same way, on clones only. Pushes and pulls to third-party hosts use the system git's credentials. `git_credential_test` refuses to send a token unless the URL is `https` and its host matches the one it was stored for. `GIT_TERMINAL_PROMPT=0` stops a credential failure from hanging on a prompt.

**On mobile,** libgit2 authenticates clones, pulls and pushes through a credential callback in [`git2_net.rs`](source:src-tauri/src/git2_net.rs), so no token goes in a URL or `.git/config`.

**[`git-trust`](source:src-tauri/git-trust)** decides which servers mobile git trusts, in its own crate so its tests can run on a device with `npm run test:android:git`. Desktop git doesn't rely on it, because the system git brings its own trust store and `known_hosts`.

- **HTTPS on Android** ([`tls.rs`](source:src-tauri/git-trust/src/tls.rs)). The vendored OpenSSL knows no root CAs and can't read files, so the device's roots are loaded from memory. iOS uses SecureTransport.
- **SSH on iOS and Android** ([`ssh.rs`](source:src-tauri/git-trust/src/ssh.rs)). GitHub, GitLab, Bitbucket and Codeberg are pinned to their published host keys, and any other key for them is refused. Other servers are trusted on first use, after the person checks the fingerprint, and must match from then on.

When git refuses a repository for dubious ownership, the desktop layer adds that exact path to the global `safe.directory`, then retries. This is common for a universe on an external drive.

## What leaves the device

Apart from update checks and sign-in itself, nothing here runs before sign-in. Telemetry rows are tied to the account. Each request carries the session token, and the site stores `user_id` and `api_key_id` on every row.

### Heartbeat

[`heartbeat.ts`](source:src/lib/heartbeat.ts) posts the app version and platform at launch and every 30 minutes while there's a session. It doesn't check analytics consent, and there's no switch for it. The site records the account, the key, those two values and the IP address cut down to a /24 or /48 prefix. It also extends the session's server-side expiry.

### Usage analytics

Nothing is collected until the person opts in, through **Share usage analytics** in **Settings → Privacy & security** or the first-run setup. A person who was never asked counts as no. `emit()` checks consent on every call, before anything reaches the local queue, and turning it off deletes the queue. With consent, events wait in `analytics.db` (capped, oldest dropped) and go to `/api/events/batch` every 60 seconds, or sooner when 100 are queued.

Each batch carries the app version and platform, and each event its type, timestamp and props:

| Event | Props |
| --- | --- |
| `app_started` | Version, platform, signed in or not |
| `app_active_ping` | None. Every 5 minutes while the window has focus |
| `papers_imported` | Count |
| `feature_used` | Feature and kind identifiers |
| `search_performed` | Mode and a results bucket |
| `ai_message_sent` | Provider kind |
| `latex_compile` | Success, state, engine and a duration bucket |
| `git_clone`, `git_op` | Operation, success, shallow or not, and a duration bucket |
| `webview_load_failed` | Whether it had retried |
| `perf_timing` | Metric, kind, source and duration and page buckets |
| `error_occurred` | See below |

`error_occurred` is the exception to counts and identifiers. [`errorCapture.ts`](source:src/lib/errorCapture.ts) sends the error's name, its message (up to 500 characters), stack (up to 8,000), file, line and column, plus a fingerprint, severity, component, operation, component stack, occurrence count and any extra context the caller passed. It also captures every `console.error`. Only the route is scrubbed, down to a template such as `/paper/:id`. A message or stack is sent as captured, so one containing a file path or a title carries it.

The site keeps only the props its schema models for a known event type, and stores the same coarse IP prefix.

### Crash reports

[`crash_watch.rs`](source:src-tauri/src/crash_watch.rs) detects at the next launch that a release build on macOS or Linux died uncleanly, and [`crash_report.rs`](source:src-tauri/src/commands/crash_report.rs) notes WebKit content-process deaths on macOS and iOS. Windows and Android have no equivalent.

- **With analytics consent,** an `error_occurred` event goes up with a content-free summary, the cause, signal, crashed version and session length, and the Linux display session.
- **The details** (backtrace, journal lines, log tail) stay on the device unless the person accepts **Minerva closed unexpectedly last time. Report it?** and sends the result as feedback.

### Feedback

[`feedback.rs`](source:src-tauri/src/commands/feedback.rs) sends only when someone submits the dialog. It sends the comment, the files they attached, the app version and the platform. A report opened from an error prompt adds a block they can read first, under **Error details (included automatically)**, which can include the path of the open document.

With **Submit anonymously**, the request is still authenticated with the session token, but the site stores no user or key against it. Otherwise it's linked to the account.

### Everything else

| What | When | Contents |
| --- | --- | --- |
| Sign-in | At login | Email, password, device name, platform |
| Update check | 30 seconds after launch, then every 30 minutes on desktop | Target and architecture in the URL. No token |
| Inbox poll | At launch, at sign-in, every 5 minutes, on focus | Token only |
| Device awareness | Only once the person turns it on in **Settings → Devices**. Then at the pace the site sets, 2 seconds to 5 minutes | The device's id, name, platform, kind, app version and whether its window is visible. For the open universe, a hash of its normalized remote URL, the cloud workspace uuid if any, branch, commit ids, ahead, behind and uncommitted counts, and an error kind, never a URL, path, title or git message. A command to open something carries a document id, a notes-relative path, a page or a search. It waits two minutes for the other device, and the site deletes it ten minutes after it was sent. The answer to a command is done, or failed with a reason code, never a title or an error message. Turning it off deletes the device. See [0045](../decisions/0045-device-awareness-through-the-account.md) |
| Git sync | When enabled, to the chosen remote | Committed universe contents except `.research-platform/`. A cloud workspace holds them unencrypted |
| **Send in Minerva** | When sent | Title, metadata and files, not encrypted first |
| Web link | When created | Ciphertext, the salt, an access key the site keeps only as a hash, kind, sizes, expiry, whether it needs a password. For a link-only share with previews on, also the title and a paper's authors, venue and year, unencrypted |
| Import, search, feeds, enrichment | On use | Identifiers, titles, authors and queries, to the [third-party APIs](services.md#third-party-apis). The contact email goes to Crossref if set |
| Assistant | On use | Messages and attached context, to the provider the person chose. `web_search` queries go to DuckDuckGo and Wikipedia |
| OpenReview | At sign-in, then on use and every 15 minutes while **Watch my submissions** is on | Email and password at sign-in, then the session token, to api.openreview.net and api2.openreview.net. A posted reply carries the text and readers the person confirmed. Reviews come back and stay in `<userData>/openreview/`, outside every universe. See [0032](../decisions/0032-openreview-session-and-device-cache.md) |
| Extension update check | Browser extensions on start and when the popup opens. VS Code daily | Nothing about the user |
| Export tool download | When the person downloads Pandoc or Typst from the Export window | A plain download from GitHub, nothing about the user. The file must match its pinned SHA-256 before it's unpacked |

**Web links** use PBKDF2-HMAC-SHA256 with 600,000 rounds, then HKDF to split an AES-256-GCM key from an access key. A link-only share puts a random 256-bit key in the password's place, at 100,000 rounds, and carries it after `#k=` in the URL, which browsers don't send to the server. Anyone with the whole link can open it. See [0038](../decisions/0038-web-links-without-a-password.md). The file's id is bound in as authenticated data, so the server can't swap files within a link. See the scheme in [`web_share.rs`](source:src-tauri/src/commands/web_share.rs). The site makes a viewer prove the access key before serving ciphertext, and throttles wrong passwords per link and per IP. Anyone holding the site's database can still test guesses offline against the stored hash, at PBKDF2 cost, so a password link is as strong as its password. The viewer page has no cookies or analytics, a strict CSP, and runs note HTML through DOMPurify.

## Why it's built this way

- **AI keys moved to the keychain** because routines run unattended, and a paid key in plain text was a poor thing to leave around for them. See [decision 0027](../decisions/0027-ai-provider-keys-in-the-keychain.md).
- **The session token has a keychain copy** because a reinstall or an antivirus can wipe WebView2 storage on Windows, which would sign the person out.
- **File access is broad** because research spans folders the app doesn't own. A hard universe scope would break real features.
- **The import bridge needs no credential** because all it can do is ask the person to confirm.

See the [decision records](../decisions/index.md) for the wider reasoning.

## Where to look

- [`src/lib/durableState.ts`](source:src/lib/durableState.ts) for what's mirrored where, and why.
- [`src-tauri/src/commands/secret_store.rs`](source:src-tauri/src/commands/secret_store.rs) is the keychain wrapper.
- [`src/lib/analyticsConsent.ts`](source:src/lib/analyticsConsent.ts) is the consent gate.
- [`src/lib/analyticsEvents.ts`](source:src/lib/analyticsEvents.ts) holds the event vocabulary.
- [`src-tauri/src/lib.rs`](source:src-tauri/src/lib.rs) holds the main window's navigation guard and the command list.
- [`src-tauri/capabilities`](source:src-tauri/capabilities) holds plugin permissions per platform.
