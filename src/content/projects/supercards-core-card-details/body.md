## Synchronized Floating Window & Detail Engine

Opening a card from a list, board, grouped table, tree, or Service Desk queue launches either an embedded split-pane or a draggable floating window backed by a single synchronized task state.

```mermaid
flowchart LR
  VW["<b>Workspace View</b><br/>List, board, table or tree"] --> WIN["<b>Floating / Split-Pane Window</b><br/>URL sharing & pop-out controls"]
  WIN --> ST["<b>Synchronized Task State</b><br/>Live title, star, tag & watcher sync"]
  ST --> PAN["<b>Detail Sub-Panels</b><br/>Rich text, subtasks, comments & files"]
```

- **Zero-Reload Context:** Edits to titles, star toggles, tags, watchers, dates, and time estimates update the underlying workspace view immediately.
- **Rich Formatting & Attachments:** Preserves inline rich-text colors between edit and preview modes, renders non-image attachment previews, and anchors date pickers without overlay clipping.
