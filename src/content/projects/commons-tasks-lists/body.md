Hierarchical task and calendar workspace inside **The Commons**, built for high-density triage, cross-referenced task specs, and safe list-level recovery.

## Scope & Core Capabilities

- **Nested Lists & Trigger-Maintained Counts:** Parent/child task lists with database triggers keeping live and active (`todo` + `in_progress`) task counts accurate without client-side reductions.
- **Multi-Mode Keyset Pagination:** Per-list persistent sort modes (`created`, `priority`, `manual` floating-point ordering, and `due_date`) backed by partial composite indexes and keyset cursors, paired with status, priority, and bulk-action toolbars.
- **Cross-Task Chips & Backlinks:** Rich-text descriptions embed live task-reference chips that resolve current titles and statuses on view, while a backlinks panel lists every task referencing the active item.
- **Calendar & Due-Date Triage:** Dedicated calendar grid and day-panel view alongside overdue, today, and upcoming due-date feeds.

## Reason-Aware Trash & Bundle Restore

Deleting a list cascades across its descendant lists and active tasks while preserving the distinction between individual deletions and list-cascade deletions:

```mermaid
flowchart LR
  DeleteList["<b>List Trashed</b><br/>Cascade to child lists & active tasks"] --> MarkReason["<b>Tag Trash Reason</b><br/>Mark cascaded items as list-deleted"]
  MarkReason --> RestoreList["<b>Restore Bundle</b><br/>Restore only list-deleted tasks"]
  IndivTrash["<b>Individual Trash</b><br/>Kept in trash if list restores"] --> RestoreList
```
