## Tenant RBAC & Member-Blocking Flow

**Core Auth Permissions** evaluates role and per-member grants in Laravel and enforces tenant member block status at the API layer—separating admin management views from standard workspace pickers.

```mermaid
flowchart LR
  REQ["<b>Tenant API Request</b><br/>User, member or Service Desk action"] --> BLK["<b>Block-Status Guard</b><br/>Allow Team Settings, exclude pickers"]
  BLK --> RBAC["<b>RBAC Evaluation</b><br/>Resolve role & member permissions"]
  RBAC --> RES["<b>Authorized Response</b><br/>Scoped data & team profile avatars"]
```

- **Picker Exclusion:** Blocked members are automatically excluded from user selection endpoints while remaining manageable in Team Settings.
- **Service Desk RBAC & Avatars:** Fixes user- and member-permission evaluation for Service Desk and serializes team profile photos in member responses.
