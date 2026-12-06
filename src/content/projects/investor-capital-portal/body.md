## What This Submodule Owns

- **Investor Profiles & Capital Ledger:** Manages capital partner accounts alongside deposits, adjustments, and withdrawal transactions.
- **Shipment Share Allocations:** Assigns each investor's cost-share percentage on inbound shipments and tracks realized shipment profit allocations.
- **Scoped External Investor Portal:** Gives linked investor logins a dedicated portal with Portfolio, Shipment Allocations, Profit Report, and Activity views—isolated from internal company operations.
- **Operating Account Integration:** Connects each investor profile to the shared cashbook spine for balance visibility, cash locations, and payout movements.

```mermaid
flowchart TD
    DEP["<b>Capital Deposit / Withdrawal</b><br/>Audited entry"] --> LED["<b>Investor Capital Ledger</b><br/>Running balance"]
    LED --> SHR["<b>Shipment Share (%)</b><br/>Per-shipment cost split"]
    SHP["<b>Shipment Closes</b><br/>Net realized profit"] --> PRF["<b>Realized Profit Share</b><br/>Proportional allocation"]
    SHR --> PRF
    PRF --> CB["<b>Investor Cashbook</b><br/>Balance &amp; payouts"]
    LED --> PRT["<b>Scoped Investor Portal</b><br/>Portfolio &amp; profit reports"]
    PRF --> PRT
```
