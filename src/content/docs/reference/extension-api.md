---
title: "Extension API"
description: "What code in an extension sees as the global minerva, version 1."
editUrl: false
---

What code in an extension sees as the global `minerva`, version 1. This page is generated from the app's source, so it always matches the code.

Minerva checks every call against the extension that made it, and a refused call rejects with a plain message. See [Write an extension](../guide/write-an-extension.md) to build one, and [Extensions](../architecture/extensions.md) for how the host runs it. Defined in [`src/extensions/api.ts`](source:src/extensions/api.ts).

## Minerva

Reached as `minerva`.

| Member | Notes |
| --- | --- |
| `apiVersion: 1` |  |
| `extension.id: string` |  |
| `extension.version: string` |  |
| `frame: 'widget' \| 'settings' \| 'background'` | Which frame this code runs in. Each manifest entry gets its own kind. Background frames come in a later version. |
| `widget: MinervaWidget` | Only in widget frames. See [MinervaWidget](#minervawidget). |
| `net: MinervaNet` | See [MinervaNet](#minervanet). |
| `storage.device: KeyValue` | This device only. Removed with the extension. See [KeyValue](#keyvalue). |
| `storage.universe: KeyValue` | In the open universe, synced with it and readable by collaborators. Stays when the extension is removed. See [KeyValue](#keyvalue). |
| `secrets: MinervaSecrets` | This device's keychain. Never synced. See [MinervaSecrets](#minervasecrets). |
| `ui: MinervaUi` | See [MinervaUi](#minervaui). |
| `assets.url(path: string): Promise<string>` | A `blob:` URL, made inside the frame, for a file in the package. Frames load images, fonts and media only from `blob:` and `data:` URLs. |
| `theme: MinervaTheme` | See [MinervaTheme](#minervatheme). |

## MinervaWidget

Reached as `minerva.widget`.

| Member | Notes |
| --- | --- |
| `instanceId: string` |  |
| `config<T extends object>(): T` | The instance's config, saved in the space and synced with it. It starts as the manifest's defaultConfig. Never put secrets in it. |
| `setConfig<T extends object>(next: T): Promise<void>` |  |
| `setTitle(title: string \| null): Promise<void>` | The tile's title and subtitle. null puts back the default. |
| `setSubtitle(subtitle: string \| null): Promise<void>` |  |
| `onConfigChange<T extends object>(listener: (config: T) => void): Unsubscribe` |  |
| `onVisibilityChange(listener: (visible: boolean) => void): Unsubscribe` | A hidden tile's frame stays loaded. Pause work while it's hidden. |

## FetchInit

| Member | Notes |
| --- | --- |
| `method?: 'GET' \| 'HEAD' \| 'POST' \| 'PUT' \| 'PATCH' \| 'DELETE' \| 'OPTIONS'` |  |
| `headers?: Record<string, string>` |  |
| `body?: string` | Text only, up to 5 MB. |

## FetchResult

| Member | Notes |
| --- | --- |
| `ok: boolean` |  |
| `status: number` |  |
| `statusText: string` |  |
| `headers: Record<string, string>` | Lowercase names. Repeated headers are joined with ", ". |
| `body: string` | Up to 10 MB, decoded as UTF-8. |
| `url: string` | Where the response came from, after redirects. |

## MinervaNet

Reached as `minerva.net`.

| Member | Notes |
| --- | --- |
| `fetch(url: string, init?: FetchInit): Promise<FetchResult>` | Only to the origins in the manifest's permissions.network, plus any the person allowed through requestOrigin. Redirects to anywhere else fail. Rejects when the request can't be made. An HTTP error status resolves. |
| `requestOrigin(origin: string): Promise<boolean>` | Ask the person to let the extension reach one more origin, such as a self-hosted server. Resolves true if they allow it. |

## KeyValue

Values are anything JSON can hold. Each store has a 1 MB cap. Reached as `minerva.storage.device` and `minerva.storage.universe`.

| Member | Notes |
| --- | --- |
| `get<T>(key: string): Promise<T \| undefined>` |  |
| `set<T>(key: string, value: T): Promise<void>` |  |
| `delete(key: string): Promise<void>` |  |
| `keys(): Promise<string[]>` |  |

## MinervaSecrets

Reached as `minerva.secrets`.

| Member | Notes |
| --- | --- |
| `get(name: string): Promise<string \| null>` | Names are letters, digits, dots, underscores and hyphens. |
| `set(name: string, value: string): Promise<void>` |  |
| `delete(name: string): Promise<void>` |  |

## MenuItem

| Member | Notes |
| --- | --- |
| `id: string` |  |
| `label: string` |  |
| `disabled?: boolean` |  |
| `danger?: boolean` |  |

## MinervaUi

Reached as `minerva.ui`.

| Member | Notes |
| --- | --- |
| `notify(message: string, kind?: 'info' \| 'success' \| 'error'): void` | A notification in the app, under the extension's name. At most 5 in 10 seconds. |
| `confirm(options: { title: string; message?: string; confirmLabel?: string }): Promise<boolean>` | A question in the app's own dialog. One at a time from each extension. |
| `menu(items: MenuItem[], at: { x: number; y: number }): Promise<string \| null>` | Drawn by the app, since a frame's own menus can't leave it. `at` is in the frame's coordinates. Resolves with the chosen item's id. |
| `openUrl(url: string, options?: { external?: boolean }): Promise<void>` | An http or https page, in Minerva's browser, or the system browser with `external: true`. Only while the frame has focus or just after the person answered the extension's menu or question, and at most 3 in 10 seconds. |
| `openSettings(): Promise<void>` | This extension's settings page. |

## MinervaTheme

The frame's stylesheet sets the app's colors as CSS variables holding RGB triplets, used as `rgb(var(--fg-base))`. They are `--bg-base`, `--bg-surface`, `--bg-elevated`, `--bg-overlay`, `--bg-raised`, `--fg-base`, `--fg-muted`, `--fg-subtle`, `--border-base`, `--border-strong`, `--accent`, `--accent-strong` and `--accent-fg`, and the app's font is `--font-sans`. They follow the theme. Reached as `minerva.theme`.

| Member | Notes |
| --- | --- |
| `current(): { scheme: 'light' \| 'dark' }` |  |
| `onChange(listener: (theme: { scheme: 'light' \| 'dark' }) => void): Unsubscribe` |  |
