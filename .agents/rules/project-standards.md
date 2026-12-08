# Project Case Study Data Standards & Authoring Rules

All project case studies live in `src/content/projects/<slug>/` (hierarchy in `src/content/catalog.json`), are validated by Zod schemas, and must let recruiters, founders, and hiring managers triage competency in under 30 seconds.

---

## 1. Content Tiers, File Budgets & Narrative Discovery

**Choose the narrative arc and tier *before* writing.** Never force every folder into the full 5-file set or duplicate points across `project.json`, `narrative.json`, `architecture.json`, and `vpc.json`.

| Tier | Examples | Allowed Files | Scope & Narrative Focus |
| :--- | :--- | :--- | :--- |
| **Suite** (Multi-Module Platform) | `tradeflowbd` | `project.json`, `narrative.json`, `architecture.json`, `vpc.json`, `body.md` | **System & Business Architecture:** Executive summary, platform thesis, shared kernels, login scopes, top-level impact, data/money invariants, and links to modules. **No submodule internals.** |
| **Movies & Series
Standalone App / Tool** | `portfolio-astro` | `project.json`, lean `narrative.json`, `body.md` | **Product & Engineering Craft:** Goal & scope, 2–3 concrete `myImpact` facts, 2–3 real trade-offs, plain-English walkthrough + 1 Mermaid diagram. **Omit `architecture.json` and `vpc.json`** unless multi-kernel/multi-persona. |
| **Module (with submodules)** | `multi-tenancy-access`, `money-treasury` | `project.json`, lean `narrative.json`, optional `body.md` *(flowchart only)* | **Domain Overview + Handoff Flow:** 1–2 sentence summary, `domainContext`, domain `problem`, 2–3 cross-submodule `keyDecisions`, and **1 Mermaid flowchart** of submodule handoffs. **Omit `benefitMatrix`, `vpc.json`, `architecture.json`.** |
| **Module (no submodules)** | Standalone modules | `project.json`, `narrative.json`, optional `body.md` | **Full Domain Spec:** `problem`, `benefitMatrix`, `keyDecisions`, `securityReliability`, and **1 Mermaid flowchart** in `body.md`. **Omit `vpc.json`, `architecture.json`.** |
| **Submodule** (Leaf) | `tenant`, `bills-pays`, `tags` | `project.json`, optional short `body.md` *(or `inline: true` in `catalog.json`)* | **Focused 1-Page Spec:** 1–2 sentence summary, `domainContext`, 2–4 scope bullets, brief tech/RPC/math notes if notable. Add **1 Mermaid diagram** (state/decision/sequence) **only** for non-trivial branching or money/quantity logic (skip for simple CRUD). **Omit `narrative.json`, `architecture.json`, `vpc.json`.** |

- **Custom Narrative** *(ML/research, hardware/IoT, OSS library)*: Define the story arc first (e.g., *Hypothesis → Experiment & Dataset → Benchmark Results → Takeaways*) and include only sidecar files that serve it.
- **Ownership (`"ownership": "owned" | "contributed"` in `project.json`):** Inherits from parent suite in `catalog.json` if omitted.
  - **`"owned"`**: Fill `contribution` and `myImpact` on the **Suite/Standalone** only—omit on child modules/submodules.
  - **`"contributed"`**: Include `contribution` and `improvements` to clarify your exact slice.
- **No Parent Leakage:** Never repeat parent-suite metrics or platform-wide architecture inside a module or submodule.

---

## 2. CV-Card Triage Mapping & `project.json` Schema

Treat every card as a top-tier engineering CV entry:
1. **Header:** `title`, `role`, `timeline` (e.g., `Lead Migration Engineer · 2025 — Present`).
2. **CV Bullet (`description`):** Strict **Google XYZ** format (`"Accomplished [X] as measured by [Y], by doing [Z]"`), 2–3 lines (~25–35 words), focused on **system capability & business value**—never internal trivia like LOC or migration counts.
3. **Tags:** `chip` + top 3 `techStack` pills.
4. **Case Study Proof:** `executiveOverview` + `impactMetrics` (3–6 numeric KPIs).
5. **Trade-offs:** `keyDecisions` (3–5 entries: Challenge → Decision → Measured Outcome).
6. **Value Canvas:** `benefitMatrix` (replaces legacy `valueProposition`) or `vpc.json` (Before Pains vs. After Gains).
7. **Proof of Work:** `links`, `visualAssets`, `images`.

