---
title: "Modules and widgets"
description: "What a built-in module is and isn't, how widgets are defined and rendered, what became of panels, and what adding a widget really takes."
---

A module is a small file that registers first-party widgets. Modules are not the app's feature system or a plugin API. The dashboard, the calendar, the library, notes, Discover and the AI panel aren't modules. A module exists only so a widget can be added to a [space](index.md#glossary). The current list is in the [module reference](../reference/modules.md).

## What a module is

Each file in `src/modules/builtin/` exports a `BuiltinModule`:

```ts
export interface BuiltinModule {
  id: string;
  name: string;
  version: string;
  description?: string;
  author?: string;
  widgets?: ReadonlyArray<WidgetDefinition>;
  panels?: ReadonlyArray<PanelDefinition>;
}
```

`src/modules/index.ts` lists them in a `BUILTINS` array, and `registerBuiltins()` copies each one's widgets and panels into the shared registries. `src/App.tsx` calls it once at module load, before anything reads a registry. It's idempotent.

The module object itself is thrown away after registration. Nothing looks modules up at runtime. `id` and `version` serve only as labels, and the docs generator reads them for the reference page. What matters is the `WidgetDefinition` inside.

## What a module isn't

- **Not a plugin system.** Modules are compiled in. `BUILTINS` is private to `src/modules/index.ts`, nothing else calls the registries' `register`, and there's no manifest or sandbox. `BuiltinModule` is internal. A module may reach directly into host components and stores.
- **Not unloadable.** The registries have no remove operation. Saved spaces refer to widget types by string, so removing one from a live workspace would orphan instances.
- **Not where features live.** A module file is a thin shell. The dashboard, calendar, boards as tabs, graphs and the rest are `LibraryTabKind` values that `LibraryView` routes to their components. The AI panel and pinned-space pane are mounted directly by `Layout`.
- **Not a contribution point for commands or shortcuts.** Those are registered separately, such as through `shortcutRegistry`.

Some features exist both ways. A Kanban board is a tab and also a `kanban` widget embedding the same board. The docked assistant isn't a module, but the `ai-chat` widget is a separate, self-contained conversation.

## Widgets

A widget is a tile in a space. `WidgetDefinition` in `src/types/index.ts` describes a type:

| Field | Purpose |
| --- | --- |
| `type` | The persisted string id. Stored in `.space` files, so it can never change. |
| `name`, `description` | Shown in the add-widget picker. |
| `icon`, `glyph` | An emoji fallback, and the lucide icon the picker, palette and deck prefer. |
| `defaultLayout` | Required by the type, but nothing reads it, because dockview owns desktop layout. |
| `defaultConfig` | The config for a new instance. |
| `component` | The widget body. |
| `SettingsForm` | Optional. Adds a settings modal to the widget. |
| `requiresSetup` | Optional. When it returns true, a "Configure" prompt replaces the body and the settings modal opens once. |
| `hidden` | Optional. Keeps a type registered but out of the picker. |

An instance in a space is `{ id, type, title, config, createdAt }`. The config is opaque to Rust, and only the renderer understands its shape.

### How one renders

`WidgetBody` in `src/components/widgets/WidgetBody.tsx` is shared by the dockview panel and the compact deck. It looks the type up in the registry, fills missing top-level config keys from `defaultConfig` with `withConfigDefaults`, since older saves can lack newer keys, and wraps the component in an error boundary and its own `Suspense`.

An unknown type renders a red card with a Remove button rather than crashing the space. The registry wraps each component in `React.memo`, which works because `WidgetBody` passes stable references, so editing one widget doesn't re-render the others.

### Lazy loading

Widgets pull in heavy code, so the convention is eager metadata and a lazy component:

```ts
const Component = lazy(() =>
  import('../../components/widgets/types/TerminalWidget').then((m) => ({
    default: m.terminalDefinition.component as AnyWidgetComponent,
  })),
);
```

Module files are in the main bundle, and implementations live in `src/components/widgets/types/`. Anything `requiresSetup` or the definition needs at registration must stay outside that lazy file, which is why `customGraph/config` and `notes/config` are separate leaf modules.

### Retiring a type

Keep it registered. The `latex` type is the example. That widget was folded into `documents`, so `src/modules/builtin/latex.ts` points at the component of the Files widget (type `documents`) with `hidden: true`, and saved layouts keep working while the picker leaves it out.

## Panels

A panel registry exists in `src/components/panels/registry.ts`. A `PanelDefinition` has an `id`, a `placement` of `bottom-dock` or `right-dock`, a `component`, and an optional `useShouldMount` hook. Once that returns true, the panel stays mounted for the life of the window. `Layout` renders whatever is registered into matching slots through `PanelMount`.

**No module registers a panel, so the registry is empty** and that path never runs in a shipped build. The AI panel can't use it. It moves between docks without remounting, so `Layout` mounts it directly behind a mount latch. The pinned-space pane is also mounted directly.

## Adding a widget

Adding a widget is mostly local, but not entirely. Other code special-cases widget types, so a new one may need attention beyond its own files.

1. Write the component in `src/components/widgets/types/`, with its `WidgetDefinition` and settings form if it has one.
2. Add a registration shell in `src/modules/builtin/`, following a neighbor. Declare it as `const widget: WidgetDefinition = { … }`. The docs checker and reference generator read this file without running it, so keep `name` a string literal and `type` a literal or an exported constant.
3. Append the module to `BUILTINS` in `src/modules/index.ts`.
4. Mention the widget's name in the guide. The docs check fails on a widget the guide never names.

The picker, the registry lookups and both layouts then work with no changes. Check these if your widget has more specific behavior:

- **`src/components/widgets/WidgetPickerModal.tsx`** decides whether adding the widget first asks for a target, through `WIDGET_TARGET_KINDS`, and special-cases `web`, `notes`, `documents` and `git`.
- **`src/components/CommandPalette.tsx`** has per-type labels and jump targets.
- **`src/lib/popOutWidget.ts`** decides what "Open in new window" does. A widget showing one item opens that item as a tab, and any other is copied into a temporary space, which shows as a split there.
- **`src/stores/spaceDocs.ts`** has removal side effects. Closing an `ai-chat` widget deletes its thread.

Platform limits are the widget's own job. The Terminal widget, for example, checks `rp.capabilities.isMobile` and renders a disabled state. Registration itself doesn't filter by platform.

## Why it's built this way

Keeping registration declarative makes the add-widget picker and both layouts generic, and keeping definitions in one folder gives the generated reference something to read. The module layer stays thin because registering is all it does. See the [decision records](../decisions/index.md).

## Where to look

- `src/modules/index.ts`, `src/modules/types.ts` and `src/modules/builtin/` for modules.
- `src/components/widgets/registry.ts` for the widget registry.
- `src/components/widgets/WidgetBody.tsx` and `WidgetGrid.tsx` for rendering.
- `src/components/panels/registry.ts` for the panel registry.
- `src/lib/spaceDoc.ts` for where instances are stored.
