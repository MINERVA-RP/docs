// The site's navigation. Each section is a tab in the header, and its groups
// are the sidebar while you are inside it. `npm run check` fails on a page
// that is missing from here.

export const sections = [
  {
    id: 'guide',
    label: 'Guide',
    href: 'guide/',
    summary: 'What each feature does and how to use it, from your first import to working with the assistant.',
    featured: [
      'guide/getting-started',
      'guide/library-and-import',
      'guide/reader',
      'guide/notes-and-writing',
      'guide/research-assistant',
      'guide/models-and-privacy',
      'guide/sync-and-sharing',
      'guide/platforms',
    ],
    groups: [
      {
        label: 'Start here',
        items: ['guide', 'guide/getting-started'],
      },
      {
        label: 'Read and write',
        items: [
          'guide/library-and-import',
          'guide/reader',
          'guide/highlights',
          'guide/notes-and-writing',
          'guide/export',
          'guide/canvas',
          'guide/knowledge-graph',
        ],
      },
      {
        label: 'Think with AI',
        items: [
          'guide/research-assistant',
          'guide/ultraresearch',
          'guide/routines',
          'guide/openreview',
          'guide/alphaxiv',
          'guide/models-and-privacy',
        ],
      },
      {
        label: 'Plan and organize',
        items: [
          'guide/dashboard',
          'guide/task-boards',
          'guide/calendar',
          'guide/workspace',
          'guide/quick-entry',
          'guide/widgets',
        ],
      },
      {
        label: 'Extend Minerva',
        items: ['guide/extensions', 'guide/write-an-extension'],
      },
      {
        label: 'Everywhere you work',
        items: ['guide/sync-and-sharing', 'guide/platforms', 'guide/integrations'],
      },
    ],
  },
  {
    id: 'architecture',
    label: 'Architecture',
    href: 'architecture/',
    summary: 'How the Rust core, the React renderer and your files fit together.',
    featured: [
      'architecture',
      'architecture/data-and-storage',
      'architecture/import-pipeline',
      'architecture/search',
      'architecture/ai',
      'architecture/security-and-privacy',
      'architecture/backend',
      'architecture/frontend',
    ],
    groups: [
      {
        label: 'System',
        items: [
          'architecture',
          'architecture/frontend',
          'architecture/backend',
          'architecture/workspace',
          'architecture/modules',
        ],
      },
      {
        label: 'Data and intelligence',
        items: [
          'architecture/data-and-storage',
          'architecture/import-pipeline',
          'architecture/export',
          'architecture/pdf-to-markdown',
          'architecture/search',
          'architecture/ai',
        ],
      },
      {
        label: 'Boundaries',
        items: [
          'architecture/services',
          'architecture/security-and-privacy',
          'architecture/word-addin',
          'architecture/extensions',
        ],
      },
      {
        label: 'Platform notes',
        items: [
          'architecture/share-sheet',
          'architecture/macos-widgets',
          'mobile/widgets',
          'mobile/ios-system-integration',
          'mobile/android-shell',
          'mobile/android-widgets',
          'mobile/android-git',
          'mobile/folder-picker',
        ],
      },
    ],
  },
  {
    id: 'decisions',
    label: 'Decisions',
    href: 'decisions/',
    summary: 'Why the system is shaped this way, with one record for each significant technical choice.',
    featured: [
      'decisions/0001-ai-runs-on-user-configured-providers',
      'decisions/0002-tauri-rather-than-electron',
      'decisions/0003-sidecars-canonical-sqlite-derived',
      'decisions/0004-rust-actor-owns-workspace-state',
      'decisions/0020-credentials-in-the-os-keychain',
      'decisions/0025-only-app-webviews-call-commands',
    ],
    groups: [
      {
        label: 'Decision records',
        items: [{ autogenerate: { directory: 'decisions' } }],
      },
    ],
  },
  {
    id: 'reference',
    label: 'Reference',
    href: 'reference/',
    summary: 'Shortcuts, AI tools, commands and the database schema, generated from the source.',
    featured: [
      'reference/shortcuts',
      'reference/ai-tools',
      'reference/modules',
      'reference/commands',
      'reference/database',
      'reference/licenses',
    ],
    groups: [
      {
        label: 'Reference',
        items: [
          'reference',
          'reference/shortcuts',
          'reference/modules',
          'reference/ai-tools',
          'reference/commands',
          'reference/database',
          'reference/licenses',
          'reference/extension-api',
        ],
      },
    ],
  },
];

// Pages under `mobile/` sit in the architecture section.
const SECTION_OF = { mobile: 'architecture' };

/** The section a page id such as `guide/reader` belongs to. */
export function sectionOf(id) {
  const first = id.split('/')[0];
  return sections.find((s) => s.id === (SECTION_OF[first] ?? first));
}

/** Starlight's sidebar: one top-level group per section. */
export const sidebar = sections.map((section) => ({
  label: section.label,
  items: section.groups.map((group) => ({ label: group.label, items: group.items })),
}));
