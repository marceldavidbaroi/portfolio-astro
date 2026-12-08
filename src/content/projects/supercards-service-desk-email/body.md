## Inbound Sync & Outbound Threading

Scheduled IMAP polling checks configured stream mailboxes, evaluates sender policies, and routes each message either to an existing ticket thread or a new ticket with an automatic acknowledgement.

```mermaid
flowchart LR
  IMAP["<b>Scheduled IMAP Poll</b><br/>Fetch unread mail & sync health"] --> MATCH["<b>Thread & Policy Check</b><br/>Match ticket thread or sender rules"]
  MATCH --> TKT["<b>Ticket / Comment</b><br/>Append reply or open new ticket"]
  TKT --> OUT["<b>Outbound Mailer</b><br/>Auto-ack, templates & canned replies"]
```

- **Sync Health Visibility:** Surfaces mailbox connection status, last-sync timestamps, and ingestion errors directly in the configuration shell.
- **Unified Responses:** Agents reply from the ticket window using tenant email templates and reusable canned responses while preserving email thread headers.
