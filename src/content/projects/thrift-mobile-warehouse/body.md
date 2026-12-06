## What This Submodule Owns

- **Shipment & Box Context Intake:** Operators select an active shipment and box once, then register garments continuously without re-selecting intake context for every item.
- **ML Kit Barcode Scanning & Photo Capture:** Integrates camera ML Kit barcode scanning and hardware scanner input to validate pre-printed barcodes, pairs each garment with device camera photos uploaded to Cloudinary, and saves measurements, condition, section, and pricing atomically.
- **Single & Continuous Barcode Lookup:** Supports both one-off barcode resolution and continuous multi-scan mode for rapid floor checks, alongside a paginated, filterable stock list and detail editor.
- **Shelf & Box Physical Audit Mode:** Loads expected inventory for a selected shelf and optional box, letting auditors scan physical garments and track real-time completion progress against expected counts.
- **Bilingual Floor UX & Native Android Auth:** Provides instant English and Bengali (`বাংলা`) language switching, contextual operator help dialogs, and native Android Google Sign-In without browser tab redirects.

## Warehouse Floor Intake & Audit Flow

```mermaid
flowchart TD
  Auth["<b>Native Google Sign-In</b><br/>Android ID-token auth into tenant"]
  Ctx["<b>Pick Shipment & Box</b><br/>Persisted active intake context"]
  Scan["<b>ML Kit / Hardware Scan</b><br/>Resolve barcode from pool"]
  Photo["<b>Camera Photo & Specs</b><br/>Cloudinary upload + measurements"]
  Save["<b>Atomic Stock Registration</b><br/>Writes to shared Supabase thrift tables"]
  Audit["<b>Shelf / Box Audit Mode</b><br/>Compare scanned items vs. expected stock"]

  Auth --> Ctx
  Ctx --> Scan
  Scan --> Photo
  Photo --> Save
  Save --> Audit
```
