# Writing docs

These docs have one job, which is to let someone new understand Minerva quickly and trust what they read. A wrong sentence costs more than a missing one, so accuracy comes first and brevity second.

## Run the site

```bash
npm install
npm run dev      # live preview at http://localhost:4321/docs/
npm run check    # links, navigation, captures and the writing rules
npm run build    # the production build
```

## Where things go

| Folder | Reader | Holds |
| --- | --- | --- |
| `guide/` | People using Minerva | What each feature does and how to use it. No code. |
| `architecture/` | People who want to know how it works | How the system works and why it is shaped that way. |
| `mobile/` | The same | Platform design notes for iOS and Android. |
| `decisions/` | The same | One short record per significant technical decision. |
| `reference/` | Everyone | Generated from the app's source. Don't edit by hand. |

All of them sit under `src/content/docs/`. A new page needs an entry in `src/nav.mjs`, or the check fails. Decision records list themselves.

## Style

- **Start with the point.** Say what the thing is in the first sentence. Never open with "In this section" or "This page describes".
- **Write for a reader with no context.** Define Minerva's own words (universe, space, sidecar) or link to where they're defined. Spell out what a term means instead of relying on an internal nickname.
- **Be concrete.** Name the real command, file, setting or menu. "Settings → Updates" beats "the settings".
- **Say why when it isn't obvious.** A constraint or a past failure is worth a sentence. Restating the code isn't.
- **No marketing.** Drop "powerful", "seamless", "blazing fast" and their friends. Describe what happens.
- **Sentence case** for headings. Second person ("you") in the guide. Present tense everywhere.
- **Short paragraphs.** Use a list for parallel items and a table for a matrix. Keep reasoning in prose, not in table cells.

## Punctuation the check enforces

The check fails a page that uses any of these outside code.

| Not this | Write this instead |
| --- | --- |
| A semicolon | Two sentences, or a comma and a conjunction |
| An em dash, an en dash, or a hyphen standing in for one | A comma, parentheses or a new sentence |
| A hyphen between two numbers | "5 to 10" |
| A middle dot between items | A sentence, or a table |
| Italics | Plain words. Bold is for a UI label or a term on first use |
| A colon in the middle of a sentence | Two sentences, "because" or "so", or the list in parentheses |
| A bold label that ends in a colon | A bold lead-in that ends in a full stop, then a sentence |

A colon is fine at the end of a line that introduces a list, a table or a code block. Menu paths keep their arrow, as in "Settings → Updates". Everywhere else, write "then" or "to".

Text the app shows is quoted exactly. A button or a menu item is bold. A message or a file name that contains a colon, a dash or a middle dot goes in inline code, which the check leaves alone.

## Things that rot

Leave these out, because they go stale without anyone noticing.

- **Counts.** Don't write "63 modules". Link to the generated reference, which counts for you.
- **Time words.** Don't write "recently", "new", "now" or "currently", and don't date a statement with "as of". History belongs in a decision record.
- **Lists the code already has.** Commands, tools, shortcuts, widgets and tables are generated in the reference. Link there.
- **Line numbers.** Name the file and the function.
- **Machine-specific paths.** Nothing under a real home directory or drive. Use `~` or a placeholder like `<root>`.

## Links

Link to another page with a relative path to its Markdown file. The link then also works when the repository is browsed on GitHub, and the build turns it into the page's address.

```md
See [the import pipeline](../architecture/import-pipeline.md).
```

Name a file in the app's source with a `source:` link, whose target is the file's path from the root of the app's repository.

```md
The ranking lives in [`notes_search.rs`](source:src-tauri/src/commands/notes_search.rs).
```

On the site it shows as the file name, with the full path as a tooltip. A path whose code has a public repository becomes a link to it. `site.config.mjs` lists those.

## Screenshots

`<Screen>` shows a capture in the reader's current theme.

```md
<Screen id="library" alt="The library, a searchable list of papers beside the notes tree" />
```

The captures are the files in `public/screens/`, as `<id>-light.webp` and `<id>-dark.webp`. They come from the app's screenshot harness and are never taken by hand. Running `npm run docs:screens` in the app's repository refreshes them.

## Diagrams

Use a fenced `mermaid` block. It is drawn on the site in the reader's theme, and GitHub draws it too. Keep it under about twelve nodes, and draw the real mechanism, not a tidy box for each folder.

````md
```mermaid
flowchart LR
  Sidecars[Sidecar files] -- reindex --> DB[(index.db)]
```
````

## Callouts

Use a callout when something only applies to some platforms, or when skipping it could lose someone's work. Don't use one for emphasis. Give it a title that says what it is about.

```md
:::note[Desktop only]
The terminal isn't available on iOS or Android.
:::

:::caution[A rebuild deletes the index]
It is rebuilt from your files on the next open.
:::
```

The kinds are `note`, `caution` and `danger`.

## Page shapes

Every page starts with frontmatter. The check requires both fields, and the description also feeds search. The title is the page's heading, so the body has no `#` heading of its own.

```md
---
title: "Reader"
description: "One plain sentence saying what this page covers."
---
```

### Guide page

1. A one or two sentence opening that says what it is and why you'd use it.
2. A `<Screen>` if there's a capture for it.
3. Sections named after what the reader wants to do, such as "Import a paper". Say where to click, and what happens.
4. **Where it's stored**, when the feature writes files the reader might care about.
5. A platform note wherever behavior differs.
6. **Related**, with links to neighboring features and the matching architecture page.

### Architecture page

1. What this part of the system does and where it sits, in a few sentences.
2. A diagram, if the mechanism has moving parts.
3. How it works, following the data or the control flow.
4. **Why it's built this way**, linking the relevant decision records.
5. **Where to look**, naming the main source files with a line on each.

### Decision records

Files are `decisions/NNNN-short-slug.md`, numbered in order and never reused. The sidebar picks a new one up by itself. Add a row for it to the table in `decisions/index.md`.

```md
---
title: "Short statement of the decision"
description: "One sentence stating what was decided."
sidebar:
  label: "0007 Short statement of the decision"
decision:
  number: "0007"
  status: accepted
  date: 2026-06-07
---

## Context

The situation and the force that made a decision necessary.

## Decision

What we do, stated plainly.

## Alternatives considered

What else was on the table and why it lost.

## Consequences

What this makes easier, what it makes harder, and what to watch for.

## Evidence

Commits by short hash, and source files as `source:` links.
```

The site prints the number, the status and the date under the title. A decision that's replaced stays in place. Set its `status` to `superseded`, or to `partly superseded` when only part of it changed, and open its body with a sentence that links the record replacing it.

## Reference pages

The pages in `reference/`, other than its index, are written by `npm run docs:generate` in the app's repository. It reads the app's source and writes them here. To change one, change the code it comes from, run the generator and commit the result.

## Keeping docs true

When the app's behavior changes, the page that describes it changes too. `npm run check` runs before every build, and it catches these.

- Links and anchors that don't resolve
- Pages missing from the navigation, or missing a title or a description
- Screenshot ids without both images, or without alt text
- Machine-specific paths
- The punctuation in the table above

Pointed at a checkout of the app with `--source <path>`, it also checks what the pages say about the code.

- `source:` links and source paths in backticks that no longer exist
- `npm run` commands that don't exist
- Widgets that the guide never mentions
