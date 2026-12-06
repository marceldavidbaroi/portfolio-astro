## What This Submodule Owns

- **Courier Directory & Search:** Lists active last-mile courier partners (`Curia`) with live search and instant balance display in BDT.
- **Operating Account Drawer:** Opens each courier's full financial profile showing open obligations, recent settlements, and cashbook balance.
- **Cashbook Actions & Locations:** Supports direct cash deposits, withdrawals, and saved cash-location management for reconciling COD remittances and courier fee payouts.

```mermaid
flowchart LR
    DSP["<b>Parcel Handover</b><br/>Dropship &amp; retail dispatch"] --> HLD["<b>Held COD Balance</b><br/>Collected cash on courier books"]
    HLD --> REM["<b>Bank Remittance</b><br/>COD minus delivery &amp; COD fees"]
    REM --> CB["<b>Courier Cashbook</b><br/>Cash locations &amp; balance"]
    CB --> SET["<b>B2B &amp; Account Settlement</b><br/>Reconciles open bills"]
```
