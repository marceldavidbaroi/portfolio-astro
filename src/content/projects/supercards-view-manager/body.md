## Saved View Picker & Persistence Flow

**View Manager** provides a grouped, searchable saved-view and column selector whose save, clone, favorite, and delete actions sync cleanly with the host's tenant-scoped views API.

```mermaid
flowchart LR
  SRC["<b>Search & Grouped Picker</b><br/>Views, boards, favorites & columns"] --> ACT["<b>Toolbar Actions</b><br/>Save, clone, favorite & delete"]
  ACT --> API["<b>Tenant Views API</b><br/>Persist filters, group-by & columns"]
  API --> WRK["<b>Workspace Sync</b><br/>Tasks, Cards & Service Desk"]
```

- **Searchable Selectors:** Adds instant filtering to both saved-view dropdowns and column-visibility selectors.
- **Cross-Module Sync:** Aligns Service Desk saved views and board-cloning behavior across frontend and backend.
