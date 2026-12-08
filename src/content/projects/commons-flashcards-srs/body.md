Spaced-repetition study system inside **The Commons**, modeled on the SM-2 scheduling algorithm with custom card schemas and server-side deck analytics.

## Scope & Core Capabilities

- **Nested Decks & Server-Aggregated Stats:** Hierarchical decks with configurable daily new/review caps, learning steps, and leech thresholds; deck cards display `total`, `new`, and `due` counts from a PostgreSQL summary view.
- **Custom Card Types & Reverse Generation:** User-defined field schemas with optional reverse-card flags so one note can generate both forward and reverse study cards.
- **Study Queue, Due Today & Deck Reports:** Cross-deck due-today triage, interactive card viewer with four-button rating bar (`Again`, `Hard`, `Normal`, `Easy`), card preview drawer, and per-deck review reports.
- **Bulk CSV/XLSX Import:** Spreadsheet upload workflow with field mapping and batch note creation via a single database RPC.

## SM-2 Scheduling State Machine

The TypeScript scheduler and PostgreSQL review RPC share identical state-transition math, recording every review in an append-only log:

```mermaid
flowchart LR
  New["<b>New & Learning</b><br/>Intraday step progression"] -->|Graduate| Review["<b>Graduated Review</b><br/>Interval × ease factor (min 1.30)"]
  Review -->|Again below threshold| Relearn["<b>Relearning</b><br/>Reset step, reduce ease by 0.20"]
  Relearn -->|Complete steps| Review
  Review -->|Lapses reach threshold| Leech["<b>Auto-Suspended</b><br/>Flagged as leech"]
```
