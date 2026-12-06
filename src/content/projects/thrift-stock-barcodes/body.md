## What This Submodule Owns

- **Bulk Barcode Pool & Printing:** Generates sequential barcode batches with automatic alphabetical prefixing and year codes, tracks printed vs. unprinted status, and renders print-ready barcode label sheets.
- **One-Off Garment Catalog & Inline Editing:** Provides a filterable, column-customizable stock table with quick-add registration, inline cell editing for prices, weights, boxes, conditions, and statuses, plus bulk delete and CSV export.
- **Measurements & Hold Lifecycle:** Captures garment-specific tag sizes, fabric stretch ratings, and inch measurements (bust, waist, hips, length, and fit guide), alongside temporary hold/release controls for reserved items.
- **Marketing Hang-Tag Printing:** Lists eligible stock per shipment, lets managers customize hang-tag layouts, and generates print-ready marketing tag previews.

## Tagging & Stock Lifecycle

```mermaid
flowchart TD
  Gen["<b>Bulk Barcode Pool</b><br/>Sequential prefix + year batches"]
  PrintBC["<b>Print Barcode Labels</b><br/>Mark printed & attach to garments"]
  Reg["<b>Register Garment</b><br/>Link barcode, box, condition & weights"]
  Measure["<b>Measurements & Pricing</b><br/>Inch fit specs, markup & 50/90 price"]
  Tag["<b>Marketing Hang-Tags</b><br/>Per-shipment layout & sticker print"]
  Status{"<b>Stock State</b><br/>Available, Hold, or Sold"}

  Gen --> PrintBC
  PrintBC --> Reg
  Reg --> Measure
  Measure --> Tag
  Tag --> Status
```
