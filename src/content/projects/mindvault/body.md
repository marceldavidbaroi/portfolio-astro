## System Architecture & Domain Scope

MindVault is a full-stack personal finance and life-organization application split into two public repositories: a **NestJS 11 + PostgreSQL** REST API (`89` endpoints across `11` modules) and a **Next.js 15 + React 19** App Router web client (`32` routes, `92` components, and `11` Zustand stores).

Users can manage multiple currency-denominated accounts, record income/expense/transfer transactions, set savings goals, schedule recurring entries, and organize records with hierarchical tag groups that support soft deletion and recycle-bin restoration.

```mermaid
flowchart LR
    UI["<b>Next.js 15 Client</b><br/>32 Routes &middot; 92 Components"] --> Stores["<b>11 Zustand Stores</b><br/>Domain State &amp; Toast Bridge"]
    Stores --> API["<b>NestJS 11 REST API</b><br/>89 Endpoints &middot; JWT &amp; RBAC"]
    API --> Ledger["<b>Precision Ledger</b><br/>Decimal Math &amp; Audit Trail"]
    API --> Summaries["<b>Summary Pipeline</b><br/>6 Pre-Aggregated Rollup Tables"]
    Ledger --> DB["<b>PostgreSQL + TypeORM</b><br/>24 Relational Entities"]
    Summaries --> DB
```

## Core Engineering Innovations

- **Arbitrary-Precision Financial Ledger:** Instead of relying on native IEEE 754 floating-point math, MindVault stores monetary values as string-backed decimals and processes every mutation through arbitrary-precision arithmetic with explicit non-negative balance checks and an immutable ledger trail.
- **Incremental Multi-Interval Summary Pipeline:** Transaction mutations update six dedicated summary entities—daily, weekly, monthly, yearly, daily-category, and monthly-category—so dashboard analytics and Recharts/Chart.js visualizations query pre-computed totals rather than running expensive `GROUP BY` scans.
- **Contextual Per-Account RBAC:** Authorization is scoped per financial account (`Owner`, `Admin`, `Editor`, `Viewer`). A user can own a personal checking account while holding read-only `Viewer` access on a shared household account, enforced at both the API guard layer and the frontend account switcher.
- **Centralized Frontend State & Toast Pipeline:** Splitting client state across 11 domain Zustand stores limits unnecessary re-renders, while a root-level API response listener turns structured service responses into uniform toast notifications without per-component boilerplate.

## Database Design & Concurrency

The backend models **24 PostgreSQL entities** via TypeORM across four core domains:

1. **Identity & Sessions:** Users, active session tracking, passkey verification records, and password-reset logs.
2. **Accounts & Access:** Multi-currency accounts, account types, currencies, immutable account ledger entries, and per-account user role assignments.
3. **Transactions & Analytics:** Transactions, recurring schedules, categories, savings goals, and six pre-aggregated summary tables.
4. **Tagging & Recovery:** Hierarchical tag groups and tags supporting soft delete and recycle-bin restoration.

Six CLI seeder commands bootstrap default roles, categories, currencies, account types, and tags for reproducible local and Docker Compose environments.

## Lessons Learned & Architectural Retrospective

- **Pre-aggregation vs. query-time grouping:** Maintaining six summary tables keeps analytics reads fast, at the cost of extra write-path orchestration whenever a transaction is edited or deleted—a trade-off worth documenting with integration tests around every mutation path.
- **Server-side cookie gating in Next.js App Router:** Moving auth checks from client effects into the protected server layout eliminated unauthenticated UI flash, though it required keeping cookie state synchronized between the NestJS API and Next.js server rendering.
- **Scope discipline:** Building core finance, RBAC, and tagging cleanly first—backed by 81 automated backend test cases—made the codebase maintainable without over-extending into half-finished modules.
