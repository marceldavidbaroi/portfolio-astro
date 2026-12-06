## What It Does

- **14-Column Header Verification:** Accepts `.xlsx` spreadsheets, lets the operator set the header row (default row 4), and checks all 14 required columns—including Product Code, Description, Barcode, Piece Price £, Available Units, Inner Case, Expiry Date, Country of Origin, Languages, Batch/Manufacture Date, Image, Brand, Hazardous, and Category—before running.
- **Image Extraction & Title Normalization:** Saves a timestamped backup of the previous sheet, strips unresolved Excel formulas, extracts embedded photos from the `IMAGE` column, sets minimum order quantity to `6` while storing `INNER CASE` as case size, removes VAT labels from names, and moves volume units (such as `ml`) to the end of product titles.
- **Scoped Upsert & Hazard Sync:** Upserts products into the UK supplier catalog by barcode and product code, uploads extracted images to cloud storage, flags hazardous items (`HAZARDOUS = yes`), and records the filename, product count, and duration in the catalog refresh log.

## Import & Upsert Flow

```mermaid
flowchart TD
  Upload["<b>Upload Excel Catalog</b><br/>Verify header row & 14 required columns"]
  Backup["<b>Backup & Extract</b><br/>Save prior sheet; extract embedded images"]
  Norm["<b>Normalize Titles & Rules</b><br/>MOQ = 6, case size, clean VAT & ml suffix"]
  Upsert["<b>Upsert Scoped Catalog</b><br/>Sync by barcode + code, upload photos & hazards"]

  Upload --> Backup
  Backup --> Norm
  Norm --> Upsert
```
