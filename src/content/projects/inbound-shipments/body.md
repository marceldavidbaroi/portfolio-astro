## What This Submodule Owns

- **Order Manifests & Sections:** Creates and organizes inbound shipments across `draft`, `in_transit`, `received`, and `cancelled` states, supporting bulk-pasted supplier lines, optional shipment sections, box-weight grids, and batch-code tracking.
- **Receiving & Outcome Splits:** Reconciles physical arrivals against ordered quantities by splitting each line into sellable stock, missing units, damaged goods, or vendor discounts before posting sellable lots directly into default warehouse bins.
- **Transit Progress & Public Tracking:** Tracks customizable shipping milestones separately from financial status and generates read-only public tracking links for external stakeholders.
- **Vendor Credits, Returns & Lifecycle Locks:** Records post-receiving vendor returns and credit claims, links shipment cost buckets to draft accounts-payable bills, and supports archiving or purging archived shipments while preserving issued invoice snapshots.
