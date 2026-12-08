## System Architecture & Domain Scope

FilmFolio was built in **April 2024** as a guided frontend learning project to practice **React 18**, **React Router 6**, **Tailwind CSS**, and external REST API integration.

The application acts as a lightweight movie catalog backed by the **TMDB v3 API**. Visitors can switch between **Now Playing**, **Popular**, **Top Rated**, and **Upcoming** feeds, search for a title from the navigation bar, and open a movie detail page to inspect its synopsis, genres, rating, runtime, budget, revenue, release date, and external IMDb link. For example, searching for a film in the header routes to a query-string results page, and clicking any movie card opens its dedicated detail view with a local fallback poster if TMDB lacks artwork.

```mermaid
flowchart LR
  User["<b>Browser Visitor</b><br/>Responsive Tailwind UI"] -->|"Routes & Search Query"| Router["<b>React Router 6</b><br/>Feeds, Search & Detail Views"]
  Router -->|"Parameterized Endpoint"| Hook["<b>Custom Fetch Hook</b><br/>Category & Query Requests"]
  Hook -->|"HTTPS + API Key"| TMDB["<b>TMDB v3 API</b><br/>Live Movie Metadata"]
  User -->|"Theme Toggle"| Storage["<b>Browser Storage</b><br/>Persisted Dark Mode"]
```

## Core Engineering Innovations

- **Shared Data-Fetching Hook:** Centralized TMDB list and search calls into a reusable hook parameterized by endpoint path and query string, keeping all four category feeds and the search page DRY.
- **Query-Param Search Routing:** Connected the responsive header search input to URL query parameters so searches survive refreshes and integrate naturally with browser history.
- **Persisted Class-Based Dark Mode:** Implemented a light/dark theme toggle backed by browser storage that updates the root document class alongside Tailwind's dark-mode utilities.

## Database Design & Concurrency

FilmFolio is a stateless client-side SPA with no local database:

- **External Data Source:** All movie lists, search results, and detail metadata are fetched live from the **TMDB v3 REST API** using an environment-configured API key.
- **Client Persistence:** Only the user's dark-mode preference is stored locally in browser storage.

## Performance Benchmarks & Reliability

- **Manual Verification Only:** Verified manually in the browser across desktop and mobile viewports; no automated unit or integration tests were written beyond the default Create React App stub.
- **Prototype Boundaries:** Built as a learning exercise—the fetch hook assumes valid JSON results without loading spinners or error states, and the movie detail view's fetch effect omits a dependency array.

## Lessons Learned & Architectural Retrospective

FilmFolio was an early stepping stone in modern frontend development:

- **Component & Hook Composition:** Building reusable movie cards, shared layout chrome, and a custom fetch hook established foundational React patterns.
- **Motivation for Stronger State & Error Handling:** Seeing edge cases like missing loading/error states and effect dependency arrays firsthand informed stricter TypeScript, validation, and data-layer patterns in later production projects.
