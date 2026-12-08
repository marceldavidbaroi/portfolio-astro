## What This Module Owns

- **Workspace Directory & Invitations:** Multi-tenant workspace creation, member invitations, user editing, and tenant switching.
- **Guarded Tenant Deletion:** Confirmation-gated workspace removal backed by tenant service and store actions.

```mermaid
flowchart LR
    DIR["<b>Tenant Directory</b><br/>Owner selects workspace to remove"] -->|"Opens"| DLG["<b>Delete Confirmation</b><br/>Explicit confirmation check"]
    DLG -->|"Confirmed"| DEL["<b>Tenant Removed</b><br/>Service call &amp; store sync"]
```
