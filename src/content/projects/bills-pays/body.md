## What This Submodule Owns

- **Bills Ledger & Branded Previews:** Lists and filters receivable and payable bills across payee types (customers, vendors, couriers, suppliers, and cargo), with detailed line-item breakdowns, source links back to orders or shipments, and printable branded bill views.
- **Single & Multi-Bill Settlement:** Records one cash payment against one or many open bills in a single atomic transaction, tracking exact per-bill allocations (`bill_settlements`) and remaining due amounts.
- **Split-Tender & Courier Remittance:** Supports paying or collecting across multiple cashbook locations and currency pots, plus dedicated courier COD remittance and vendor refund desks.
- **Adjustments, Write-Offs & Reversals:** Issues credit or debit note adjustments, forgives uncollectible balances via write-offs, and reverses posted payments while restoring open bill dues and cashbook balances together.
