```mermaid
flowchart LR
  Auth["<b>Auth & Admin</b><br/>Verify role or whitelist on callback"] --> Home["<b>Home Dashboard</b><br/>Load profile-synced widgets & reminders"]
  Auth -->|Admin role| Admin["<b>Admin Console</b><br/>Manage whitelisted member emails"]
  Home --> Shell["<b>Tagging & Theming</b><br/>Shared tag drawers & 5-palette UI"]
```
