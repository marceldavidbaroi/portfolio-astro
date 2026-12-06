## What This Submodule Owns

- **URL-Sourced Pre-Order Lines:** Captures custom pre-order items by supplier website URL, item type, size, color, product/package weights, web price, delivery, and auxiliary charges without requiring a pre-existing master SKU.
- **Tiered Cargo & Dual Profit Margins:** Applies file-level FX conversion, two-tier cargo rates, admin profit rates, and per-item customer profit rates or offer price overrides.
- **Four-Role Access & Viewer Sharing:** Provides separate operational views for Admins, Staff, and Viewers (with per-file viewer access management), plus customer-group-scoped storefront costing pages.
- **Customer Offer Previews:** Renders clean, print-ready customer offer previews on the storefront while hiding internal sourcing cost structures.

## Item Cost Calculation Formula

1. **Total Weight (g):** `product weight + package weight`.
2. **Auxiliary Charge (£):** Based on `web price + delivery`: **£0** up to £10, **£2** from £10.01 to £100, and **£2 + ⌈(base − 100) / 50⌉** above £100, plus a **£3** surcharge for **watch** or **perfume** items.
3. **Item Price (£):** `web price + delivery + auxiliary charge`.
4. **Cargo Rate (£/kg):** Uses a manual override if enabled; otherwise selects the file's higher cargo tier when Item Price > £10 or the base tier when ≤ £10.
5. **Landed Cost (£ → ৳):** `Cost (£) = Item Price + (Total Weight / 1,000) × Cargo Rate`, then `Cost (৳) = Cost (£) × FX rate`, rounded **up** to the nearest **5 BDT** (`0` or `5`).
6. **Offer & Buyer Sell Price (৳):** Applies the admin profit percentage to `Cost (৳)` (rounded up to the nearest `0` or `5`, unless manually overridden), then applies the customer profit percentage to get the buyer's final sell price (also rounded up to `0` or `5`).
