# Minerva Docs

[![Deploy](https://github.com/MINERVA-RP/docs/actions/workflows/deploy.yml/badge.svg)](https://github.com/MINERVA-RP/docs/actions/workflows/deploy.yml)

The documentation for [Minerva](https://aboutminerva.com), a local-first research workspace. Read it at **[minerva-rp.github.io/docs](https://minerva-rp.github.io/docs/)**.

## What is in here

| Section | What it covers |
| --- | --- |
| [Guide](src/content/docs/guide) | What each feature does and how to use it |
| [Architecture](src/content/docs/architecture) | How the app is built, with the [iOS and Android notes](src/content/docs/mobile) |
| [Decisions](src/content/docs/decisions) | One record for each significant technical choice |
| [Reference](src/content/docs/reference) | Shortcuts, AI tools, commands and the database schema |

## Run it

You need Node 22.12 or later.

```bash
npm install
npm run dev      # the site, at http://localhost:4321/docs/
npm run check    # links, navigation, captures and the writing rules
npm run build    # the production site, in dist/
```

## Where the content comes from

People write the guide, the architecture pages and the decision records here. The reference pages and the product captures are made from the app, by two scripts in the app's repository, and committed here.

```mermaid
flowchart LR
  subgraph App["App repository"]
    Code["Source code"]
    Harness["Screenshot harness"]
  end
  subgraph Docs["This repository"]
    Written["Guide, architecture<br/>and decisions"]
    Reference["Reference pages"]
    Captures["Captures"]
  end
  Code -- "npm run docs:generate" --> Reference
  Harness -- "npm run docs:screens" --> Captures
  Written --> Site["The site"]
  Reference --> Site
  Captures --> Site
```

## How it is published

A push to `main` checks the pages, builds the site and publishes it to GitHub Pages. A pull request runs the same check and build, and publishes nothing.

```mermaid
flowchart LR
  Push["Push to main"] --> Check["npm run check"]
  Check --> Build["Astro build"]
  Build --> Pages["GitHub Pages"]
```

## Layout

```text
src/content/docs/   the pages, one Markdown file each
src/nav.mjs         the sections and the sidebar
src/components/     the header, the footer and the page title
src/styles/         the theme
src/markdown/       turns page links, captures and diagrams into HTML
public/screens/     product captures, light and dark
scripts/check.mjs   the checks that run before every build
site.config.mjs     the title, the addresses and where source links point
```

## Write a page

Add a Markdown file under `src/content/docs`, give it a `title` and a `description`, and list it in `src/nav.mjs`. Run `npm run check` and it tells you what to fix. The page shapes and the writing rules are in [CONTRIBUTING.md](CONTRIBUTING.md).
