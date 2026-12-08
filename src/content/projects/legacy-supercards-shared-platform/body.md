## What This Layer Owns

- **Navigation & Responsive Shell:** Left navigation drawer with mini-mode persistence across tenant switches, active sublink highlighting, and responsive mobile/desktop headers.
- **Availability Status & Session Sync:** Self-managed user availability status and live indicator dots synchronized across login, dashboard navigation, and tenant changes.
- **Global Modals, State & Utilities:** Shared Pinia stores, API service clients, global top-bar task/ticket/preview dialogs, redesigned popups, route registration, and currency formatting.

```mermaid
flowchart LR
    SHL["<b>App Shell &amp; Layouts</b><br/>Mini-sidebar, mobile header &amp; availability"] -->|"Deduplicated sync"| STR["<b>Shared Stores &amp; Services</b><br/>Tenant-aware state &amp; API layer"]
    STR -->|"Powers"| MOD["<b>40+ Platform Modules</b><br/>Global modals, routing &amp; price formatting"]
```
