# Project Case Study Data Standards & Authoring Rules

This document defines the standard for authoring, updating, and refactoring project case studies. All projects live in `src/content/projects/<slug>/` (with hierarchy defined in `src/content/catalog.json`) and are validated by Zod schemas to ensure recruiters, hiring managers, and product leaders can triage candidate competency in under 30 seconds.

---

## 0. Content Tiers & Size Budget (Suite vs. Module vs. Submodule)

Do **not** give every folder the full 5-file treatment. Match depth to the node's tier in `src/content/catalog.json` and avoid duplicating details across levels:

| Tier | Examples | Required / Allowed Files | What Belongs Here (and What to Omit) |
| :--- | :--- | :--- | :--- |
| **Suite** (Multi-Module Platform) | `tradeflowbd` | `project.json`, `narrative.json`, `architecture.json`, `vpc.json`, `body.md` | **Executive summary & architecture map.** Platform thesis, shared kernels, login scopes, top-level impact, and links to modules. Do **not** dump submodule internals here. |
| **Standalone App / Tool** | `portfolio-astro`, single-surface apps | `project.json`, lean `narrative.json`, `body.md` | **Product & engineering craft story.** Clear goal, 2–3 concrete `myImpact` facts, 2–3 real trade-offs in `narrative.json`, and a plain-English walkthrough + 1 Mermaid diagram in `body.md`. **Omit `architecture.json` and `vpc.json`** unless the app genuinely has multi-kernel/multi-persona domain complexity. |
| **Module (with submodules)** | `multi-tenancy-access`, `money-treasury`, `procurement-stock`, `proxy-purchase` | `project.json`, lean `narrative.json`, optional `body.md` *(flowchart only)* | **Short domain overview + end-to-end flowchart.** 1–2 sentence summary, `domainContext`, domain `problem`, 2–3 cross-submodule `keyDecisions`, and **1 Mermaid flowchart** showing how its submodules hand off to each other. **Omit `benefitMatrix`, `vpc.json`, and `architecture.json`**—the Submodules grid already links to child details. |
| **Module (no submodules)** | Standalone modules | `project.json`, `narrative.json`, optional `body.md` | **Full domain spec + end-to-end flowchart.** Since there are no child pages, include `problem`, `benefitMatrix`, `keyDecisions`, `securityReliability`, and **1 Mermaid flowchart** in `body.md`. **Omit `vpc.json` and `architecture.json`.** |
| **Submodule** (Leaf) | `tenant`, `bills-pays`, `tags` | `project.json`, optional short `body.md` *(or `inline: true` in `catalog.json`)* | **Focused 1-page spec.** Concise 1–2 sentence summary, `domainContext`, 2–4 scope bullets, and brief technical/RPC/math notes in `body.md` only if notable. Add **1 focused Mermaid diagram** (state, decision, or sequence) in `body.md` **only when there is non-trivial workflow, branching, or money/quantity logic**; skip diagrams on simple CRUD or directory submodules. **Omit `narrative.json`, `architecture.json`, and `vpc.json`.** |

**Rule of thumb for AI authors:**
- Use `"ownership": "owned" | "contributed"` in `project.json` (defaults to inheriting from the parent suite in `catalog.json` if omitted).
  - **`"owned"`**: Built end-to-end by you. Only fill `contribution` and `myImpact` on the **Suite** (or standalone project)—omit them on child modules/submodules.
  - **`"contributed"`**: Team or partial work. Include `contribution` and `improvements` to clarify your exact slice.
