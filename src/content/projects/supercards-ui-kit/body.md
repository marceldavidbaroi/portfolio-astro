## Design System & Module Consumption Flow

**UI Kit** serves as the canonical presentational library for Supercards, supplying CSS design tokens, shared folder/navigation tabs, dialogue action chrome, and subpath exports consumed by Service Desk, widgets, and the host shell.

```mermaid
flowchart LR
  TOK["<b>CSS Design Tokens</b><br/>Brand colors & theme surfaces"] --> CMP["<b>Canonical Primitives</b><br/>Folder tabs, nav tabs & load-more"]
  CMP --> CHR["<b>Dialogue Action Chrome</b><br/>Unified modal footer helpers"]
  CHR --> APP["<b>Consuming Modules</b><br/>Service Desk, Widget & Host Shell"]
```

- **Shared Tab Chrome:** Introduced folder-tab and navigation-tab components adopted across Service Desk configuration and inbox views.
- **Compatibility Shims:** Legacy standalone widget packages re-export canonical UI Kit primitives without breaking existing consumers.
