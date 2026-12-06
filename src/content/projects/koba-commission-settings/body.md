## What This Submodule Owns

- **Core Operational Charges:** Configures percentage-based Cash-on-Delivery (`cod_charge_pct`) and flat BDT deductions for payment gateway (`gateway_charge_flat`), packing (`packing_charge_flat`), and invoicing (`invoice_charge_flat`).
- **Extra Profit Share Rules:** Sets the percentage split between the reseller/user and the company (`extra_profit_user_pct` / `extra_profit_company_pct`) applied when items are sold above base catalog price.
- **District Delivery Rate Map:** Manages a dynamic JSON map of district/location names to BDT delivery charges (`delivery_rates`), preserving a protected `default` fallback rate for any unmapped location.
- **Tenant-Scoped Fallback & Persistence:** Loads and updates the tenant's unique settings row with automatic local defaults (`1%` COD, `৳20` gateway, `৳37` packing, `৳1` invoice, `90/10` profit split, `৳110` default / `৳100` Dhaka delivery) when a tenant has not yet saved custom settings.
