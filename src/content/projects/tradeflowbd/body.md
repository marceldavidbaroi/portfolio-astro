## System Architecture & Domain Scope

TradeFlow BD is structured as a single multi-tenant SaaS binary serving **five isolated login scopes** (`platform`, `app`, `shop`, `investor`, `proxy`) backed by **four shared PostgreSQL kernels**:

1. **Access & Multi-Tenancy Kernel (`access`)** — Owns parent/child tenants, `tenant_modules` feature toggles, `effectiveGrants` RBAC, and scope-specific route trees (`theme-platform`, `theme-app`, `theme-shop`, `theme-investor`, `theme-proxy`).
2. **Warehouse & ATP Kernel (`warehouse`)** — Owns parent `global_stocks` lots, stock movements, and Available-to-Promise (ATP) reservations across BW channels.
3. **Landed Cost & FX Kernel (`landed-cost`)** — Owns inbound shipment cost buckets, pay-backed FX rate resolution, BDT unit-cost apportionment, and immutable shipment locking.
4. **Money Kernel v2 (`money`)** — Owns party profiles, `bills` (AR/AP), `bill_settlements`, idempotent `pays`, credit/debit notes, and `cashbook` account pots.

On the frontend (`web/src/`, **748 Vue components** and **916 TypeScript files**), pages delegate server state to **TanStack Vue Query** repositories and UI/session state to **Pinia** stores, while all financial and inventory mutations execute inside **PostgreSQL** via atomic PL/pgSQL RPCs.

### Strict Stock-World Boundaries

To prevent cross-model inventory corruption, tenants enable business models via `tenant_modules` without sharing physical stock tables across incompatible verticals:

- **BW Wholesale / Shop / Dropship**: Draws from parent `global_stocks` via server-side issue, pick, and ship RPCs.
- **Pre-Order Costing (PBC)**: Confirmed quotes create procurement demand (`procurement_demand`) only; lines never count as on-hand stock until received on an inbound shipment.
- **K-Beauty (`koba_*`)**: Uses isolated `koba_products`, `koba_orders`, and `koba_carts` with commission/profit-share settings.
- **Thrift (`thrift_*`)**: Uses dedicated one-off garment intake, POS, and courier COD ledgers outside `global_stocks`.

---

## Core Engineering Innovations

### 1. Money Kernel v2 (`bills` → `bill_settlements` → `pays` → `cashbook`)

Instead of letting each sales module maintain its own invoice tables or cash balances, every commercial workflow acts as an **adapter** that writes into a single settlements-first money spine:

- **Bills** represent commercial paper (AR wholesale/shop/dropship bills and AP inbound shipment bills).
- **Bill Settlements** bridge payments and open credits to specific bills without mutating issued bill headers.
- **Pays** record actual cash/bank/instrument movements with **payment idempotency (`bp25_pay_idempotency`)** and explicit reversal/cheque-bounce support.
- **Cashbook** tracks leftover balances, reseller profit pots, and account-class balances.

#### Worked Dropship Remittance & COD Reconciliation Math

A recurring failure mode in wholesale-dropship operations is booking courier Cash-on-Delivery (COD) face value as company revenue. Money Kernel v2 enforces a strict accounting split:

| Event / Metric | Value (BDT) | Kernel Accounting Treatment |
| :--- | :---: | :--- |
| **Merchant Bill at Ship** | `1,500` | Booked as **Sales (AR)** on `bills` when the shipment leaves the warehouse |
| **Courier COD Collected** | `2,200` | Collected from end recipient by courier (never booked as merchant sales) |
| **Courier Fee Deducted** | `80` | Deducted at remittance |
| **Net Bank Remittance In** | `2,120` | Recorded on `pays` (`2,200 - 80`) and settled against the `1,500` merchant bill |
| **Reseller Leftover** | `620` | Routed to the reseller's `cashbook` balance (`2,120 - 1,500`), never as a second invoice |

### 2. Pay-Backed FX & Immutable Inbound Landed Costing

Inbound container and air shipments incur multi-currency supplier payables alongside local BDT freight, customs, and handling buckets. Rather than relying on mutable spreadsheet FX estimates:

- Unit BDT landed cost is derived from **actual settlement payments (`pays`)** and shipment cost buckets.
- Once a shipment is **locked**, its landed unit cost becomes immutable—preventing retroactive edits from corrupting historical gross-profit (GP) and COGS reporting.

---

## Database Design & Concurrency

The Supabase PostgreSQL backend comprises **187 tables**, **1,179+ PL/pgSQL functions/RPCs**, and **360+ Row-Level Security (RLS) policies**:

- **Migration Hygiene & Declarative Splits**: Over **1,390+ legacy migrations** were squashed into `00000000000000_baseline.sql` plus **527 active versioned migrations**, enabling clean local Docker DB resets (`pnpm run backend:reset`) in ~30–45 seconds. Core domains are progressively split into declarative schema directories (`money_kernel_v2/`, `thrift/`, `costing/`, `reporting/`, `proxy_purchase/`).
- **Engine-Level Tenant Isolation**: RLS policies evaluate `tenant_id`, active membership, and login scope directly inside PostgreSQL—ensuring `shop`, `investor`, and `proxy` sessions cannot query warehouse bins, landed-cost locks, or platform provisioning tables.
- **Atomic Concurrency & Idempotency**: Stock reservations, shipment AP syncs, and payment settlements run inside server-side transactions with idempotency guards (`bp25_pay_idempotency`) and `pgTAP` golden scenario tests (`supabase test db`).

---

## Performance Benchmarks & Reliability

- **Frontend Quality & Budget Gates**: Automated scripts enforce UI accessibility and rendering budgets on every build—`check:contrast` validates color contrast across all 5 portal themes, and `perf-budget` (`web/scripts/perf-budget.mjs`) audits `backdrop-filter` usage across `.vue`/`.scss` files to prevent GPU compositing regressions on mid-range devices.
- **Lazy-Loaded Heavy Dependencies**: Heavy client libraries (`mermaid`, `exceljs`, `pdfmake`, `apexcharts`, `chart.js`) are isolated to the desks that require them rather than bloating the initial login/dashboard shell.
- **Financial & Schema Guardrails**: CI/local verification scripts (`verify:money`, `check:tenant-naming`, `vue-tsc --noEmit`, and `eslint`) catch untyped RPC drift, legacy `parent_tenant_id` regressions, and money-kernel invariant violations before deployment to Cloudflare Pages.

---

## Lessons Learned & Architectural Retrospective

- **What Worked Well**: Treating `bills → bill_settlements → pays → cashbook` as an untouchable kernel spine—and forcing wholesale, dropship, and inbound AP to integrate as adapters—eliminated an entire class of reconciliation bugs. Keeping `koba_*` and `thrift_*` stock tables isolated from `global_stocks` also prevented vertical-specific edge cases from complicating core ATP logic.
- **Trade-Offs Made**: Maintaining backwards-compatible `public.sql` dumps alongside partially split declarative schemas (`supabase/schemas/`) introduced temporary cognitive overhead, documented explicitly in `LEGACY_AND_CONFUSING_PARTS.md` while domains are incrementally extracted.
- **What Comes Next**: Completing the modular money desks (header-only compose `BP13`, unified pay `BP14`, credit/debit note desk `BP8`), retiring legacy `global_stock_allocations` (`PS9`), and surfacing Python catalog scraper sync logs directly in the staff admin UI.