- Never repeat parent-suite impact metrics or platform-wide architecture in a module or submodule.
- Never mention internal source file names, stores, composables, or code symbols (`.vue`, `.ts`, `useXStore`, `MODULE_REGISTRY`, etc.) in a module or submodule showcase—describe the user workflow, capability, and business rules instead.
- **Flowcharts (`body.md`):** Author module and submodule flowcharts as ` ```mermaid ` blocks in `body.md` (rendered expanded by default with translucent card-styled nodes and no outer `DIAGRAM` box). Avoid `subgraph` frames (they clip headers and add visual clutter), and use 2-line labels (`["<b>Title</b><br/>Short subtitle"]`) so nodes read like clean cards.

---

## 0.5. Narrative Discovery First (Before Writing Any Project)

**Always determine the project's narrative style and flow *before* writing or scaffolding files.** Use the shared schema (`project.json`, `narrative.json`, `architecture.json`, `vpc.json`, `body.md`) as a modular toolkit—never force every project into the same files or voice.

1. **Choose or define the narrative first:**
   - **1. System & Business Architecture Narrative** *(Multi-module suites & enterprise platforms, e.g., `tradeflowbd`, `thrift`)*
     - **Focus:** Domain complexity, business rules, data isolation, shared kernels, and multi-module coordination.
     - **Files:** Full set (`project.json`, `narrative.json`, `architecture.json`, `vpc.json`, `body.md`).
     - **Flow:** Business problem & personas → Value Proposition Canvas → Shared kernels, login scopes & module map → Deep-dive on data/money invariants.
   - **2. Product & Engineering Craft Narrative** *(Standalone apps, tools & personal builds, e.g., `portfolio-astro`)*
     - **Focus:** Why it was built, UX/design choices, 2–3 real engineering trade-offs, and practical build/performance wins.
     - **Files:** Lean set (`project.json`, lean `narrative.json`, `body.md`) — **omit `architecture.json` and `vpc.json`** so small or personal builds aren't padded with artificial "kernels" or B2B SaaS canvases.
     - **Flow:** Clear goal & scope → Real technical trade-offs (without repeating `project.json`) → Plain-English walkthrough + 1 clean flow diagram in `body.md`.
   - **3. Custom Narrative** *(When neither of the two fits—e.g., ML/research benchmark, hardware/IoT, or open-source library)*
     - Define the story arc first (e.g., *Hypothesis → Experiment & Dataset → Benchmark Results → Takeaways*), then select only the sidecar files that genuinely serve that story.

2. **Never duplicate the same points across multiple JSON files:** If `project.json` already states the scope and impact, do not restate the exact same bullets in `narrative.json`, `architecture.json`, and `vpc.json`. Every file added must earn its place with distinct information.

---

## 1. The CV-Card & 30-Second Recruiter Triage Framework

Treat every project card on the portfolio as a **top-tier engineering CV / Resume entry**. The project card provides recruiters and hiring managers with a clear accomplishment statement at a glance:

| # | CV Component | Project JSON Field | Format & Google XYZ Standard |
| :--- | :--- | :--- | :--- |
| **1** | **Job / Project Header** | `title`, `role`, `timeline` | Title + Exact Role + Timeline (e.g. `Lead Migration Engineer · 2025 — Present`). |
| **2** | **The CV Bullet (Google XYZ)** | `description` | **Strict Google XYZ format**: `"Accomplished [X] as measured by [Y], by doing [Z]"` (2–3 punchy lines, ~25–35 words). |
| **3** | **Skills & Tech Tags** | `chip`, `techStack` | Category chip + top 3 technology pills (e.g. `Enterprise ERP`, `Vue 3.5`, `PostgreSQL`). |
| **4** | **Executive Case Study Proof** | `executiveOverview`, `impactMetrics` | Detailed XYZ impact paragraph + 3–6 numeric KPI pills in case study. |
| **5** | **Engineering Trade-offs** | `keyDecisions` | Challenge → Decision (with architectural trade-off) → Measured Impact. |
| **6** | **Product Value Canvas** | `valueProposition` or `vpc.json` | 2-column matrix: Severe Pains (Before) vs Architectural Gains (After). |
| **7** | **Proof of Work** | `links`, `visualAssets`, `images` | Framed hero interface screenshots + live demo links or proprietary IP badge. |

---

## 2. Mandatory Project JSON Structure

Every project directory in `src/content/projects/<slug>/` MUST contain:
- `project.json`: Metadata, ownership, metrics, decisions, and product specs.
- `body.json`: Typed narrative blocks (`heading`, `paragraph`, `list`, `table`, `mermaid`, `code`, `quote`).
- `vpc.json` (optional): Value Proposition Canvas customer profile & value map.

Example `project.json`:

```json
{
  "id": "01",
  "title": "TradeflowBD – Multi-Tenant Wholesale ERP",
  "subtitle": "Multi-tenant SaaS ERP with parent-pooled virtual stock allocation and landed cost engine.",
  "description": "Architected a multi-tenant enterprise ERP achieving 100% database RLS isolation and zero-overselling inventory synchronization across 17+ domain modules and 4 application scopes via recursive PostgreSQL policies, ATP algorithms, and atomic RPC transactions.",
  "chip": "Enterprise ERP & SaaS",
  "order": 1,
  "featured": true,
  "platformType": "desktop",
  "role": "Lead Framework & Migration Engineer",
  "timeline": "2025 — Present",
  "status": "Active Production",
  "classification": "🔒 Proprietary Enterprise IP",
  "contribution": {
    "mode": "owner",
    "startedFrom": "scratch",
    "myShare": "lead",
    "teamSize": 4,
    "label": "Product Owner & Lead",
    "headline": "Architected a multi-tenant enterprise ERP across four login surfaces and parent/child tenants.",
    "scope": [
      "Schema split, migration ordering, and local replay",
      "Money-kernel alignment across wholesale, shop, dropship, and inbound AP"
    ]
  }
}
```
# Strict Google XYZ CV Bullet (Accomplished [X], measured by [Y], by doing [Z]):
# Focus on SYSTEM CAPABILITY & BUSINESS VALUE (e.g. Zero Overselling, 100% RLS Isolation), NOT internal trivia (e.g. lines of code or migration count).
description: "Architected a multi-tenant enterprise ERP achieving 100% database RLS isolation and zero-overselling inventory synchronization across 17+ domain modules and 4 application scopes via recursive PostgreSQL policies, ATP algorithms, and atomic RPC transactions."
chip: "Enterprise ERP & SaaS"           # Category chip (e.g. Mobile IoT, FinTech, Full-Stack System)
order: 1
featured: true
platformType: "desktop"                 # "desktop" or "mobile"

# 2. ROLE, OWNERSHIP & LIFECYCLE
role: "Lead Framework & Migration Engineer"
timeline: "2025 — Present"
status: "Active Production"              # "Active Production", "Completed", "Archived"
classification: "🔒 Proprietary Enterprise IP"

# Ownership Schema
contribution:
  mode: owner                          # 'owner' | 'co-owner' | 'contributor' | 'maintainer'
  startedFrom: scratch                 # 'scratch' | 'existing'
  myShare: lead                        # 'lead' | 'major' | 'minor'
  teamSize: 4                          # Exact team count (omit with # TODO(me) if not verified)
  label: "Product Owner & Lead"
  headline: "Architected a multi-tenant enterprise ERP across four login surfaces and parent/child tenants."
  scope:
    - "Schema split, migration ordering, and local replay"
    - "Money-kernel alignment across wholesale, shop, dropship, and inbound AP"

# 3. REAL USER PROBLEM
problem:
  statement: "Wholesale import groups run parent holdings, sister desks, and resellers on disconnected spreadsheets, causing overselling and mis-reported courier COD."
  evidence: internal-use               # 'interviews' | 'observed' | 'internal-use' | 'assumption'
  whoHurts:
    - "import-operator"
    - "shop-buyer"
    - "dropship-reseller"
    - "capital-partner"

# 4. USER BENEFIT MATRIX (Replaces legacy valueProposition)
benefitMatrix:
  - persona: "Import / Wholesale Operator"
    pain: "Overselling across sales channels"
    before: "Wholesale desk and shop carts share stock without a single ATP pool."
    after: "One warehouse quantity enforced by server-side issue/pick RPCs."
    measure:
      metric: "Channel ATP consistency"
      from: "Desynced per-channel spreadsheets"
      to: "Single warehouse ATP pool"
      proof: designed                  # 'measured' | 'estimated' | 'designed' | 'qualitative'
    attribution: personal              # 'personal' | 'team' | 'product'
    feature:
      - "Wholesale"
      - "Shop"
      - "Dropship"

# 5. WHAT I IMPROVED (Required if mode != 'owner' OR startedFrom == 'existing')
improvements:
  - area: "Frontend shell bundle size"
    before: "Monolithic CSS and synchronous libraries loaded on initial shell"
    after: "Route-level CSS split and lazy heavy libs (Mermaid, ExcelJS)"
    how: "Route-level code splitting and dynamic ESM imports"
    measure:
      metric: "First-load CSS reduction"
      from: "100% monolithic shell CSS"
      to: "~67% reduction on initial shell"
      proof: measured                  # 'measured' | 'estimated' | 'designed' | 'qualitative'
    userBenefit: "Faster initial dashboard load on cellular connections"
    attribution: personal              # 'personal' | 'team'
    ref: "https://github.com/..."      # Optional PR/commit link

# 6. CATEGORIZED TECHNOLOGY STACK
techStack:
  frontend:
    - "Vue 3.5"
    - "Quasar 2"
    - "TypeScript"
    - "Pinia"
  backend:
    - "Supabase (PostgreSQL 15+)"
    - "Row-Level Security (RLS)"
    - "Atomic RPCs"
  database:
    - "PostgreSQL 15+"
    - "1,330+ Versioned Migrations"
  devops:
    - "Cloudflare Pages"
    - "Docker Local Supabase"
  mobile_hardware: []

# 7. PROJECT LINKS & PROOF
links:
  liveDemo: "https://example.com"      # Optional: Valid URL only (omit if proprietary/NDA)
  parentPlatform: ""
  github: "https://github.com/..."     # Optional: Public repo URL only
  docs: ""

# 8. VISUAL ASSETS
images:
  - "/images/projects/[slug]/dashboard.webp"
  - "/images/projects/[slug]/details.webp"
visualAssets:
  heroMockup: "/images/projects/[slug]/dashboard.webp"

# 9. ENGINEERING DECISIONS MATRIX (3 to 5 Technical Trade-offs)
keyDecisions:
  - challenge: "Cross-tenant data leakage between competing sales desks on shared database."
    decision: "Implemented PostgreSQL Row-Level Security (RLS) policies evaluated at database engine level."
    outcome: "Eliminated application-layer leaks; zero data leakage across multi-tenant scopes."
  - challenge: "Overselling stock across concurrent POS and e-commerce checkouts."
    decision: "Engineered parent-pooled virtual stock allocation algorithms with pessimistic locking RPC transactions."
    outcome: "Eliminated duplicate inventory checkouts."

# 10. SECURITY & ROADMAP BULLETS
securityReliability:
  - "PostgreSQL RLS security-definer RPCs for all financial mutations."
  - "JWT bearer token claims validated at DB layer."
futureRoadmap:
  - "Automated multi-region database read replica failover."
---
```

