Multi-tabbed personal wiki and networked knowledge graph inside **The Commons**, designed for fast writing, structured folder organization, and reliable link integrity.

## Scope & Core Capabilities

- **Tabbed Workspace & Command Palette:** Activity ribbon, multi-tab bar, split-pane layout, and keyboard command palette for switching between notes, folders, and the graph view without losing context.
- **Rich-Text Editor with `[[Wiki-Link]]` Autocomplete:** TipTap-powered editor supporting tables, task lists, code blocks, debounced autosave, and inline `[[` title suggestions that link directly to active notes.
- **Recursive Folder Tree & Safe Trash:** Nested folder explorer with drag-free move modals, inline renaming, and a two-option folder delete flow—either cascading soft-delete to all child folders and notes, or promoting children up before removing the folder—paired with a recycle bin for restore or permanent purge.
- **Context Dock & Force-Directed Graph:** Side dock showing outgoing links, incoming backlinks, and a local neighborhood graph for the active note, plus a full-screen global graph with interactive physics controls.

## Database-Synced Link & Trash Integrity

Rather than computing backlinks only in the browser, the database parses `[[Title]]` tokens on save and manages connection visibility atomically across soft-deletes and restores:

```mermaid
flowchart LR
  Edit["<b>Note Saved</b><br/>Extract [[Title]] links in DB"] --> Sync["<b>Active Edges</b><br/>Sync outgoing links, block self-links"]
  Trash["<b>Note Trashed</b><br/>Release title & hide edges"] --> Restore["<b>Note Restored</b><br/>Re-enable edges if peer is active"]
```

- **Zero-Refetch State:** Creating, renaming, moving, or saving notes updates the in-memory workspace immediately from returned database records without re-fetching the folder tree.
