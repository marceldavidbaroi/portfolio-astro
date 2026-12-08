## What This Module Owns

- **Chart of Accounts & System Account Protection:** Organizes Asset, Liability, Equity, Income, and Expense accounts with multi-account filtering and warning guards around protected system accounts.
- **Transactions, Journals & Sales Tax:** Records daily transactions and multi-line journal entries with supporting media attachments, inclusive/exclusive sales tax splitting, and semantic debit/credit color coding.
- **Cross-Module Ledger Integrity:** Prevents editing or deleting loan- and member-originated transactions from the accounting ledger so lending and general ledger balances stay reconciled.
- **Financial Statements & Print Previews:** Generates branch-scoped Balance Sheets (with year/date selectors), Income Statements, Daily/Monthly Summary Reports, and external print-ready Account Statements, Reports, and Vouchers alongside validated spreadsheet imports.

```mermaid
flowchart TD
    COA["<b>Chart of Accounts</b><br/>Account types &amp; system-account guards"] -->|"Classifies accounts"| TX["<b>Transactions &amp; Journals</b><br/>Multi-line entries, media &amp; sales tax"]
    IMP["<b>Spreadsheet Imports</b><br/>Validated bulk transaction upload"] -->|"Posts entries"| TX
    TX -->|"Blocks loan/member edits"| GRD["<b>Cross-Ledger Guard</b><br/>Preserves lending reconciliation"]
    TX -->|"Semantic debit/credit rollups"| FIN["<b>Financial Statements</b><br/>Balance Sheet, Income Statement &amp; Reports"]
    FIN -->|"External print routes"| PRT["<b>Print Previews &amp; Vouchers</b><br/>Account statements, reports &amp; vouchers"]
```
