## Submodule Handoff Flow

The **Tasks & Cards** hub coordinates four specialized surfaces over a shared tenant-scoped card model: the **Multi-View Workspace** (list, board, grouped table, and release views), **Tree Subtree Hydration**, the **Floating Detail Engine**, and **Reusable List Composites**.

```mermaid
flowchart LR
  MV["<b>Multi-View Workspace</b><br/>List, board, grouped table & bulk tags"] <--> TV["<b>Tree Subtree Hydration</b><br/>Tag-filtered recursive root subtrees"]
  MV <--> FD["<b>Floating Detail Engine</b><br/>Split-pane, subtasks, comments & fields"]
  MV <--> LC["<b>Reusable List Composites</b><br/>Domain-free task & ticket rows"]
```

- **Multi-View Workspace & Bulk Tagging:** Persists per-user filter and layout preferences across list, board, grouped table, and release views, with grouped table pagination, star/watcher filters, and single-select bulk tag replacement.
- **Hierarchical Tree View & Subtree Hydration:** Renders recursive card hierarchies paired with backend tag-filtered root subtree hydration so filtered trees never lose parent context.
- **Card Details & Floating Window Engine:** Opens synchronized floating and split-pane detail windows with rich-text editing, child-task hierarchies, custom fields, watchers, comments, attachments, and anchored date pickers.
- **Reusable Task & Ticket List Composites:** Powers collapsible grouped sections, leading avatars, star toggles, inline chip dropdowns, time-estimate editing, and skeleton states across both tasks and Service Desk tickets.
