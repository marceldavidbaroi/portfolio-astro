## Submodule Handoff Flow

**Tag Management** powers taxonomy and tagging across Supercards: tenant-scoped **Tag Categories & Sort Rules** feed three specialized **Tag Chooser** surfaces (**Popup**, **Menu**, and **Rich Dropdown**), which write through **Tag Assignment** and render via **Tag Chips**.

```mermaid
flowchart LR
  CAT["<b>Tag Categories & Sort Rules</b><br/>Nested categories & deterministic order"] --> CH["<b>Tag Choosers</b><br/>Popup, inline menu & rich dropdown"]
  CH --> ASN["<b>Tag Assignment</b><br/>Single & multi-select taggings"]
  ASN --> CHP["<b>Tag Chips</b><br/>Light/dark palette & overflow badges"]
```

- **Tag Chooser Popup (Creator):** Full-featured nested-category chooser popup for bulk and detail-panel tagging.
- **Tag Chooser Menu & Rich Dropdown:** Compact inline pickers for task rows, ticket queues, and table cells.
- **Tag Assignment & Tag Chips:** Manages polymorphic card/ticket taggings and renders theme-aware tag chips across light and dark modes.
