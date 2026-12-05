# Project Content Structure Redesign (Composite Node + Catalog Registry)

A future-proof content architecture for `src/content/` that separates **content bundles** from **hierarchy, display order, and CV rules**—serving CV generation, hiring manager scans, engineering deep-dives, and product reviews without duplication or URL coupling.

---

## 1. Core Architectural Shift: Content Nodes vs. Topology Table

Every folder under `src/content/projects/` is a **self-contained, position-independent node** using the exact same 5-file structure—whether it is a standalone app, an enterprise suite, or a single sub-module.

All ordering, grouping, visibility, and parent–child relationships move into one central file: `src/content/catalog.json`.

```text
src/content/
├── catalog.json                  # Single source of truth: /work sequence, tree hierarchy, CV rules
└── projects/
    ├── tradeflowbd/              # Clean, timeless slug (no "01-" prefix)
    │   ├── project.json          # Identity, contribution, myImpact, stack, assets (CV + Hero)
    │   ├── narrative.json        # Problem, benefitMatrix, keyDecisions, roadmap (HM + Product)
    │   ├── architecture.json     # Kernels, scopes, dataDomains, Mermaid (Engineering)
    │   ├── vpc.json              # Strategyzer Value Proposition Canvas (Product)
    │   └── body.md               # Worked math, SQL/RPC notes, edge cases (Engineering Appendix)
    ├── money-kernel/             # Identical 5-file bundle (optional files omitted if unneeded)
    ├── proxy-purchase/           # Identical 5-file bundle
    ├── thrift-inventory/         # Identical 5-file bundle
    └── kbeauty-dropship/         # Identical 5-file bundle
```

### Why this solves scaling & maintenance

- **Zero folder renames:** Reordering `/work` or inserting a new project at position #2 means moving one entry in `catalog.json`. Folder names, Git history, and public URLs never change.
- **Single source of truth for hierarchy:** Neither parent nor child `project.json` stores `parentProject` or `modules[]`. Breadcrumbs, prev/next navigation, and suite module grids are computed at build time from `catalog.json`.
- **Any project can grow modules later:** A standalone project starts as a single entry in `catalog.json`. If it later splits into multiple modules, you add `<slug>/` folders and nest them under `children` in `catalog.json` without changing any schema.

---

## 2. The Central Registry: `src/content/catalog.json`

`catalog.json` acts as the relational join/ordering table for the `/work` grid, suite module trees, and CV generator (`scripts/cv-profile.json`).

```json
{
  "workGrid": [
    {
      "slug": "tradeflowbd",
      "featured": true,
      "cv": { "mode": "primary", "order": 1 },
      "children": [
        {
          "group": "Core Financial & Costing Engines",
          "items": [
            { "slug": "money-kernel", "showInWorkGrid": false, "cv": { "mode": "rollup" } },
            { "slug": "inbound-landed-cost", "showInWorkGrid": false, "cv": { "mode": "rollup" } },
            {
              "inline": true,
              "id": "reporting-treasury",
              "title": "Reporting & Treasury",
              "summary": "Sales vs cash vs COD vs AR reconciliation desks.",
              "kernels": ["money"],
              "scopes": ["app"]
            }
          ]
        },
        {
          "group": "Specialized Portals & Verticals",
          "items": [
            { "slug": "proxy-purchase", "showInWorkGrid": false, "cv": { "mode": "rollup" } },
            { "slug": "thrift-inventory", "showInWorkGrid": true, "cv": { "mode": "secondary", "order": 4 } },
            { "slug": "kbeauty-dropship", "showInWorkGrid": true, "cv": { "mode": "rollup" } }
          ]
        }
      ]
    },
    {
      "slug": "servicedesk-widget",
      "featured": true,
      "cv": { "mode": "primary", "order": 2 }
    }
  ]
}
```

### Capabilities out of the box

1. **Curated `/work` short-list:** `/work` renders top-level `workGrid` items in array order, plus any nested child explicitly flagged `"showInWorkGrid": true` (e.g., `thrift-inventory`).
2. **Explicit module grouping & sequence:** `children` defines both the group headings (`Core Financial & Costing Engines`) and the exact display order.
3. **Hybrid support without schema pollution:** Small supporting modules (`reporting-treasury`) stay inline inside `catalog.json` until they grow large enough to earn their own `<slug>/` folder.
4. **Clean CV generation:**
   - `"mode": "primary"` → Renders as a main project entry on the CV.
   - `"mode": "secondary"` → Renders as a secondary/supporting CV entry.
   - `"mode": "rollup"` → Feeds top `myImpact` metrics into the parent suite (`tradeflowbd`) during CV build so the resume stays concise.
   - `"mode": "exclude"` → Keeps minor or experimental modules on the site without bloating the CV.

