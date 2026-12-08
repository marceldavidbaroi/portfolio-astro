## Template Authoring & Variable Validation Flow

**Email Template** provides a Gmail-style rich-text composer where admins and agents insert clickable placeholder chips, validate required variables, and preview rendered output with sample data.

```mermaid
flowchart LR
  ED["<b>Rich-Text Composer</b><br/>Optional subject & formatting toolbar"] --> CHP["<b>Variable Placeholder Chips</b><br/>Insert dynamic fields on click"]
  CHP --> VAL["<b>Validation & Sample Preview</b><br/>Verify required variables & test data"]
  VAL --> PAY["<b>Structured Payload</b><br/>Emit to templates or canned replies"]
```

- **Dual-Mode Usage:** Supports both full email templates (with subject line) and Service Desk canned responses (body-only).
- **Reliable Bundling:** Resolves production stylesheet bundling so host apps render rich-text formatting consistently.
