---
title: "Models and privacy"
description: "Which AI providers Minerva can use, exactly what leaves your device and when, and how analytics and app lock work."
---

Your library is a folder of plain files on your device, and the assistant talks only to the provider you pick. Other data can leave your device too, namely tool lookups, your account's check-ins, and analytics if you opt in. This page lists each of them.

## Choose a provider

Go to **Settings → AI assistant → Models** and click **Add provider**. The kinds are grouped by where the model runs. **On this computer** is for Ollama, the CLI tools and Apple's model, and **With an API key** is for the cloud services. A CLI tool that's installed, or Ollama running with models, shows **Detected**, and **Connect** sets it up in one click. Otherwise pick a kind and work through its steps:

1. **Connect.** Paste the **API key**, give the CLI tool's **Command**, or Ollama's **Server address**. **Get a key** opens the provider's page for keys, and a CLI tool says whether it's found on this computer.
2. **Choose a model.** The list of models loads by itself, once there's a key for Anthropic and OpenAI. Type to search it, or type any model id. After you change the **Base URL**, the list waits for the reload button, so your key is never sent to an address you're still typing.
3. **Check it works.** **Test connection** sends one short message with these settings and says how long the reply took, or what went wrong. The message carries your default personality's **Style**, as a chat does. A model that only answers without one gets a warning that chats will fail.

