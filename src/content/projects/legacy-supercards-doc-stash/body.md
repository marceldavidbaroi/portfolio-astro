## What This Module Owns

- **Site & Section Authoring:** Authenticated workspace pages for creating documentation sites, organizing top-level sections, and linking tagged documents.
- **Slug-Routed Public Preview:** Unauthenticated reader portal resolving tenant, site, section, and document slugs with automatic first-item selection and copyable heading hash links.
- **Recursive Document Tree & Scrollable Tabs:** Horizontally scrollable top section tabs and a recursive left-hand tree supporting nested parent–child documents and grouped subsections.
- **On-This-Page Outline & Markdown Media:** Transparent right-hand heading outline with click-to-scroll and scroll-to-top controls (hidden when empty), alongside inline image and video rendering from Markdown.

```mermaid
flowchart TD
    AUTH["<b>Site &amp; Section Builder</b><br/>Authenticated site setup &amp; tagging"] -->|"Publishes site slug"| PUB["<b>Public Site Preview</b><br/>Tenant, site, section &amp; doc slugs"]
    PUB --> TABS["<b>Scrollable Section Tabs</b><br/>Overflow arrows &amp; section switching"]
    TABS --> TREE["<b>Recursive Document Tree</b><br/>Parent–child hierarchy &amp; groups"]
    TREE -->|"Selects document"| DOC["<b>Markdown Previewer</b><br/>Rendered docs, images &amp; videos"]
    DOC -->|"Extracts headings"| TOC["<b>On-This-Page Outline</b><br/>Hash links &amp; smooth scroll"]
```
