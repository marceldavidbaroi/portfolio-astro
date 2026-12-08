Long-horizon execution planner inside **The Commons** that turns high-level goals into gated milestones, concrete work modules, and time-boxed tasks.

## Scope & Core Capabilities

- **Four-Tier Goal Hierarchy:** Organizes work from **Goal** (north star, final outcome, target dates, weekly hours budget) → **Milestone** (ordered stages with `locked`, `in_progress`, `passed`, and `slipped` states plus retrospective notes) → **Module** (workstreams with rich-text note drawers) → **Task** (15–240 minute estimated blocks, actual minutes, and acceptance notes).
- **Definition of Done (DoD) Criteria:** Goal-level and milestone-level acceptance checklists managed alongside milestone ordering in a single architecture view with unsaved-changes guards.
- **Server-Aggregated Directory:** The goals directory reads `total_milestones` and `passed_milestones` directly from a `security_invoker` PostgreSQL summary view using 20-record keyset pagination.
- **Milestone Execution View:** Dedicated execution workspace for updating module statuses, logging actual task time, and recording milestone pass timestamps and retrospectives.

## Goal-to-Task Execution Flow

```mermaid
flowchart LR
  Goal["<b>Goal & DoD</b><br/>North star, budget & criteria"] --> Milestone["<b>Ordered Milestones</b><br/>Locked, active, passed or slipped"]
  Milestone --> Module["<b>Work Modules</b><br/>Status & rich-text spec drawer"]
  Module --> Task["<b>Time-Boxed Tasks</b><br/>15–240 min estimate vs actual"]
```
