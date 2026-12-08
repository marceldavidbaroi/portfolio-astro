## What This Module Owns

- **Time Entries & Timesheets:** Daily and weekly time-logging workflows categorized by tag-based project categories.
- **Monthly Reporting:** Persisted user preferences for project, year, and month filters across report sessions.
- **Team Availability Dashboard:** At-a-glance view of each team member's today's and yesterday's availability hours.

```mermaid
flowchart LR
    ENT["<b>Time Entries &amp; Sheets</b><br/>Tag-based project categories"] -->|"Aggregates hours"| RPT["<b>Monthly Report</b><br/>Saved project, year &amp; month filters"]
    ENT -->|"Live status &amp; hours"| AVL["<b>Dashboard Availability</b><br/>Today &amp; yesterday hours per member"]
```
