Personal YouTube-backed music library and persistent audio player inside **The Commons**, designed to keep playback running across every route while surfacing fresh tracks without repetition.

## Scope & Core Capabilities

- **Persistent Cross-Route Player:** Global player bar mounted in the main app shell keeps playback, queue controls, and play-count telemetry active while navigating across Wiki, Tasks, or ERD views.
- **Multi-Facet Array & Trigram Filtering:** Filter rail supporting multi-select array overlaps (`language`, `genre`, `version`, `vibe`), energy/rating thresholds, `needs_attention` link-health flags, and trigram title/artist search.
- **Randomized Catalog Discovery:** Initial catalog loads sample a random timestamp cursor inside the filtered range (with top-of-list fallback) so browsing doesn't always start with the same newest 20 songs.
- **Bulk Spreadsheet Import & Link Health:** Chunked 100-row spreadsheet import deduplicated per YouTube ID, plus one-click marking of broken or inactive tracks.

## Anti-Repeat Weighted Shuffle

Shuffle mode delegates queue assembly to a PostgreSQL RPC that weights candidates by `rating × random()` and enforces a 12-hour cooldown before automatically relaxing it for small filtered pools:

```mermaid
flowchart LR
  Filters["<b>Active Filters</b><br/>Array overlaps, energy & rating"] --> Cooldown["<b>12h Cooldown Shuffle</b><br/>Weight by rating × random()"]
  Cooldown -->|Matches found| Queue["<b>Play Queue (30)</b><br/>Record play & timestamp"]
  Cooldown -->|0 matches| Fallback["<b>Zero-Cooldown Retry</b><br/>Prevent empty queue on small pools"]
  Fallback --> Queue
```
