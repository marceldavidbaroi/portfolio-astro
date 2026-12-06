```mermaid
flowchart TD
    MP["<b>Money Profiles</b><br/>Shared party-identity spine"] -->|"cashbook_enabled = true"| CB["<b>Cashbook</b><br/>Locations &amp; FX currency pots"]
    MP -->|"AR / AP counterparties"| BP["<b>Bills &amp; Pays</b><br/>Obligation paper &amp; settlements"]
    BP -->|"Posted pay lines &amp; reversals"| CB
    CB -->|"Funded cash locations"| BP
    BP -->|"Issued bills &amp; dues"| RT["<b>Reports &amp; Treasury</b><br/>Sales, profit &amp; cash-in"]
    CB -->|"Posted cash receipts"| RT
```
