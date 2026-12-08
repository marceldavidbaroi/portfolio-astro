## Submodule Handoff Flow

**PennyPerfect Accounting** connects eight specialized financial submodules in a single double-entry pipeline: **Chart of Accounts & Settings** define the tenant's account structure and tax rules, **Transactions & Tax Modes** record daily entries, **General Ledger** aggregates account-level running balances, and **Financial Statements** (Balance Sheet, Income Statement, Reports, and Dashboard) deliver period-end reporting.

```mermaid
flowchart LR
  COA["<b>Chart of Accounts & Settings</b><br/>Account tree, tax rates & fiscal setup"] --> TX["<b>Transactions & Tax Modes</b><br/>Net/gross pricing, journals & import/export"]
  TX --> GL["<b>General Ledger</b><br/>Account-level debits, credits & balances"]
  GL --> FS["<b>Financial Statements</b><br/>Balance Sheet, Income Statement & Reports"]
```

- **Chart of Accounts & Settings:** Configures tenant account hierarchies, tax settings, and accounting preferences.
- **Transactions & Tax Modes:** Handles invoices, bills, journal entries with attachments, net/gross tax pricing modes, Excel/CSV import-export, and print previews.
- **General Ledger:** Provides account-by-account debit, credit, and running-balance audit trails with date-range filtering.
- **Financial Statements & Dashboard:** Generates Balance Sheet, Income Statement, executive Dashboard KPIs, and custom financial Reports with tenant-safe error recovery.
