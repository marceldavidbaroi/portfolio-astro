## Schema-Driven Field Builder & Renderer Flow

**Custom Fields** separates schema authoring from dynamic form rendering so hosts can embed either inline metadata editors or full question-card intake forms while keeping system fields locked.

```mermaid
flowchart LR
  DEF["<b>Field Schema Builder</b><br/>Add, reorder, duplicate & auto-save"] --> GRD["<b>Locked-Field Guards</b><br/>Protect system keys from mutation"]
  GRD --> RND["<b>Dynamic Form Renderer</b><br/>Inline or question-card layouts"]
  RND --> HST["<b>Host Persistence</b><br/>Emit structured values & ticket creation"]
```

- **Flexible Layouts:** Supports both compact inline metadata editing and question-card layouts with section refinements.
- **Streamlined Intake:** Powers Service Desk auto-save configuration and optional confirmation-free automatic ticket creation.