### `project.json` Field Reference
```jsonc
{
  "id": "01",
  "title": "TradeflowBD – Multi-Tenant Wholesale ERP",
  "subtitle": "One-line domain summary.",
  "description": "Strict Google XYZ CV bullet (~25–35 words).",
  "chip": "Enterprise ERP & SaaS",
  "order": 1,
  "featured": true,
  "platformType": "desktop", // "desktop" | "mobile"
  "role": "Lead Framework & Migration Engineer",
  "timeline": "2025 — Present",
  "status": "Active Production", // "Active Production" | "Completed" | "Archived"
  "classification": "🔒 Proprietary Enterprise IP",
  "ownership": "owned", // "owned" | "contributed"
  "contribution": {
    "mode": "owner", // "owner" | "co-owner" | "contributor" | "maintainer"
    "startedFrom": "scratch", // "scratch" | "existing"
    "myShare": "lead", // "lead" | "major" | "minor"
    "teamSize": 4, // Omit with TODO(me) if unverified
    "label": "Product Owner & Lead",
    "headline": "1-sentence ownership summary.",
    "scope": ["Deliverable 1", "Deliverable 2"]
  },
  "problem": {
    "statement": "Real user/business pain in plain English.",
    "evidence": "internal-use", // "interviews" | "observed" | "internal-use" | "assumption"
    "whoHurts": ["import-operator", "shop-buyer"]
  },
  "benefitMatrix": [{
    "persona": "Import / Wholesale Operator",
    "pain": "Overselling across sales channels",
    "before": "Disconnected spreadsheets.",
    "after": "Single warehouse ATP pool via server-side RPCs.",
    "measure": { "metric": "Channel ATP consistency", "from": "Desynced sheets", "to": "Single ATP pool", "proof": "designed" }, // proof: "measured" | "estimated" | "designed" | "qualitative"
    "attribution": "personal", // "personal" | "team" | "product"
    "feature": ["Wholesale", "Shop"]
  }],
  // Required if contribution.mode != "owner" OR startedFrom == "existing":
  "improvements": [{
    "area": "Frontend shell bundle size",
    "before": "Monolithic shell CSS",
    "after": "~67% CSS reduction on initial shell",
    "how": "Route-level splitting and dynamic ESM imports",
    "measure": { "metric": "First-load CSS", "from": "100%", "to": "~33%", "proof": "measured" },
    "userBenefit": "Faster dashboard load on cellular",
    "attribution": "personal", // "personal" | "team"
    "ref": "https://github.com/..." // Optional PR/commit
  }],
  "techStack": { "frontend": [], "backend": [], "database": [], "devops": [], "mobile_hardware": [] },
  "links": { "liveDemo": "", "parentPlatform": "", "github": "", "docs": "" }, // Valid URLs only; omit if NDA/proprietary
  "images": ["/images/projects/[slug]/dashboard.webp"],
  "visualAssets": { "heroMockup": "/images/projects/[slug]/dashboard.webp" },
  "keyDecisions": [{ "challenge": "...", "decision": "...", "outcome": "..." }], // 3–5 entries
  "securityReliability": ["..."],
  "futureRoadmap": ["..."]
}
```

---

## 3. `body.md` Structure & Mermaid Rules

For full engineering docs (Suite / Standalone), follow this canonical heading order:
1. `## System Architecture & Domain Scope` *(high-level layers, app scopes, domain boundaries)*
2. `## Core Engineering Innovations` *(2–3 complex systems you designed)*
3. `## Database Design & Concurrency` *(migrations, ACID, isolation, data integrity)*
4. `## Performance Benchmarks & Reliability` *(concrete numbers from benchmarks/optimizations)*
5. `## Lessons Learned & Architectural Retrospective` *(trade-offs and what you'd change)*

**Mermaid (` ```mermaid ` in `body.md`):** Rendered expanded by default with translucent card-styled nodes and no outer `DIAGRAM` box. Avoid `subgraph` frames (they clip headers and add clutter) and use 2-line card labels (`["<b>Title</b><br/>Short subtitle"]`).

---

## 4. Plain-Language Showcase & Quality Checklist

Case studies are **product showcases for visitors, founders, and recruiters**—not developer docs.

- [ ] **Zero File Names / Code Symbols:** Never mention `.vue`/`.ts` files, stores, composables, or constants (`useTenantPurge`, `MODULE_REGISTRY`) in `project.json` or `body.md`. Describe user workflows, capabilities, and business rules instead.
- [ ] **Direct Plain English (No Forced Metaphors):** No cutesy analogies (*"locked apartments"*, *"master app store"*, *"business packs"*). Readers must understand what it does in 10 seconds.
- [ ] **Grounded with 1 Concrete Example:** Back abstract concepts (*parent/child modules*, *multi-tenancy*) with one real product example (e.g., *"such as **Thrift** with **Thrift Sales** and **Thrift Stock** underneath"*).
- [ ] **Workflow & Outcome First:** State *who uses it, what they do, and what mistake it prevents* before technical mechanisms. Translate unavoidable acronyms (`RLS`, `ATP`, `RPC`) on first use or use plain words.
- [ ] **Depth by Section:** `description`/`problem`/`benefitMatrix` = 100% jargon-free; `keyDecisions`/`scope` = what broke, what changed, measurable result; `body.md` = concise scannable bullets.
- [ ] **Crisp Copy & Concrete Verbs:** One idea per bullet; use active verbs (*Built, Fixed, Split, Connected, Sped up, Architected*). No fluff (*"passionate developer"*, *"built modern app"*).
- [ ] **Hard Numbers & Valid Links:** Include concrete numbers at Suite/Module level (`980+ migrations`, `100% RLS`, `<150ms`). Omit private/NDA links or mark clearly as proprietary IP—never use dead/dummy URLs.
