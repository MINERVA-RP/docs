---
title: "OpenReview"
description: "Read the reviews of your OpenReview submissions, get told when scores change, draft replies as notes with the assistant's help, and post them."
---

Minerva connects to your [OpenReview](https://openreview.net) account. It lists the papers you've submitted, shows their reviews, scores and decisions, tells you when something changes, and lets you write and post your replies to reviewers from Minerva.

## Sign in

Open **Settings → Integrations**, enter your OpenReview email and password under **Sign in to OpenReview**, and click **Sign in**. If your account uses two-factor sign-in, enter the code from your authenticator app, a code OpenReview emails you, or one of your recovery codes.

OpenReview has no app passwords or tokens, so Minerva signs in the same way the website does. Your password goes only to openreview.net. What Minerva keeps:

- **The session OpenReview gives back**, in this device's keychain. It lasts about a week, then Minerva asks you to sign in again.
- **Your password**, only if you tick **Remember my password**, also in the keychain. The session then renews itself. With two-factor sign-in, renewing still needs a code.

**Sign out** deletes both, and the reviews kept on this device.

An account whose only second factor is a passkey can't sign in from Minerva yet. Add an authenticator app or email codes in your OpenReview profile first.

:::note[Linux]
Minerva keeps the session in the Secret Service. On a Linux desktop without one, it keeps the session only until you quit and says so on the settings page.
:::

## Your submissions

Click **OpenReview** in the icon rail, which appears once you're signed in, or run **Open OpenReview** from the command palette. On a phone it's under **You**.

The page lists every paper you've submitted on OpenReview, grouped into **Under review**, **Decided** and **Withdrawn and other**. Each row shows the venue, the submission number, each reviewer's rating (an arrow marks a rating that changed, with its old value), and how many replies are new since you last looked. Click a row to open its discussion.

Only venues on OpenReview's current system are listed, which covers most venues from 2024 on. You can still read the reviews of an older paper from its page in your library, under **Peer review**.

While a submission is under review, or has news you haven't seen, it also appears in the **OpenReview** block on the [Dashboard](dashboard.md#whats-on-the-page).

## Read the discussion

A submission's page shows the discussion the way openreview.net threads it, each review with its rating, confidence and other scores, then the replies under it. Math in reviews renders. **New** marks what arrived since you last opened the page. Anything that isn't public says who can read it, such as "Visible to Program chairs, Reviewers, Authors".

The header shows the venue, the submission's status, each reviewer's rating, and when each reply window closes. Click the calendar button on a deadline to add it to your [calendar](calendar.md) with a countdown on the Dashboard and a reminder a day before. **Paper** opens the paper itself, and the arrow button opens the page on openreview.net.

To take the discussion somewhere else, click **…** at the end of the header:

- **Copy as Markdown** copies the whole discussion (the venue, status and abstract, then every review and reply with its scores, threaded).
- **Copy link** copies the page's address on openreview.net.
- **Save to the paper's notes** saves the discussion as a new note with the paper, dated, and opens it. If the paper isn't in your library yet, Minerva adds it first.

Each review and reply has the same menu under its own **…** button, or right-click it. The review's Markdown ends with a link back to it on openreview.net.

A paper in your library that came from OpenReview, or that you linked to it with **Attach external link** in its **arXiv** section, also has a **Peer review** section in its **Info** tab, with its status, scores and **Open reviews**.

## Get told when something changes

While Minerva is open, it checks your submissions under review every 15 minutes and notifies you about:

- a new review, with its rating
- a reviewer raising or lowering their score, such as "Reviewer ab12 raised their score 5 → 6"
- a comment from a reviewer or the area chair
- a meta-review or a decision

Several changes at once come as one notification. Clicking it opens the submission at the note that changed. Notifications name who and what, never what a review says.

Under **OpenReview alerts** in **Settings → Integrations**, switch off **Watch my submissions** or choose how often it checks. Changes made by you or your co-authors aren't announced.

## Draft your replies

Click **Reply** under a review. Minerva adds the paper to your library if it isn't there yet, then starts a reply draft in the panel beside the discussion. A draft is an ordinary [note](notes-and-writing.md) saved with the paper, so it has the full editor, it syncs with your universe, and it's also listed in the paper's **Artefacts** tab. **General response** starts a reply to all reviewers.

Under the draft:

- **The counter** shows how long your reply is against the venue's limit, counted the way OpenReview counts. It turns amber near the limit and red past it.
- **as …** picks the kind of reply when more than one is open for that review, such as an author rebuttal or an official comment.
- **Draft with AI** has your model write a reply to that review from the review, the replies under it, the paper and anything you've already written in the draft. It's told never to invent results, and leaves `[TODO: …]` markers for facts only you can fill in. If the draft has text, the AI's version goes below it.

## Post a reply

Click **Post…** under a draft. Before anything is sent, Minerva shows:

- **Posting as.** This is your submission's anonymous authors group, such as "Submission 4242 Authors". If the venue also lets you post under your own name, that's a choice here, and it's never the default.
- **Who can read it.** These are the readers the venue lets you choose, with the ones it requires already ticked. A public reply says so.
- **How it will read.** This is your reply as OpenReview will show it.
- **Anything that could reveal who you are.** That is your name, email or OpenReview id in the text, and links to GitHub, GitLab or a shared drive.
- **Anything unfinished.** A reply over the limit can't be posted, and one with `[TODO]` markers needs you to tick **Post anyway**.

Click **Post to OpenReview**. The draft is then marked **posted**, and posting it again updates that same reply on OpenReview instead of adding a new one.

Minerva posts only when you click that button. The assistant can draft and read, but it has no way to post.

Minerva turns your note into OpenReview's Markdown on the way. Equations become `$$…$$`, links to your own notes and papers become plain text, and images, embeds and private `%%comments%%` are left out.

## Ask the assistant

**Ask AI** in the header opens the [research assistant](research-assistant.md) with the whole discussion attached, and asks it one of:

- **Summarize the reviews**
- **List the concerns across reviewers**, grouped where several reviewers raise the same one
- **What the paper already answers**, with the section or figure where it does
- **Turn the concerns into a task board**, one card per concern, tagged by reviewer
- **Read our replies as each reviewer would**, once you have drafts

The assistant can also read a paper's OpenReview discussion in any chat when you ask about its reviews.

Reviews of a paper under submission are confidential. The first time you send a discussion that isn't public to an AI model that doesn't run on your computer, Minerva says so and asks first. Venues such as NeurIPS and ICML ask that confidential material go only to tools that don't keep or train on it. A local model, Ollama or Apple's on-device model, keeps everything on your computer. See [Models and privacy](models-and-privacy.md).

## Where it's stored

- **Reviews, comments and scores** you've seen are kept on this device only, in Minerva's own data folder, never in a universe. They don't sync, even to a cloud workspace, so lab-mates who share a universe but aren't authors never receive them. Each co-author signs in on their own computer.
- **Score history** (what a rating was before it changed) comes from what this device has seen.
- **Reply drafts** are notes in the paper's `artefacts/` folder, named `OpenReview – Reply to Reviewer ab12`. They sync with your universe like any note. Their front matter links each one to the review it answers.
- **Saved copies** of the discussion or of one review are notes in the same folder, named `OpenReview – Discussion` with the date, or `OpenReview – Reviewer ab12, Official Review`. Unlike the device cache, they sync with your universe, so anyone who shares it can read them. The first time you save reviews that aren't public, Minerva says so and asks first. Saving again makes a new note, so your annotations in an earlier copy stay.
- **The session and an optional password** are in the OS keychain.

## Related

- [Library and import](library-and-import.md) covers importing papers from OpenReview links.
- [Calendar](calendar.md) covers countdowns and reminders.
- [Models and privacy](models-and-privacy.md) covers what goes to your AI provider.
- [OpenReview sign-in and the device cache](../decisions/0032-openreview-session-and-device-cache.md) explains why it works this way.
