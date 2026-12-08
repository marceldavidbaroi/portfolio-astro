## What This Module Owns

- **Support Ticket Queue & Form:** Authenticated support ticket listing, creation, and triage workflows.
- **Shared Support Management Dialog:** Reusable support modal embedded across platform modules with configurable project-selection enforcement.

```mermaid
flowchart LR
    MOD["<b>Embedded Module (e.g. Quiz)</b><br/>Opens support dialog with project required"] -->|"Forwards rule"| DLG["<b>Support Management Dialog</b><br/>Validates project selection"]
    DLG -->|"Submits"| TKT["<b>Project-Scoped Ticket</b><br/>Routed with project context"]
```
