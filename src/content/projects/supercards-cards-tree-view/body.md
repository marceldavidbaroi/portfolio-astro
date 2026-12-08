## Tag-Filtered Subtree Hydration & Incremental Expansion

Large task hierarchies avoid loading entire trees upfront by paginating child nodes on expand, while tag-filtered views hydrate matching subtrees from their root ancestors so users never lose parent context.

```mermaid
flowchart LR
  FLT["<b>Tag Filter & Prefs</b><br/>Persisted per-user tree filters"] --> HYD["<b>Root Subtree Hydration</b><br/>Fetch matching paths from root nodes"]
  HYD --> RND["<b>Context-Aware Tree</b><br/>Highlight matches, mute ancestors"]
  RND --> PAG["<b>On-Demand Child Paging</b><br/>Load deeper branches on expand"]
```

- **Muted Ancestor Context:** Non-matching parent cards remain visible in muted styling to preserve hierarchy without cluttering matching tasks.
- **Split-Pane Integration:** Selecting any node opens the side-pane editor directly alongside the tree with skeleton loading and auto-closing date pickers.
