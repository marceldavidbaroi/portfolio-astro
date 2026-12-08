## Visual Form Builder & Visitor Rendering Flow

**Web Form** pairs a Google Forms-style editing canvas with a multi-page visitor renderer, protecting required requester contract fields and validating file uploads end-to-end.

```mermaid
flowchart LR
  ED["<b>Visual Form Canvas</b><br/>Questions, sections, themes & banner crop"] --> CNT["<b>Contract & Field Guards</b><br/>Protect required email & upload rules"]
  CNT --> VIS["<b>Multi-Page Visitor Preview</b><br/>Section navigation & live rendering"]
  VIS --> SUB["<b>Service Desk / Host Submit</b><br/>Auto-save & validated payload"]
```

- **Rich Question Types:** Supports choice options, grids, linear scales, ratings, and validated file uploads with delete-undo and auto-save.
- **Theming & Banner Cropping:** Includes theme presets, interactive aspect-ratio banner cropping, branding footers, and live visitor previews.
