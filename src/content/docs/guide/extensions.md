---
title: "Extensions"
description: "Add widgets and settings pages to Minerva with extensions, choose which servers they reach, and start without them when something goes wrong."
---

Extensions add to Minerva itself. An extension can bring new widgets for your [spaces](workspace.md#build-a-space), such as a widget that shows your Weights & Biases runs, and a settings page of its own. They run on macOS and Linux.

The extensions for your browser and VS Code are a different thing. They're on [Extensions and integrations](integrations.md).

:::caution[Install only extensions you trust]
An extension runs code its author wrote. Minerva runs that code in a sandbox, away from your library, your notes and your files, and lets it reach only the servers its package names or that you allow. Whatever you show an extension or type into it can still be sent to those servers.
:::

## Install an extension

An extension comes as a zip file. Open **Settings → Extensions** and choose **Add from file…**. Before anything is installed, Minerva shows what the extension adds and which servers it connects to. Choose **Install** to add it.

Adding a newer version of an extension you already have offers **Update** instead. The update keeps the extension's data, and the sheet lists any servers the new version adds.

Extensions are installed on each device separately. A space that holds an extension's widget syncs like any other space, and on a device without the extension, the widget says which extension it needs.

## Use its widgets

An extension's widgets are offered in **Add widget** along with the built-in ones. Each widget keeps its own settings in the space, so two widgets from the same extension can show different things. A widget you scroll out of view or hide keeps running, and the extension is told so it can pause.

Keyboard shortcuts work while a widget has focus, unless the extension uses that key itself. Menus and questions from an extension appear in Minerva's own style, outside the widget.

## Its settings page

When an extension has a settings page, its row in **Settings → Extensions** has a settings button. The page opens in place of the list, and **Extensions** at the top goes back. An API key an extension saves goes into your system's keychain on this device. It isn't synced and isn't stored in your universe.

## Servers it connects to

Each row in **Settings → Extensions** lists the servers the extension connects to. An extension can ask to reach one more, such as a server your team runs. Minerva asks you before allowing it, and says so when the connection isn't encrypted. A server you allowed this way has a button beside it to stop allowing it.

An extension can't reach any other server, and it can't load images or scripts from the web on its own.

## Turn off or remove

The switch on an extension's row turns it off. Its widgets stay in your spaces and show a button to turn it back on.

**Remove** deletes the extension, the data it kept on this device and its keychain entries. Data it saved in your universe stays, for your other devices and your collaborators. Its widgets stay in your spaces and say the extension isn't installed.

## Start without extensions

If Minerva closed unexpectedly while extensions were running, the next launch asks **Start without extensions?** Choose **Pause extensions** to start with all of them paused, or **Keep them on**. To pause them without being asked, hold Shift while Minerva starts.

Paused extensions stay paused until Minerva restarts. To bring them back sooner, choose **Resume** on one of their widgets or in **Settings → Extensions**.

## Where extensions run

| | macOS | Windows | Linux | iOS | Android |
| --- | --- | --- | --- | --- | --- |
| Extensions | Yes | Not yet | Yes | No | No |

On Windows, an extension's widget in a synced space says that extensions don't run on Windows yet. On a phone or tablet, it says the widget runs on desktop.

## Related

- [Write an extension](write-an-extension.md), to make your own.
- [Extension API](../reference/extension-api.md), everything an extension can call.
- [Extensions](../architecture/extensions.md) in the architecture pages, for how the sandbox works.
