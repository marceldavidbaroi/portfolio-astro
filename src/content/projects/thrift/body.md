```mermaid
flowchart TD
  Ship["<b>Thrift Shipments & Costing</b><br/>Dual-currency FX, cargo & ops pools"]
  Intake["<b>Intake, Boxes & Shelves</b><br/>Boxes, shelf codes & garment taxonomy"]
  Stock["<b>Stock, Barcodes & Hang-Tags</b><br/>Barcode pools, measurements & tag PDFs"]
  Mobile["<b>Mobile Warehouse & Audit App</b><br/>Android ML Kit scan, photos & shelf audits"]
  POS["<b>POS & Sales</b><br/>Atomic checkout, COD risk & returns"]
  Courier["<b>Courier & Ledger</b><br/>System/custom couriers & immutable ledger"]
  Reports["<b>Thrift Reports & Settings</b><br/>Earnings, open COD, shipment P&L & defaults"]

  Ship -->|"Boxes & unit cost rules"| Intake
  Ship -->|"Landed cost & 50/90 pricing"| Stock
  Intake -->|"Active shipment, box & shelf"| Mobile
  Stock -->|"Pre-generated barcode pool"| Mobile
  Mobile -->|"Registered garments & audits"| Stock
  Stock -->|"Available tagged garments"| POS
  POS -->|"Online COD dispatch"| Courier
  POS -->|"Sales, returns & COD movements"| Courier
  POS -->|"Margins & pending COD"| Reports
  Ship -->|"Cost & return defaults"| Reports
```
