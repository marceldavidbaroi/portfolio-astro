## What This Module Owns

- **Multi-View Task Workspace:** Authenticated list, hierarchy tree, table/board, map, and workflow state views.
- **Star & Follow Controls:** Inline star/unstar and follow/unfollow actions on task items feeding the Dashboard's personal task panels.
- **User-View Filtering & Task Details:** Reworked user-view filter controls, aligned edit actions, and published-tag app hooks inside task details.

```mermaid
flowchart LR
    TSK["<b>Tasks Workspace</b><br/>List, tree, board, map &amp; states"] -->|"Star / Follow"| DSH["<b>Dashboard Shortcuts</b><br/>Starred &amp; Followed task panels"]
    TSK -->|"User-view filter"| DET["<b>Task Details</b><br/>Aligned edits &amp; app hooks"]
```
