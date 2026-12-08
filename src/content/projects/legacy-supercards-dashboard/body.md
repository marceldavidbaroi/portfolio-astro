## What This Module Owns

- **Starred & Followed Tasks:** Paginated panels on the home workspace showing tasks the user has starred or followed, with inline unstar and unfollow actions.
- **Office Bounty Leaderboard:** Displays top-3 medal standings, rank-change indicators, and a pinned row for the logged-in user's current position.
- **Team Availability & Status:** Shows today's and yesterday's logged availability hours per teammate alongside backend-synced active status.
- **Announcements & Layout:** Renders announcement countdowns, dynamic scroll-area heights, and deduplicated data loading on login and navigation.

```mermaid
flowchart TD
    AUTH["<b>Authenticated Workspace</b><br/>Login status sync &amp; deduped fetch"] --> TSK["<b>Starred &amp; Followed Tasks</b><br/>Paginated lists with unstar &amp; unfollow"]
    AUTH --> BNT["<b>Office Bounty Standings</b><br/>Top-3 medals, rank delta &amp; user row"]
    AUTH --> AVL["<b>Team Availability</b><br/>Today &amp; yesterday hours + active status"]
```
