## System Architecture & Domain Scope

The **Tenants** module (`web/src/modules/tenant/`) is the organizational root of TradeFlow BD's **Access Kernel**. Every company runs as an isolated tenant owning its own financial books, inventory, preferences, and login portals across five scopes:

| Scope | URL Pattern | Primary Role | Responsibility |
| :--- | :--- | :--- | :--- |
| `platform` | `/platform/tenants` | Platform Superadmin | Provisions tenants, maps `public_domain`, and toggles module packs (`tenant_modules`). |
| `app` | `/:slug/app/*` | Company Admin & Staff | Operates ERP desks, configures tenant preferences, and manages lifecycle resets. |
| `shop` | `/:slug/shop/*` or custom domain | B2B Buyer / Reseller | Resolves storefront context via slug or `public_domain`. |
| `investor` | `/:slug/investor/*` | Capital Partner | Read-only capital and profit portal scoped to the tenant. |
| `proxy` | `/:slug/proxy/*` | Proxy Customer / Supplier | Isolated proxy purchase and supplier placement queues. |

The frontend follows a strict **Page → Store → Service → Repository** boundary:
- **Pages & Components:** `AdminTenantPage.vue`, `TenantPage.vue`, `TenantPreferenceForm.vue`, `TenantDangerZoneCard.vue`, and `TenantPurgeModal.vue`.
- **Stores:** `tenantStore.ts` (workspace list & active tenant state), `tenantModuleStore.ts` (enabled module/submodule flags), and `tenantPreferenceStore.ts` (typed JSONB preferences).
- **Services & Repositories:** `tenantService.ts` wraps `tenantRepository.ts` in uniform `TenantServiceResult<T>` responses, delegating all state-changing operations to Supabase PL/pgSQL RPCs.

---

## Core Engineering Implementations

### 1. Unified Slug & Custom-Domain Entry Resolution

Instead of duplicating route trees for white-label storefronts versus shared platform URLs, `tenantRouteContext.ts` and `useTenantEntryContext.ts` extract either the path slug (`getTenantSlugFromPath`) or the browser hostname and call `resolve_tenant_for_entry(p_slug, p_hostname)`:

- Local development hostnames (`localhost`, `127.0.0.1`, `0.0.0.0`) fall back to path-slug resolution.
- Production custom domains resolve directly via `public_domain` on the `tenants` table.
- Inactive tenants (`is_active = false`) are rejected before the application shell mounts.

### 2. Two-Tier Module & Submodule Entitlements

Different companies run different business models on the same codebase (e.g., **BW Core** wholesale, **Pre-Order Costing**, **Koba** K-beauty retail, or **Thrift** POS). Rather than shipping separate builds:

- `tenant_modules` controls top-level business packs per `tenant_id`.
- `tenant_module_submodules` enables granular sub-capabilities under a `parent_module_key`.
- Both the UI navigation (`effectiveGrants`) and server-side RPCs check module entitlement before allowing access.

### 3. Declarative Tenant Preferences

Company-wide defaults (such as `base_currency_code` and JSONB `preference` keys like `thrift.default_purchase_currency` and `thrift.default_cost_currency`) are defined declaratively in `TENANT_PREFERENCE_FIELDS` and rendered dynamically via `TenantPreferenceFieldRenderer.vue`, avoiding repetitive form boilerplate as new module preferences are added.

### 4. Previewed, Slug-Confirmed Operational Data Purge

To let operators reset sandboxed or pre-launch tenants without manual SQL scripts, `useTenantPurge.ts` implements a two-step **Danger Zone** workflow:

1. **Pre-flight Preview:** `previewPurgeData` queries exact row counts across `shipments`, `stocks`, `invoices`, `orders`, `carts`, `ledgers`, and `wallets_to_reset`.
2. **Slug-Guarded Execution:** `purgeOperationalData` requires an exact `confirmationSlug` match before executing the atomic wipe and invalidating all TanStack Vue Query caches—preserving the tenant record, module flags, and user memberships.
