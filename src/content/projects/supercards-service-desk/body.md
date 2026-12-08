## Submodule Handoff Flow

Service Desk connects four specialized workflows through a unified backend-for-frontend (BFF) and role-based permission boundary: customer and internal **Intake** (embeddable widget, public forms, and IMAP mailboxes) feeds **BFF Routing & RBAC**, which normalizes requests into the **Agent Inbox & SLA** queue and dispatches **Outbound Replies & Cross-Environment Proxies**.

```mermaid
flowchart LR
  IN["<b>Intake Channels</b><br/>Widget, Public Form & IMAP Sync"] --> BFF["<b>BFF Routing & RBAC</b><br/>Tenant scope, stream & sender rules"]
  BFF --> IB["<b>Agent Inbox & SLA</b><br/>Triage, filters, floating details & SLAs"]
  IB --> OUT["<b>Outbound & Proxy</b><br/>Threaded replies & cross-env routing"]
```

- **Intake & Widget:** Captures requests via reCAPTCHA-protected public forms, scheduled IMAP mailbox polling, and an embeddable lifebuoy support widget with host diagnostics.
- **Streams & Configuration:** Guides administrators through a multi-step stream setup wizard, ticket categories, stream tags, sender policies, and mailbox sync health monitoring.
- **Agent Inbox & SLA:** Gives agents saved multi-criteria filter preferences, floating ticket detail windows, inline ticket reference and title editing, bulk actions, ticket transfers, and SLA tracking.
- **Email & Outbound Replies:** Matches threaded customer emails, sends auto-acknowledgements and outbound replies using shared email templates and canned responses, and proxies cross-environment tickets server-to-server.
