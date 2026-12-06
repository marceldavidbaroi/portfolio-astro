## What This Submodule Owns

- **Dual-Currency Shipment Setup:** Tracks each inbound shipment with separate purchase and cost currencies, storing product conversion rates, cargo rates, and cargo conversion rates on the shipment header.
- **Weight-Apportioned Freight & Ops Pooling:** Computes total cargo cost from shipment weight and freight rate, splitting it by garment weight (or equally by unit count when weights are absent), while pooling labor, transport, washing, hand tags, and stickers evenly across all costing units.
- **50/90 Retail Ceiling Pricing:** Applies the shipment's default markup percentage—or an item-level markup override—to the landed unit cost and rounds suggested retail prices up to the nearest `50` or `90` ending (minimum `50`), while preserving manual price overrides.
- **Shipment Media & Tag Config:** Supports per-shipment marketing hang-tag layout configuration and bulk shipment image downloads for Google Drive backup.

## Landed Cost & Retail Pricing Flow

```mermaid
flowchart TD
  Ship["<b>Inbound Thrift Shipment</b><br/>Purchase & cost currencies + FX rates"]
  Cargo["<b>Cargo Cost Pool</b><br/>Weight × cargo rate × cargo FX"]
  Ops["<b>Operations Pool</b><br/>Labor, transport, washing, tags & stickers"]
  Weight{"<b>Item Weights Set?</b><br/>Product + extra grams"}
  ByWeight["<b>Weight-Based Cargo Share</b><br/>Apportioned by line weight"]
  ByUnit["<b>Unit-Based Cargo Share</b><br/>Cargo total ÷ costing units"]
  Landed["<b>Per-Item Landed Cost</b><br/>Origin FX + cargo + ops + add'l charges"]
  Price["<b>Suggested Retail Price</b><br/>Landed × markup, ceiled to 50 or 90"]

  Ship --> Cargo
  Ship --> Ops
  Cargo --> Weight
  Weight -->|Yes| ByWeight
  Weight -->|No| ByUnit
  ByWeight --> Landed
  ByUnit --> Landed
  Ops -->|"Ops total ÷ units"| Landed
  Landed --> Price
```
