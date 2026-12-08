## What This Submodule Owns

- **Loan Origination & Eligibility Guards:** Creates loans with validation against existing pending loans, refreshes member and loan lists immediately after mutations, and supports filtering by completed loan status.
- **Printable Loan Agreement Forms:** Generates dedicated external print-ready loan forms for borrower signatures and branch filing.
- **Early & Final Settlement Breakdown:** Displays 13 derived settlement figures—loan principal, service charge, total payable, paid total/principal/service charge, loan outstanding, per-installment principal/service charge, current savings, overpay, and overdue.
- **Savings-Offset Payoff:** Lets operators apply a member's available savings balance and optional rebate to calculate net cash payment (`max(0, outstanding - rebate - applied savings)`), set a transaction date, and close the loan.

```mermaid
flowchart TD
    APP["<b>Loan Origination</b><br/>Checks active &amp; pending-loan rules"] -->|"Approved"| PRT["<b>Printable Loan Form</b><br/>External agreement for signature"]
    APP -->|"Disbursed / Ongoing"| PORT["<b>Loan Portfolio</b><br/>Status filters &amp; member refetch sync"]
    PORT -->|"Early / Final settlement"| SET["<b>Settlement Breakdown</b><br/>13 principal, S/C, savings &amp; overdue figures"]
    SET -->|"Outstanding - rebate - applied savings"| PAY["<b>Net Cash Payoff &amp; Close</b><br/>Closes loan on transaction date"]
```
