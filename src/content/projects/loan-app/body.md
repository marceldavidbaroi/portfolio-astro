## System Architecture & Domain Scope

**LoanCollect** is a modular Android and mobile web field-collection suite built with Vue 3.5, Quasar 2, Pinia 3, and Capacitor 8. The host shell boots authentication, tenant-scoped API clients, and Android safe-area rules, then coordinates three domain modules and four collection-entry submodules.

```mermaid
flowchart LR
  HS["<b>Mobile Host Shell &amp; Auth</b><br/>Token guards · Safe-area · Store chunk"] --> TB["<b>Tenant &amp; Branch Context</b><br/>Org &amp; branch selection · Fail-safe reset"]
  TB --> CL["<b>Field Collections List</b><br/>Summary bar · Search · Status-gated cards"]
  CL -->|"Collect"| CE["<b>Collection Entry &amp; Settlement</b><br/>Branch &amp; payment-account workspace"]
  CE --> LN["<b>Loan Repayments</b><br/>Balance-capped prefill &amp; paired savings"]
  CE --> SV["<b>Savings Deposits</b><br/>Regular/Term &amp; withdrawal cap"]
  CE --> TX["<b>Transaction History &amp; Edits</b><br/>Edit window &amp; principal locks"]
  LN --> FS["<b>Final Settlement &amp; Member Search</b><br/>Clamped payoff &amp; borrower lookup"]
```

## Core Engineering Innovations

- **Modular Package Architecture with Dual Local/Registry Sync:** Split Tenant & Branch Context, Field Collections List, and Collection Entry & Settlement into standalone TypeScript packages (`1.0.5`, `1.0.17`, and `1.0.15` respectively) with a scripted local-vs-registry dependency switcher for fast iteration and clean production builds.
- **Production Pinia Deduplication & Android Safe-Area Boot:** Resolved production Capacitor store-hydration failures by deduplicating Pinia into a dedicated vendor chunk, and eliminated toolbar overlap on edge-to-edge Android WebViews by disabling status-bar overlay at startup.
- **Client-Enforced Financial Guardrails:** Mirrors lending invariants directly in the mobile UI—balance-capped installment prefills, paired regular savings on normalized dates, remaining-balance withdrawal caps, tenant edit-duration windows, and clamped rebate/advance/savings final-settlement math.

## Delivery Timeline (May 2026 — Sep 2026)

Across **23 commits** from initial repository creation to production hardening:

- **May 5–7, 2026 (Bootstrap & Capacitor Shell):** Initialized the Quasar 2 / Vue 3 / TypeScript host, integrated Capacitor 8 for Android, and wired the initial Tenant & Branch Context and layout shell.
- **May 8–15, 2026 (Auth, Stale-Session & Pinia Packaging):** Hardened post-login routing (`Login -> Settings -> Collections`), added token-validated route guards to clear stale persisted sessions, isolated auth packaging, and fixed Capacitor Pinia chunking.
- **May 21 – Jun 9, 2026 (Collections, Entry & Android Safe-Area):** Iterated Field Collections List and Collection Entry & Settlement across multiple package releases, refactored host pages for deep-linked branch/member context, and resolved Android status-bar safe-area overlap.
- **Jul 9 – Sep 8, 2026 (Search Polish, Loading States & Release Config):** Refined borrower search behavior, skeleton loading states, package bundling scripts, and environment configuration.