---

## 3. Markdown Body Structure Rules

The body content below the frontmatter should read like an engineering design doc, following this canonical heading order:

```markdown
## System Architecture & Domain Scope
Explain the high-level architecture (Page → Store → Service → Repository), application scopes, and domain boundaries.

## Core Engineering Innovations
Deep-dive into 2–3 complex systems you personally designed (with database schema snippets, code blocks, or RPC logic).

## Database Design & Concurrency
Explain migration patterns, ACID transactions, isolation levels, and data integrity guarantees.

## Performance Benchmarks & Reliability
Present load test results, query optimization wins, or memory profile improvements with concrete numbers.

## Lessons Learned & Architectural Retrospective
Explain what worked well, what trade-offs were made, and what you would architect differently today.
```

---

## 3.5. Plain-Language & Showcase Clarity Rules

Every project case study is a **product showcase for visitors, founders, and recruiters**—not internal developer documentation. Write in direct, concrete plain English:

1. **No internal file names or code symbols in showcase copy:** Never put source file names (`ModulesPage.vue`, `catalogContract.ts`), internal store/composable names (`useTenantPurge`), or code constants (`MODULE_REGISTRY`, `SEEDED_MODULE_DEFINITIONS`) in `project.json` or `body.md`. Describe what the screen or system does for the user/operator instead.
2. **Direct plain English — no forced metaphors:** Do **not** invent cutesy analogies (*"locked apartments"*, *"master app store"*, *"business packs"*) or mash metaphors together with developer jargon. Say plainly what the feature is and what a person does with it.
3. **Give one concrete example:** Abstract words like *"parent modules and nested submodules"* or *"multi-tenant isolation"* are hard to picture. Always ground them with one real example from the product (e.g., *"such as **Thrift** as a main module with **Thrift Sales** and **Thrift Stock** underneath it"*).
4. **Lead with workflow and outcome, not code wiring:** Explain *who uses it, what they do, and what mistake it prevents* before mentioning any technical mechanism.
5. **Translate unavoidable technical terms on first use:** If a technical term (`RLS`, `ATP`, `RPC`) is genuinely needed, explain it in plain words right next to it—or omit the acronym entirely if plain words are clearer.
6. **Match depth to where the reader is:**
   - **Summary, Problem & Benefit Matrix (`description`, `problem`, `benefitMatrix`):** 100% jargon-free, concrete plain English. Anyone should understand what it does in 10 seconds.
   - **Decisions & Scope (`keyDecisions`, `scope`):** Simple explanation of what went wrong, what you changed, and the measurable result.
   - **Deep-Dive (`body.md`):** Concise, scannable bullets focused on capabilities, rules, and concrete examples—never a tour of source files.

