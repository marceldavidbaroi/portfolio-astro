## What It Does

- **Pre-Run Header Verification:** Accepts `.xlsx` or `.csv` stock lists, lets the operator set the header row (default row 5), and checks for the five required columns—Model Number, Status, Barcode, Price Ex VAT, and Packing—before allowing the sync to run.
- **Safe Cell & Barcode Normalization:** Strips unresolved spreadsheet formulas (such as `VLOOKUP` or `XLOOKUP` text), removes `.0` float suffixes and leading zeros from barcodes, and preserves a timestamped backup of the previous stock file before writing the new one.
- **Scoped Update-Only Sync:** Updates only GBP list price, availability status (for example, marking `NO` or `NEXT-PRICE` rows unavailable while keeping `IN` or `LAST` rows available), and positive pack quantities, then logs the uploaded filename, updated count, and duration to the catalog refresh log.

## Matching & Update Flow

```mermaid
flowchart TD
  Upload["<b>Upload Excel or CSV</b><br/>Verify header row & 5 required columns"]
  Backup["<b>Backup & Normalize</b><br/>Save prior file; clean formulas & barcodes"]
  Match{"<b>Match Scoped Catalog</b><br/>Barcode first, then stripped model code"}
  Patch["<b>Update Price, MOQ & Status</b><br/>Leave code, name & brand untouched"]
  Missing["<b>Mark Unavailable</b><br/>Scoped items absent from file set off"]

  Upload --> Backup
  Backup --> Match
  Match -->|Found| Patch
  Match -->|Missing in File| Missing
```
