## What This Submodule Owns

- **Barcode POS & Online Draft Recovery:** Supports fast barcode-scan checkout for both walk-in POS and online courier orders, automatically saving and offering to resume unsaved online order drafts.
- **Phone COD Risk Screening & Customer Directory:** Evaluates customer phone numbers against prior completion vs. cancellation/RTO history before courier dispatch, while automatically upserting searchable customer profiles from completed invoices.
- **Dual-Track Invoice & Delivery Management:** Tracks payment status and courier delivery status independently (including preset list filters and print-ready invoice previews) without mixing into the wholesale bills desk.
- **Post-Pay Returns Desk:** Handles post-payment customer returns initiated from settled invoices, recording damaged vs. intact return conditions separately from pre-payment RTOs.

## Checkout, Risk & Delivery Flow

```mermaid
flowchart TD
  Scan["<b>Scan Garment Barcodes</b><br/>Add unique items to POS cart"]
  Channel{"<b>Order Channel</b><br/>Walk-in POS or Online COD"}
  Risk["<b>Phone Risk Check</b><br/>Historical completion vs. RTO flags"]
  Invoice["<b>Atomic Sales Invoice</b><br/>Deducts stock & upserts customer"]
  Track["<b>Payment & Delivery Tracks</b><br/>In-transit, Paid, or RTO"]
  Return["<b>Post-Pay Returns</b><br/>Condition-tracked return from invoice"]

  Scan --> Channel
  Channel -->|Online COD| Risk
  Channel -->|Walk-in POS| Invoice
  Risk --> Invoice
  Invoice --> Track
  Track -->|"Settled & returned"| Return
```
