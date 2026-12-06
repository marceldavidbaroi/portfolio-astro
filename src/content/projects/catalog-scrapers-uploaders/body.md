```mermaid
flowchart TD
  ELF["<b>ELF Uploader</b><br/>Update-only price, MOQ & status sync"]
  PC["<b>PC Uploader</b><br/>14-column upsert, images & title cleanup"]
  WTS["<b>WTS Uploader</b><br/>Case-to-unit math & zero-stock filter"]
  Catalog["<b>Scoped UK Catalog</b><br/>GBP prices, availability & product media"]
  Freshness["<b>Freshness Check</b><br/>Non-blocking refresh log & shop badges"]

  ELF -->|"Barcode / code match"| Catalog
  PC -->|"Upsert & image upload"| Catalog
  WTS -->|"Active units & sweep"| Catalog
  ELF -->|"Upload log"| Freshness
  PC -->|"Upload log"| Freshness
  WTS -->|"Upload log"| Freshness
```
