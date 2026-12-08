## System Architecture & Domain Scope

WildPlan was built over nine weeks (**June 14 – August 15, 2025**, 83 commits) in three distinct phases:

1. **June 14 – June 23, 2025 (Release 1.0.0):** Core Firebase authentication, paginated trip dashboard, dark mode, interactive Leaflet map location picker, public/private trip visibility, and role-based member join requests.
2. **June 24 – July 8, 2025 (Release 2.0.0):** Full trip-planning suite—day-by-day itinerary builder, time-slotted event scheduler, print-friendly daily and full-trip previews, categorized packing lists, and a trip task board with table and stacked views.
3. **July 9 – August 15, 2025 (AI Backend Prototype):** Separated the repository into frontend and backend services, adding a FastAPI + async PostgreSQL server for token-authenticated chat sessions, live weather lookup, and local Ollama streaming.

```mermaid
flowchart LR
  User["<b>Trip Member</b><br/>Quasar & Vue 3 SPA"] -->|"Auth & Trip CRUD"| Firebase["<b>Firebase</b><br/>Auth & Cloud Firestore"]
  User -->|"Location Picking"| Maps["<b>Leaflet & OSM</b><br/>Geosearch & Coordinates"]
  User -->|"AI Chat + Bearer Token"| API["<b>FastAPI Backend</b><br/>Firebase Token Guard"]
  API -->|"Sessions & History"| PG["<b>PostgreSQL</b><br/>Async SQLAlchemy"]
  API -->|"Weather Query Match"| Weather["<b>Nominatim & Open-Meteo</b><br/>Live Weather Context"]
  API -->|"Prompt + Context"| Ollama["<b>Local Ollama</b><br/>phi3 Streaming"]
```

## Core Engineering Innovations

- **Role-Gated Collaborative Planning:** Trip creators hold administrator privileges to approve or reject join requests and control itinerary mutations, while regular members can view schedules, check off shared packing gear, and update assigned tasks.
- **Print-Ready Field Itineraries:** Because camping trips often have unreliable cellular coverage, the itinerary module includes dedicated print layouts for both single-day plans and full multi-day trip overviews.
- **Weather-Augmented Local LLM Prototype:** The FastAPI chat endpoint detects location weather queries, geocodes the destination via Nominatim, fetches current conditions from Open-Meteo, and injects that context into the local Ollama prompt alongside the last 30 messages.

## Database Design & Concurrency

WildPlan splits persistence across two stores reflecting how the project evolved:

- **Cloud Firestore (Frontend Core):** Stores user profiles, trips, member roles, join requests, itinerary days/events, packing items, and tasks with client-side service wrappers.
- **PostgreSQL via Async SQLAlchemy (AI Backend):** Stores chat sessions (with optional mood/style fields) and timestamped user/assistant messages, isolating session access by verified Firebase user ID.

## Performance Benchmarks & Reliability

- **Manual Verification Only:** No automated frontend or backend test suites were written; reliability was validated manually across development and the v1.0.0 / v2.0.0 releases.
- **Prototype Boundaries:** While the backend `/chat` and session CRUD endpoints are functional, the frontend chat sidebar still uses static placeholder items and user-preference tuning was left unimplemented.

## Lessons Learned & Architectural Retrospective

WildPlan was a foundational learning project that exposed the friction of scaling client-heavy Firestore logic without automated tests or strict backend contracts. Outgrowing those constraints directly drove the engineering discipline in later projects:

- **Strict Backend Contracts & Testing:** Moving from untested client-side Firestore calls in WildPlan to **81 automated tests, 44 validated DTOs, and ACID transactions** in **MindVault**.
- **Database-First Security & Pagination:** Moving from ad-hoc client queries to **PostgreSQL Row-Level Security and keyset cursor pagination** in **The Commons**.
- **Clearer Module Boundaries:** Separating experimental prototypes early rather than mixing unfinished UI state into production-ready releases.
