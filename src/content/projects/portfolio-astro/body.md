## How It Works

Instead of building separate sites for software engineering, STEM teaching, and machine learning research, this portfolio uses one shared design system and adapts its front door to the visitor.

A single homepage routes between four shareable URL modes—**Developer**, **Educator**, **Researcher**, and **Stories & Gallery**—swapping the hero framing, subtle background color wash, and visible sections while keeping the split-face portrait, navigation, and contact footer consistent.

```mermaid
flowchart LR
  SRC["<b>Typed Content & Catalog</b><br/>7 collections & project hierarchy"] --> ZOD["<b>Build-Time Validation</b><br/>Schemas, ownership & link checks"]
  ZOD --> SSG["<b>Static Astro Build</b><br/>20 routes · 68 components · Light/Dark"]
  ZOD --> CV["<b>Automation Scripts</b><br/>Master CV export & image sync"]
  SSG --> CF["<b>Cloudflare Pages</b><br/>4 URL modes & command palette"]
```

---

## Key Engineering Choices

### 1. Static First, Interactive Where Needed
Every page compiles to pure HTML and scoped CSS at build time. Interactive features—like switching between the four homepage modes, toggling Light/Dark themes, filtering the work grid, and opening the keyboard command palette (`Cmd+K`)—run as small, isolated client scripts. Heavy libraries like Mermaid diagramming are loaded lazily only on pages that actually contain a diagram.

### 2. Modular Case-Study Depth
The portfolio hosts everything from small standalone tools to a 60+ page enterprise ERP hierarchy. Rather than forcing every project into the same rigid template:
- **Central hierarchy:** One catalog file defines whether a project is standalone or part of a Suite → Module → Submodule tree.
- **Modular chapters:** The page layout automatically shows only the chapters a project provides—so a multi-module ERP can include shared kernels and persona canvases, while a standalone app stays focused on its real trade-offs and walkthrough.

### 3. Single Source of Truth for CV & Media
Manual resume edits always fall behind live project updates. A dedicated export script reads the exact same content collections and catalog hierarchy that power the website to generate an up-to-date plain-text master CV, while a media-sync script measures image dimensions and orientations so gallery layouts never shift on load.
