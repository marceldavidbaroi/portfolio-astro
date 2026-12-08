Personal hardware and durable-goods registry inside **The Commons**, designed to measure real ownership cost over time rather than just initial purchase price.

## Scope & Core Capabilities

- **Net Cost-Per-Day & Lifespan Tracking:** Computes `(purchase + repairs − resale) ÷ days owned` against a configurable target lifespan (default 1,095 days / 3 years) and freezes ownership duration on the retirement date when sold or retired.
- **Repair Log Ledger:** Detail drawer includes a dedicated repairs section to log individual repair dates, descriptions, and costs per asset.
- **Warranty & Status Triage:** Computes month-end-clamped warranty expiration dates (`active`, `expired`, `none`) and separates `active` vs. `retired` assets with category and text search filters.
- **Server-Aggregated Portfolio Summary:** Portfolio totals (total assets, active count, total purchase spend, repair spend, and resale recovery) load from a single PostgreSQL summary RPC alongside 20-item keyset pagination.
