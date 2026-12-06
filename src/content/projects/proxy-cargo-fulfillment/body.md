## What This Submodule Owns

- **Cargo Flight Loading:** Operators create numbered cargo flights, assign verified UK-received purchase batches to shipment lines, and track flight status, total shipment weight in kg, and the linked Cargo AP bill.
- **BD Warehouse Arrival & Loss Recording:** When a flight lands in Bangladesh, staff record arrived quantities and any transit losses per shipment line so only confirmed BD stock enters the packable warehouse pool.
- **Customer Bundle Packing & Weighing:** Groups arrived items from one or more flights into a customer's delivery bundle (for example, packing 12 skincare units from two flights into a 2.4 kg Dhaka boutique bundle) and records bundle and per-item weights.
- **Conservation & Unpack Protection:** A database rule prevents total packed units across bundles from exceeding BD arrived units, while the packing workspace blocks unpacking items below their already AR-billed quantity until an unpaid bill is voided or credited.

```mermaid
flowchart LR
    UK["<b>UK Good Stock</b><br/>Verified units from origin parcels"] -->|"Load onto flight"| FLT["<b>Cargo Flight</b><br/>Track flight status &amp; total kg"]
    FLT -->|"Land &amp; count in BD"| BD["<b>BD Arrival</b><br/>Arrived qty minus BD transit loss"]
    BD -->|"Pack &amp; weigh"| BND["<b>Customer Bundle</b><br/>Conserved qty, kg &amp; handover"]
```
