## What This Submodule Owns

- **Store AP Bills (Origin Currency):** Settles what was paid to UK stores and suppliers—capturing item costs alongside store delivery, tax, and other extras in the source currency (such as `GBP`), with in-place draft editing and credit-note support.
- **Cargo AP Bills:** Records freight charges per cargo flight against the assigned Cargo group so international shipping costs are tracked alongside the flight's weight.
- **Customer AR & Cargo Bills (BDT):** Invoices packed customer bundles in `BDT` using the customer's profit rate (default `8%`) and exchange rate, passes through store extras while tracking unbilled remainders, issues AR cargo bills, and supports **AR Credit Notes** and printable invoices.
- **Stale-Aware Billing & Profit Report:** Aggregates **Paid to Stores (AP)** by currency, **Billed to Customers (BDT)** split across Items, Store Charges, and Cargo, and **Store Extras Net** recovery—automatically flagging snapshots as stale on bill changes and refreshing on demand.

```mermaid
flowchart LR
    AP["<b>Store &amp; Cargo AP</b><br/>Origin GBP bills &amp; flight freight"] -->|"Settled on money kernel"| AR["<b>Customer AR (BDT)</b><br/>FX conversion, profit rate &amp; extras"]
    AR -->|"Post-billing adjustment"| CN["<b>AR Credit Notes</b><br/>Reconcile unpacked or returned items"]
    AP --> RPT["<b>Billing &amp; Profit Report</b><br/>Stale-flagged snapshots &amp; net margin"]
    AR --> RPT
```
