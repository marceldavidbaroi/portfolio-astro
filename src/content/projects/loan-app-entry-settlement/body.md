## Final Settlement & Member Lookup Flow

**Final Settlement & Member Search** pairs the debounced borrower lookup at the top of Collection Entry with a persistent payoff dialog that loads a live loan breakdown and clamps all deduction sources before submission.

```mermaid
flowchart LR
  M["<b>Member ID Search</b><br/>300ms debounce or deep-link ID"] --> L["<b>Load Loan &amp; Savings</b><br/>Displays active borrower profile"]
  L -->|"Open Final Settlement"| P["<b>Fetch Settlement Preview</b><br/>Principal, S/C, paid, savings &amp; advance"]
  P --> C["<b>Clamp Deductions</b><br/>Rebate · Advance &le; balance · Savings &le; current"]
  C --> N["<b>Net Cash Payoff</b><br/>Outstanding minus deductions (&ge; 0)"]
  N -->|"Submit"| S["<b>Close Loan &amp; Refresh</b><br/>Surfaces validation errors or updates tabs"]
```

## What This Submodule Owns

- **Live Settlement Breakdown:** Loads a 12-line financial summary covering principal, service charge, total payable, paid principal/service charge, outstanding balance, per-installment rates, current savings, and advance balance.
- **Clamped Deduction Math:** Pre-fills maximum eligible rebate and advance, caps advance against `outstanding - rebate`, caps savings offset against `currentSaving`, and computes net cash due (`>= 0`) in real time.
- **Debounced & Deep-Linked Member Search:** Supports 300ms debounced member ID lookup, Enter/button submission, clear/reset states, and automatic search execution when navigated from the Field Collections List.
- **Validation & Error Feedback:** Surfaces field-level or backend validation messages inside the persistent settlement dialog without losing user inputs on failed submissions.
