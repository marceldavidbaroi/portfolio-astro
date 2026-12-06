## What This Submodule Owns

- **Five Scoped Login Surfaces:** Dedicated sign-in routes, splash themes, and Open Graph metadata for `platform` (superadmins), `app` (company staff), `shop` (buyers and resellers across catalog, stock, and dropship storefronts), `investor` (read-only capital partners), and `proxy` (proxy customers and suppliers), plus automatic redirects from legacy auth URLs.
- **Three Actor Models & Group Selection:** Maps tenant memberships, shop customer-group memberships, and proxy people-group memberships into one versioned access snapshot. Restores a staff member's last chosen workspace company on login, and routes multi-group shop or proxy users through a group-picker screen before entering the portal.
- **OAuth Callback & Mobile App Handoff:** Completes web OAuth sessions and supports deep-link handoff (`intent://` on Android and custom URL schemes on iOS) for the companion Thrift warehouse mobile app.
- **Pre-Route Guards & 403 Protection:** Validates active tenant status, slug consistency, role inheritance, and effective module-action grants before mounting routes, while deduplicating server `403 Forbidden` warning dialogs and wiping workspace storage on forced logout.

```mermaid
flowchart TD
    REQ["<b>Scoped Login URL</b><br/>platform, app, shop, investor, or proxy"] -->|"OAuth &amp; callback"| ACT{"<b>Actor &amp; Tenant Check</b><br/>Resolves membership &amp; active company"}
    ACT -->|"Inactive or no membership"| ERR["<b>Blocked / Login</b><br/>Clears stale workspace state"]
    ACT -->|"Mobile warehouse app"| APP["<b>Native Deep Link</b><br/>Android intent / iOS scheme handoff"]
    ACT -->|"Multi-group shop or proxy"| GRP["<b>Group Selection</b><br/>Pick active customer or people group"]
    ACT -->|"Single scope &amp; workspace"| GRD{"<b>Pre-Route Access Guard</b><br/>Scope, slug, role &amp; module grants"}
    GRP --> GRD
    GRD -->|"Denied"| DEN["<b>Safe Redirect</b><br/>Scoped login or fallback"]
    GRD -->|"Allowed"| ENT["<b>Enter Workspace</b><br/>Scope-themed layout &amp; grants"]
```
