## What This Module Owns

- **Profile, Security & Theme Settings:** User profile management, security preferences, theme palettes, and locale switching.
- **Guarded Profile Deletion:** Self-service user profile removal with confirmation and tenant-association alert checks.

```mermaid
flowchart LR
    PRF["<b>Profile Settings</b><br/>User initiates account delete"] -->|"Checks tenants"| ALT["<b>Tenant Alert &amp; Confirm</b><br/>Warns on active tenant links"]
    ALT -->|"Confirmed"| DEL["<b>Profile Deleted</b><br/>User service &amp; store cleanup"]
```
