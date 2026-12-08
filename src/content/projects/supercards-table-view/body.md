## Grouped Table & Inline Picker Flow

**Table View** renders paginated card and ticket grids with persisted group-by headers, intentional row-click filtering, and inline assignee and date pickers.

```mermaid
flowchart LR
  VW["<b>Saved View & Group-By</b><br/>Assignee, creator or tag grouping"] --> TBL["<b>Paginated Table Grid</b><br/>Grouped headers, avatars & due dates"]
  TBL --> CLK["<b>Intentional Click Filter</b><br/>Ignore overlay-dismiss clicks"]
  CLK --> ACT["<b>Detail Pane / Inline Picker</b><br/>Auto-closing dates & menu assignees"]
```

- **List-View Parity:** Shares group-by sorting semantics and saved-view persistence with list views.
- **Inline Ergonomics:** Adds contextual due-date indicators, auto-closing date pickers, menu-only assignee pickers, and restored creator avatars.
