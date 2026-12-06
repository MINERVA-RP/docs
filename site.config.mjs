// Values the site, the Markdown plugins and the checker all read.

export const site = {
  title: 'Minerva Docs',
  description:
    'How to use Minerva, the local-first research workspace, and how it is built.',

  // Where the site is served. The Pages workflow passes the real values at
  // build time, so these only matter for a local build.
  origin: 'https://minerva-rp.github.io',
  base: '/docs',

  website: 'https://aboutminerva.com',
  repository: 'https://github.com/MINERVA-RP/docs',

  // Pages name files in the app's source as `source:<path>` links. A path under
  // one of these folders has a public repository, so it becomes a link there.
  // Every other path renders as a plain file name.
  sourceRepositories: {
    'chrome-extension/': 'https://github.com/MINERVA-RP/chrome-extension/blob/main/',
    'firefox-extension/': 'https://github.com/MINERVA-RP/firefox-extension/blob/main/',
    'vscode-extension/': 'https://github.com/MINERVA-RP/vscode-extension/blob/main/',
    'vendor/pdf.js/': 'https://github.com/MINERVA-RP/pdf.js/blob/minerva/',
  },
};
