## What This Submodule Owns

- **Daily Collection Sheet & Summary Bar:** Shows branch-wide total due, collected, and remaining amounts with debounced search (ID, name, NID), savings-only row handling, and status-gated Collect buttons (`Pending` enabled, `Upcoming` disabled, `Overdue`/`Paid` hidden).
- **Unified Loan, Savings & Transaction Entry:** Multi-tab entry workflow supporting loan installment collection (with optional compulsory savings), regular and term savings deposits/withdrawals with balance validation, and transaction editing.
- **Overdue & Overpaid Installment Prefill:** Resolves the next installment period from payment summaries or transaction history and caps prefill amounts at the remaining loan balance, toggling cleanly between overdue-inclusive dues and base weekly installments.

```mermaid
flowchart TD
    ROW["<b>Daily Collection Row</b><br/>Status &amp; savings-only check"] -->|"Pending"| EN["<b>Collect Enabled</b><br/>Opens Loan, Savings &amp; Tx entry"]
    ROW -->|"Upcoming"| DIS["<b>Collect Disabled</b><br/>Future schedule visible only"]
    ROW -->|"Overdue or Paid"| HID["<b>Collect Hidden</b><br/>Shows collected + remaining due"]
    EN -->|"Include overdue toggled"| PRE["<b>Prefill Calculation</b><br/>Capped at remaining loan balance"]
    PRE -->|"Submit payment"| SYNC["<b>Summary Bar &amp; Ledger Sync</b><br/>Updates due, collected &amp; remaining"]
```
