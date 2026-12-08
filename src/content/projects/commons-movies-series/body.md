Film and TV series tracking library inside **The Commons**, pairing a private personal rating/watch-progress layer with on-demand metadata hydration from TMDB.

## Scope & Core Capabilities

- **Authenticated TMDB Edge Proxy:** Server-side Supabase Edge Function handles search, single-title hydration, batch import hydration, and related recommendations—returning lean metadata (posters, YouTube trailer keys, genres, origin countries, IMDb IDs, and season episode counts) without exposing API keys.
- **Watched, Watchlist, Dropped & Recommendations:** Four primary views plus a detail page for personal ratings (`0.5–10.0`), rewatch counts, audience recommendation tags (`partner`, `friends`, `family`, `cinephiles`, `solo_rewatch`), notes, and per-season episode checkboxes for series.
- **Multi-Facet Sidebar & Keyset Sorting:** Filters by media type, language, origin country, genre, release era, rating tier, audience, tags, and trigram title search, backed by GIN indexes and composite cursor indexes.
- **Database Write Normalization & Facet RPC:** Write triggers clean/deduplicate tags and derive IMDb/Letterboxd links automatically, while a single PostgreSQL RPC returns all sidebar facet counts.

## TMDB Hydration & Storage Flow

```mermaid
flowchart LR
  Import["<b>Search or Bulk Import</b><br/>Title or TMDB ID"] --> Proxy["<b>TMDB Edge Proxy</b><br/>Authenticate & fetch lean metadata"]
  Proxy --> Trigger["<b>DB Write Trigger</b><br/>Normalize tags & derive IMDb/Letterboxd URLs"]
  Trigger --> Library["<b>Personal Library</b><br/>Ratings, series progress & facets"]
```
