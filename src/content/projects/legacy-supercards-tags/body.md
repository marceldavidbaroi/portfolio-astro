## What This Module Owns

- **Tag-Organized Boards & Card Tables:** Structured card tables and task boards grouped by tags, categories, and custom fields.
- **Bulk Table Import & Export:** Toolbar export/import actions with a guided upload dialog and downloadable sample template.
- **Tag Lifecycle & Settings:** Active and archived tag management with archive/unarchive toggles and drag-and-drop movement between lists.

```mermaid
flowchart LR
    TBL["<b>Card Table &amp; Filters</b><br/>Starred tasks, MMM DD dates &amp; stable scroll"] -->|"Export / Import"| IMP["<b>Bulk Import Dialog</b><br/>Sample template &amp; batch upload"]
    SET["<b>Tag Settings</b><br/>Active &amp; archived tag lists"] -->|"Drag-and-drop / Archive"| CAT["<b>Synced Categories</b><br/>Updated active &amp; archived state"]
```
