```mermaid
flowchart TD
  Inbound["<b>Inbound Shipments</b><br/>Manifests, transit & arrival splits"]
  Landed["<b>Landed Cost & FX</b><br/>6 cost buckets & payment-derived FX"]
  AP["<b>Money & Treasury (AP)</b><br/>Payable bills, payments & credits"]
  Tags["<b>Tags</b><br/>Scoped stock grades & disposition labels"]
  ATP["<b>Global Stock & ATP</b><br/>Leaf bins, movements & single ATP pool"]
  Channels["<b>Wholesale & Dropship</b><br/>FIFO billing & verified order picking"]

  Inbound -->|"Sellable arrival lots"| ATP
  Inbound -->|"Cost buckets"| Landed
  AP -->|"Settled payments & credit notes"| Landed
  Landed -->|"Stamps & restamps BDT unit cost"| ATP
  Tags -->|"Grade & condition labels"| ATP
  ATP -->|"Zero-overselling ATP stock"| Channels
```
