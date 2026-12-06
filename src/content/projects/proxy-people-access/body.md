## What This Submodule Owns

- **Three Counterparty Types:** Organizes external partners into **Customer** groups (for example, a Dhaka boutique ordering UK goods with an 8% default profit rate), **Supplier** groups (for example, a UK sourcing agent placing brand orders), and **Cargo** groups (freight carriers used only on shipment AP bills).
- **Email-Based Portal Invitations:** Adds external team members to Customer or Supplier groups by email with **Admin** or **Staff** roles, enforcing unique active emails per group and blocking member creation on Cargo groups.
- **Scoped Proxy Portal Login:** Provides a copyable company-specific proxy login URL; at sign-in, access is verified against active membership, group status, and an active proxy-purchase module before issuing a scoped Customer or Supplier session.
- **Multi-Group Switching:** Prompts users who belong to more than one Customer or Supplier group to choose which group to open before entering the portal dashboard.

```mermaid
flowchart TD
    IN["<b>Proxy Portal Sign-In</b><br/>Email verified against active groups"] --> CHK{"<b>Multiple Groups?</b><br/>Check active memberships"}
    CHK -->|"One group"| BOOT["<b>Bootstrap Portal Session</b><br/>Load customer or supplier role"]
    CHK -->|"Multiple groups"| PICK["<b>Choose Active Group</b><br/>Pick customer or supplier desk"]
    PICK --> BOOT
    BOOT --> PORTAL["<b>Scoped Proxy Portal</b><br/>Requests, orders, or billing views"]
```
