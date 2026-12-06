## What This Submodule Owns

- **Polymorphic Record Attachment:** Attaches notes to any tenant-scoped record (such as tasks, bills, shop orders, or shipments) using `(tenant_id, entity_type, entity_id)` without foreign-key coupling, supporting both integer and UUID host IDs.
- **Reusable Embeddable Panel:** Drop-in detail-screen panel supporting chronological listing (`created_at` ascending), trimmed plain-text note submission, empty-state customization, and read-only mode—inheriting the host screen's existing access grants.
- **RPC-Only Writes & Author Soft Delete:** Server RPCs enforce active tenant membership, stamp the caller's email, query a partial active-row index, and restrict soft deletion (`deleted_at`) strictly to the original comment author with no silent edits or hard deletes.
