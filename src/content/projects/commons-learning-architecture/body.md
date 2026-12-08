```mermaid
flowchart LR
  Flashcards["<b>Flashcards SRS</b><br/>Custom schemas, SM-2 queue & CSV/XLSX import"] --> StudyCore["<b>PostgreSQL Study Engine</b><br/>Security-invoker views & single-roundtrip RPCs"]
  ERD["<b>ERD Studio</b><br/>SQL DDL parser, groups & FK neighbors"] --> StudyCore
```
