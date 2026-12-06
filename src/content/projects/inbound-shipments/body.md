## What This Submodule Owns

- **Order Manifests & Sections:** Creates and organizes inbound shipments across `draft`, `in_transit`, `received`, and `cancelled` states, supporting bulk-pasted supplier lines, optional shipment sections, box-weight grids, and batch-code tracking.
- **Receiving & Outcome Splits:** Reconciles physical arrivals against ordered quantities by splitting each line into sellable stock, missing units, damaged goods, or vendor discounts before posting sellable lots directly into default warehouse bins.
- **Transit Progress & Public Tracking:** Tracks customizable shipping milestones separately from financial status and generates read-only public tracking links for external stakeholders.
- **Vendor Credits, Returns & Lifecycle Locks:** Records post-receiving vendor returns and credit claims, links shipment cost buckets to draft accounts-payable bills, and supports archiving or purging archived shipments while preserving issued invoice snapshots.

## Receiving & Lifecycle Flow

```mermaid
flowchart TD
  Draft["<b>Draft Manifest</b><br/>Bulk-pasted lines, sections & box weights"]
  Transit["<b>In Transit</b><br/>Cargo milestones & public tracking link"]
  Arrive{"<b>Arrival Inspection</b><br/>Reconcile each ordered line"}
  Sellable["<b>Sellable Stock</b><br/>Posted to default leaf warehouse bins"]
  Missing["<b>Missing Units</b><br/>Recorded as shortage exception"]
  Damaged["<b>Damaged / Discount</b><br/>Logged for vendor credit or claim"]
  Received["<b>Received & Locked</b><br/>Lines, costs & outcomes read-only"]
  Post["<b>Post-Receiving Changes</b><br/>Vendor returns or warehouse movements"]

  Draft --> Transit
  Transit --> Arrive
  Arrive -->|"Reconciled good qty"| Sellable
  Arrive -->|"Shortage"| Missing
  Arrive -->|"Damaged / Claim"| Damaged
  Sellable -->|"≥1 sellable lot posted"| Received
  Received --> Post
```
