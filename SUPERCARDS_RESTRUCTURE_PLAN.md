# Supercards Portfolio Restructure & Deepening Plan

**Goal:** Upgrade the Supercards portfolio entries in `src/content/projects/supercards*` and `src/content/catalog.json` so that high-contribution modules (especially **Service Desk**, **Tasks & Cards**, and **PennyPerfect**) are properly represented with **submodules**, **narrative depth** (`narrative.json`, `body.md`, `keyDecisions`, `benefitMatrix`), and an accurate **parent Suite** overview—matching the tiers in [project-standards.md](.agents/rules/project-standards.md).

**Source of Truth:**
- Supercards repo: `/Users/david/Desktop/Projects/supercards` (`590` root commits by `marceldavidbaroi`, `120` `@itc/*` frontend packages, `60` `itc/*` backend packages)
- Contribution inventory: [docs/supercards-modules.md](docs/supercards-modules.md)
- Case study standards: [.agents/rules/project-standards.md](.agents/rules/project-standards.md)
- Master CV sync rules: [.agents/rules/master-cv-sync.md](.agents/rules/master-cv-sync.md)

---

## Current Gaps
1. **Flat Hierarchy:** All 89 `supercards-*` entries in `src/content/catalog.json` are flat leaves (`children: []`), treating 355+-commit flagship systems identically to 1-commit tweaks.
2. **Missing Narrative & Diagrams:** Zero `narrative.json`, `body.md`, `architecture.json`, or `vpc.json` files exist across all 90 `supercards*` folders.
3. **Placeholder Parent Suite:** `src/content/projects/supercards/project.json` still contains placeholder copy (*"specific module case studies to be added"*) and omits your 590 root-repo commits.
4. **Catalog Duplication:** `supercards-pennyperfect-general-ledger` and `supercards-pennyperfect-generalledger` are both listed in `catalog.json`.

---

## Phase 1 — Parent Suite (`supercards`) & Catalog Cleanup
**Tier:** Suite (`project.json`, `narrative.json`, `architecture.json`, `vpc.json`, `body.md`)

- [ ] **1.1 Upgrade `src/content/projects/supercards/project.json`**
  - Replace placeholder `contribution`, `improvements`, and `myImpact` with verified platform-level ownership:
    - `590` root-repo commits (workspace/registry `.modules` orchestration, Vite/Quasar dev shims solving macOS `EMFILE`, Capacitor Android local-backend workflow, and 35+ backend test files).
    - End-to-end ownership of flagship domains (Service Desk, Tasks/Core Cards, PennyPerfect Transactions, Shared UI Kit).
- [ ] **1.2 Add `narrative.json`, `architecture.json`, `vpc.json`, and `body.md` to `src/content/projects/supercards/`**
  - Follow the canonical `body.md` headings from `project-standards.md` and include 1 Mermaid diagram showing the Host Shell ↔ `@itc/*` Frontend Packages ↔ `itc/*` Laravel Packages architecture (plain-English showcase copy, zero raw file/symbol names).
- [ ] **1.3 Deduplicate `src/content/catalog.json`**
  - Remove the duplicate `supercards-pennyperfect-generalledger` entry (merge any unique details into `supercards-pennyperfect-general-ledger` or the consolidated Ledger submodule).

---

## Phase 2 — Service Desk (`supercards-service-desk`) + 4 Submodules
**Tier:** Module with Submodules (`project.json`, lean `narrative.json`, `body.md` with submodule handoff Mermaid flowchart)  
**Contribution:** Creator & Primary Author across 4 repos (`@itc/service-desk` 226/247 on disk [233/258 in inventory], `@itc/service-desk-widget` 51/61 on disk [54/64], `itc/service-desk` 122/137, plus 22+ backend feature test suites).

- [ ] **2.1 Upgrade `src/content/projects/supercards-service-desk/`**
  - Add lean `narrative.json` (`problem`, 2–3 cross-submodule `keyDecisions`).
  - Add `body.md` with a 1-diagram Mermaid flowchart illustrating **Intake (Widget / Public Form / IMAP) → BFF Routing & RBAC → Agent Inbox & SLA → Outbound Reply / Cross-Env Proxy**.
