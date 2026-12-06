```mermaid
flowchart TD
  Catalog["<b>Koba Catalog & Scraper Sync</b><br/>Supplier ingestion, brands & dual-scope browsing"]
  Settings["<b>Koba Commission & Charge Settings</b><br/>COD %, flat fees, profit split & district rates"]
  Orders["<b>Koba Retail Cart & Orders</b><br/>Scoped cart, atomic checkout & line fulfillment"]
  Customers["<b>Koba Customer Analytics</b><br/>Phone-keyed profiles, cadence & brand demand"]

  Catalog -->|"Normalized SKUs, GBP prices & commissions"| Orders
  Settings -->|"Fee rules, profit split & delivery rates"| Orders
  Orders -->|"Completed order & line-item history"| Customers
```
