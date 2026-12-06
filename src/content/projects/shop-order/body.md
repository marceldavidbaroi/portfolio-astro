```mermaid
flowchart TD
  Catalog["<b>Product Catalog</b><br/>Parent SKUs, brands & FX prices"]
  PBC["<b>Product-Based Costing</b><br/>SKU-linked pre-order quotes"]
  Preorder["<b>Pre-Order Costing File</b><br/>URL-sourced custom quotes"]
  Demand["<b>Procurement & Inbound</b><br/>Demand queue & warehouse stock"]
  Wholesale["<b>Wholesale</b><br/>Negotiable/fixed B2B & counter bills"]
  Dropship["<b>Dropship & Settlement</b><br/>Verified COD & 4-party remittance"]
  Finance["<b>Money & Treasury</b><br/>B2B invoices & reseller cashbook"]

  Catalog -->|"SKU & ref price"| PBC
  Catalog -->|"SKU & catalog listings"| Wholesale
  Catalog -->|"Reseller catalog"| Dropship
  PBC -->|"Confirmed demand"| Demand
  Preorder -->|"URL-sourced customer offers"| Demand
  Demand -->|"Received warehouse lots"| Wholesale
  Demand -->|"Received warehouse lots"| Dropship
  Wholesale -->|"Take / condition bills (FIFO)"| Finance
  Dropship -->|"Net COD remittance & profit"| Finance
```
