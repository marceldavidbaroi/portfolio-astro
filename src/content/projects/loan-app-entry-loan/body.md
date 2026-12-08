## Installment Prefill & Paired Savings Flow

**Loan Repayments** calculates the next installment week, pre-populates the due amount based on remaining balance and overdue state, and submits both the loan installment and its paired regular savings deposit on the same normalized date.

```mermaid
flowchart LR
  W["<b>Next Installment</b><br/>Resolve week &amp; scheduled date"] --> P{"<b>Prefill Mode</b><br/>Overdue, regular, or zero-due"}
  P -->|"Include Overdue"| A1["<b>Balance-Capped Due</b><br/>Min of remaining &amp; due + overdue"]
  P -->|"Regular Weekly"| A2["<b>Weekly Installment</b><br/>Min of remaining &amp; weekly rate"]
  P -->|"Zero-Due Toggle"| A3["<b>Zero Entry</b><br/>Sets installment &amp; savings to 0"]
  A1 --> S["<b>Submit Installment</b><br/>Posts loan payment to account"]
  A2 --> S
  A3 --> S
  S -->|"Amount &gt; 0"| SV["<b>Paired Regular Savings</b><br/>Posts deposit on same date"]
  SV --> R["<b>Refresh Summaries</b><br/>Updates loan &amp; savings balances"]
```

## What This Submodule Owns

- **Balance-Capped & Overdue-Aware Prefill:** Resolves the next installment period and scheduled date, computes the suggested amount (toggling between overdue-inclusive due and regular weekly installment), and caps it at the remaining loan balance.
- **Zero-Due Snapshot & Restore:** Lets collectors mark a zero-payment week (setting both installment and savings to `0`) while snapshotting prior prefilled values so unchecking restores them cleanly.
- **Paired Regular Savings Submission:** Creates or updates a matching regular savings deposit (`30.00` default) on the exact normalized installment date, surfacing a clear partial-failure warning if the loan installment succeeds while the savings step fails.
- **Loan Summary & Latest-Row Guards:** Displays key balances (`Total Loan`, `Loan Amount`, `Paid total`, `Remaining`, `Overdue`, `Overpay`), restricts `Edit` and `Delete` actions to the latest installment row, and links directly to Final Settlement when eligible.
