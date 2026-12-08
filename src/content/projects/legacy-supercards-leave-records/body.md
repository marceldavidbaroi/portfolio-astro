## What This Module Owns

- **Leave & Holiday Management:** Employee leave applications, pending approvals, leave balances, and company holiday calendars.
- **Workspace Announcements:** Typed announcements with image attachment support powered by the platform media manager and file uploader.

```mermaid
flowchart LR
    ADM["<b>HR / Workspace Admin</b><br/>Selects type &amp; writes notice"] -->|"Attach image"| MED["<b>Media Manager &amp; Uploader</b><br/>Shared platform image picker"]
    MED -->|"Publish"| ANN["<b>Announcements Feed</b><br/>Typed notices with aligned dialog UI"]
```
