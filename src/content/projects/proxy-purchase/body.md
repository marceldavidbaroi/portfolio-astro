```mermaid
flowchart TD
  Access["<b>Proxy Profiles &amp; Portal Access</b><br/>Customer, supplier &amp; cargo groups"]
  Customer["<b>Customer Requests &amp; Portal</b><br/>Draft link requests &amp; store notes"]
  Placement["<b>Cart Prep &amp; Supplier Placement</b><br/>Same-store checkout &amp; split batches"]
  UK["<b>UK Parcels &amp; Complaints</b><br/>Good-unit receiving &amp; AP claims"]
  Cargo["<b>Cargo Flights &amp; Bundle Packing</b><br/>Air freight, BD arrival &amp; weighed bundles"]
  Billing["<b>Proxy Billing &amp; Profit-Share</b><br/>Store AP, Cargo AP, BDT AR &amp; reports"]

  Access -->|"Scoped portal sessions"| Customer
  Access -->|"Supplier &amp; cargo profiles"| Placement
  Customer -->|"Submitted order lines"| Placement
  Placement -->|"Synced tracking IDs"| UK
  UK -->|"Verified good UK stock"| Cargo
  UK -->|"Refund &amp; liability claims"| Billing
  Cargo -->|"Packed bundles &amp; flight kg"| Billing
  Billing -->|"AR invoices &amp; reports"| Customer
```
