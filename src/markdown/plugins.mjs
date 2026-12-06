// What the pages can write beyond plain Markdown:
//
//   [text](../guide/reader.md)      a relative link to another page's file
//   [`file.rs`](source:src/file.rs) a file in the app's source
//   <Screen id="library" alt="…" /> a product capture in the reader's theme
//   ```mermaid                      a diagram
//
// Links stay relative paths to Markdown files so they also work when the
// repository is browsed on GitHub. This turns them into site routes.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const CONTENT = path.join(ROOT, 'src/content/docs');
const SCREENS = path.join(ROOT, 'public/screens');

const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const isExternal = (url) => /^[a-z][a-z0-9+.-]*:/i.test(url);

/** The route for a page file, such as `guide/reader.md` to `<base>/guide/reader/`. */
export function routeFor(file, base) {
  const slug = path
    .relative(CONTENT, file)
    .split(path.sep)
    .join('/')
    .replace(/\.mdx?$/, '')
    .replace(/(^|\/)index$/, '');
  return `${base}/${slug}${slug ? '/' : ''}`;
}

// Width and height of a WebP, read from its header. Lets each capture reserve
// its space before it loads.
const sizes = new Map();
function webpSize(file) {
  if (sizes.has(file)) return sizes.get(file);
  let size = null;
  try {
    const fd = fs.openSync(file, 'r');
    const head = Buffer.alloc(30);
    fs.readSync(fd, head, 0, 30, 0);
    fs.closeSync(fd);
    const kind = head.toString('ascii', 12, 16);
    if (kind === 'VP8X') {
      size = { width: head.readUIntLE(24, 3) + 1, height: head.readUIntLE(27, 3) + 1 };
    } else if (kind === 'VP8 ') {
      size = { width: head.readUInt16LE(26) & 0x3fff, height: head.readUInt16LE(28) & 0x3fff };
    } else if (kind === 'VP8L') {
      const bits = head.readUInt32LE(21);
      size = { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
    }
  } catch {
    // A missing capture is the checker's job to report.
  }
  sizes.set(file, size);
  return size;
}

function screenFigure(attrs, base) {
  const read = (name) => attrs.match(new RegExp(`\\b${name}="([^"]*)"`))?.[1];
  const id = read('id');
  if (!id) return null;
  const alt = read('alt') ?? '';
  const caption = read('caption');
  const image = (theme) => {
    const size = webpSize(path.join(SCREENS, `${id}-${theme}.webp`));
    const box = size ? ` width="${size.width}" height="${size.height}"` : '';
    const src = `${base}/screens/${id}-${theme}.webp`;
    return (
      `<a class="screen-${theme}" href="${src}">` +
      `<img src="${src}" alt="${escapeHtml(alt)}"${box} loading="lazy" decoding="async">` +
      `</a>`
    );
  };
  return (
    `<figure class="screen">${image('light')}${image('dark')}` +
    (caption ? `<figcaption>${escapeHtml(caption)}</figcaption>` : '') +
    `</figure>`
  );
}

/** The public URL for a source path, or null when it has none. */
export function sourceUrl(target, sourceRepositories) {
  for (const [prefix, url] of Object.entries(sourceRepositories)) {
    if (target.startsWith(prefix)) return url + target.slice(prefix.length);
  }
  return null;
}

/**
 * The mdast plugin for Astro's Markdown processor.
 *
 * @param {{ base: string, sourceRepositories: Record<string, string> }} options
 */
export function docsMarkdown({ base, sourceRepositories }) {
  return ({ fileURL }) => {
    if (!fileURL) return null;
    const file = fileURLToPath(fileURL);
    if (!file.startsWith(CONTENT + path.sep)) return null;
    const dir = path.dirname(file);

    return {
      name: 'minerva-docs',

      link(node, ctx) {
        const url = node.url ?? '';

        if (url.startsWith('source:')) {
          const target = url.slice('source:'.length).split('#')[0];
          const href = sourceUrl(target, sourceRepositories);
          if (href) {
            ctx.setProperty(node, 'url', href);
          } else {
            // Nowhere to link to, so keep the name and show the path as a
            // tooltip.
            ctx.replaceNode(node, [
              { type: 'html', value: `<span class="source" title="${escapeHtml(target)}">` },
              ...node.children,
              { type: 'html', value: '</span>' },
            ]);
          }
          return;
        }

        if (isExternal(url) || url.startsWith('#') || url.startsWith('/')) return;
        const [target, anchor] = url.split('#');
        if (!/\.mdx?$/.test(target)) return;
        const resolved = path.resolve(dir, target);
        if (!resolved.startsWith(CONTENT + path.sep)) return;
        ctx.setProperty(node, 'url', routeFor(resolved, base) + (anchor ? `#${anchor}` : ''));
      },

      html(node) {
        const match = node.value.match(/^\s*<Screen\b([^>]*?)\/?>\s*$/);
        if (!match) return;
        const figure = screenFigure(match[1], base);
        if (figure) return { type: 'html', value: figure };
      },

      code(node) {
        if (node.lang !== 'mermaid') return;
        // Drawn in the browser by src/scripts/diagrams.ts, in the reader's theme.
        return {
          type: 'html',
          value: `<figure class="diagram"><pre class="diagram-source">${escapeHtml(node.value)}</pre></figure>`,
        };
      },
    };
  };
}
