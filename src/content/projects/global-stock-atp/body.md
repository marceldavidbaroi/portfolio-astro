## What This Submodule Owns

- **Hierarchical Bin Tree:** Organizes warehouse storage into a five-level tree (Warehouse → Zone → Shelf → Level → Bin) plus a dedicated returns root, enforcing that physical stock lots are only placed in leaf bins.
- **Shared Cross-Channel ATP Pool:** Exposes live sellable lot quantities to both wholesale invoice composition and dropship order picking, with server-side availability checks that block overselling when concurrent orders compete for the same stock.
- **Audited Stock Movements:** Records every post-receiving change—bin-to-bin transfers, hold/sellable/unsellable availability switches, grade reclassifications, manual adjustments, customer returns, and vendor returns—as traceable movement entries.
- **Physical Cycle Counts & Lot Search:** Supports grouped lot browsing by product or shipment, quick barcode/product stock lookup, and structured physical count sessions whose approved variances post directly as adjustment movements.

## Warehouse & ATP Flow

```mermaid
flowchart TD
  Inbound["<b>Inbound Put-Away</b><br/>Sellable shipment lots enter storage"]
  Bins["<b>Leaf Bin Storage</b><br/>Warehouse → Zone → Shelf → Level → Bin"]
  Move["<b>Audited Stock Movements</b><br/>Transfers, hold/sellable, grades & returns"]
  Counts["<b>Physical Cycle Counts</b><br/>Approved variances post as adjustments"]
  ATP["<b>Single Parent ATP Pool</b><br/>Live sellable qty checked server-side"]
  Wholesale["<b>Wholesale Billing</b><br/>FIFO lot deduction on bill issue"]
  Dropship["<b>Dropship Picking</b><br/>Verified order picking from shared pool"]

  Inbound --> Bins
  Bins --> Move
  Counts -->|"Variance adjustment"| Move
  Move --> ATP
  ATP -->|"Concurrent lock"| Wholesale
  ATP -->|"Concurrent lock"| Dropship
```
