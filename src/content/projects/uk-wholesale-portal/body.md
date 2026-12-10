## System Architecture & Domain Scope

Built between **February and September 2026** across **177 commits**, the UK Wholesale Catalog & Quote Portal began as a focused catalog-and-order storefront and evolved into the live V1 prototype that shaped **TradeFlow BD**.

Approved buyers sign in to a market, browse vendor-scoped catalogs under public vendor aliases, and submit quote carts—even when GBP unit pricing is hidden for their account. Admins use a market-scoped weights master and cargo/conversion assumptions to calculate landed BDT offers, negotiate through a five-stage quote loop, and allocate confirmed quantities into inbound shipment groups. For example, a buyer can submit a cart of UK supplier items, review the admin's landed offer, counter-offer on specific lines, adjust final quantities once locked, and confirm the order for shipment allocation.

```mermaid
flowchart LR
  Catalog["<b>Python Catalog Pipeline</b><br/>Drive Sheets, Images & Taxonomy"] -->|"Manifest + Versioned JSON"| Storefront["<b>React Wholesale Portal</b><br/>Vendor Aliases & Price Gating"]
  Storefront -->|"Checkout SKU Validation"| Negotiation["<b>5-Stage Quote Loop</b><br/>Offer Calculator & Final Lock"]
  Negotiation -->|"Confirmed Quantities"| Shipments["<b>Shipment Groups</b><br/>Allocation & Receiving Counts"]
  Shipments -->|"13 SQL Parity Schemas"| TradeFlow["<b>TradeFlow BD (V2)</b><br/>PostgreSQL & Server RPCs"]
```

## Core Engineering Innovations

- **5-Stage B2B Negotiation Workflow:** Replaced ad-hoc spreadsheet quoting with a canonical state machine (`submitted → priced → under review → finalized → ordered`), pairing an admin offer-price calculator and standalone costing files with buyer counter-offers, `counter < offered` review filters, and post-finalization quantity confirmation.
- **Membership-First Vendor Aliasing & Price Masking:** Decoupled internal supplier identifiers from customer-facing URLs and labels, while enforcing per-member, per-vendor active status, cart access, and GBP price visibility across every UI surface and security rule.
- **Quota-Optimized Catalog Delivery:** Used a Python pipeline to pull supplier spreadsheets from Google Drive, extract embedded product images, strip VAT noise, normalize unit volumes, and publish versioned static JSON bundles checked via a 1 KB manifest—reserving live database reads and writes for carts, orders, and shipments.
- **Order-First Shipment Planning:** Introduced shipment groups to snapshot confirmed order items into inbound shipments and track row-level receiving outcomes (ordered, received, damaged, and missing quantities) separately from commercial order headers.

## Database Design & Concurrency

The V1 portal runs on **Cloud Firestore** with custom-claims role sync via Cloud Functions v2 and strict token-email ownership rules:

- **Immutable Snapshot Economics:** Order items freeze product metadata and finalized BDT costing snapshots once locked so later supplier price, weight, or FX changes never rewrite historical orders.
- **Transactional Truth vs. Derived Projections:** Separated authoritative orders, order items, and shipments from rebuildable customer product-book, open-demand, and monthly item-stats projections.
- **PostgreSQL Parity Track:** Maintained 13 SQL schema files alongside live Firestore operations—covering product weights, orders, shipment execution, customer books, and shipment accounting—to keep the domain migration-ready.

## Performance Benchmarks & Reliability

- **Verified by Live Operations:** Operated in production from February through September 2026 with regular catalog refreshes, Excel/invoice exports, NDJSON backup/restore scripts, and maintenance-mode deployment gates.
- **Prototype Trade-offs:** Rapid feature growth in the peak March 2026 sprint left several oversized page/service modules and zero automated unit tests in the web workspace, reinforcing the need for stricter modular boundaries and test coverage in V2.

## Lessons Learned & Architectural Retrospective

Operating this portal in production revealed exactly where a client-heavy NoSQL architecture hits its ceiling:

- **Why Move from NoSQL to PostgreSQL:** Multi-step negotiation, atomic warehouse stock reservation, and shipment-linked accounting require relational joins and ACID server transactions—the exact foundation chosen for **TradeFlow BD**.
- **Validated Business Logic Carried Forward:** The five-stage negotiable wholesale loop, vendor-scoped buyer permissions, and separation of commercial orders from physical shipments all originated here and survived directly into V2.
