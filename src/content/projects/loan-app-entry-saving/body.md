## Savings Entry & Withdrawal Guard Flow

**Savings Deposits** handles standalone or loan-linked member savings, synchronizing its default date with the borrower's next installment schedule and blocking withdrawals that exceed available funds.

```mermaid
flowchart LR
  D["<b>Resolve Default Date</b><br/>Pre-selected, next installment, or today"] --> M{"<b>Transaction Type</b><br/>Deposit or Withdraw"}
  M -->|"Deposit (Regular / Term)"| A["<b>Validate Amount &gt; 0</b><br/>Default 30.00 regular deposit"]
  M -->|"Withdraw"| W{"<b>Balance Check</b><br/>Amount &le; remaining savings?"}
  W -->|"Exceeds"| E["<b>Block Submission</b><br/>Show max withdrawable error"]
  W -->|"Within limit"| S["<b>Save &amp; Refresh Ledger</b><br/>Updates totals &amp; history table"]
  A --> S
```

## What This Submodule Owns

- **Schedule-Synced Default Dates:** Automatically sets the savings date from the caller's pre-selected date, the active loan's next scheduled installment date, or today's date when no schedule is active.
- **Regular & Term Deposits:** Defaults to a `30.00` Regular savings deposit while letting collectors switch between `Regular` and `Term` categories on deposits.
- **Balance-Capped Withdrawals:** Computes `Total Savings`, `Withdrawn`, and `Remaining` balances live and blocks any withdrawal exceeding the member's remaining savings (correctly adding back the original amount when editing an existing withdrawal).
- **Paginated History & Inline Management:** Lists paginated deposit and withdrawal rows with edit, cancel, and confirmation-guarded delete actions scoped to the tenant payment account.
