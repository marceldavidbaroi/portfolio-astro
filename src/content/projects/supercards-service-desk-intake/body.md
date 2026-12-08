## Public Intake & Cross-Environment Routing

Requests enter from either a themed public form or an embedded in-app lifebuoy widget, attach host diagnostics or screenshots, and route either directly into the local tenant stream or across environments via a server-to-server proxy.

```mermaid
flowchart LR
  EXT["<b>Public Form / Widget</b><br/>reCAPTCHA, diagnostics & drafts"] --> BFF["<b>Intake BFF</b><br/>Verify origin & destination stream"]
  BFF --> LOC["<b>Local Stream Inbox</b><br/>Create ticket & attachments"]
  BFF --> PRX["<b>Cross-Env Proxy</b><br/>Bearer-auth server-to-server relay"]
```

- **Host Diagnostics & Drafts:** The slide-out widget captures browser/app context, supports annotated screenshots, and preserves unsent drafts locally.
- **Safe Cross-Environment Relay:** Sister deployments forward tickets and attachments server-to-server so destination URLs and credentials never reach the browser.
