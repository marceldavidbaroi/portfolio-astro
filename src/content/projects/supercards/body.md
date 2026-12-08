## System Architecture & Domain Scope

Supercards' defining architectural feature is its **dual-mode packaging system**, conceived by the company's CEO and hardened into daily production with **me and three other core developers** serving as the primary testers, early adopters, and workflow improvers. Its goal is straightforward: **eliminate Merge Request (MR) hell, maximize cross-product reusability, and let multiple developers build and ship features independently at high speed.**

Instead of crowding every team into one monolithic repository where MRs block each other, **120 independent frontend packages** and **60 independent Laravel backend packages** live in their own repositories and publish to a private registry. Teams check out only the packages they are actively changing into **Workspace Mode**, while untouched dependencies stay pinned in **Registry Mode**.

```mermaid
flowchart LR
  HS["<b>Host Shell & Packaging CLI</b><br/>Checkout, publish, menus & UI shims"] --> WS["<b>Workspace Mode (Parallel Dev)</b><br/>Isolated feature branches & live HMR"]
  HS --> RG["<b>Registry Mode (Fast Shipping)</b><br/>Pinned semver NPM & Composer builds"]
  WS --> DOM["<b>180 Reusable Packages</b><br/>Service Desk · Tasks · PennyPerfect"]
  RG --> DOM
```

---

## Core Engineering Innovations

### 1. Eliminating MR Hell with Dual-Mode Packaging & Dev-Server Hardening
Splitting a SaaS platform into 180 repositories removes cross-team MR bottlenecks, but only if local development stays effortless. Alongside the CEO's core packaging engine, my **590 root-repository commits** (the highest in the root repo) focused on testing, hardening, and evolving the daily developer workflow:
- **Zero-Blocking Parallel Delivery:** Engineers check out any domain package—such as **Service Desk**, **Tasks & Cards**, or **PennyPerfect Transactions**—develop on isolated branches, publish independent semver releases, and pin them in the host shell without waiting on unrelated teams' MRs.
- **Dev-Wiring & Override Fixes:** Stress-tested the package checkout/finish lifecycle across dozens of feature branches, reverted stale local build overrides so registry packages resolve cleanly by default, removed unused stylesheet alias maps, and resolved workspace lockfile conflicts.
- **macOS Watcher Protection & Unified UI Shims:** Selective source aliasing keeps active packages on instant hot reload while watch-ignoring prebuilt dependencies, paired with framework runtime shims so dialogs and notifications share a single UI instance across both modes.

### 2. End-to-End Service Desk & Cross-Environment Support Routing
Architected and delivered the **Service Desk** suite across four repositories—covering the agent inbox, guided stream setup wizard, scheduled IMAP email sync, SLA tracking, public intake forms, and an embeddable support widget. External or sister environments can file tickets with host diagnostics snapshots through a server-to-server proxy directly into the central agent queue.

### 3. Synchronized Tasks, Cards & Accounting Workflows
- **Tasks & Cards:** Built floating and split-pane card detail windows synchronized with parent list views, tag-filtered hierarchical tree hydration, and domain-free reusable task and ticket list composites.
- **PennyPerfect Accounting:** Delivered net and gross tax pricing modes, journal entry and attachment workflows, and tenant-switch guards that clear stale errors and refetch ledger data automatically.

---

## Database Design & Concurrency

- **Hybrid Relational & Document Storage:** Core identity, role-based permissions, and double-entry accounting ledgers run on **MySQL**, while flexible card hierarchies, custom fields, and saved view configurations leverage **MongoDB**.
- **Engineered Tenant & RBAC Guardrails:** Blocked tenant members are excluded at the backend permission and API layer so they never surface in user pickers or ticket assignments.
- **Automated Regression Suite:** Authored and updated **35+ Laravel feature and unit test suites** covering Service Desk intake, IMAP mailbox sync, SLA policies, cross-environment proxying, Core Cards subtree hydration, and tenant RBAC boundaries.

---

## Performance Benchmarks & Reliability

- **Crash-Free Local Builds:** Splitting watch-ignored prebuilt packages from selective source-aliased packages eliminated macOS open-file watcher crashes across the 120-package workspace.
- **Shared UI Kit Rollout:** Introduced a dedicated UI Kit package with standardized folder and navigation tabs plus unified modal footer patterns, eliminating duplicate chrome across Service Desk, widgets, and the host shell.
- **Mobile Companion Readiness:** Configured Capacitor Android builds to support local-backend testing and resolved dynamic navigation issues for mobile QA.

---

## Lessons Learned & Architectural Retrospective

- **What worked well:** Separating workspace orchestration from domain packages allowed flagship systems like Service Desk to evolve rapidly without destabilizing unrelated modules, while shared UI and tagging primitives kept cross-module UX consistent.
- **Trade-offs & open gaps:** Multi-package releases require disciplined version pinning between frontend, backend, and host repositories, and older legacy-extracted modules still carry varying test coverage compared to newly built domains.
