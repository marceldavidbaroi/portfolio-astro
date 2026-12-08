## Daily Collection Queue Flow

Once a branch is active, **Field Collections List** loads that branch's cooperatives and daily collection schedule, summarizes branch-wide totals at the top, and renders a paginated mobile card queue with status-gated actions.

```mermaid
flowchart LR
  B["<b>Active Branch & Date</b><br/>Day stepper or calendar picker"] --> Q["<b>Fetch Cooperatives & Queue</b><br/>Branch, coop & search filters"]
  Q --> S["<b>Summary Bar</b><br/>Total Due · Collected · Rem. Due"]
  Q --> L["<b>Mobile Card List</b><br/>25 rows/page with status badges"]
  L -->|"Has phone"| P["<b>Call Member</b><br/>One-tap +88 dialer launch"]
  L -->|"Status is Pending"| E["<b>Collect Action</b><br/>Opens Collection Entry with context"]
```

## Core Capabilities

- **Live Branch Summary Bar:** Displays real-time `Total Due`, `Collected`, and `Rem. Due` figures formatted in Bangladeshi Taka (`৳`) for the selected branch, date, and cooperative.
- **Day-by-Day Date Navigation:** Steps backward or forward one day at a time or jumps to any date via an inline calendar picker, automatically resetting to page 1.
- **Multi-Mode Borrower Search & Cooperative Filtering:** Searches by `Member ID`, `NID` (National ID), or `Name` alongside a branch-scoped cooperative selector (inline on wider screens, filter sheet on mobile).
- **Status-Gated Actions & Amount Rules:** Enables `Collect` only for `Pending` rows, keeps `Upcoming` rows visible but disabled, hides `Collect` for `Paid` and `Overdue` rows, and handles both standard installment-plus-savings and savings-only schedules.
- **One-Tap Member Calling:** Normalizes member phone numbers with the `+88` country prefix so officers can dial borrowers directly from any collection card.
