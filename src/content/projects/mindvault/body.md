## System Architecture & Domain Scope

MindVault is a full-stack multi-user personal finance and life-organization platform split across two public repositories: a **NestJS 11 + PostgreSQL** REST API (`89` endpoints across `11` modules) and a **Next.js 15 + React 19** App Router client (`32` routes, `92` components, and `11` Zustand stores).

Beyond basic expense tracking, the application supports multi-currency accounts, single and bulk transaction entry, recurring transaction schedules, savings goals with fixed-decimal targets, an interactive transaction explorer, multi-interval financial statements and trend reports, per-account collaborator roles, and hierarchical tag groups with soft-delete recycle-bin recovery.

```mermaid
flowchart LR
    UI["<b>Next.js 15 Client</b><br/>32 Routes &middot; 92 Components"] --> Stores["<b>11 Zustand Stores</b><br/>Domain State &amp; Toast Bridge"]
    Stores --> API["<b>NestJS 11 REST API</b><br/>89 Endpoints &middot; JWT &amp; RBAC"]
    API --> Txn["<b>ACID Transaction Engine</b><br/>Idempotency &middot; Bulk &amp; Recurring"]
    Txn --> Ledger["<b>Precision Ledger</b><br/>Decimal Math &amp; Audit Trail"]
    Txn --> Summaries["<b>Summary Worker</b><br/>6 Pre-Aggregated Rollup Tables"]
    Ledger --> DB["<b>PostgreSQL + TypeORM</b><br/>24 Relational Entities"]
    Summaries --> DB
```

## Core Engineering Innovations

- **ACID Transaction Pipeline with Idempotency & Precision Math:** Every transaction creation, update, or bulk import runs inside a PostgreSQL database transaction (`DataSource` unit of work) that verifies per-account permissions, checks external reference IDs to prevent duplicate submissions, updates account balances using arbitrary-precision decimal addition/subtraction with non-negative guards, writes an immutable ledger audit entry, and triggers summary rollups atomically.
- **Incremental Multi-Interval Summary Engine:** Instead of running expensive `GROUP BY` aggregations over growing transaction histories on every dashboard load, a dedicated summary worker updates six pre-aggregated rollup tables—**daily**, **weekly**, **monthly**, **yearly**, **daily-category**, and **monthly-category**—on every transaction mutation. The frontend consumes these directly across dedicated daily, weekly, monthly, yearly, category, custom-range, statement, and trend report pages.
- **Multi-Factor Auth, Passkey Recovery & Session Auditing:** Authentication combines JWT bearer tokens and HTTP-only cookies with passkey verification, user-defined security questions (supporting multi-question forgot-password recovery), active session tracking, password-reset audit logs, and separated frontend/backend user preference storage.
- **Contextual Per-Account RBAC & System Roles:** Global authentication is decoupled from per-account authorization (`Owner`, `Admin`, `Editor`, `Viewer`). A user can own a personal checking account while holding read-only `Viewer` access on a shared household account, with permissions enforced on the backend and reflected in the frontend account workspace.
- **Hierarchical Tag Engine with Recycle-Bin Recovery:** Tags and tag groups use isolated repositories, validators, and transformers supporting soft deletion, filtered querying of deleted items, and a dedicated frontend Recycle Bin workflow to inspect and restore archived tags without breaking historical transaction links.

## Database Design & Concurrency

The backend models **24 PostgreSQL entities** via TypeORM across four core domains:

1. **Identity, Recovery & Preferences:** Users, active session records, security questions, password-reset logs, and user preference profiles.
2. **Accounts, Currencies & Access:** Multi-currency accounts, seeded account types, ISO currency definitions, immutable account ledger entries, and per-account user role assignments alongside system-wide roles.
3. **Transactions, Schedules & Analytics:** Transactions (supporting single, bulk, and recurring schedules), categories, savings goals (validated to two decimal places), and six pre-aggregated summary tables.
4. **Tagging & Soft-Delete Recovery:** Tag groups and tags with soft-delete metadata and six CLI seeder commands to bootstrap default roles, categories, currencies, account types, and tags.

## Frontend Architecture & UX Patterns

- **Server-Gated Protected Routes:** The protected app layout validates authentication cookies on the server before hydration, preventing unauthenticated UI flicker across all 26 authenticated routes (dashboard, accounts, transaction explorer, 8 report/summary views, savings goals, tags, recycle bin, and profile/settings).
- **11 Domain Zustand Stores & Unified Dialogs:** State is partitioned by domain (auth, user, accounts, transactions, summaries, categories, currencies, savings goals, roles, tags, and notifications), while unified create/edit form dialogs reuse a single React Hook Form + Zod schema per entity.
- **Centralized API Toast Bridge:** All 10 typed API service modules dispatch structured results into a notification store consumed by a single root toast listener, standardizing success and error feedback without per-component toast boilerplate.

## Lessons Learned & Architectural Retrospective

- **Write-path complexity vs. read speed:** Updating six summary tables inside the transaction mutation path keeps dashboard and trend queries fast, but increases write-path coupling—making unit and integration tests around create, edit, bulk, and delete flows essential (`81` automated test cases across `9` backend spec files).
- **Cookie synchronization across decoupled stacks:** Running Next.js 15 App Router server layouts against a separate NestJS 11 API required careful HTTP-only cookie alignment between client-side API services and server-side route guards.
- **Scoping for depth over breadth:** Finishing the core financial ledger, multi-account RBAC, analytics pipeline, and tag recycle bin end-to-end produced a much stronger system than spreading effort across half-built non-finance modules.
