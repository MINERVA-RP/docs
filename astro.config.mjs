// @ts-check
import { satteri } from '@astrojs/markdown-satteri';
import starlight from '@astrojs/starlight';
import { defineConfig } from 'astro/config';
import { site } from './site.config.mjs';
import { docsMarkdown } from './src/markdown/plugins.mjs';
import { sidebar } from './src/nav.mjs';

// The Pages workflow sets these from the repository's Pages settings, so a
// custom domain needs no change here.
const origin = process.env.DOCS_ORIGIN || site.origin;
const base = (process.env.DOCS_BASE ?? site.base).replace(/\/$/, '');

export default defineConfig({
  site: origin,
  base: base || '/',
  trailingSlash: 'always',
  markdown: {
    processor: satteri({
      mdastPlugins: [docsMarkdown({ base, sourceRepositories: site.sourceRepositories })],
      // Curly quotes are welcome. Double hyphens stay as typed.
      features: { smartPunctuation: { dashes: false } },
    }),
  },
  integrations: [
    starlight({
      title: site.title,
      description: site.description,
      favicon: '/favicon.png',
      sidebar,
      routeMiddleware: './src/route-middleware.ts',
      customCss: ['./src/styles/theme.css'],
      components: {
        Head: './src/components/Head.astro',
        Header: './src/components/Header.astro',
        Sidebar: './src/components/Sidebar.astro',
        ThemeSelect: './src/components/ThemeSelect.astro',
        PageTitle: './src/components/PageTitle.astro',
        Pagination: './src/components/Pagination.astro',
        Footer: './src/components/Footer.astro',
      },
      editLink: { baseUrl: `${site.repository}/edit/main/` },
      tableOfContents: { minHeadingLevel: 2, maxHeadingLevel: 3 },
      credits: false,
      expressiveCode: {
        themes: ['github-dark-default', 'github-light-default'],
        // Every block gets the plain frame. The terminal frame draws window
        // buttons, which say nothing.
        defaultProps: { frame: 'code' },
        styleOverrides: {
          borderRadius: '0.5rem',
          borderColor: 'var(--sl-color-hairline)',
          codeBackground: 'var(--docs-panel)',
          codeFontSize: '0.84375rem',
          codeLineHeight: '1.65',
          frames: {
            frameBoxShadowCssValue: 'none',
            editorActiveTabIndicatorTopColor: 'transparent',
            editorActiveTabIndicatorBottomColor: 'var(--sl-color-hairline)',
            editorActiveTabBackground: 'var(--docs-panel)',
            editorTabBarBackground: 'var(--docs-panel)',
            editorTabBarBorderBottomColor: 'var(--sl-color-hairline)',
          },
        },
      },
    }),
  ],
});
