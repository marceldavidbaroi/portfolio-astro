## What This Submodule Owns

- **Header Bell & Paginated Inbox:** Serves an 8-item header bell preview with live unread badge counts alongside a full paginated inbox (20 items/page, unread-only filter) across both `app` staff and `shop` buyer surfaces.
- **Realtime & Focus-Stale Sync:** Subscribes to user/tenant realtime events with 2-second debounced refreshes and 60-second window-focus staleness checks, updating preview and inbox read states together.
- **Tenant-Prefixed Deep Links:** Resolves `link_path` targets with the active tenant slug and displays operating-company context so clicking an alert navigates directly to the right order, bill, or shipment.
- **Channel & Browser Push Preferences:** Provides a dedicated preferences screen for toggling browser push (`FCM`), email, and Telegram channels, plus a feature kill-switch that cleanly short-circuits RPCs and redirects routes when disabled.

```mermaid
flowchart TD
    EVT["<b>Domain Event</b><br/>Order, shipment, or alert"] -->|"Server enqueue"| DB["<b>Tenant Inbox</b><br/>Recipient rows &amp; unread count"]
    DB -->|"Realtime (2s debounce)"| BEL["<b>Header Bell</b><br/>8-item preview &amp; badge"]
    DB -->|"Paginated RPC"| INB["<b>Notification Inbox</b><br/>20/page &amp; unread filter"]
    DB -->|"Opt-in channel_push"| PSH["<b>FCM Web Push</b><br/>Browser alert delivery"]
    BEL -->|"Tenant-prefixed link"| REC["<b>Source Record</b><br/>App or shop detail route"]
    INB -->|"Mark read / all read"| DB
```
