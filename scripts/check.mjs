#!/usr/bin/env node
// Keeps the pages honest. `npm run check` fails on:
//
//   - links and anchors that don't resolve
//   - pages without a title or description, or missing from the navigation
//   - <Screen> captures without both theme images or alt text
//   - machine-specific paths
//   - prose that breaks the writing rules in CONTRIBUTING.md
//
// With `--source <dir>` (a checkout of the app) it also checks what the pages
// say about the code: `source:` links, source paths in backticks, `npm run`
// commands, and that the guide mentions every widget.
//
//   node scripts/check.mjs                      check everything
//   node scripts/check.mjs --only guide/        report on part of the tree
//   node scripts/check.mjs --source ../app      also check against the source

import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import GithubSlugger from 'github-slugger';

const here = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(here, '..');

// Written by the app repository's generator, from its source. Their wording is
// the code's, so the prose rules don't apply, and links to them are valid even
// before they exist.
const GENERATED = ['commands', 'modules', 'ai-tools', 'shortcuts', 'database', 'licenses'];

const SOURCE_PATH =
  /`((?:src|src-tauri|scripts|vendor|tests|build|public|chrome-extension|firefox-extension|vscode-extension)\/[A-Za-z0-9_./\-]+)`/g;
const MACHINE_PATH =
  /\/Users\/[A-Za-z0-9_-]+|\/Volumes\/[A-Za-z0-9_-]+|\/home\/[a-z][a-z0-9_-]+\//g;

function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else if (/\.mdx?$/.test(entry.name)) out.push(full);
  }
  return out;
}

// Replaces what a pattern matches with spaces, so positions stay put.
const blank = (text, pattern) => text.replace(pattern, (m) => m.replace(/[^\n]/g, ' '));

