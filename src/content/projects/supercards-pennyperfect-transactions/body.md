## Tax Pricing, Journal Workflows & Tenant-Safe Ledger Recovery

Every transaction and journal entry passes through active tax pricing rules (net or gross), enforces single-line deletion and attachment checks, and guards displayed balances against stale tenant state or failed API fetches.

```mermaid
flowchart LR
  INP["<b>Transaction / Journal Entry</b><br/>Income, expense, attachments & CSV/Excel"] --> TAX["<b>Net / Gross Tax Engine</b><br/>Compute line totals by tax mode"]
  TAX --> GRD["<b>Tenant & Error Guard</b><br/>Clear stale balances & refetch on switch"]
  GRD --> OUT["<b>Ledger & Print Preview</b><br/>Opening/closing totals & branch headers"]
```

- **Net & Gross Tax Pricing:** Dynamically switches between tax-exclusive and tax-inclusive calculations across transaction creation and ledger summaries.
- **Journal Editing & Bulk Import/Export:** Supports prefilled journal edits with attachment management, Excel/CSV bulk imports with sample templates, and print-ready previews with debit/credit color coding.
- **Tenant-Switch & Error-Clearing Guard:** Automatically updates tenant request headers, refetches fresh books on tenant change, and clears displayed balances if a ledger or statement load fails.
