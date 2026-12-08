## Submodule Handoff Flow

**Collection Entry & Settlement** resolves the active branch and tenant payment account on arrival, loads the borrower's loan and savings profile, and routes the officer into the appropriate submodule tab while keeping dates and balances synchronized.

```mermaid
flowchart LR
  Q["<b>Queue or Deep Link</b><br/>Member ID, Loan ID &amp; branch context"] --> L["<b>Load Borrower Profile</b><br/>Resolve branch &amp; payment account"]
  L --> T{"<b>Auto-Select Tab</b><br/>Query flag or active loan status"}
  T -->|"Active loan"| LN["<b>Loan Repayments</b><br/>Prefilled installment &amp; paired savings"]
  T -->|"Savings-only"| SV["<b>Savings Deposits</b><br/>Regular/Term deposits &amp; withdrawals"]
  T -->|"History flag"| TX["<b>Transaction History &amp; Edits</b><br/>Time-windowed ledger audit"]
  LN -->|"Early payoff"| FS["<b>Final Settlement &amp; Member Search</b><br/>Clamped payoff &amp; borrower switch"]
  LN -->|"Sync date"| SV
```
