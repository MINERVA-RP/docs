---
title: "Knowledge graph"
description: "See how your documents and notes connect, follow citations across your library, and draw your own concept maps."
---

The knowledge graph draws your library as a network. Documents and notes are the nodes, and citations and note links are the lines. Use it to follow a thread across your reading, see which parts of your library cluster together, and spot references your documents keep citing that you haven't imported.

<Screen id="graph" alt="The knowledge graph of a whole library, with documents, notes and unimported references in clusters joined by citations and note links" />

## Open the graph

- Click **Network graph** in the sidebar (the hexagon) to see the whole library.
- On the [Dashboard](dashboard.md), the **Knowledge graph** block shows a small version. Click **Open graph**, or click a node to open it in the full graph.
- The **Connections** tab in a document's or a note's details shows the same graph, narrowed to what is connected to that item.

## Read what you see

The **Legend** at the bottom of the graph's sidebar names each mark and counts what is showing.

- **Documents** are circles, colored by publication year. When clustering by **Topics**, the color of every node shows which group of linked items it belongs to instead.
- **Notes** are squares.
- **Unimported references** are hollow circles. These are works outside your library that at least two documents on the graph cite, so they show you what your library keeps pointing at.
- **Solid lines** are citations between documents and links between notes. **Dashed lines** cross kinds, which means a note linked to a document, or a document citing an unimported reference.
- **Size** follows how many connections a node has.

Names appear under the nodes where there is room for them, the most connected first. Zoom in to see more.

Only connected items appear. A document shows up if it cites or is cited by another document in your library, or if a note links to it. A note shows up if it has at least one link. An isolated document won't be on the whole-library graph, but its own **Connections** tab still shows it.

## Explore

<Screen id="graph-focus" alt="One document selected in the graph, with its citations and notes highlighted, its connections listed, and a preview drawer open along the bottom" />

- **Click a node** to preview it in a drawer along the bottom and list what it's connected to under **Connections**. It's the same preview as in the library, and **Open** takes you to the full view.
- **Double-click a node** to focus on it. Only that node and the ones a step away from it stay on the graph, where they were. The control beside the toolbar names the node you're focused on and has **More steps** and **Fewer steps** to widen or narrow the view, and **Show all** to go back to the whole graph.
- **Click empty space** or press Escape to clear the selection. Pressing Escape again leaves the focus.
- In the **Connections** list, click a row to preview it, double-click to focus on it, or use the arrow to open it.

While you're focused on a node, the list and the counts in the legend cover only what is on the graph.

The toolbar at the top right also holds **Zoom in**, **Zoom out**, **Recenter** and **Full screen**, plus a button to show or hide the sidebar. In a document's or a note's details, the graph opens with its sidebar hidden.

## Find a node

Click the magnifier, or press <kbd>Cmd/Ctrl</kbd>+<kbd>F</kbd> with the pointer over the graph, then type. The search matches titles, authors, years, identifiers and note folders. Press <kbd>Enter</kbd> to fly to the next match and <kbd>Shift</kbd>+<kbd>Enter</kbd> for the previous one.

Search covers the whole graph, also while you're focused on a node. Going to a match outside the focus brings the whole graph back. A kind you've hidden isn't searched, so a match you expect may be missing for that reason.

## Change what's shown

The **Show, cluster, and layout** button opens three controls. Your choices persist.

- **Show** picks **Both**, **Notes** or **Docs**. **Refs** toggles unimported references when there are any.
- **Cluster** groups nodes by **Topics** (how they link), **Year** or **Tag**, or **Off**. The whole-library graph starts on **Topics**, and the graph in an item's details starts on **Off**. **Year** and **Tag** aren't offered in the **Notes** view.
- **Layout** appears when the graph starts from one item, because you focused on it or opened the graph in its details. **Force** is the default, and **Hierarchy** puts that item at the top with each step away from it one row down.

## Draw your own concept map

A concept map is a graph you curate by hand. It holds only what you add, and nothing moves on its own.

1. Right-click a folder or empty space in the sidebar and choose **New** → **Graph**, or choose **New graph** from the tab bar's menu.
2. Drag documents, notes and other items onto the map. Or click **Add node** and pick from the list, which searches documents by title, author and year, and your notes, canvases, spaces, boards, graphs and lists. You can also paste a URL.
3. Click **Connect nodes** and drag from one node to another. Holding <kbd>Shift</kbd> while dragging does the same without turning the mode on.
4. Drag nodes where you want them, or use **Auto-arrange** to run the layout once.

Right-click empty space to add a node at that point. Double-click a node to open it, or right-click for **Open**, **Connect from here** and **Remove from graph**. <kbd>Delete</kbd> removes whatever is selected, Cmd/Ctrl+Z undoes the last change to the map and Cmd/Ctrl+Shift+Z redoes it.

Two kinds of line appear on a concept map:

- **Your connections** are solid and in the accent color. Removing one removes it everywhere, including the **Connections** of both items and the [canvases](canvas.md#see-how-theyre-connected) that show them. A connection between documents or notes also feeds the Network graph.
- **Derived lines** are dashed. They come from citations and note links between items on your map, and appear on their own once both ends are on it. You can't edit them here, because they belong to the underlying documents.

A map holds whole items. To arrange passages from a paper, use a [canvas](canvas.md#collect-passages).

Removing a node from the map doesn't delete the item or its connections, and deleting the map doesn't delete your connections either. If an item's file is deleted, its node turns into a hollow outline, and restoring the file brings it back.

To show a concept map inside a [space](workspace.md#build-a-space), add the **Graph** widget and pick a graph or create one.

## Where it's stored

- A concept map is a `.graph` file in your universe's notes tree (the universe is the folder Minerva keeps your library in), so it appears in the sidebar.
- Your hand-drawn connections live in one hidden file, `notes/.universe-links.json`, which is why they outlast any single map.
- Both name each item by where it sits in the universe, so they work on every device you sync to. Renaming or moving an item updates them.
- The Network graph isn't saved as a file. Minerva builds it from your documents, notes and the citation index, and caches the result on this device.

:::note[Phones]
There's no **Full screen** button on a phone, and previews open in a sheet rather than a drawer. Search closes after each pick so the keyboard doesn't cover the graph.
:::

## Related

- [Notes and writing](notes-and-writing.md) for the links that become graph edges.
- [Library and import](library-and-import.md) for where citations come from.
- [AI assistant](research-assistant.md) for recommendations that use the same citation data.
- [Search architecture](../architecture/search.md) and [data and storage](../architecture/data-and-storage.md).
