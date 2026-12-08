Interactive Entity-Relationship Diagram (ERD) and database schema study studio inside **The Commons**, built to handle 100+ table schemas without client lag or request waterfalls.

## Scope & Core Capabilities

- **SQL DDL & Shorthand Parser:** Imports `CREATE TABLE` statements or live shorthand syntax in a modal or table editor drawer, and supports **Update via SQL** to reconcile schema edits in place.
- **Interactive Svelte Flow Canvas:** Renders custom table nodes, color-coded hierarchical group nodes (parent/child groups with many-to-many table membership and per-group positions), and draggable sticky-note nodes.
- **On-Demand Foreign-Key Neighbor Discovery:** Focusing a table queries a PostgreSQL RPC to pull all incoming and outgoing foreign-key neighbor tables across the full diagram without loading unrelated tables.
- **Contextual Study Notes:** Attach markdown/text notes directly to a specific table, a domain group, or the diagram canvas.

## Lazy-Loading & Single-Roundtrip RPC Pipeline

Large schemas load in bounded, group-scoped slices rather than fetching every table upfront:

```mermaid
flowchart LR
  Overview["<b>Diagram Overview RPC</b><br/>Metadata, groups, counts & notes"] --> GroupBundle["<b>Group Bundle RPC</b><br/>Tables for group & sub-groups"]
  GroupBundle --> FocusTable["<b>Table Neighbors RPC</b><br/>Incoming & outgoing FK tables"]
  SqlEdit["<b>Update via SQL</b><br/>Parse DDL & reconcile in place"] --> FocusTable
```
