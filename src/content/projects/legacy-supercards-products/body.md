## What This Module Owns

- **Catalog Management & Approvals:** Internal product creation, bulk import, category tagging, and approval workflows.
- **Public Storefront Browsing (`/store`):** Public e-commerce product browse page with incremental lazy loading.

```mermaid
flowchart LR
    CAT["<b>Merchant Catalog</b><br/>Approved products &amp; categories"] -->|"Public /store API"| BRW["<b>Public Browse Page</b><br/>Incremental lazy-loaded storefront"]
```
