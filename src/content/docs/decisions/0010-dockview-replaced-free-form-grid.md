---
title: "dockview replaced the free-form widget grid"
description: "Desktop spaces moved from a free-form react-grid-layout grid to VS Code-style docking, with split, tab and resize handled by dockview."
sidebar:
  label: "0010 dockview replaced the free-form widget grid"
decision:
  number: "0010"
  status: "accepted"
  date: "2026-05-30"
---

## Context

From the start, a space's widgets sat on a free-form `react-grid-layout` grid, set to `compactType: null` and `preventCollision: true`, with widgets staying where they were dropped. The grid needed its own edit mode, drag autoscroll, a collapsed state and height clamps. All of that lived in `WidgetGrid.tsx`.

`490d4c78` replaced it. The reason wasn't recorded. The commit is titled `new-dockview` and has no body. The likely driver, from the diff, is that a docking layout makes tabs, splits and resizing the library's job, and removes the code the grid needed around it. The net change to `WidgetGrid.tsx` was about 470 lines removed. That is inference.

## Decision

On desktop, [`DockviewWorkspace.tsx`](source:src/components/widgets/DockviewWorkspace.tsx) renders each widget as a dockview panel. Dragging a tab to a pane's edge splits it, dropping on the center tabs them together, and sashes resize.

Two sources of truth stay separate. The serialized dockview layout owns positions and is stored opaquely on the workspace. `workspace.widgets` owns which widgets exist. Phones don't dock. [`WidgetGrid.tsx`](source:src/components/widgets/WidgetGrid.tsx) picks a compact layout there.

## Consequences

- Existing spaces migrate once. `buildLayoutFromWidgets` turns old grid coordinates into a split tree, approximating the old rows. Grid coordinates remain optional on each widget so older files still parse.
- The workspace schema treats the layout as a blob ([`actions.rs`](source:src-tauri/src/workspace/actions.rs)), so the Rust actor in [0004](0004-rust-actor-owns-workspace-state.md) can't reason about positions.
- Collapsing a widget went away with the grid.
- Native webviews paint above the DOM, so the docking code has to keep them aligned and hide them when a panel is maximized.
- Each space stays mounted, hidden with `display:none`, so widget state survives switching. Hidden spaces stay in memory as a result.

## Evidence

`490d4c78` (`WidgetGrid.tsx`, `package.json`, `actions.rs` diffs). [`DockviewWorkspace.tsx`](source:src/components/widgets/DockviewWorkspace.tsx), [`WidgetGrid.tsx`](source:src/components/widgets/WidgetGrid.tsx).
