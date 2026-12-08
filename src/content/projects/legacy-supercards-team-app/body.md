## What This Module Owns

- **Team App Directory:** Browsable workspace app catalog with user-owned filtering and card-level actions.
- **App Creation & Ratings:** Creating workspace apps from published tags and prompting users to rate apps.

```mermaid
flowchart LR
    DIR["<b>App Directory</b><br/>User-owned filter &amp; styled cards"] -->|"Create from published tags"| CRT["<b>App Creation</b><br/>Workspace-ready apps"]
    DIR -->|"Rate"| RAT["<b>App Rating Prompt</b><br/>Member feedback"]
```
