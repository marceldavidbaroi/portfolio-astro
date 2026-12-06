## What This Submodule Owns

- **Company Setup (`/platform/tenants`):** Creates and activates companies with a unique `slug`, optional custom `public_domain`, and `base_currency_code`.
- **Smart Link & Domain Routing (`resolve_tenant_for_entry`):** Detects which company a visitor is opening—whether they visit a shared link (`/:slug/shop`) or a company's own custom domain—and blocks inactive companies before the screen loads.
- **Feature Switches (`tenant_modules` & `tenant_module_submodules`):** Turns whole business packs (like Wholesale, Koba, or Thrift) and sub-features on or off per company so nobody sees tools they don't use.
- **Company Defaults (`TENANT_PREFERENCE_FIELDS`):** Stores per-company settings (such as default purchase and cost currencies) in a flexible JSONB `preference` field.
- **Safe Test-Data Reset (`useTenantPurge`):** Previews exact counts of shipments, stock, invoices, and orders, then requires typing the company slug before wiping operational data—keeping user accounts and settings intact.
