An invite-only personal operating system and engineering workbench built with Svelte 5, SvelteKit 2, PostgreSQL, and Cloudflare Pages.

## System Architecture & Domain Scope

**The Commons** organizes personal knowledge, execution, technical study, and media/asset curation into **five domain modules** sharing one authenticated shell, theme engine, and PostgreSQL database:

```mermaid
flowchart LR
  Platform["<b>Platform Shell & Core</b><br/>OAuth, whitelist, widgets & themes"] --> Knowledge["<b>Knowledge & Notes</b><br/>Wiki graph & quick scratchpad"]
  Platform --> Execution["<b>Tasks & Goals</b><br/>Nested lists, calendar & milestones"]
  Platform --> Learning["<b>SRS & Schema Study</b><br/>SM-2 flashcards & SQL ERDs"]
  Platform --> Media["<b>Media & Assets</b><br/>Music, TMDB movies & gear costs"]
```

- **Platform Shell & Core Systems:** Dual-door Google OAuth (member and admin), invite-only whitelist verification, isolated Admin Console, profile-persisted Home Dashboard widgets, universal categorized tag drawers, and a five-palette View Transition theme engine.
- **Knowledge & Note-Taking:** Separates structured, multi-tabbed `[[wiki-link]]` knowledge graphs from fast, passcode-locked scratchpad capture.
- **Tasks & Goal Execution:** Pairs nested task lists, four indexed sort modes, calendar views, and cross-task backlinks with four-tier milestone-gated goal planning.
- **Spaced Repetition & Schema Study:** Combines an SM-2 flashcard engine (custom card schemas, leech suspension, bulk spreadsheet import) with a lazy-loaded SQL DDL ER diagramming studio.
- **Media Libraries & Personal Assets:** Streams anti-repeat music queues across routes, hydrates film and TV season metadata through an authenticated TMDB Edge proxy, and tracks net daily hardware depreciation.

## Core Engineering Innovations

- **Zero-Refetch State Layer:** Every create, update, and delete operation requests the mutated row back from PostgreSQL and updates the in-memory Svelte 5 Runes store in place—eliminating post-mutation loading spinners and redundant list fetches.
- **Database-Synced Knowledge & Task Graphs:** Wiki `[[Title]]` links and task-reference chips are maintained in PostgreSQL edge tables so backlinks, local graphs, and soft-delete/restore visibility stay consistent without client-side full-text scans.
- **Lazy-Loaded 100+ Table ER Studio:** Large schemas load in three bounded, single-roundtrip PostgreSQL RPCs (diagram overview, hierarchical group bundle, and focused foreign-key neighbors) and reconcile live SQL DDL edits in place.

## Database Design & Concurrency

- **69 SQL Migrations & Strict RLS:** Every table enables Row-Level Security scoped to the authenticated user ID, backed by security-invoker views and RPCs for counts, facets, and shuffle queues.
- **100% Keyset Pagination:** Offset pagination is prohibited across all modules; every feed uses 20-record keyset cursors matched to partial composite indexes.
- **Trigger-Normalized Integrity:** Database triggers maintain active task counts on nested lists, normalize media tags and external IMDb/Letterboxd links, and enforce 15–240 minute time boxes on goal tasks.

## Performance Benchmarks & Reliability

- **Zero-Blur 60–120 FPS UI:** Shared stylesheets prohibit `backdrop-filter` blur layers so drawers, force-directed graphs, and Svelte Flow canvases stay responsive.
- **Automated Parity & Domain Tests:** 16 Vitest unit and integration suites verify SM-2 scheduling parity between TypeScript and PostgreSQL, SQL DDL parsing, and asset depreciation/warranty math.

## Lessons Learned & Architectural Retrospective

- **Separating Capture from Structure:** Splitting quick scratchpad notes from the networked wiki kept the knowledge graph intentional while preserving instant capture.
- **Moving Aggregations to PostgreSQL:** Computing deck statistics, milestone progress, media facets, and asset totals in views and RPCs prevented bloated client payloads as libraries grew.
