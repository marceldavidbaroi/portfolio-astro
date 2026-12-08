## What This Module Owns

- **Meet N Sync & Topics Retro:** Authenticated workspace for organizing meetings, participants, agenda topics, linked tasks, and retrospective views.
- **External Meeting Preview:** Unauthenticated read-only preview route for sharing meeting details and print-formatted summaries.

```mermaid
flowchart LR
    MTG["<b>Meet N Sync Workspace</b><br/>Meetings, topics &amp; filter pagination"] -->|"Share link"| EXT["<b>External Preview</b><br/>Unauthenticated read-only &amp; print view"]
```
