```mermaid
flowchart TD
    SET["<b>Members, Branches &amp; Settings</b><br/>Members, cooperatives, agents, holidays &amp; tax"] -->|"Eligible member &amp; branch"| ORIG["<b>Loans &amp; Final Settlement</b><br/>Loan origination, print forms &amp; savings offset"]
    ORIG -->|"Active repayment schedule"| COL["<b>Daily Collections &amp; Entry</b><br/>Collection sheet, loan + savings &amp; prefill math"]
    COL -->|"Daily ledger &amp; transactions"| REP["<b>Bulk Imports &amp; Financial Reporting</b><br/>CSV imports, statements, monthly &amp; LLP reports"]
    SET -->|"Holiday &amp; tax rules"| COL
```