- [ ] **2.2 Create/Organize 4 Submodules (`Leaf` tier: `project.json` + optional short `body.md`)**
  1. `supercards-service-desk-inbox` — **Ticket Inbox, Triage & Floating Windows**
     - Agent ticket queue, saved multi-criteria filter preferences, floating ticket detail windows, inline ticket ref/title editing, bulk assign/close/delete, ticket transfer, and SLA tracking.
  2. `supercards-service-desk-streams` — **Streams, Setup Wizard & Configuration Shell**
     - Full-width configuration shell, guided multi-step stream creation wizard, stream tags, ticket categories, sender policies, and RBAC permission synchronization.
  3. `supercards-service-desk-email` — **IMAP Email Sync & Outbound Communications**
     - Mailbox sync health monitor, scheduled IMAP polling, thread matching, auto-acknowledgement and outbound reply mailers, email templates, and canned responses.
  4. `supercards-service-desk-intake` *(absorbs/replaces flat `supercards-service-desk-widget`)* — **Public Intake Forms & Embeddable Support Widget**
     - Public form builder (themes, banners, reCAPTCHA), embeddable in-app lifebuoy support widget, host diagnostics snapshot, cross-environment server-to-server ticket routing, and in-app operating manual.
- [ ] **2.3 Update `src/content/catalog.json`**
  - Nest the 4 submodules under `supercards-service-desk` (`"group": "Submodules"`), and remove standalone `supercards-service-desk-widget` from the flat list (or redirect/merge it cleanly).

---

## Phase 3 — Tasks & Cards (`supercards-core-cards`) + 4 Submodules
**Tier:** Module with Submodules (`project.json`, lean `narrative.json`, `body.md` with submodule handoff Mermaid flowchart)  
**Contribution:** Top contributor / creator across the Tasks & Cards cluster (`core-cards` 64/178 FE + 14/135 BE, `core-card-details` 40/172 creator, `task-list` 30/59 top contributor, `cards-tree-view` 28/61, `ticket-list` 10/19 top contributor, `card-comments` 9/49 FE + legacy BE, `card-editor` 4/16, `card-preview` 5/14).

- [ ] **3.1 Upgrade `src/content/projects/supercards-core-cards/`**
  - Position as the **Tasks & Cards** hub module with lean `narrative.json` (`problem`, `keyDecisions`) and `body.md` (Mermaid flowchart showing **Multi-View Workspace ↔ Tree Subtree Hydration ↔ Floating Detail Engine ↔ Reusable List Composites**).
- [ ] **3.2 Group / Create 4 Submodules under `supercards-core-cards` in `catalog.json`**
  1. `supercards-core-cards-views` *(or keep core workspace details here)* — **Multi-View Workspace & Bulk Tagging**
     - List, board, grouped table, and release views; persisted user filter and layout preferences; grouped table pagination; single-select bulk tag replacement; star and watcher filters.
  2. `supercards-core-card-details` *(existing folder, moved under `supercards-core-cards`)* — **Card Details & Floating Window Engine**
     - Floating and split-pane detail windows, synchronized task state, rich-text editing, child-task hierarchies, custom fields, watchers, comments, attachments, and anchored date pickers.
  3. `supercards-cards-tree-view` *(existing folder, moved under `supercards-core-cards`)* — **Hierarchical Tree View & Subtree Hydration**
     - Recursive card trees paired with backend tag-filtered root subtree hydration.
  4. `supercards-task-list` *(existing folder, moved under `supercards-core-cards`, absorbing `supercards-ticket-list` or linking alongside)* — **Reusable Task & Ticket List Composites**
     - Domain-free grouped task and ticket rows with collapsible sections, leading avatars, star toggles, inline chip dropdowns, time-estimate editing, and skeleton states.
  - *(Optional 5th submodule)* `supercards-card-collaboration` — consolidating `card-comments`, `card-editor`, and `card-preview` to reduce top-level clutter.