// The page with code fences blanked, so examples aren't read as claims.
function withoutFences(source) {
  let fence = null;
  return source
    .split('\n')
    .map((line) => {
      const open = line.match(/^\s*(`{3,}|~{3,})/);
      if (open) {
        if (!fence) fence = open[1];
        else if (open[1][0] === fence[0] && open[1].length >= fence.length) fence = null;
        return ' '.repeat(line.length);
      }
      return fence ? ' '.repeat(line.length) : line;
    })
    .join('\n');
}

const lineOf = (source, index) => source.slice(0, index).split('\n').length;

function splitFrontmatter(raw) {
  const m = raw.match(/^---\n([\s\S]*?)\n---\n/);
  if (!m) return { meta: null, body: raw };
  // Blank the frontmatter rather than cut it, so line numbers hold.
  return { meta: m[1], body: blank(m[0], /[^\n]/g) + raw.slice(m[0].length) };
}

function anchorsOf(file, cache) {
  if (cache.has(file)) return cache.get(file);
  const anchors = new Set();
  const { body } = splitFrontmatter(fs.readFileSync(file, 'utf8'));
  const source = withoutFences(body);
  const slugger = new GithubSlugger();
  for (const m of source.matchAll(/^#{1,6}\s+(.+?)\s*$/gm)) {
    const plain = m[1]
      .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
      .replace(/<[^>]+>/g, '')
      .replace(/[`*]/g, '');
    anchors.add(slugger.slug(plain));
  }
  for (const m of source.matchAll(/\bid="([\w-]+)"/g)) anchors.add(m[1]);
  cache.set(file, anchors);
  return anchors;
}

// ─── Prose rules ─────────────────────────────────────────────────────────────

const PROSE_RULES = [
  [/;/g, 'semicolon. Use two sentences, or a comma and a conjunction'],
  [/[—–]|(?<=\s)--(?=\s)/g, 'dash. Use a comma, parentheses or a new sentence, and "to" in a range'],
  [/(?<=\S) - (?=\S)/g, 'hyphen used as a dash. Use a comma, parentheses or a new sentence'],
  // A year and a month, as in 2026-06, is a date and not a range.
  [/(?<![\w.-])(?!\d{4}-\d{2}(?!\d))\d+-\d+(?![\w-])/g, 'hyphen in a range. Write "5 to 10"'],
  [/·/g, 'middle dot used as a separator'],
  [
    /(?<![*\w\\])\*(?![*\s])[^*\n]+?(?<![*\s])\*(?![*\w])|(?<![\w_\\])_(?![_\s])[^_\n]+?(?<![_\s])_(?![\w_])/g,
    'italics. Say it plainly, or use bold for a term on first use',
  ],
  [/\*\*[^*\n]+:\*\*/g, 'bold label ending in a colon. End it with a full stop and follow with a sentence'],
  [
    /:(?=[ \t]+\S)/g,
    'colon in the middle of a sentence. Use two sentences, or "because", "so", "which" or "such as"',
  ],
];

// What's left of a line once everything that isn't prose is blanked.
function proseOnly(line) {
  if (/^\s*:::/.test(line)) return '';
  let out = line;
  out = blank(out, /`[^`\n]*`/g); // inline code
  out = blank(out, /\]\([^)\s]*(?:\s+"[^"]*")?\)/g); // link targets
  out = blank(out, /<[^>\n]+>/g); // HTML tags
  out = blank(out, /&[a-z#0-9]+;/gi); // entities
  out = blank(out, /\bhttps?:\/\/\S+/g); // bare URLs
  out = blank(out, /^\s*\[[^\]]+\]:\s.*$/g); // link definitions
  return out;
}

function proseProblems(text) {
  const found = [];
  for (const [pattern, message] of PROSE_RULES) {
    for (const m of text.matchAll(pattern)) found.push({ index: m.index, message });
  }
  return found;
}

// What a line that ends in a colon may introduce: a list, a table, a code
// block, a callout, a quote or an HTML block.
const INTRODUCED = /^\s*(?:[-*+]\s|\d+[.)]\s|\||`{3,}|~{3,}|:::|>|<)/;

// Every prose problem in a document, as [line number, message]. `body` still
// has its code fences, so a colon can be seen to introduce one.
function documentProse(body) {
  const written = body.split('\n');
  const found = [];
  withoutFences(body)
    .split('\n')
    .map(proseOnly)
    .forEach((line, i) => {
      for (const p of proseProblems(line)) found.push([i + 1, p.message]);
      if (!/:\s*$/.test(line)) return;
      const next = written.slice(i + 1).find((l) => l.trim() !== '');
      if (next === undefined || !INTRODUCED.test(next)) {
        found.push([
          i + 1,
          'colon at the end of a line that introduces no list, table or code block. Finish the sentence',
        ]);
      }
    });
  return found;
}

// ─── The app's source ────────────────────────────────────────────────────────

// Paths the app's repository ignores on purpose (build output) may be absent.
function ignoredByGit(root, paths) {
  if (paths.length === 0) return new Set();
  // A pattern like `build/` only matches a directory, and a path that doesn't
  // exist isn't known to be one, so ask about both spellings.
  const result = spawnSync('git', ['check-ignore', '--stdin'], {
    cwd: root,
    input: paths.flatMap((p) => [p, `${p}/`]).join('\n'),
    encoding: 'utf8',
  });
  // Exit 1 just means nothing matched. Anything above that means no git here.
  if (result.status === null || result.status > 1) return new Set();
  return new Set(
    result.stdout
      .split('\n')
      .filter(Boolean)
      .map((p) => p.replace(/\/$/, '')),
  );
}

// Submodules that aren't checked out. Nothing under them can be verified.
function emptySubmodules(root) {
  const file = path.join(root, '.gitmodules');
  if (!fs.existsSync(file)) return [];
  return [...fs.readFileSync(file, 'utf8').matchAll(/^\s*path\s*=\s*(.+?)\s*$/gm)]
    .map((m) => m[1])
    .filter((dir) => {
      const full = path.join(root, dir);
      return !fs.existsSync(full) || fs.readdirSync(full).length === 0;
    });
}

// ─── Navigation ──────────────────────────────────────────────────────────────

async function loadNavigation(root) {
  const file = path.join(root, 'src/nav.mjs');
  if (!fs.existsSync(file)) return null;
  const { sections } = await import(pathToFileURL(file).href);
  const slugs = new Set();
  const directories = [];
  const collect = (items) => {
    for (const item of items ?? []) {
      if (typeof item === 'string') slugs.add(item);
      else if (item.slug) slugs.add(item.slug);
      else if (item.autogenerate) directories.push(item.autogenerate.directory);
      if (item.items) collect(item.items);
    }
  };
  const featured = [];
  for (const section of sections) {
    collect(section.groups);
    featured.push(...(section.featured ?? []));
  }
  return { slugs, directories, featured };
}

// Widget names from the app's built-in modules, without needing TypeScript.
function widgetNames(sourceRoot) {
  const dir = path.join(sourceRoot, 'src/modules/builtin');
  if (!fs.existsSync(dir)) return [];
  const names = [];
  for (const entry of fs.readdirSync(dir)) {
    const source = fs.readFileSync(path.join(dir, entry), 'utf8');
    const m = source.match(/const widget: WidgetDefinition = \{[\s\S]*?\bname:\s*'([^']+)'/);
    if (m) names.push({ name: m[1], file: `src/modules/builtin/${entry}` });
  }
  return names;
}

// ─── The check ───────────────────────────────────────────────────────────────

/**
 * @param {{ root?: string, sourceRoot?: string | null }} [options]
 * @returns {Promise<string[]>} one line per problem, sorted
 */
export async function findProblems({ root = ROOT, sourceRoot = null } = {}) {
  const problems = [];
  const report = (file, line, message) =>
    problems.push(`${path.relative(root, file)}:${line}: ${message}`);

  const content = path.join(root, 'src/content/docs');
  const pages = walk(content);
  const slugOf = (file) =>
    path
      .relative(content, file)
      .split(path.sep)
      .join('/')
      .replace(/\.mdx?$/, '')
      .replace(/(^|\/)index$/, '');
  const generated = new Set(GENERATED.map((name) => path.join(content, 'reference', `${name}.md`)));
  const handWritten = pages.filter((file) => !generated.has(file));

  const resolvePage = (target) => {
    if (generated.has(target)) return target;
    if (fs.existsSync(target) && fs.statSync(target).isFile()) return target;
    return null;
  };

  const scripts =
    sourceRoot && fs.existsSync(path.join(sourceRoot, 'package.json'))
      ? Object.keys(
          JSON.parse(fs.readFileSync(path.join(sourceRoot, 'package.json'), 'utf8')).scripts ?? {},
        )
      : null;
  const anchorCache = new Map();
  const missingPaths = [];
  const unverifiable = sourceRoot ? emptySubmodules(sourceRoot) : [];
  const checkSourcePath = (rel, file, line, kind) => {
    if (unverifiable.some((dir) => rel === dir || rel.startsWith(`${dir}/`))) return;
    if (!fs.existsSync(path.join(sourceRoot, rel))) missingPaths.push({ rel, file, line, kind });
  };

  for (const file of handWritten) {
    const raw = fs.readFileSync(file, 'utf8');
    const { meta, body } = splitFrontmatter(raw);
    const source = withoutFences(body);

    // Frontmatter.
    if (!meta) report(file, 1, 'missing frontmatter (title and description)');
    else {
      if (!/^title:\s*\S/m.test(meta)) report(file, 1, 'frontmatter has no title');
      if (!/^description:\s*\S/m.test(meta)) report(file, 1, 'frontmatter has no description');
      meta.split('\n').forEach((line, i) => {
        const m = line.match(/^\s*(title|description|label):\s*(.*)$/);
        if (!m) return;
        let value = m[2];
        try {
          if (value.startsWith('"')) value = JSON.parse(value);
        } catch {
          // Not a JSON string. Check it as written.
        }
        for (const p of proseProblems(proseOnly(value))) {
          report(file, i + 2, `${m[1]}: ${p.message}`);
        }
      });
    }

    // Starlight renders the title, so a page has no H1 of its own.
    for (const m of source.matchAll(/^# .+$/gm)) {
      report(file, lineOf(source, m.index), 'H1 in the body. The title comes from the frontmatter');
    }

    // Links.
    for (const m of source.matchAll(/!?\[(?:[^\]\\]|\\.)*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)) {
      const href = m[1];
      const line = lineOf(source, m.index);
      if (href.startsWith('source:')) {
        const rel = href.slice('source:'.length).split('#')[0];
        if (sourceRoot) checkSourcePath(rel, file, line, 'source link');
        continue;
      }
      if (/^[a-z][a-z0-9+.-]*:/i.test(href)) continue;
      const [target, anchor] = href.split('#');
      let resolved = file;
      if (target) {
        if (target.startsWith('/')) {
          report(file, line, `absolute link: ${href}. Link to the page's file with a relative path`);
          continue;
        }
        resolved = resolvePage(path.resolve(path.dirname(file), target));
        if (!resolved) {
          report(file, line, `broken link: ${href}`);
          continue;
        }
      }
      if (anchor && !generated.has(resolved) && !anchorsOf(resolved, anchorCache).has(anchor)) {
        report(file, line, `broken anchor: ${href}`);
      }
    }

    // Machine-specific paths, anywhere in the file.
    for (const m of raw.matchAll(MACHINE_PATH)) {
      report(file, lineOf(raw, m.index), `machine-specific path: ${m[0]}`);
    }

    // Captures.
    const usable = blank(source, /`[^`\n]*`/g);
    for (const m of usable.matchAll(/<Screen\b([^>]*)\/?>/g)) {
      const id = m[1].match(/\bid="([^"]+)"/)?.[1];
      const line = lineOf(usable, m.index);
      if (!id) {
        report(file, line, '<Screen> without an id');
        continue;
      }
      const alt = m[1].match(/\balt="([^"]+)"/)?.[1];
      if (!alt) report(file, line, `<Screen id="${id}"> without alt text`);
      for (const theme of ['light', 'dark']) {
        const image = path.join(root, 'public/screens', `${id}-${theme}.webp`);
        if (!fs.existsSync(image)) report(file, line, `no ${theme} image for <Screen id="${id}">`);
      }
      for (const text of [alt, m[1].match(/\bcaption="([^"]+)"/)?.[1]]) {
        for (const p of proseProblems(text ?? '')) report(file, line, p.message);
      }
    }

    // Prose.
    for (const [line, message] of documentProse(body)) report(file, line, message);

    // Against the app's source.
    if (sourceRoot) {
      for (const m of source.matchAll(SOURCE_PATH)) {
        const rel = m[1].replace(/[/.]+$/, '');
        if (/NNNN|<|\*/.test(rel)) continue;
        checkSourcePath(rel, file, lineOf(source, m.index), 'path');
      }
      for (const m of raw.matchAll(/\bnpm run ([a-zA-Z0-9:_-]+)/g)) {
        if (m[1] !== 'name' && !scripts?.includes(m[1])) {
          report(file, lineOf(raw, m.index), `no such script: npm run ${m[1]}`);
        }
      }
    }
  }

  if (sourceRoot) {
    const ignored = ignoredByGit(sourceRoot, [...new Set(missingPaths.map((p) => p.rel))]);
    for (const { rel, file, line, kind } of missingPaths) {
      if (!ignored.has(rel)) report(file, line, `${kind} doesn't exist in the app: ${rel}`);
    }
  }

  // The repository's own README and writing guide follow the same rules.
  for (const name of ['README.md', 'CONTRIBUTING.md']) {
    const file = path.join(root, name);
    if (!fs.existsSync(file)) continue;
    const written = fs.readFileSync(file, 'utf8');
    const source = withoutFences(written);
    for (const m of source.matchAll(/!?\[(?:[^\]\\]|\\.)*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)) {
      const target = m[1].split('#')[0];
      if (!target || /^[a-z][a-z0-9+.-]*:/i.test(target)) continue;
      if (!fs.existsSync(path.resolve(root, target))) {
        report(file, lineOf(source, m.index), `broken link: ${m[1]}`);
      }
    }
    for (const [line, message] of documentProse(written)) report(file, line, message);
  }

  // Navigation.
  const nav = await loadNavigation(root);
  if (nav) {
    const navFile = path.join(root, 'src/nav.mjs');
    const known = new Set(pages.map(slugOf));
    for (const name of GENERATED) known.add(`reference/${name}`);
    for (const slug of [...nav.slugs, ...nav.featured]) {
      if (!known.has(slug)) report(navFile, 1, `navigation names a missing page: ${slug}`);
    }
    for (const file of handWritten) {
      const slug = slugOf(file);
      const listed =
        nav.slugs.has(slug) || nav.directories.some((dir) => slug === dir || slug.startsWith(`${dir}/`));
      if (!listed) report(file, 1, 'page is missing from src/nav.mjs');
    }
  }

  // Every widget the app ships is described somewhere in the guide.
  if (sourceRoot) {
    const guide = walk(path.join(content, 'guide'))
      .map((file) => fs.readFileSync(file, 'utf8'))
      .join('\n')
      .toLowerCase();
    for (const { name, file } of widgetNames(sourceRoot)) {
      if (!guide.includes(name.toLowerCase())) {
        report(path.join(root, 'src/content/docs/guide'), 1, `the "${name}" widget (${file}) isn't mentioned in the guide`);
      }
    }
  }

  return problems.sort();
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  const option = (name) => {
    const at = args.indexOf(name);
    return at > -1 ? args[at + 1] : null;
  };
  const sourceArg = option('--source') ?? process.env.MINERVA_SOURCE ?? null;
  const only = option('--only');
  const sourceRoot = sourceArg ? path.resolve(sourceArg) : null;
  if (sourceRoot && !fs.existsSync(path.join(sourceRoot, 'package.json'))) {
    console.error(`docs: ${sourceRoot} isn't a checkout of the app`);
    process.exit(1);
  }

  let problems = await findProblems({ sourceRoot });
  if (only) problems = problems.filter((p) => p.startsWith(path.join('src/content/docs', only)));

  if (problems.length > 0) {
    console.error(`docs: ${problems.length} problem${problems.length === 1 ? '' : 's'}\n`);
    for (const problem of problems) console.error(`  ${problem}`);
    process.exit(1);
  }
  console.log(`docs: all checks passed${sourceRoot ? ', including against the source' : ''}`);
}
