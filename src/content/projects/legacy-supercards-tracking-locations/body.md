## What This Module Owns

- **Saved & Previous Locations:** Reusable address and location lists for workspace members and entities.
- **Address & Geolocation Dialogs:** Shared location capture dialogs embedded in member details and loan application workflows.

```mermaid
flowchart LR
    MEM["<b>Member Details &amp; Loan Entry</b><br/>Requests address or coordinates"] -->|"Opens"| ADR["<b>Address &amp; Geolocation Dialogs</b><br/>Preserved cooperative name &amp; location state"]
    ADR -->|"Saves"| LOC["<b>Saved Locations</b><br/>Verified address &amp; coordinates"]
```
