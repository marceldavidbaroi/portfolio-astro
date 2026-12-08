## Layered Modal & Overlay Stacking Flow

**Dialogue** governs modal card layout and overlay layering across Supercards—pinning headers and unified footer actions within a `90vh` viewport cap while ensuring nested menus and search overlays layer above active backdrops.

```mermaid
flowchart LR
  MOD["<b>Modal Card Shell</b><br/>Pinned header & unified footer"] --> BDY["<b>90vh Scrollable Body</b><br/>Independent flex-column scroll"]
  BDY --> OVL["<b>Nested Overlay Stack</b><br/>Select menus, timers & global search"]
  OVL --> ZIX["<b>Coordinated Z-Index</b><br/>Always layer above active backdrop"]
```

- **Scrollable Nested Menus:** Restores native scrolling inside tag-filter and confirmation dialog dropdowns without clipping.
- **Unified Footer Actions:** Standardizes slotted and default footer action buttons across consuming feature packages.
