## What This Submodule Owns

- **Negotiable vs. Non-Negotiable Wholesale Shops:**
  - **Negotiable shops:** Buyers submit item quantities, staff send a first offer, buyers can counter-offer, and staff issue a final offer before confirmation (`submitted → priced → countered → final offered → confirmed`), with purchase rates and first-offer prices locked once negotiation begins.
  - **Non-negotiable shops:** Skip counter-offer and final-offer rounds entirely—either moving straight from pricing to confirmation (`submitted → priced → confirmed`) or checking out registered trade accounts at fixed/direct-cost prices directly onto wholesale invoices. Every order snapshots its shop's negotiable setting at creation so active orders stay consistent if shop rules change later.
- **Take, Condition & Walk-In Modes:** Separates credit sales (**take**), consignment/approval dispatches (**condition**), and counter sales (**walk-in**) so unpaid condition stock is never misreported as firm revenue.
- **Direct Compose & Catalog-Order Billing:** Lets staff compose multi-line bills from parent warehouse lots and fee lines, or convert storefront catalog orders into draft bills with per-item coverage tracking.
- **Atomic Issue, FIFO Deduction & Returns:** Issuing a bill allocates the next invoice number, locks line items, and deducts parent warehouse stock in FIFO order; post-issue adjustments calculate line-level return credits, ancillary charges, and overpayment refunds before posting audited returns or credit/debit notes.

## Order & Billing Flow

```mermaid
flowchart TD
  Start["<b>Wholesale Order / Desk</b><br/>Pick customer & shop mode"]
  Neg{"<b>Negotiable Shop?</b><br/>Flag locked at creation"}
  NegLoop["<b>5-Step Quote Loop</b><br/>Submitted → First Offer → Counter → Final → Confirmed"]
  Fixed["<b>Direct Confirmation</b><br/>Fixed price or single offer → Confirmed"]
  Mode{"<b>Billing Mode</b><br/>Select credit, consignment, or counter"}
  Take["<b>Take / Walk-In Bill</b><br/>Counts as sale; FIFO stock deduction"]
  Cond["<b>Condition Bill</b><br/>Consignment out; unpaid ≠ firm sale"]
  Settle["<b>Collect & Adjust</b><br/>Overpayment → cashbook; returns → credit/debit note"]

  Start --> Neg
  Neg -->|Yes| NegLoop
  Neg -->|No| Fixed
  NegLoop --> Mode
  Fixed --> Mode
  Mode -->|"Take / Walk-In"| Take
  Mode -->|"Condition"| Cond
  Take --> Settle
  Cond --> Settle
```