**Advanced** holds the **Name**, the **Base URL** and the **Fast model**, used for [suggestions as you type](#suggestions-as-you-type). The CLI tools and Apple's model have no fast model. To use another kind, click **Change** to go back to the list. The key you typed isn't carried over.

In the list, each provider has a dot that's green when it's ready and says what's missing when it isn't. **Default** marks the provider new chats use, and **Make default** moves it. A fresh install starts with Ollama at its default local address. On an iPhone that can run Apple's model, it starts on Apple's model instead.

| Provider | Where the model runs | How you sign in | Available on |
| --- | --- | --- | --- |
| **Ollama (local)** | Wherever **Base URL** points. By default, this device | Nothing to sign in to | All platforms |
| **OpenRouter**, **OpenAI**, **Anthropic** | The provider's servers | Your API key | All platforms |
| **Claude Code CLI**, **Codex CLI**, **opencode**, **Cursor Agent**, **OpenClaw** | Decided by that tool and your account with it | That tool's own login | Desktop |
| **Apple Foundation Model** | On this device | Nothing to sign in to | macOS 26 and iOS 26 or later, with Apple Intelligence on |

:::note[Phones]
The CLI tools can't run on iOS or Android, so **Add provider** leaves them out there. Ollama's default address points at the phone itself, where nothing runs it, so the assistant asks you to connect a provider instead. Give Ollama a **Base URL** for a server you can reach, or add another provider.

On an iPhone, the assistant tells you when Apple's model can't answer yet because Apple Intelligence is off, the model is still downloading, or the iPhone can't run it.
:::

### Fallback models on OpenRouter

Free models on OpenRouter come and go, and a busy one answers with an error. An OpenRouter provider can list **Fallback models**. When **Model** fails before it answers, OpenRouter tries the next one in the list, in order, within the same request. Add them under **Advanced**. Pick one from the list as you type, or enter an id, and use the arrows to reorder them. **Free only**, beside the model list, narrows both lists to free models.

- OpenRouter charges for whichever model answers. A paid model behind free ones costs money when the free ones fail, and the form warns you about it.
- The chat sends Minerva's tools, so a model that can't call tools can't answer a chat. It can still write titles and other background requests. The form marks these models too.
- Fallbacks don't get you past OpenRouter's daily limit on free models, which counts all free models together.
- The **API call trace** shows which model answered each chat reply.

The **Fast model** has no fallbacks.

## What the model receives

Everything below goes to the provider you selected, each time you send a message:

- The messages in the chat, with your attachments as text or images.
- Minerva's instructions, your personality's **System prompt**, and the names and descriptions of its skills.
- What's on your screen, less anything you [leave out in the message box](research-assistant.md#what-it-knows-is-on-screen). That is the open document's title, authors, library id, page and selected passage, the path of the note, canvas, board or project file in view, and the address of a web page shown in a pane.
- Your memory note, unless **Remember things about me** is off.
- Whatever the tools return. Searches return snippets, and reading a document returns its text, so asking about your library sends that part of your library.

The same provider also gets background requests you don't send by hand. They are the text around your cursor in the LaTeX editor, [described below](#suggestions-as-you-type), a title for the chat, the latest exchange and your memory note to update memory, plan checks, and a retry when a model's tool call comes out malformed. At **High** and **Mad Hatter** effort it also gets extra search queries and paper abstracts for ranking, along with your memory note. With a provider set up, **Deep** search in Discover sends your query too, to expand it. In Settings, **Test connection** sends a one-line check, and **Try it** on a personality sends its instructions and your question.

A [routine](routines.md) with AI sends the same kinds of things each time it runs, with nobody present. Routines with no AI send nothing to a provider.

### Suggestions as you type

The LaTeX editor's [AI suggestions](notes-and-writing.md#write-latex-projects) are on by default, so your draft goes to your provider while you write, without you sending anything. Each time you pause typing in a LaTeX file, with the cursor at the end of a line or before only closing brackets, Minerva sends:

- Up to about 3,000 characters before the cursor and 1,000 after it, from the file you're editing.
- The file's path within its project.
- The project's own macros, with the short definitions written out, and the names of its environments.

This goes to the provider selected under **Settings → AI assistant → Models**, using its **Fast model**. Left empty, that's Claude Haiku 5.5 for Anthropic and OpenRouter, and the provider's **Model** for Ollama and OpenAI. There's at most one request at a time, typing again cancels it, and coming back to text you've just had a suggestion for reuses the answer. After an error, requests pause for a while, and nothing tells you about the error.

Nothing is sent while the selected provider is a CLI tool or Apple's model, while it has no API key, while battery saver is on, or while you're offline, unless Ollama is at a local address. Suggestions don't appear in the **API call trace**, and analytics don't count them.

To keep suggestions on your device, use Ollama at its local address. To stop them, switch off **Settings → LaTeX → AI suggestions as you type**.

Minerva sends all of this straight to the provider. Your chats don't pass through Minerva's servers.

**Apple Foundation Model** gets much less because its capacity is small. It gets your personality's prompt and recent messages, with no memory or skills. On macOS it can search your library, search your notes and read a document on the device. On iOS it has no tools.

### How far each provider's data travels

- **Ollama** stays on your device while **Base URL** is local. Point it elsewhere and your data goes there.
- **OpenRouter, OpenAI and Anthropic** receive it under your account with them. You can change **Base URL**, and your data and key then go to that address.
- **CLI tools** receive it as a prompt, and where it goes next depends on the tool and how you've set it up. Minerva runs them in a temporary folder, not your library. It turns off Claude Code's own tools (except reading an attached image), and Claude Code doesn't load your own MCP servers or claude.ai connectors in a Minerva chat. Codex runs in a read-only sandbox. Claude Code, Codex and opencode reach Minerva's tools through a connection on your computer that only the chat in progress can use, and it closes when the reply ends. Cursor Agent and OpenClaw get no such switch, only an instruction to use Minerva's tools. Attached images, and Minerva's instructions to Claude Code, are written to temporary files and deleted when the turn ends.

## What tools send

Some tools contact the network themselves, whichever model you use:

| Tool | Contacts | Sends |
| --- | --- | --- |
| Web search | DuckDuckGo and Wikipedia | The search text |
| Find documents online | arXiv, OpenAlex, Crossref and Semantic Scholar | The search text, and any key or email you've set for that catalog |
| Find patents | The European Patent Office | The search text, and your EPO key and secret to sign in |
| alphaXiv tools, when connected | alphaXiv | What the model puts in the call, such as a search, a paper id or a researcher's name, under your alphaXiv account |
| Recommend documents | OpenAlex, for its related-works method only | Lookups for missing titles |
| Read OpenReview reviews | OpenReview, when you're signed in and the saved copy is old | A request for that paper's discussion. The reviews then go to your model like any tool result |
| Import document | The source you approved, then the metadata lookups described in [Library and import](library-and-import.md) | A request for that document |

To keep the assistant fully on your device, use Ollama at its local address or Apple's model, and turn off tools with a **network** badge under **Settings → AI assistant → Tools & connections**.

## OpenReview reviews

Reviews of a paper under submission are confidential. The venue shares them with you as an author. When you ask the assistant about them, from the [OpenReview](openreview.md) page or in a chat, their text goes to your provider like any other context. The first time a discussion that isn't public would go to a provider that doesn't run on your computer, Minerva asks first. Venues such as NeurIPS and ICML ask that confidential material go only to tools that don't keep or train on it, so check your provider's terms, or use Ollama at its local address or Apple's model. The assistant reads and drafts but can't post anything to OpenReview.

## API keys

Keys are stored in your system keychain, and any key already saved moves there automatically. If the keychain isn't available, such as on Linux with no Secret Service running, the key stays in the app's local storage on this device, unencrypted, so the assistant keeps working. Keys aren't copied into the settings backup Minerva keeps.

A key is sent only to that provider's **Base URL**, when you chat, list models or a routine runs. It isn't part of analytics.

Your other secrets are handled differently. Git tokens and a hash of your app lock passcode live in the system keychain too. Your sign-in session lives in local storage, with a backup in the keychain. See [security and privacy](../architecture/security-and-privacy.md).

## Voice

**Dictation on desktop** runs on your device with whisper.cpp, so audio stays there. The only network use is downloading the model you choose from Hugging Face.

**Dictation on iOS** uses Apple's speech recognition. On iOS 26 and later it uses Apple's on-device engine. On earlier versions Minerva asks for on-device recognition where the device supports it for your language. Where it doesn't, iOS may send audio to Apple.

**Dictation on Android** uses the phone's speech recognition. Minerva asks for the on-device recognizer, which many phones have from Android 12. If the phone has none, or it can't recognize your language on the device, the phone's speech recognition service takes over. That service is usually Google's, and it may send audio to Google. Minerva asks it to work offline, but the service decides.

**Read aloud** uses your operating system's voice by default. **Kokoro** is a downloaded voice that runs on your device, on desktop only and not on Intel Macs.

In conversation mode and [Ultraresearch](ultraresearch.md), only the transcribed text goes to your provider.

**Listen for “Hey Minerva”**, under **Settings → Voice & audio** on desktop, keeps the microphone open while Minerva is open so it can hear the phrase. It's recognized on your computer, using the built-in microphone, and nothing is sent anywhere until you talk to the assistant.

## The local MCP server

The MCP server is off by default. When on, it listens only on this computer and requires a token, which is kept in Minerva's settings file. Any app holding the token can use read tools with no prompt, including reading documents and notes, for as long as the server runs. **Regenerate** replaces the token straight away. Anything that writes asks you first. The one exception is OCR on a scanned document, which counts as a read tool and saves the recognized text for search.

## Outside tools

An [outside tool](research-assistant.md#connect-outside-tools) is run by the server you connected, not by Minerva, so whatever the model puts in a call goes to that server. Each call asks you first, showing what it will send. A **Local program** runs with your account's access to your computer, so only add one you trust. A **Web address** receives the call over the network, along with any access token you gave it.

## Analytics

Analytics are off until you say yes. Minerva asks once during first-run setup, and skipping that step leaves them off. You can change it any time under **Settings → Privacy & security → Share usage analytics**.

The server stores analytics with no link to your account or device and no network address, with times rounded to the hour, and they're only looked at as totals. Your session token goes with each batch to keep junk out, but the server doesn't keep who sent it.

When on, Minerva sends:

- App start, with version and platform, and a ping every five minutes while the window is focused.
- Once a day, after the day is over, the time spent in each kind of tab and panel and how often you moved between them, each rounded to a range.
- Once a week, the size of your library, meaning papers, notes, canvases, boards and spaces, and the space the universe takes on disk, its sync history and its number of files, each rounded to a range.
- Once a week, and separately from the library, the kind of device, meaning operating system and its major version, processor type, installed memory, and the typical and highest memory Minerva used that week, each rounded to a range. Phones and tablets leave out the memory Minerva uses, which can't be measured there.
- Which features and kinds of command you use, the search mode with the number of results rounded to a range, and that an AI message was sent, with the provider kind. Never the message, the model or your key.
- Which of the assistant's tools ran and whether they succeeded, what you did with changes it proposed, what became of a note it wrote a week later, and how research plans turned out.
- How long some operations took, and the page count of documents you open, each rounded to a range.
- Whether LaTeX builds, Git operations and embedded web pages succeeded, and how many documents you imported.
- Error reports, with file paths, web addresses, email addresses, document identifiers and quoted text removed on your device and again on the server.

Events don't include what you type, document titles, note text, file names, search terms or chats. Crash reports add the crash signal, app version, session length and, on Linux, the display system. A full crash log stays on your device unless you choose to send it from the report dialog.

Events wait in a local queue and go out only while you're signed in. Turning analytics off deletes anything still queued, and the tallies kept for the daily and weekly reports.

### Account check-ins

Minerva needs a signed-in account to open. While you're signed in, it checks in with Minerva's server at start and every 30 minutes, sending the app version and platform with your session token. This is separate from analytics, and no setting turns it off.

## Your files

Each document is a folder of plain files that hold its details, annotations and notes. The search index is rebuilt from them, so nothing is locked in. See [data and storage](../architecture/data-and-storage.md).

Chats are JSON files in `.research-platform/ai/threads/` in your universe, and they're left out of library sync. If your universe sits in a folder that another sync tool watches, that tool will copy them. The [API call trace](research-assistant.md#see-what-was-sent) stays in the app's local storage, with its oldest entries dropped as it fills.

## Lock the app

**Settings → Privacy & security → App lock** asks for a numeric passcode at launch. Where your device supports it, **Use Face ID** (or Touch ID, fingerprint or Windows Hello) unlocks it too. **Auto-lock** sets how soon it locks after you leave, and **Privacy screen** hides the contents in the app switcher and window previews.

The lock guards the app. It doesn't encrypt your library, which stays plain files on disk.

## Related

- [AI assistant](research-assistant.md) covers what the assistant does with this access.
- [Sync and sharing](sync-and-sharing.md) covers what travels between your devices.
- [AI subsystem](../architecture/ai.md) and [security and privacy](../architecture/security-and-privacy.md).
