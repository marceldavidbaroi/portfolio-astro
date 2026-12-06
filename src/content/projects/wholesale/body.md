## What This Submodule Owns

- **Negotiable vs. Non-Negotiable Wholesale Shops:**
  - **Negotiable shops:** Buyers submit item quantities, staff send a first offer, buyers can counter-offer, and staff issue a final offer before confirmation (`submitted → priced → countered → final offered → confirmed`), with purchase rates and first-offer prices locked once negotiation begins.
  - **Non-negotiable shops:** Skip counter-offer and final-offer rounds entirely—either moving straight from pricing to confirmation (`submitted → priced → confirmed`) or checking out registered trade accounts at fixed/direct-cost prices directly onto wholesale invoices. Every order snapshots its shop's negotiable setting at creation so active orders stay consistent if shop rules change later.
- **Take, Condition & Walk-In Modes:** Separates credit sales (**take**), consignment/approval dispatches (**condition**), and counter sales (**walk-in**) so unpaid condition stock is never misreported as firm revenue.
- **Direct Compose & Catalog-Order Billing:** Lets staff compose multi-line bills from parent warehouse lots and fee lines, or convert storefront catalog orders into draft bills with per-item coverage tracking.
- **Atomic Issue, FIFO Deduction & Returns:** Issuing a bill allocates the next invoice number, locks line items, and deducts parent warehouse stock in FIFO order; post-issue adjustments calculate line-level return credits, ancillary charges, and overpayment refunds before posting audited returns or credit/debit notes.
