## Four Roles & Responsibilities

- **Dropshipper (Reseller):** Browses the dropship storefront, sets customer-facing sell prices above the shop's minimum price floor (or requests a resell discount for staff approval), enters the end customer's delivery address and COD amount, and tracks order status and net profit balance for payout.
- **Supplier (Tenant Staff):** Calls the end customer to verify the order before picking, picks parent warehouse stock (plus optional stock or customer-provided gifts), issues the packing slip and B2B wholesale bill at dispatch, records courier remittances, adjusts fee deltas via credit/debit notes, and pays out dropshipper profits.
- **End Customer (Recipient):** Confirms the order on the verification call, receives the parcel, and pays the Cash-on-Delivery (COD) amount to the courier. Recorded solely as the delivery recipient and COD face—never as a B2B debtor.
- **Courier:** Collects the parcel from the supplier's pickup location, delivers it to the end customer, collects the COD cash, deducts delivery and COD fees, and remits the net amount to the supplier's bank for settlement.

## Settlement Flow Example

- On an order with a **1,500** wholesale bill, **2,200** end-customer COD, and **80** courier fee, the courier remits **2,120** net to the supplier's bank. Recording that remittance clears the courier balance, settles the **1,500** dropshipper wholesale bill, and credits the remaining **620** profit to the dropshipper's cashbook for payout.

## Fulfillment & Remittance Flow

```mermaid
flowchart TD
  Order["<b>Dropshipper Places Order</b><br/>Sets COD sell price ≥ floor & delivery address"]
  Gate{"<b>Verification Gate</b><br/>Phone verified + discount approved?"}
  Hold["<b>Hold Before Picking</b><br/>Unverified orders never leave shelf"]
  Pick["<b>Pick & Dispatch</b><br/>FIFO parent stock + packing slip + B2B bill"]
  COD["<b>Courier Delivers & Collects</b><br/>Collects 2,200 COD; deducts 80 fee"]
  Remit["<b>Net Bank Remittance (2,120)</b><br/>Clears courier balance on supplier books"]
  SplitB2B["<b>Settle B2B Bill (1,500)</b><br/>Closes dropshipper's wholesale invoice"]
  SplitProfit["<b>Credit Cashbook (620)</b><br/>Remaining profit ready for payout"]

  Order --> Gate
  Gate -->|No| Hold
  Gate -->|Yes| Pick
  Pick --> COD
  COD --> Remit
  Remit --> SplitB2B
  Remit --> SplitProfit
```
