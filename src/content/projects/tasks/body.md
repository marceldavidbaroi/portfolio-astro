```mermaid
flowchart TD
  Log["<b>Bullet Journal Entry</b><br/>Task (• / ×), Event (○), or Note (-)"]
  Rules["<b>Entry Type Rules</b><br/>Tasks require status & priority; Events/Notes keep them null"]
  Assign["<b>Team Assignment & Projects</b><br/>App-scoped assignees & owner-managed project buckets"]
  Feed["<b>Cursor-Paginated Work Log</b><br/>Server-side filters, quick completion toggle & client grouping"]
  Drawer["<b>Detail Drawer & Comments</b><br/>Edit metadata & discuss via shared comment threads"]

  Log --> Rules
  Rules --> Assign
  Assign --> Feed
  Feed --> Drawer
```
