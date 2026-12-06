## What It Does

- **Non-Blocking Ingestion Audit:** Every supplier spreadsheet upload and web scrape records the tenant, supplier source key, event type (`upload` or `scrape`), updated product count, and duration in seconds without ever blocking the sync pipeline on a logging error.
- **Upload-First Resolution:** Groups multiple ingestion sources under each supplier code (for example, combining spreadsheet upload runs and web scrape runs for the same vendor) and prioritizes the most recent spreadsheet upload filename before falling back to the latest web scrape.
- **Shop-Level Freshness Badges:** Surfaces the latest source label (uploaded filename or `"Web scrape"`) and formatted refresh date for every vendor linked to a storefront directly on the admin shops page.

## Freshness Resolution Flow

```mermaid
flowchart TD
  Run["<b>Upload or Web Scrape</b><br/>Completes supplier catalog sync"]
  Log["<b>Append Refresh Log</b><br/>Store tenant, source, count & duration"]
  Group["<b>Group by Supplier Code</b><br/>Combine upload & scrape sources per vendor"]
  Pick{"<b>Upload Exists?</b><br/>Check for latest file upload"}
  ShowFile["<b>Show Filename & Date</b><br/>Display latest uploaded sheet date"]
  ShowScrape["<b>Show Scrape & Date</b><br/>Fallback to latest web scrape date"]

  Run --> Log
  Log --> Group
  Group --> Pick
  Pick -->|Yes| ShowFile
  Pick -->|No| ShowScrape
```
