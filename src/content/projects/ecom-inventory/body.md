## System Architecture & Domain Scope

**Warehouse & Order Inventory Suite** is a cross-platform web and Android operations client built for **Proficient Information Systems** on a 3-engineer team. I initialized the repository and led the core architecture, delivering **67 of 142 total commits** across 12 feature domains while collaborating with two teammates who contributed pagination, CSV/API refinements, mobile safe-area polish, and developer documentation.

```mermaid
flowchart LR
  AU["<b>Auth &amp; App Shell</b><br/>Login · Dashboard · Android Capacitor"] --> CT["<b>Catalog &amp; BIN Stock</b><br/>Products · Vendors · Types · Images · BINs"]
  AU --> OR["<b>Orders &amp; Returns</b><br/>Purchase orders · Item intake · Returns"]
  AU --> IV["<b>Invoicing &amp; Print</b><br/>Invoice builder · Previews · BLE Thermal Print"]
```

## Core Engineering Innovations

- **Modular Feature Architecture for Web & Android:** Organized the application into self-contained feature modules (each owning its routes, state store, API service, and types) running inside a Quasar 2 workspace wrapped with Capacitor 7 for Android APK distribution.
- **Android BLE Thermal Receipt Printing:** Integrated Bluetooth Low Energy thermal printing directly into the invoice preview workflow, supporting nearby device discovery, remembered printer MAC pairing, and formatted receipt output on Android hardware.
- **Timeout-Guarded & Deduplicated API Layer:** Centralized all AWS backend requests behind a shared client with 15-second timeouts, abort propagation, and duplicate-error toast throttling so unstable warehouse connections fail cleanly.

## Delivery Timeline (Mar 2026 — May 2026)

Across **142 total commits** (**67 by Marcel David Baroi**, **38 by Md Nazrul Islam**, **37 by Mizan**):

- **Mar 13 – Mar 25, 2026 (Bootstrap, Dashboard, Invoices & Returns):** Initialized the repository and core modules, added the dashboard, product details, SKU/BIN search, return workflows, delete confirmation dialogs, Android Capacitor setup, and app branding/icon generation.
- **Mar 30 – Apr 7, 2026 (Auth, Vendors, Orders & Inventory APIs):** Delivered login authentication, vendor and product-type modules, image uploading, CSV export/import routing, purchase order creation with date pickers, and inventory item APIs while teammates added invoice discount calculations and UI polish.
- **Apr 8 – Apr 20, 2026 (BIN Management & BLE Thermal Printing):** Added BIN box UI, quantity recalculation, and Android Bluetooth thermal printer integration for invoice previews alongside teammate contributions to mobile safe-area layouts, CSV import/export, and pagination.
- **Apr 22 – May 17, 2026 (Teammate Polish & Docs):** Teammates finalized BIN item updates, invoice preview/edit refinements, and developer documentation.
