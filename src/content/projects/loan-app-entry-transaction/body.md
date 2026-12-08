## Transaction Modification Guard Flow

**Transaction History & Edits** evaluates every ledger row against product type, loan status, and the tenant's configured edit-duration window before exposing edit or delete actions.

```mermaid
flowchart LR
  R["<b>Transaction Row</b><br/>Evaluate product &amp; loan status"] -->|"Dues row"| RO["<b>Read-Only</b><br/>Edit &amp; delete hidden"]
  R -->|"Loan principal"| LS{"<b>Loan Status</b><br/>Pending vs. Ongoing/Complete"}
  LS -->|"Ongoing / Complete"| RO
  LS -->|"Pending"| ED["<b>Allow Edit / Delete</b><br/>Edit dialog or confirm delete"]
  R -->|"Fees or Savings"| DW{"<b>Edit Window</b><br/>Within tenant day limit?"}
  DW -->|"Expired"| RO
  DW -->|"Within limit"| ED
```

## What This Submodule Owns

- **Filtered Ledger & Running Totals:** Displays paginated deposit and withdrawal rows sorted newest-first, filters out non-positive or non-active loan principal rows, and sums page-level deposits and withdrawals.
- **Tenant Edit-Window Enforcement:** Evaluates the tenant's configured edit-duration limit against each row's creation date so installment fee and savings entries cannot be altered past the allowed window.
- **Principal & Dues Safeguards:** Keeps dues entries strictly read-only and blocks edits or deletions on loan principal/disbursement rows once a loan is ongoing or completed (permitting changes only while pending).
- **Modal Edit & Confirmed Deletion:** Provides a compact mobile edit dialog for product type (`LOAN`, `SAVINGS`, `FEES`), deposit/withdrawal direction, normalized date picking, and non-negative amount validation, plus persistent confirmation before deleting a row.
