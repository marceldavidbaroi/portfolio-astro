## What This Submodule Owns

- **Dual-Source Supplier Ingestion:** Pulls retail K-Beauty listings from authenticated supplier portal sessions and wholesale listings from the supplier's WooCommerce Store API, deduplicating records and saving raw snapshots before syncing.
- **Brand & Category Normalization:** Extracts known K-Beauty brands and classifies products into skincare categories (such as Sun Care, Cleansers, Serums & Essences, Moisturizers, Toners, and Masks) before resolving tenant-scoped brand and category IDs.
- **Batch Upsert & Refresh Telemetry:** Upserts products in batches with stock status, GBP pricing, and commission percentages, while logging synced item counts and run duration to the catalog refresh log.
- **Dual-Scope Catalog Browsing:** Powers paginated product grids in both the internal staff workspace and the customer-facing shop portal with debounced search by name, SKU, or barcode and drawer filters for brand and category.

## Catalog Ingestion & Browsing Flow

```mermaid
flowchart TD
  Sources["<b>Upstream K-Beauty Suppliers</b><br/>Retail portal & wholesale API feeds"]
  Extract["<b>Normalize & Deduplicate</b><br/>Extract brands, categories & commission"]
  Log["<b>Catalog Refresh Log</b><br/>Record source, item count & duration"]
  Tables["<b>Koba Catalog Tables</b><br/>Upsert brands, categories & products"]
  Browse["<b>Dual-Scope Catalog UI</b><br/>Search, brand/category filters & pagination"]

  Sources --> Extract
  Extract --> Log
  Extract --> Tables
  Tables -->|"Tenant-scoped RPCs"| Browse
```
