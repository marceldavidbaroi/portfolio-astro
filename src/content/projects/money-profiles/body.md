## What This Submodule Owns

- **Unified Party-to-Money Spine:** Maps internal and external counterparties onto one `profiles` identity keyed by `(tenant_id, profile_type, subject_id)` so bills, payments, and cashbooks share a single reference model.
- **Role-Based Cashbook Eligibility:** Automatically provisions a cashbook, default `main` location, and BDT currency bundle for cashbook-enabled roles while blocking wallet creation for bills-only counterparties.
- **One-Sided Payment Routing:** When a payment involves a non-cashbook profile (such as paying a vendor or cargo AP bill), ledger lines debit or credit only the cashbook-enabled side without creating phantom balances.

## People Roles & Cashbook Matrix

| People / Party Role | Profile Type | Money Profile | Gets a Cashbook | Money Handling |
| :--- | :--- | :---: | :---: | :--- |
| **Company (Tenant Self)** | `tenant` | Yes | Yes | Company tills, bank locations, FX pots, AR pay-ins, and AP payouts |
| **B2B Customers & Dropshippers** | `customer` | Yes | Yes | Customer wallet, AR invoices, deposits, and read-only shop balance view |
| **Curia / Last-Mile Couriers** | `courier` | Yes | Yes | Held COD collections, fee deductions, and remittance settlements |
| **Capital Investors** | `investor` | Yes | Yes | Capital ledger, deposits/withdrawals, and shipment profit allocations |
| **Proxy Purchase Parties** | `pp_customer`, `pp_supplier` | Yes | Yes | Proxy-purchase party cashbooks and order settlements |
| **Vendors (Upstream Suppliers)** | `vendor` | Yes | No | Bills & pays only (material AP); payouts debit the company cashbook |
| **Cargo Companies (Freight)** | `cargo` | Yes | No | Bills & pays only (freight/duty AP); payouts debit the company cashbook |
| **Company / Staff / PP Cargo** | `company`, `staff`, `pp_cargo` | Yes | No | Non-cashbook party types |
| **End Customers (Recipients)** | *(delivery-only)* | No | No | Saved parcel delivery contact/address only; dropship money stays on the B2B customer profile |
| **Tenant Members (Staff Logins)** | *(RBAC membership)* | No | No | Workspace access and role permissions (investor logins link to an investor profile) |

```mermaid
flowchart TD
    PPL["<b>People Role</b><br/>Tenant, customer, vendor, etc."] -->|"Shared profiles spine"| PRF["<b>Money Profile</b><br/>Keyed by tenant, type &amp; subject"]
    PRF -->|"cashbook_enabled = true"| CB["<b>Auto-Provisioned Cashbook</b><br/>Main location &amp; BDT bundle"]
    PRF -->|"cashbook_enabled = false"| AP["<b>Bills-Only AP Profile</b><br/>One-sided payouts from company till"]
    PPL -->|"End customer or RBAC login"| NO["<b>No Money Profile</b><br/>Delivery contact or workspace access"]
```