- [ ] **3.3 Enrich each submodule's `project.json` + add focused `body.md` where logic is non-trivial** (e.g., subtree hydration in `cards-tree-view` and synchronized floating window state in `core-card-details`).

---

## Phase 4 — PennyPerfect Accounting (`supercards-pennyperfect`) + Submodules
**Tier:** Module with Submodules  
**Contribution:** Top contributor on `pennyperfect-transactions` (61/117 commits) plus major work on `reports` (13/44), `settings` (13/68), `incomestatement` (11/35), `chartofaccounts` (6/45), `balancesheet` (4/39), and legacy-built `dashboard` / `general-ledger`.

- [ ] **4.1 Upgrade `src/content/projects/supercards-pennyperfect/`**
  - Add lean `narrative.json` and `body.md` (Mermaid flowchart of **Chart of Accounts & Settings → Transactions & Tax Modes → General Ledger → Financial Statements**).
- [ ] **4.2 Nest PennyPerfect Submodules under `supercards-pennyperfect` in `catalog.json`**
  - Keep `supercards-pennyperfect-transactions` as the flagship submodule and enrich it with a dedicated `body.md` (net/gross tax pricing flow, journal entry editing & attachments, Excel/CSV import-export, print previews, tenant-switch refetch & error-clearing guard).
  - Nest the remaining `pennyperfect-*` modules (`balancesheet`, `incomestatement`, `general-ledger`, `reports`, `chartofaccounts`, `settings`, `dashboard`) under `supercards-pennyperfect` (removing the duplicate `generalledger` entry).

---

## Phase 5 — Tagging System Consolidation & High-Contribution Standalone Modules
**Tier:** Module (no submodules) — `project.json`, `narrative.json` (`problem`, `benefitMatrix`, `keyDecisions`, `securityReliability`), and `body.md` with 1 Mermaid flowchart.

- [ ] **5.1 Consolidate Tagging under `supercards-tag-management`** *(Optional but recommended)*
  - Nest `tag-chooser-popup` (creator, 24/69), `tag-chooser-menu` (6/15), `tag-chooser-rich-dropdown` (5/13), `tag-chip` (5/22), and `tag-assignment` (legacy-built) under `supercards-tag-management`.
- [ ] **5.2 Upgrade High-Contribution Standalone Modules (Tier 2 full spec)**
  - [ ] `supercards-office-bounty` *(13/55 FE + legacy BE)*
  - [ ] `supercards-web-form` *(10/17 FE — top contributor)*
  - [ ] `supercards-custom-fields` *(10/18 FE — top contributor)*
  - [ ] `supercards-email-templete` *(13/24 FE — top contributor)*
  - [ ] `supercards-table-view` *(13/51 FE)*
  - [ ] `supercards-view-manager` *(11/38 FE + 1/16 BE)*
  - [ ] `supercards-ui-kit` *(6/24 FE — creator)*
  - [ ] `supercards-dialogue` *(13/57 FE)*
  - [ ] `supercards-core-auth-permissions` *(11/53 BE — Service Desk RBAC & blocked-member exclusion)*
- [ ] **5.3 Keep Low-Commit Modules (1–3 commits) Lean**
  - Leave minor contributed modules as `project.json`-only leaves so recruiter/hiring-manager attention stays on high-impact work.

---

## Phase 6 — Validation, Build & Master CV Sync
- [ ] **6.1 Schema & Build Verification**
  - Run `pnpm build` (or `astro check` / Zod content collection validation) to verify all new/moved slugs in `catalog.json`, `project.json`, `narrative.json`, `architecture.json`, `vpc.json`, and `body.md` pass cleanly.
- [ ] **6.2 Plain-Language & Rule Audit**
  - Verify zero raw file names or code symbols appear in `project.json` or `body.md` (per `.agents/rules/project-standards.md`).
  - Verify all Mermaid diagrams avoid `subgraph` frames and use 2-line card labels.
- [ ] **6.3 Master CV Context Sync**
  - Update `scripts/cv-profile.json` per `.agents/rules/master-cv-sync.md` once the restructured Supercards modules are finalized.
