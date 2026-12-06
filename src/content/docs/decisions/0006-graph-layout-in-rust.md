---
title: "Graph layout runs in native Rust"
description: "Force-directed layout moved from d3-force in JavaScript to a Rust solver that returns settled positions in one call."
sidebar:
  label: "0006 Graph layout runs in native Rust"
decision:
  number: "0006"
  status: "accepted"
  date: "2026-05-05"
---

## Context

Layout moved in two steps. The paper universe graph ran d3-force in a Web Worker (`545352bb`, 2026-05-04). A day later `62369460` replaced that worker with a native solver. The commit is titled `graph` with no body, and the solver's header gives the reason. It uses the same forces in the same order, so the result mirrors what users had, "just faster."

A later view, `ForceGraphCanvas`, still animated a live d3-force simulation on the main thread. `4e20b879` moved it to the solver on 2026-05-22, and [`layout.rs`](source:src-tauri/src/commands/layout.rs) records why. The old approach "made nodes visibly bounce until they cooled."

## Decision

The `layout_graph` command runs [`layout/solver.rs`](source:src-tauri/src/layout/solver.rs) on Tokio's blocking pool and returns final positions in one call, so the renderer paints a settled graph. The command is a generic solver. Callers pass per-node charge and collision radius, and per-edge distance. Assembling the graph's data stays in `build_research_graph`. Charge uses a Barnes-Hut quadtree.

The solver is pure Rust, so it runs on every platform.

## Consequences

- There is no live simulation to watch. Stability comes from elsewhere. Previous positions seed the next solve, and the old layout stays on screen until the new one lands.
- A solve is the expensive step, so [`graphCache.ts`](source:src/lib/graphCache.ts) stores solved positions keyed by a fingerprint of the layout's inputs.
- Collision is still all-pairs. The solver's header calls that acceptable up to a few thousand nodes and names a quadtree as the fix if collections grow.
- Nothing reports progress during a solve. A `ProgressSink` seam exists in the solver for when that's needed.

## Evidence

`545352bb`, `62369460`, `4e20b879`. [`solver.rs`](source:src-tauri/src/layout/solver.rs), [`layout.rs`](source:src-tauri/src/commands/layout.rs), [`ForceGraphCanvas.tsx`](source:src/components/widgets/types/shared/ForceGraphCanvas.tsx).
