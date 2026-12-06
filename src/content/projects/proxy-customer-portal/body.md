## What This Submodule Owns

- **Draft-to-Submit Request Lifecycle:** Clients create draft purchase requests, add product URLs with quantities and item notes (for example, shade or size), and submit when ready—locking the request and generating a numbered request for staff review.
- **Per-Store Buying Instructions:** Supports a general request note alongside store-specific instructions keyed by website host (such as `boots.com` or `zara.com`) so buyers can specify promo codes or checkout rules per store.
- **Live Order-Line Tracking:** Surfaces all submitted product links in one view so clients can follow each line from pending review through purchasing, UK transit, and local delivery.
- **Bundles, AR Bills & Billing Report:** Lists packed delivery bundles and issued customer invoices (including cargo bills) with totals and payment status, plus a dedicated customer billing report.

```mermaid
flowchart LR
    DRAFT["<b>Draft Request</b><br/>Add product URLs, qty &amp; store notes"] -->|"Submit &amp; lock"| POST["<b>Numbered Request</b><br/>Assigned request ID, lines locked"]
    POST -->|"Lines enter queue"| REV["<b>Pending Review</b><br/>Staff assigns supplier &amp; places order"]
    REV -->|"Arrives &amp; packed"| BILL["<b>Bundles &amp; AR Bills</b><br/>Track packed parcels &amp; invoices"]
```
