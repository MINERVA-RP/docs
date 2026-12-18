---
title: "Write an extension"
description: "Build a Minerva extension, from its manifest to a widget and a settings page, using the Weights & Biases extension as the example."
---

An extension is a folder with a `manifest.json` and the JavaScript files it names. Minerva runs each of those files in a sandboxed frame and gives it one global, `minerva`, for everything it needs from the app. You can write it in plain JavaScript or in TypeScript with a bundler.

The [Weights & Biases extension](https://github.com/MINERVA-RP/wandb-extension) is the worked example on this page. It adds a widget that lists a team's runs and a settings page for the API key. Clone it to follow along.

## The manifest

`manifest.json` sits at the top of the folder. The W&B extension's looks like this.

```json
{
  "id": "wandb",
  "name": "Weights & Biases",
  "version": "0.1.0",
  "apiVersion": 1,
  "description": "Your W&B runs as a widget in any space.",
  "author": "Minerva",
  "homepage": "https://github.com/MINERVA-RP/wandb-extension",
  "license": "Apache-2.0",
  "contributes": {
    "widgets": [
      {
        "id": "runs",
        "name": "W&B runs",
        "description": "Recent and running runs for a team or user.",
        "entry": "dist/widget.js",
        "defaultConfig": { "entity": "", "project": "", "refreshSeconds": 60 }
      }
    ],
    "settings": { "entry": "dist/settings.js" }
  },
  "permissions": {
    "network": ["https://api.wandb.ai"]
  }
}
```

| Field | What it holds |
| --- | --- |
| `id` | Lowercase letters, digits and single hyphens, starting with a letter. It names the extension's data, so keep it the same across versions. |
| `name`, `version` | The name people see, and a version like `1.0.0`. A higher version installs as an update. |
| `apiVersion` | `1`, the [Extension API](../reference/extension-api.md) this page describes. |
| `minAppVersion` | Optional. The oldest Minerva that can install it. |
| `description`, `author`, `homepage`, `license` | Optional. Shown when installing. `homepage` must be an `https://` address. |
| `contributes.widgets` | Up to 20 widgets. Each has an `id`, a `name`, an `entry` script and optionally a `description` and a `defaultConfig` object. A widget's type is saved in spaces, so don't change its `id`. `glyph` is accepted, but this version shows a puzzle piece for every extension widget. |
| `contributes.settings` | Optional. The `entry` script for the extension's settings page. |
| `permissions.network` | Up to 20 origins the extension may fetch from, each an `https://` scheme and host. Plain `http://` is allowed only for `localhost`, `127.0.0.1` and `[::1]`. |

A package holds at most 2000 files and 50 MB.

## Scripts and frames

Each `entry` is one JavaScript file that imports nothing. Minerva runs it as a classic script in an empty page, so bundle your code into one file per entry. The W&B extension builds with esbuild in `iife` format. Your script builds its interface in `document.body`.

A widget's frame fills its tile and scrolls. A settings page grows with its content, so its frame is as tall as what you put in it.

The page already has a small stylesheet so plain HTML matches Minerva. Use the app's colors through CSS variables, such as `rgb(var(--fg-base))` and `rgb(var(--accent))`. They change with the theme, and the [Extension API](../reference/extension-api.md#minervatheme) lists them all.

The frame is a sandbox. What you might reach for, and what to use instead:

| In a web page | In an extension |
| --- | --- |
| `fetch`, `XMLHttpRequest`, WebSockets | `minerva.net.fetch`, to the origins in the manifest |
| Images, fonts or scripts from the web | Files in the package, through `minerva.assets.url` |
| `localStorage`, cookies | `minerva.storage.device` or `minerva.storage.universe` |
| API keys in settings | `minerva.secrets`, kept in the keychain |
| `alert`, `confirm`, context menus | `minerva.ui.confirm` and `minerva.ui.menu`, drawn by the app |
| Links, `window.open` | `minerva.ui.openUrl` |

Forms work. Handle the `submit` event and call `preventDefault`, as the W&B widget does when you pick a team.

## A widget

A widget reads its settings with `minerva.widget.config()`. The tile shows the widget's name, and `minerva.widget.setSubtitle` adds a line after it, such as the team the widget follows. They start as the manifest's `defaultConfig` and are saved in the space, so each copy of the widget has its own. Save changes with `minerva.widget.setConfig`. Never put a key or a token there, because spaces sync and collaborators can read them.

The W&B widget's start, cut down:

```ts
const { entity } = minerva.widget.config<{ entity: string }>();
if (!entity) showPicker();
else {
  await minerva.widget.setSubtitle(entity);
  const apiKey = await minerva.secrets.get('api-key');
  const res = await minerva.net.fetch('https://api.wandb.ai/graphql', {
    method: 'POST',
    headers: { Authorization: `Basic ${btoa(`api:${apiKey}`)}` },
    body: JSON.stringify({ query: RUNS_QUERY, variables: { entity } }),
  });
  showRuns(JSON.parse(res.body));
}
```

`minerva.net.fetch` resolves for any HTTP status and rejects only when the request can't be made, such as an origin the extension isn't allowed. Stop timers and polling when `minerva.widget.onVisibilityChange` reports the widget hidden.

## A settings page

A settings page has `minerva` too, apart from `minerva.widget`. The W&B page asks for the API key and saves it with `minerva.secrets.set`. It also takes the address of a self-hosted server, and asks for it with `minerva.net.requestOrigin`, which shows the person a question and resolves `true` if they allow it. A widget can open its extension's page with `minerva.ui.openSettings()`.

## Try it

1. Build the scripts the manifest names. In the W&B repository, install its dependencies with npm and run its `build` script.
2. In **Settings → Extensions**, under **Development**, choose **Load folder…** and pick the folder.
3. Add the widget to a space with **Add widget**.

After a change, build again and press **Reload** on the extension's row. Open widgets and its settings page start over with the new code, and its data stays. Errors in your scripts go to the web inspector's console, as they would in a browser.

## Share it

Zip the folder with `manifest.json` at the top of the archive. The W&B repository's `package` script does that. People install the zip from **Settings → Extensions → Add from file…**, and installing a newer version updates the one they have.

## Related

- [Extension API](../reference/extension-api.md), every call with its limits.
- [Extensions](extensions.md), for how people install and manage them.
- [Extensions](../architecture/extensions.md) in the architecture pages, for how the sandbox and the bridge work.
