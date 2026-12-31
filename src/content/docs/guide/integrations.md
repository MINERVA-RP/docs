---
title: "Extensions and integrations"
description: "Send papers from your browser and VS Code, cite from your library in Microsoft Word, read PDFs in dark mode in Chrome, connect Claude through the local MCP server, and work with Zotero, Notion and Obsidian."
---

Minerva connects to the tools around your research. There are browser and editor extensions that send papers to the app, a Word add-in that cites from your library, a local server that lets Claude work in your library, and imports and sync for Zotero, Notion and Obsidian. [Extensions](extensions.md) that add widgets to Minerva itself have a page of their own.

:::note[Desktop only]
Everything on this page, apart from PDF dark mode in Chrome and OpenReview, needs the desktop app on macOS, Windows or Linux. The extensions and Claude talk to the app on your own computer, and the Zotero, Notion and Obsidian imports need files outside a phone's sandbox. See [Platforms](platforms.md).
:::

## Send papers from your browser

The Chrome and Firefox extensions send the page you're on to Minerva. They work on arXiv, OpenReview and PMLR paper pages.

Install from Minerva or the [download page](https://aboutminerva.com/download), not a store:

- **Chrome, Edge and Brave, kept up to date by Minerva.** Open **Settings → Integrations → Chrome extension** in Minerva and click **Set up**. Then open `chrome://extensions`, switch on **Developer mode**, click **Load unpacked** and choose the folder Minerva shows (**Copy path** puts it on the clipboard). From then on, each Minerva update brings the extension's update with it, and the extension reloads itself within half an hour, or as soon as you open its popup.
- **Chrome, Edge and Brave, from a download.** Unzip the download and keep the folder, then load it the same way. This copy can't update itself. A dot on its icon means a newer version exists, and its popup offers to move you to the folder Minerva keeps.
- **Firefox.** Open `about:debugging#/runtime/this-firefox`, click **Load Temporary Add-on…** and choose the zip. Firefox removes an add-on loaded this way when it restarts. The download page explains how to keep it on Firefox Developer Edition or Nightly.

To send a paper, open its page, click the Minerva icon, then **Send**. Minerva opens its Import page with the link filled in, and you confirm there. If the app isn't running, the extension launches it first. The extension's popup shows which universe is open.

**Settings → Integrations → Chrome extension** lists each copy of the extension that has called Minerva since it started, with its version and how it was installed. If you load the folder Minerva keeps while an older downloaded copy is still installed, remove the old one. Its popup offers **Remove this copy**. PDF dark mode settings don't move between copies.

### Read PDFs in dark mode

The Chrome extension can turn PDFs dark in Chrome's own viewer, with dark pages, light text, and colors you can still tell apart. It's off until you switch it on, works without Minerva running, and isn't in the Firefox extension.

1. Click the Minerva icon and switch on **PDF dark mode**.
2. Chrome asks to let the extension read and change your data on all websites. Allow it. A PDF can open from any address, so the extension has to look at every page to find one. Pages without a PDF are left alone.
3. Open a PDF. The badge on the icon reads **ON** while the PDF in front is dark.

To keep one site's PDFs as they are, use the switch next to the site's name in the popup, or press `Alt+Shift+D` on the PDF. **Change shortcut** picks another key. Switching **PDF dark mode** off stops it everywhere. To take the permission back, open `chrome://extensions`, click **Details** on Minerva and change **Site access**.

**Appearance** in the popup holds the rest:

| Setting | What it does |
| --- | --- |
| **Smart invert** | Dark pages, with colors kept recognizable. The default |
| **Pure invert** | A straight negative, so colors become their opposites |
| **Mono** | Drops color, then inverts. Suits scans |
| **Warm dark** | Smart invert with a warm tint |
| **Brightness**, **Contrast** | Tune washed-out or heavy scans |
| **Keep Chrome's toolbar normal** | Leaves Chrome's PDF toolbar in its own colors |
| **Toolbar height** | Moves where the dark area starts. A red band shows it on the PDF while you drag |

If a PDF opens without turning dark, click **Re-apply to this tab**. The thumbnail sidebar and the gray area around the pages turn light, because they're inverted with the pages. Local PDFs need **Allow access to file URLs** on the extension's **Details** page. Your settings, including the sites you switched off, sync with your Chrome profile.

## Work from VS Code

The VS Code extension brings papers into your library and cites them from the editor. Install it from the [download page](https://aboutminerva.com/download) with **Install from VSIX…** in the Extensions view.

In Minerva, switch on **MCP server** under **Settings → AI assistant → Tools & connections**. The extension reads its access token from the app's settings on your computer, so there's nothing to paste. Then open the Command Palette and type **Minerva**, or click **Minerva** in the status bar.

| Command | What it does |
| --- | --- |
| **Import PDF…** | Copies PDFs from your computer into your library |
| **Import from Link or ID…** | Imports an arXiv id or link, DOI, OpenReview, NeurIPS or PMLR link, or a link to a PDF or web page |
| **Search Library…** | Searches as you type, then opens, cites or shows a paper |
| **Insert Citation…** | Types the citation for the current file type and adds the BibTeX entry to your `.bib` file |
| **Save Selection as Note…** | Saves the selection, with its file and line, to a note |
| **Add Task…** | Adds a task to your board, with the selection attached |
| **Connect…** | Shows whether Minerva is reachable, and lets you enter or forget a token |
| **Check for Updates** | Looks for a newer extension version |

Anything that changes your library asks you first in the Minerva window. With the server off, **Import from Link or ID…** still works for arXiv, OpenReview, NeurIPS and PMLR links. Every other command needs the server.

## Cite in Microsoft Word

The Minerva add-in for Word inserts citations from your library, keeps them in the citation style you pick, and builds the bibliography, like Zotero's Word plugin. It runs inside Word and asks Minerva for your papers, so Minerva has to be open on the same computer. It works in Word on the Mac, Word 2021 or Microsoft 365 on Windows, and Word on the web in Chrome or Edge.

### Add it to Word

**On a Mac.** Open **Settings → Integrations → Microsoft Word** in Minerva and click **Add to Word**. Minerva puts the add-in into Word and makes a certificate so Word can reach it securely. macOS may first ask whether Minerva may access data from other apps, since the add-in goes into Word's folder. Allow it. macOS then asks for your password, to trust the certificate. It's used only for connections from Word to Minerva on your Mac. Restart Word, open **Insert → Add-ins → My Add-ins**, and choose **Minerva Citations** under Developer Add-ins.

**On Windows, or in Word on the web.** Click **Save manifest…** in the same place, then add the saved file to Word:

- **Word on the web.** Choose **Home → Add-ins → More Settings** (or **Advanced**) **→ Upload My Add-in**, then pick the file.
- **Word on Windows.** Put the file in a shared folder, add the folder under **File → Options → Trust Center → Trust Center Settings → Trusted Add-in Catalogs** with **Show in Menu** ticked, restart Word, then open **Home → Add-ins → Advanced → Shared Folder**.

If Chrome, Edge or Word asks whether the page may reach apps or devices on your network, allow it. That's how the add-in reaches Minerva.

The add-in's buttons are in a **Minerva** group on Word's **References** tab.

### Connect Word to your library

Click **Add citation**, then **Connect to Minerva**. The add-in shows a code, and Minerva comes to the front asking whether Microsoft Word may use your library, with the same code. Click **Allow**. Each Word installation connects once. **Settings → Integrations → Microsoft Word** lists them, and **Disconnect** cuts one off.

### Cite

1. Put the cursor where the citation goes and click **Add citation**.
2. Type in the search box. Results come from your library as you type.
3. Click one or more papers. Click **⋯** on a paper to add a page or another locator, a prefix such as "see", a suffix, or **Omit author** for a citation like "Vaswani et al. (2017) showed".
4. Click **Insert citation**.

To change a citation, put the cursor in it. The pane switches to **Edit citation**, with its papers and details filled in. **Open in Minerva** opens a paper in the app.

### Bibliography and style

- **Add bibliography** inserts the bibliography at the cursor, or updates the one there is.
- **Document preferences** picks the citation style and language. Minerva includes common styles such as APA, IEEE, Chicago, MLA, Harvard, Vancouver, Nature and ACM, and **Use a CSL style file…** takes any style from the [CSL style repository](https://www.zotero.org/styles). Changing the style reformats the whole document. Footnote styles, such as Chicago notes and bibliography, put each citation in a footnote. They need Word 2021, Microsoft 365 or Word on the web.
- **Refresh** formats every citation and the bibliography again, for instance after you updated a paper's details in Minerva. Numbered styles number papers in the order they're first cited.

If you edit a citation's text by hand, **Refresh** leaves it as you wrote it and says so. To format it again, put the cursor in it and click **Reset**.

### Share a document

Everything a citation needs travels inside the document, so a co-author with the add-in can refresh and add citations, even for papers that aren't in their library. **Unlink citations…** in **Document preferences** turns every citation and the bibliography into plain text, for sending to a journal. After that they can't be updated.

### If Word can't reach Minerva

Check that Minerva is open with a library, and that the add-in is set up in **Settings → Integrations → Microsoft Word**. On a Mac, the certificate has to be trusted there too. Minerva makes a new one every two years or so and asks you to trust it again. **Connection test** in the add-in shows which way of reaching Minerva works.

:::note[Desktop only]
The add-in talks to the Minerva app on the same computer, so it needs the desktop app on macOS, Windows or Linux, and doesn't work with Minerva on a phone. On Linux, use Word on the web.
:::

## Connect Claude

The MCP server lets other AI apps on your computer use the same tools as the [AI assistant](research-assistant.md). It's off until you turn it on, and it only accepts connections from your own computer. Minerva has to stay open.

1. Open **Settings → AI assistant → Tools & connections** and, under **MCP server**, switch on **Enable MCP server**.
2. Copy **Add to Claude Code** into a terminal, or use the **Claude Desktop (claude_desktop_config.json)** snippet in that app's config file. Each one includes your **Bearer token**. Clients that only speak stdio can bridge with `mcp-remote`, as the panel shows.
3. To teach Claude how the tools fit together, add the Minerva skill from the [download page](https://aboutminerva.com/download). Upload the zip under Skills in Claude's settings, or install it for Claude Code with the command shown there. The tools work without the skill.

**Exposed tools** lists what's available. Tools marked **read** run straight away. Tools marked **approval** show a card in the Minerva window, where you can edit the request before approving it, and the caller waits for your answer. A tool you switch off under **Settings → AI assistant → Tools & connections** disappears from the list. **Regenerate** replaces the token and disconnects anything using the old one.

The full tool list is in the [AI tools reference](../reference/ai-tools.md).

This also works the other way round, where [outside tools](research-assistant.md#connect-outside-tools) let the assistant use other MCP servers.

## OpenReview

Sign in under **Settings → Integrations** to read the reviews of your submissions, get told when scores change, and reply to reviewers from Minerva. Importing from an OpenReview link needs the same sign-in. See [OpenReview](openreview.md).

## Zotero

Click the **Import** icon in the icon rail and choose **Zotero**. Pick a **Source**:

- **Zotero Web API.** Enter your **User ID** and **API key** from zotero.org/settings/keys.
- **Local Zotero data folder.** Point at the folder holding `zotero.sqlite`. Minerva opens it read-only, so Zotero can stay running.

Click **Save**, then **Test connection**, then **Import library**. Items you already have are matched by DOI, arXiv id, or title and year. They aren't duplicated, and their Zotero tags are merged in. Your collections become a folder tree under a **Zotero** folder, with each paper linked into its collections. Every file an item holds comes across, not just its PDF, and a file on its own in Zotero becomes a document of its own. See [Bring an existing library](library-and-import.md#bring-an-existing-library) for how each kind lands and how to make the text of imported documents searchable.

To follow your library afterwards, use **Keep in sync with Zotero** below the import panel or in **Settings → Integrations**.

| Setting | Choices |
| --- | --- |
| **Sync** | **Off**, **From Zotero to this universe**, or **Both ways (Web API)** |
| **Check every** | How many minutes between passes (15 unless you change it) |
| **When both sides changed the same field** | **Zotero's version wins** or **This universe's version wins** |
| **Add new Zotero items as documents** | On or off |

When an item's attachments change in Zotero, the new files and links reach its document the way the import brings them in, and a file added to Zotero on its own arrives as a new document. A file you remove from a document isn't brought back. **Full resync** looks at every item's attachments again, which also fills in files that an older import left out.

Sync never deletes a document because its Zotero item went away, or a Zotero item because of anything here. A local data folder can only be read, so two-way sync needs the Web API.

To push every document in the universe into Zotero, use **Zotero export** in **Settings → Integrations**. **Push to Zotero Web** uses the saved credentials. **Push to local Zotero (desktop app)** uses the same endpoint as the Save to Zotero browser extension, and Zotero has to be running.

## Notion

Export from Notion as **Markdown & CSV** and unzip it. Then open **Import → Notion**, click **Browse…**, pick the folder, and click **Start import**. A folder named after the export appears at the destination you choose.

Page-ID suffixes come off the filenames, links between pages are rewritten, and images and files are copied. Each page's properties are kept as a `yaml` block at the top. CSV files are skipped, because Notion also exports each database row as a page. Toggle blocks arrive as HTML, which the preview renders and rich text shows as source.

## Obsidian

You can copy a vault into Minerva, edit the same files from both apps, or keep literature notes in a vault you already have.

**Copy a vault.** Open **Import → Obsidian**, click **Browse vault…**, then **Start import**. Wikilinks, embeds, callouts and `$$math$$` are converted unless you switch those options off, and front matter is kept as a `yaml` block. Inline `$math$`, callout types and block references aren't supported and are dropped.

**Edit the same files.** In Obsidian, choose **Open folder as vault** and pick your universe's notes folder, or use **Open notes folder in Obsidian** on the same page. Minerva keeps Obsidian's syntax and front matter as they are, and a note open in Minerva reloads when Obsidian changes it. Once the notes folder, or a folder in it, is a vault, right-clicking the notes root, a folder or a note in that vault also offers **Open in Obsidian**. It doesn't appear outside a vault.

**Keep literature notes.** In **Settings → Integrations**, **Obsidian literature notes** writes one note per paper into a folder of your vault, named like `Vaswani 2017 - Attention Is All You Need`. Click **Choose vault**, set **Folder in the vault**, then export, or switch on **Keep notes updated automatically**. Minerva only rewrites the block between its `minerva:start` and `minerva:end` markers and the properties it sets. Everything else in the note stays yours.

## Where it's stored

- **Zotero, OpenAlex, Semantic Scholar and EPO credentials**, and the Obsidian vault path, are in this universe's `.research-platform/settings.json`, in plain text. They stay on this device and aren't committed by git sync.
- **MCP token.** It is in the app's `settings.json`, in plain text. That's where the VS Code extension reads it from.
- **Word add-in.** Each connected Word keeps its token in its own storage, and Minerva keeps only a hash of it in the app's `settings.json`. On a Mac, the certificate and its key are in a `word-addin` folder beside that file, readable only by your account. A document's citations, style and the details of every cited paper are stored inside the document.
- **PDF dark mode settings.** They are in the Chrome extension's synced storage, in your Chrome profile.
- **Imported notes and papers.** They are in your universe, like anything else in it.

## Related

- [Library and import](library-and-import.md) covers every other way to bring a paper in.
- [AI assistant](research-assistant.md) covers the tools the MCP server exposes.
- [Sync and sharing](sync-and-sharing.md) covers citation export and moving a universe between devices.
- [Security and privacy](../architecture/security-and-privacy.md) explains how the local servers are authenticated.
- [The Word add-in](../architecture/word-addin.md) explains how it reaches the app, and what a document stores.
