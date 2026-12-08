## How Context Switching Works

Field officers land on **Tenant & Branch Context** before entering daily collection workflows (or when switching branches mid-day). The module pairs organization selection from the shared authentication layer with branch loading from the lending API, ensuring every downstream lookup and repayment is scoped to a verified branch.

```mermaid
flowchart LR
  T["<b>Select Tenant</b><br/>Updates active organization"] --> F["<b>Fetch Branches</b><br/>Loads tenant-scoped branches"]
  F -->|"Success"| V["<b>Validate Selection</b><br/>Match saved branch or reset"]
  F -->|"Network / API Error"| C["<b>Clear Stale State</b><br/>Reset branch & show error"]
  V -->|"Branch selected"| G["<b>Enter Collections</b><br/>Pre-scopes list & entry screens"]
```

## Core Capabilities

- **Cascading Tenant-to-Branch Reload:** Changing the active tenant automatically updates the organization context and fetches the matching branch list, clearing any prior branch that does not belong to the new tenant.
- **Persistent Mobile Context:** Saves the chosen branch locally so navigating between the Field Collections List, Collection Entry, and the app header preserves context across screen transitions and restarts.
- **Fail-Safe Error Recovery:** Clears cached branch options and disables the proceed action if a branch fetch fails, displaying the server or connectivity error in a modal dialog.
- **Host-Driven Navigation:** Emits the confirmed tenant and branch selection to the mobile shell, which routes safely to the requested destination or defaults to the daily collections list.
