---
title: "Web links without a password carry their key after the #"
description: "A web link can open for anyone holding it. Its key rides in the URL's fragment, so the server still holds only ciphertext, and a link may publish its title for link previews."
sidebar:
  label: "0038 Web links without a password carry their key after the #"
decision:
  number: "0038"
  status: "accepted"
  date: "2026-11-16"
---

## Context

A web link needed a password, sent separately. That's right for something sensitive and in the way for the common case, which is a paper and its notes pasted into a team chat, where everyone in the chat should be able to open it. Pasted there, the link also previewed as a bare URL. Teams, Slack and iMessage build a preview by fetching the page and reading its meta tags, and the page had nothing to offer, because the server can't decrypt the title.

## Decision

**Who can open it** offers **Anyone with the link**, the default, or **Only people with a password**.

A link-only share uses the same scheme as a password, with a random 256-bit key in the password's place. The app makes the key, derives the link's keys from it at the site's floor of 100,000 PBKDF2 rounds (stretching a random key adds nothing), and puts it in the URL as `#k=<key>`. Browsers don't send the fragment to the server. The viewer reads it, unlocks without a form and hides **Lock**, since a reload would open the link again. The site records the link's `access` so the page can show **Opening…** rather than a password form.

A link-only share can publish a preview, on by default. The preview is the title, and for a paper its authors, venue and year. They are stored unencrypted and go into the page's Open Graph tags, the page title and the website's list of your links. A password link can't publish a preview, and the site refuses one, because the bare URL would then give away the title. Every link page also gets generic tags, such as **Shared paper**, and the Minerva logo as its image.

## Alternatives considered

None of these was built, so their costs are analysis.

- **No encryption for link-only shares.** The server would hold the contents and could render a full preview, including a picture of the first page. It drops the property that the server never holds what you share, for a better thumbnail.
- **The key in the path or the query string.** It would reach the server and its logs, and every proxy on the way.
- **A preview image made from the content.** A rendered first page or canvas would make a richer card, but it publishes much more than a title, unencrypted. Text the user can read in the dialog is a smaller promise to keep.

## Consequences

- Anyone who has the whole link can open it, including whoever it's forwarded to. The dialog says so, and **Take down** still ends it.
- A link with its preview on stores its title, and a paper's authors, venue and year, unencrypted on the server. Turning the preview off keeps them encrypted, and the card then says only **Shared note**.
- Links made by older versions of the app, and password links, open as before. An older viewer shown a link-only share would ask for a password, and pasting the key works there.
- The device that made a link-only share remembers its full URL, key included, so **Copy link** works later.
