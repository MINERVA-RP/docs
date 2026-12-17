---
title: "alphaXiv"
description: "Connect your alphaXiv account to get its Hot, For you and Following feeds and your folders in Discover, search it, see your alphaXiv folders and notes on a paper, and give the assistant alphaXiv's tools."
---

Minerva connects to your [alphaXiv](https://www.alphaxiv.org) account. Discover then shows what's hot on alphaXiv, your For you list, new papers from the people you follow there and your alphaXiv folders, and can search alphaXiv. A paper's page shows which of your alphaXiv folders hold it and your notes on it. The assistant gets alphaXiv's tools.

## Connect your account

Open **Settings → Integrations** and, under **Connect alphaXiv**, choose one:

- **Sign in with alphaXiv** opens alphaXiv in your browser. Sign in there, and Minerva connects on its own. **Cancel** stops waiting.
- **Connect with key** takes an API key. Create one on alphaXiv under **Settings → API Keys**, paste it into the box and click **Connect with key**. Minerva checks it with alphaXiv before keeping it.

Either way, the key or sign-in is kept in this device's keychain. It isn't part of a universe, so connect each device you use. **Disconnect** deletes it. If alphaXiv stops accepting it, because you deleted the key or the sign-in ended, the page says so and asks you to connect again.

:::note[Linux]
Minerva keeps the key in the Secret Service. On a Linux desktop without one, it keeps it only until you quit, and the settings page says so.
:::

## Discover with alphaXiv

On the **Discover** page, the **alphaXiv** feed sits after **New**. Pick a list from the menu beside it:

- **Hot (30 days)** lists the papers drawing the most attention on alphaXiv over the past 30 days.
- **For you** is your For you list on alphaXiv.
- **From people you follow** lists papers from the last 60 days by the researchers you follow on alphaXiv, newest first. A chip on each card names who wrote it.
- **Your folders** lists each of your alphaXiv folders, such as **Want to read**. **Import all** adds every paper in the folder that isn't in your library yet, one at a time, and lists any that didn't import.

Cards look like the rest of Discover's. Vote counts are alphaXiv votes, and the **alphaXiv** chip opens the paper's alphaXiv page with its discussion. **Import** adds a paper to your library, including papers alphaXiv hosts itself rather than arXiv. Those import with their PDF from alphaXiv. Picking a topic switches to **Rising**, because alphaXiv's lists can't be narrowed to a topic.

To search alphaXiv, switch on the **alphaXiv** source next to the search box on the Discover or Import tab. It shows only while you're connected, and stays off until you switch it on, because each search uses some of your alphaXiv quota. A **Deep** search sends alphaXiv only your own query, not every variant.

Without a connected account, the feed shows **Connect alphaXiv**, which opens **Settings → Integrations** at alphaXiv.

## On a paper's page

A paper alphaXiv knows (an arXiv paper, or one alphaXiv hosts) has an **alphaXiv** section in its **Info** tab while you're connected:

- **In your folders**, or **Save to a folder** while it's in none, lists your alphaXiv folders. A ticked folder holds the paper. Click a folder to save the paper to it, or click a ticked one to take it out. Your other folders aren't touched.
- **Your notes on alphaXiv** shows the notes and highlights you made on alphaXiv, with the page each highlight is on.
- **Open on alphaXiv** opens the paper's alphaXiv page, with its discussion.

Nothing is fetched until you open the section.

## Ask the assistant

The [assistant](research-assistant.md#use-alphaxiv) gets alphaXiv's tools while you're connected. They cover its paper search, reading a paper or its code, researchers and their papers, and your folders, follows and notes. Tools that only read run without asking. Anything that changes your alphaXiv account asks first.

## Quota

alphaXiv counts searching, reading papers and looking up researchers against your account's assistant quota. That covers alphaXiv as a Discover search source, the **From people you follow** list and most of the assistant's alphaXiv tools. The Hot and For you lists, your folders and your notes don't count.

## What goes to alphaXiv

Your searches, the papers you look at in the alphaXiv section and feed, and whatever the assistant looks up on alphaXiv go to alphaXiv under your account. Nothing from alphaXiv lands in a universe unless you import a paper or the assistant writes a note.

## Related

- [Library and import](library-and-import.md#discover-papers) covers Discover's other sources and feeds.
- [Research assistant](research-assistant.md) covers what else the assistant can do.
- [Models and privacy](models-and-privacy.md#what-tools-send) covers what each tool sends.
- [Search and recommendations](../architecture/search.md#alphaxiv) explains how the alphaXiv source and feeds work.
- Decision [0033](../decisions/0033-alphaxiv-through-its-mcp-server.md) explains why alphaXiv comes in through its MCP server.
