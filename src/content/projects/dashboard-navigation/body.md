## What This Submodule Owns

- **Today's Plan (Staff Home):** Single-screen shift board with a day-load pill (`Clear` or `N need you`), a prioritized "Do first" queue capped at the top 8 non-zero work items, and stage-by-stage delivery and inbound shipment runways.
- **Role-Specific Home Dashboards:** Dedicated home experiences for `platform` superadmins (rollout health), `app` staff (Today's Plan), and `shop` buyers (active carts, order status strip, recent orders, and shop grid).
- **Hub-and-More Navigation:** Weighted sidebar links for Shop & Orders, Procurement & Stock, Bills & Pays, and Reference catalogs, pairing primary operational links with a "More" hub for secondary setup screens without mega-menu clutter.
- **Hierarchy & Grant Filtering:** Evaluates active company modules, composite module dependencies, parent-versus-child tenant rules (blocking child procurement mutations while keeping parent stock view), and user action grants before rendering any link or runway.

```mermaid
flowchart TD
    CTX["<b>Session &amp; Tenant Context</b><br/>Scope, parent/child role &amp; grants"] -->|"App staff"| TP["<b>Today's Plan</b><br/>Top-8 priority queue &amp; runways"]
    CTX -->|"Shop buyer"| CUST["<b>Customer Home</b><br/>Active carts, orders &amp; shops"]
    CTX -->|"Platform admin"| PLAT["<b>Platform Home</b><br/>Tenant &amp; rollout pulse"]
    CTX -->|"Filter module registry"| HUB["<b>Hub &amp; More Navigation</b><br/>Weighted domain links"]
    TP -->|"Child + shop view"| DEL["<b>Delivery Runway</b><br/>Needs quote to shipped"]
    TP -->|"Parent + stock view"| INB["<b>Inbound Runway</b><br/>Draft, in transit, received"]
    HUB -->|"Deep links"| OPS["<b>Operational Lists</b><br/>Orders, shipments, bills &amp; stock"]
    DEL --> OPS
    INB --> OPS
```