---

## 3. Mapping the 5 Files to Your 4 Audiences

Each file has a **single audience responsibility** so summaries are never duplicated across files:

| File | Required? | Primary Consumer | What Lives Here (and Nowhere Else) |
| :--- | :--- | :--- | :--- |
| **`project.json`** | Required | **CV Script + `/work` Cards + Hero** | Title, Google XYZ `description`, `role`, `timeline`, `contribution`, `myImpact` metrics, `stack`, `techStack`, `links`, `visualAssets`, and optional `domainContext`. |
| **`narrative.json`** | Required | **Hiring Managers** | `problem` (`statement`, `evidence`, `whoHurts`), `benefitMatrix`, `improvements`, `keyDecisions`, `securityReliability`, and `futureRoadmap`. |
| **`architecture.json`** | Optional | **Systems Engineers** | `thesis`, `kernels`, `scopes`, `dataDomains`, `diagrams` (Mermaid), `stackRationale`, and system-level `invariants`. |
| **`vpc.json`** | Optional | **Product Reviewers** | Strategyzer Value Proposition Canvas (`labels`, `customerJobs`, `pains`, `gains`, `painRelievers`, `gainCreators`). |
| **`body.md`** | Optional | **Deep Technical Reviewers** | Long-form appendix in standard Markdown (worked FX/landed-cost math, SQL/RLS snippets, ledger state transitions, Mermaid). |

### Key refinements over earlier drafts

- **`body.md` replaces `body.json`:** Writing worked financial math, SQL snippets, and Mermaid blocks in Markdown avoids JSON quote/newline escaping and renders natively in Astro with syntax highlighting.
- **Lightweight `domainContext` in `project.json`:** Because `catalog.json` owns `group`, `parent`, and `order`, a module's `project.json` only needs a minimal `domainContext` declaring the parent domain IDs it interacts with:

```json
"domainContext": {
  "kernels": ["access", "money"],
  "scopes": ["app", "proxy"],
  "dataDomains": ["proxy_purchase"],
  "invariants": [
    "Operates on the isolated proxy scope without mutating core warehouse ATP."
  ]
}
```

---

## 4. Routing & Build-Time Validation

### Canonical URLs (`/work/<slug>`)

Every route is flat and canonical at `/work/<slug>` (e.g., `/work/tradeflowbd` and `/work/proxy-purchase`).

- **Why flat beats nested (`/work/tradeflowbd/proxy-purchase`):** If `thrift-inventory` starts as a standalone project at `/work/thrift-inventory` and is later nested under `tradeflowbd` in `catalog.json`, its public URL never breaks.
- **How hierarchy stays visible:** On `/work/proxy-purchase`, the loader checks `catalog.json`, finds that `proxy-purchase` is a child of `tradeflowbd`, and automatically renders the breadcrumb `Work / TradeFlow BD / Proxy Purchase` plus a **"Part of TradeFlow BD Suite"** banner.

### Build-Time Integrity Checks (`src/content.config.ts`)

Run three fast assertions at build time so `astro build` fails immediately if anything drifts:

1. Every `slug` in `catalog.json` resolves to an existing `src/content/projects/<slug>/project.json`.
2. Every `kernel` and `scope` ID listed in a child module's `domainContext` exists in its parent suite's `architecture.json`.
3. Every `id` in `architecture.json` uses lowercase kebab-case keys (`"money"`, `"landed-cost"`) rather than display titles, so renaming `"Money Kernel v2"` never breaks cross-links.

---

## 5. Incremental Migration Path

1. **Phase 1 (Registry & Schema):** Add `src/content/catalog.json`, update `src/content.config.ts` with Zod schemas for `narrative.json`, `architecture.json`, `domainContext`, and `body.md`, and update `src/lib/getProject.ts` with backwards-compatible fallback for existing `01-`..`17-` folders.
2. **Phase 2 (UI & Routing):** Update `/work` and `[slug].astro` to read ordering, grouping, and parent–child breadcrumbs from `catalog.json`, and render grouped module grids on suite pages.
3. **Phase 3 (Pilot on TradeFlow BD):** Migrate `01-tradeflowbd` → `tradeflowbd/` with `architecture.json` (4 kernels, 5 scopes, 15 DB domains) and link `thrift-inventory`, `kbeauty-dropship`, and new module bundles (`proxy-purchase`, `money-kernel`, `inbound-landed-cost`, etc.) in `catalog.json`.
4. **Phase 4 (Cleanup):** Gradually strip numeric prefixes (`02-`..`17-`) and update `scripts/cv-profile.json` sync to consume `catalog.json` `cv.mode` rules.
