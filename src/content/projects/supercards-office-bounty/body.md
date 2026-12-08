## Recognition, Allocations & Leaderboard Flow

**Office Bounty** combines manual peer/manager awards and event-driven rule triggers into a single tenant-scoped recognition ledger feeding paginated leaderboards and period exports.

```mermaid
flowchart LR
  ACT["<b>Manual Award / Rule Trigger</b><br/>Multi-tier bounties & Slack penalties"] --> BAL["<b>Allocation & Balance Check</b><br/>Verify giver pool & tenant auth"]
  BAL --> LED["<b>Recognition Ledger</b><br/>Points, coins, stars & monthly totals"]
  LED --> EXP["<b>Leaderboard & Period Export</b><br/>Paginated rankings & filtered reports"]
```

- **Multi-Tier Awards & Penalties:** Supports points, silver, platinum, and gold coins alongside tag-backed Slack-style penalties.
- **Paginated Leaderboards & Exports:** Provides paginated rankings with loading states, consistent user avatars, unified given-bounty dialogs, and period-filtered exports.
