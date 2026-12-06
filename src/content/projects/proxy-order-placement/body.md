## What This Submodule Owns

- **Order-Line Triage & Cart Prep:** Operators review submitted requests, import bulk lines from Excel when needed, group lines by store or customer, enrich product details, and flag items as added to cart before assigning them to a Supplier group.
- **Same-Store Bulk Placement:** Both external supplier members (in their portal) and internal staff can select multiple lines from the same store and place one combined order—capturing the origin order number, payment reference, web purchase price, and store delivery or tax charges.
- **Split Purchase Batches:** If a single customer line (for example, 10 units of a serum) is fulfilled across two separate store checkouts (6 units in one order and 4 in another), each checkout becomes its own purchase batch while a database rule prevents total placed units from exceeding the requested quantity.
- **Batch-Level Tracking & Export:** Every purchase batch holds multiple courier tracking URLs and IDs that sync downstream to UK parcel receiving, alongside an Excel export for order reconciliation.

```mermaid
flowchart TD
    REQ["<b>Requested Line</b><br/>Customer link &amp; needed qty"] -->|"Assign supplier &amp; cart"| SUP["<b>Supplier Queue</b><br/>Grouped by store &amp; supplier"]
    SUP -->|"Same-store checkout"| BATCH["<b>Purchase Batch</b><br/>Origin order #, price &amp; placed qty"]
    BATCH -->|"Sum &lt;= needed qty"| SPLIT{"<b>Fully Placed?</b><br/>Check remaining qty"}
    SPLIT -->|"Partial"| SUP
    SPLIT -->|"Complete"| TRK["<b>Tracking Sync</b><br/>Courier IDs &amp; URLs to UK receiving"]
```
