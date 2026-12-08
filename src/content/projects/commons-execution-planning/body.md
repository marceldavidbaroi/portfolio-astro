```mermaid
flowchart LR
  Goals["<b>Goals & Milestones</b><br/>North star, DoD, modules & 15–240m tasks"] --> ExecDB["<b>PostgreSQL Execution Layer</b><br/>Trigger counts, summary views & RLS"]
  Tasks["<b>Tasks & Lists</b><br/>Nested lists, 4-mode cursors & calendar"] --> ExecDB
  Tasks --> Chips["<b>Cross-Task Backlinks</b><br/>Live task chips & bundle trash restore"]
```
