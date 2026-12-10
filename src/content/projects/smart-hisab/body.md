## System Architecture & Domain Scope

Smart Hisab is a multi-tenant **Canteen POS & Accounting Platform** built around how campus and factory canteens actually operate—for example, a campus canteen recording 184 daily breakfast, lunch, and dinner punches against member credit (**Baki**) accounts, paying **Bazar** suppliers, and reconciling the cash drawer at shift close.

Between **July and November 2026**, the product evolved through three deliberate client iterations—from an early mobile/Expo setup, to a **Flutter + Supabase** Android POS with a 6-domain declarative PostgreSQL backend, to a consolidated **Next.js 16** web terminal, management hub, and SaaS admin console.

```mermaid
flowchart LR
  POS["<b>Counter POS & Meal Grid</b><br/>Fast Orders & Batch Punches"] -->|"Atomic Ledger Debits"| AR["<b>Customers & Baki AR</b><br/>Member Wallets & Statements"]
  Shifts["<b>Business Days & Shifts</b><br/>Drawer Open & Close"] -->|"Expected vs. Actual Cash"| Cashbook["<b>Cashbook & Wallets</b><br/>Cash, Digital & Void Audit"]
  AR -->|"Baki Collections"| Cashbook
  Vendors["<b>Vendors & Bazar AP</b><br/>Supplier Credit & Bills"] -->|"Debt Settlements"| Cashbook
  Staff["<b>Staff & Payroll</b><br/>4-Digit PIN & Advances"] -->|"Salary Payouts"| Cashbook
```

## The Product Journey (Jul – Nov 2026)

1. **July 2026 — Early Prototype & Expo Mobile Setup:** Bootstrapped the initial canteen concept with device-pairing, internationalization, and customer flows, then set up an **Expo / React Native** workspace with NativeWind and Zustand to test native mobile counter interactions.
2. **August 2026 — Flutter Android POS & 6-Domain Supabase Backend:** Pivoted to **Flutter (Dart) with Riverpod and Hive** for Android POS ergonomics—shipping `v1`, merging `v2`, and refactoring into a **6-domain modular architecture** backed by declarative PostgreSQL schemas, row-level security, and atomic stored procedures across Auth & Tenancy, Business Days & Shifts, Customers & Meal AR, Cashbook & Wallets, Vendors & AP, and Staff Payroll.
3. **September – November 2026 — Next.js 16 Web Terminal & SaaS Admin Consolidation:** Consolidated the frontend into a **Next.js 16 + React 19 + Tailwind CSS 4** workspace to support both arm's-length counter POS speed and wide-screen back-office accounting, vendor ledgers, and multi-tenant SaaS administration.

## What Is Built Today

- **Counter POS Terminal:** Interactive manager POS supporting categorized menus (Meals, Curry, Snacks, Drinks), cart & quantity controls, customer lookup with Baki credit billing, ticket queues, cash/digital payment modes, receipt previews, and quick-switch operational tabs.
- **Owner Dashboard & 6-Tab Management Hub:** Central launchpad and tabbed workspace for 1-click daily meal-attendance batch debiting, meal pricing tiers, staff shift clock-ins and 4-digit POS PINs, salary/advance payouts, Bazar cost tracking, vendor credit management, and shift configuration.
- **Directory, Detail & Reporting Views:** Dedicated customer and staff directories with per-customer Baki ledger views, per-staff payroll profiles, multi-terminal management, and canteen P&L/summary reports.
- **SaaS Super-Admin Console & Design System:** Platform-level admin login, metrics dashboard, user directory, subscription tracking, and tenant management views alongside a standalone UI design-system showcase and dark/light theme support.
- **6-Domain Declarative Database Blueprint (Archived in Git History):** Complete SQL definitions and domain blueprints covering multi-canteen isolation, invite codes, shift cash-drawer reconciliation, Baki payments, multi-wallet transfers, vendor settlements, and payroll.

## Core Engineering Innovations

- **6-Domain Declarative Accounting Model:** Partitioned canteen operations into Auth & Tenancy, Business Days & Shifts, Customers & Meal AR, Cashbook & Wallets, Vendors & AP, and Staff Payroll—each with isolated types, tables, stored procedures, and row-level security.
- **Single-Round-Trip Atomic Operations:** Designed PostgreSQL stored procedures so multi-step actions (such as recording a Baki collection, updating a customer wallet balance, and writing a cashbook entry) succeed or roll back together in one server call.
- **Arm's-Length POS Ergonomics:** Structured the counter terminal around high-contrast typography, one-click daily meal-attendance batch debiting, and 4-digit staff PIN switching for shared counter devices.

## Database Design & Concurrency

The Supabase/PostgreSQL layer (built during the Flutter phase and preserved in project history) enforces data integrity at the database boundary:

- **Tenant & Role Isolation:** Every table carries a canteen tenant boundary enforced by Row-Level Security policies for owners, managers, and counter staff.
- **Reconciliation & Guardrails:** Deactivating a customer checks for outstanding Baki debt first, and closing a business day computes expected drawer cash from opening float, collections, expenses, and payouts.

## Performance Benchmarks & Reliability

- **Current Prototype Boundary:** The active Next.js web workspace (~15.9k lines of TypeScript/React across POS, management, reporting, and SaaS admin routes) runs on local interactive state with Supabase Auth wired for login, while the declarative SQL schemas reside in the Flutter-era commit history.
- **No Production Telemetry:** Benchmarks are not claimed because the platform has not yet been deployed to live canteen production traffic.

## Lessons Learned & Architectural Retrospective

- **Pivot Discipline:** Moving from Expo to Flutter clarified mobile counter ergonomics, while rebuilding in Next.js showed that back-office reporting, vendor ledgers, and multi-terminal management are far faster to operate on a responsive web workspace.
- **Contract-First Schemas Pay Off:** Writing declarative SQL domain blueprints before wiring UI screens kept the accounting rules consistent across every frontend rewrite.
