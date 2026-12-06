## What This Submodule Owns

- **Hierarchical Bin Tree:** Organizes warehouse storage into a five-level tree (Warehouse → Zone → Shelf → Level → Bin) plus a dedicated returns root, enforcing that physical stock lots are only placed in leaf bins.
- **Shared Cross-Channel ATP Pool:** Exposes live sellable lot quantities to both wholesale invoice composition and dropship order picking, with server-side availability checks that block overselling when concurrent orders compete for the same stock.
- **Audited Stock Movements:** Records every post-receiving change—bin-to-bin transfers, hold/sellable/unsellable availability switches, grade reclassifications, manual adjustments, customer returns, and vendor returns—as traceable movement entries.
- **Physical Cycle Counts & Lot Search:** Supports grouped lot browsing by product or shipment, quick barcode/product stock lookup, and structured physical count sessions whose approved variances post directly as adjustment movements.
