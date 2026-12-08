## What This Module Owns

- **Given & Received Bounty Ledgers:** Three-column workspace showing paginated bounties given by the user, bounties received, and the live team leaderboard.
- **Multi-User Awarding & 10-Minute Edit Window:** Lets senders pick a permitted project, category tag, and one or more teammates, confirm total points against their allocated balance, and edit or delete entries within 10 minutes of creation.
- **Period & Mode Leaderboard Filtering:** Supports preset periods (*This Month*, *Last Month*, *Last 6 Months*, *This Year*, *Last Year*) plus validated day/month/year *From–To* ranges across *Points*, *Stars*, and *Position* modes.
- **Drill-Down History & CSV Export:** Clicking any leaderboard member opens a paginated breakdown of their received bounties for the active date range, while admins can export the full filtered leaderboard to CSV.
- **Dashboard Integration:** Surfaces the logged-in user's current rank and top-3 medal standings directly on the main workspace dashboard.

```mermaid
flowchart TD
    AW["<b>Award Bounty Form</b><br/>Project tags, category &amp; multi-user select"] -->|"Validates &gt; 0 pts &amp; balance"| API["<b>Bounty Ledger</b><br/>Records awards &amp; 10-min edit window"]
    API -->|"Refreshes balance &amp; ranks"| LB["<b>Leaderboard &amp; Dashboard</b><br/>Points, Stars &amp; Position modes"]
    PF["<b>Period Filter</b><br/>Presets &amp; day-level From/To range"] -->|"Queries active window"| LB
    LB -->|"Click member row"| DET["<b>Paginated User Breakdown</b><br/>Date-filtered bounty details"]
    LB -->|"Full-dataset fetch"| CSV["<b>CSV Export</b><br/>Mode &amp; range-accurate report"]
```