---

## 4. Writing Quality Checklist for Projects

- [ ] **Zero File Names / Internal Symbols:** Are all `.vue`/`.ts` file names, store names, and internal constants kept out of `project.json` and `body.md`?
- [ ] **Direct & Concrete (No Forced Metaphors):** Can any reader understand what it does in 10 seconds without decoding analogies or developer jargon?
- [ ] **Grounded with an Example:** Are abstract concepts (hierarchies, rules, workflows) backed by at least one real example from the product?
- [ ] **Short, Clear Sentences:** Avoid stacked buzzwords and dense noun phrases; keep one clear idea per bullet.
- [ ] **No Fluff / Buzzwords:** Avoid "passionate developer", "hard worker", "built modern app". Use concrete verbs: *Built, Fixed, Split, Connected, Sped up, Architected*.
- [ ] **Hard Numbers Everywhere:** Every case study must include numbers (e.g. `980+ migrations`, `470+ Vue components`, `100% RLS`, `<150ms latency`) where applicable at the Suite/Module level.
- [ ] **STAR / XYZ Format:** Ensure the executive overview strictly follows Google's XYZ formula in plain, readable language.
- [ ] **No Broken Links:** If a project repository is private or under NDA, omit the link or mark it clearly as proprietary commercial IP rather than pointing to a dead/dummy URL.
