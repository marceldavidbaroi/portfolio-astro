## What This Submodule Owns

- **Party Cashbooks & Ledgers:** Lists cashbook-enabled parties (company, customers, couriers, and investors) with live balances and a chronological audit trail of every cash movement.
- **Cash Locations & Currency Bundles:** Organizes balances into named locations (such as main till or bank accounts) and tracks currency tranches (BDT, USD, GBP) alongside their recorded books exchange rates.
- **Deposits & Withdrawals:** Provides dedicated deposit and withdrawal workflows against a party's cashbook locations without touching bill obligations.
- **Point-to-Point & FX Transfers:** Moves funds between cash locations or converts currencies ahead of settlement, resolving exchange rates on the server.
- **B2B Shop Balance View:** Exposes a read-only balance and movement view inside the dropshipper shop portal backed by the same cashbook ledger.

```mermaid
flowchart TD
    CB["<b>Party Cashbook</b><br/>Company, customer, courier, investor"] --> LOC["<b>Cash Locations</b><br/>Main till &amp; bank accounts"]
    LOC --> BND["<b>Currency Bundles</b><br/>BDT, USD, GBP with books FX rate"]
    BND -->|"Deposit / withdrawal"| MOV["<b>Append-Only Pay Lines</b><br/>Immutable movement ledger"]
    BND -->|"Point-to-point or FX transfer"| XFR["<b>Server-Resolved Transfer</b><br/>Converts pot before settlement"]
    XFR --> MOV
    MOV -->|"Funded balance"| SET["<b>Bill Settlement &amp; Shop View</b><br/>Read-only portal &amp; AP/AR pay"]
```
