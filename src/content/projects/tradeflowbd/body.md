## System Architecture & Domain Scope

Initiated after identifying manual bottlenecks in Excel landed-costing, inventory, and accounting workflows for an import-export trading operation, TradeFlow BD was proposed and independently architected into a full multi-tenant production ERP. It is designed around a simple rule: **one company, several ways to sell, one set of books**. Instead of building separate apps for wholesale, dropshipping, pre-orders, and sister brands, a parent company enables only the modules each brand or desk needs while every workflow writes into four shared core kernels:

- **Access Kernel:** Manages parent/child tenant hierarchies, module activation, permission grants, and five scoped login surfaces (`platform`, `app`, `shop`, `investor`, and `proxy`).
- **Warehouse Kernel:** Maintains parent stock lots, bin movements, and a single available-to-promise (ATP) pool shared across walk-in wholesale, stock-backed shops, and dropship resellers.
- **Landed Cost Kernel:** Collects multi-currency inbound shipment costs, derives FX rates from actual payments, and locks unit costs once a container is finalized.
- **Money Kernel:** Unifies money profiles, issued bills, incoming/outgoing payments, courier COD remittances, and reseller leftover cashbooks.

```mermaid
flowchart LR
  IN["<b>Inbound & Pre-Order</b><br/>PBC demand & container shipments"] --> WH["<b>Warehouse & Landed Cost</b><br/>Locked unit costs & single ATP pool"]
  WH --> CH["<b>Sales Channels</b><br/>Wholesale · Shop · Dropship"]
  CH --> MN["<b>Money Kernel</b><br/>Merchant bills, pays & cashbook"]
  V["<b>Isolated Verticals</b><br/>Thrift (Web + Android) · K-beauty · Proxy"] --> ACC["<b>Access Kernel</b><br/>Parent/child tenants & 5 login scopes"]
  MN --> ACC
```

---

## Core Engineering Innovations

### 1. Separating Merchant Revenue from Courier COD in Dropship
In multi-tier reseller operations, treating a courier's cash-on-delivery (COD) face value as company revenue distorts both sales and taxes. TradeFlow BD enforces a strict separation:
- At dispatch, the system issues the **merchant bill** (for example, `1,500`) as the company's actual sale.
- When the courier remits net bank cash after deducting delivery fees (for example, `2,200` COD minus `80` courier fee = `2,120` deposited), the platform settles the merchant bill and routes the remaining `620` reseller leftover into the **cashbook** automatically.

### 2. Parent-Pooled Inventory Without Channel Overselling
Wholesale desks, online storefronts, and dropship resellers all sell from the same physical warehouse. Rather than syncing fragile per-channel stock copies, every pick, invoice issue, and checkout executes an atomic server-side transaction against the parent ATP pool—preventing two channels from selling the last unit simultaneously.

### 3. Isolated Verticals on a Shared Multi-Tenant Spine
Not every business model fits batch wholesale lots. One-off Thrift garments (each with unique measurements, condition grades, photos, and single-unit barcodes) and K-beauty retail (with commission-split catalogs) run on dedicated vertical tables while sharing the same tenant, authentication, and permission spine—including a **Capacitor 8 Android warehouse app** for live barcode scanning and shelf audits.

---

## Database Design & Concurrency

- **Engine-Level Isolation:** All tenant, child-brand, buyer, investor, and proxy boundaries are enforced with PostgreSQL Row-Level Security (RLS) policies, never relying on frontend route guards alone.
- **Atomic Financial & Stock Mutations:** Stock picks, invoice issuance, shipment cost locks, and payment settlements run inside security-definer database transactions so partial failures cannot leave stock or ledgers out of sync.
- **Reproducible Schema Evolution:** The database is governed by **527 versioned SQL migrations** with a local Docker replay and declarative schema workflow to verify clean-slate builds before promoting changes to production.

---

## Performance & Reliability

- **Single-Codebase Multi-Portal Delivery:** **748+ Vue components** organized across **11 domain modules** compile into a single Cloudflare Pages SPA with scoped themes and route-level code splitting for heavy libraries (such as diagramming and spreadsheet exports).
- **Clear Server vs. UI State:** Server data caching and invalidation stay cleanly separated from local UI session state, keeping dense ERP tables responsive without stale stock or balance reads.
- **Post-Issue Auditability:** Once a bill is issued or a shipment cost is locked, silent row edits are blocked; corrections flow through formal adjustment notes so historical margins remain auditable.

---

## Lessons Learned & Architectural Retrospective

- **What worked well:** Separating shared core kernels from toggleable business modules prevented duplicate ledgers as new channels (like dropship and pre-order costing) were added. Keeping Thrift and K-beauty on isolated stock tables avoided forcing incompatible unit models into wholesale parent lots.
- **Trade-offs & open gaps:** Enforcing strict database invariants across 527 migrations requires disciplined local replay testing, and post-issue credit-note and payment-reversal desks are still being expanded across remaining money adapters.
