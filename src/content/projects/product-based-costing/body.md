## What This Submodule Owns

- **SKU-Linked Costing Files:** Links directly to master catalog products with buy/sell currencies, FX conversion, package weights, cargo rates, and two offer pricing modes (`landed cost plus` and `GBP VAT then profit`).
- **Offer Previews & Exports:** Generates shareable customer offer previews in both mobile-width screenshot PNGs (auto-fitted columns, 6 rows per image) and A4 PDF print layouts.
- **Demand Desk Handoff:** Moving a confirmed costing file into procurement creates tracked demand rows for the customer profile alongside catalog pre-orders—without prematurely adding warehouse stock.
- **Shortfall Backlog:** Captures any unfulfilled quantities remaining after delivery into a reusable backlog drawer so staff can import them into future draft costing files.

## Costing & Demand Handoff Flow

```mermaid
flowchart TD
  Draft["<b>Draft PBC File</b><br/>Pick master SKUs, weights & FX rate"]
  Pricing{"<b>Offer Pricing Mode</b><br/>Choose sell-side formula"}
  ModeA["<b>Landed Cost Plus</b><br/>FX + cargo + markup"]
  ModeB["<b>GBP VAT Then Profit</b><br/>VAT-adjusted sell quote"]
  Export["<b>Offer Preview & Export</b><br/>Mobile PNG (6 rows) or A4 PDF"]
  Confirm["<b>Confirm Demand</b><br/>Locks unit cost; creates procurement demand"]
  Receive["<b>Inbound Shipment Arrives</b><br/>Physical receipt creates warehouse stock"]
  Backlog["<b>Shortfall Backlog</b><br/>Unfulfilled qty rolls into future draft PBC"]

  Draft --> Pricing
  Pricing --> ModeA
  Pricing --> ModeB
  ModeA --> Export
  ModeB --> Export
  Export --> Confirm
  Confirm --> Receive
  Receive -->|"Shortfall remains"| Backlog
  Backlog -->|"Pull into new draft"| Draft
```
