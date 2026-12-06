## What It Does

- **6-Column Header Verification:** Accepts `.xlsx` spreadsheets, lets the operator set the header row (default row 1), and checks for the six required columns—ProdCode, Barcode, Product Description, Each, Pack, and Available—before allowing the sync to run.
- **Case-to-Unit Math & Title Cleanup:** Saves a timestamped backup of the previous sheet, strips unresolved Excel formulas, sets minimum order quantity from `Pack`, computes `available_units = Available * Pack`, drops rows where `Available <= 0`, removes VAT labels from names, and moves volume units (such as `ml`) to the end of product titles.
- **Scoped Sync & Availability Sweep:** Syncs active products into the UK supplier catalog as available with GBP unit pricing, marks any scoped product absent from the filtered file as unavailable, and records the filename, product count, and duration in the catalog refresh log.

## Pack Conversion & Sync Flow

```mermaid
flowchart TD
  Upload["<b>Upload Excel Sheet</b><br/>Verify header row & 6 required columns"]
  Backup["<b>Backup & Clean</b><br/>Save prior sheet; strip formulas & VAT text"]
  Calc{"<b>Compute Units & Filter</b><br/>available_units = Available * Pack"}
  SyncAvail["<b>Sync Active Products</b><br/>Update GBP price, MOQ & mark available"]
  MarkOff["<b>Sweep Missing & Zero-Stock</b><br/>Mark absent or Available <= 0 unavailable"]

  Upload --> Backup
  Backup --> Calc
  Calc -->|Available > 0| SyncAvail
  Calc -->|Available <= 0 or Absent| MarkOff
```
