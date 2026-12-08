Shared tagging and visual theming infrastructure used across **The Commons** app and admin shells.

## Scope & Core Capabilities

- **Categorized Tag Management:** Resizable side panel (`380px–720px`) for creating, renaming, color-coding, and deleting feature-scoped tag categories and tags, paired with a reusable tag-selector panel for attaching tags to records.
- **Five-Palette Theme Engine:** Supports five curated palettes (*Warm Linen*, *Botanical Sage*, *Quiet Denim*, *Sanctuary Classic*, and *Midnight Basalt*) persisted locally and applied via root `data-theme` attributes and `dark` class toggling.
- **Radial View Transitions:** When supported by the browser, switching palettes animates smoothly in an expanding circle from the user's click coordinates.
- **Zero-Blur Design Tokens:** Shared CSS tokens avoid `backdrop-filter` blur layers so drawers, tables, and canvas views stay responsive at 60–120 FPS.
