## System Architecture & Domain Scope

**Equities OMS** is a full-stack stock brokerage platform built for **Proficient Information Systems** (client project under NDA; real product and exchange names omitted). It connects retail investors, brokerage dealers, and compliance administrators to live equity markets across web, Android, and iOS.

```mermaid
flowchart LR
  UI["<b>Client & Dealer UI</b><br/>Vue 3 · Quasar · Capacitor"] --> GW["<b>API Gateway</b><br/>Routing · Auth · Sessions"]
  GW --> OMS["<b>OMS & CAT Services</b><br/>Orders · Portfolios · RBAC"]
  GW --> MKT["<b>Market Data Service</b><br/>Live ITCH · TimescaleDB"]
  OMS --> EX["<b>Exchange Gateway</b><br/>FIX Order Routing"]
  OMS --> NOTIF["<b>Notification Service</b><br/>Alerts · Push · Email"]
```

- **Three-Repository Split:** Separates the multi-platform frontend (`Vue 3 / Quasar 2 / Capacitor 8`), Spring Boot microservices (`Java 21 / Spring Boot 3.3`), and externalized Spring Cloud YAML configuration.
- **Dual Exchange Protocols:** Routes order placement, amendments, and execution reports over **FIX**, while ingesting real-time order-book depth, trades, and indices over **ITCH**.

## Core Engineering Contributions

- **Order Ticket & Execution Accuracy:** Prefilled full buy/sell tickets from workspace panels, added buying-power usage bars and board chips, enforced investor vs. dealer client-account scoping, and normalized remaining-quantity (`leaves`) to zero on terminal execution reports.
- **Market Data & Analytics Widgets:** Built the market screener widget and filter dialog, fullscreen sector heatmap with empty/error states, market-depth dialog layouts, news section, and dashboard skeleton loaders.
- **Workspace Shell & Mobile UX:** Redesigned the login screen, fixed F5 reload state and fullscreen overlay z-index stacking, refactored early splash branding, unified dialog headers and button styling, and fixed mobile notification theming.
- **Onboarding, Treasury & Profile APIs:** Implemented Beneficial Owner (BO) opening-fee configuration tables and admin/public APIs, policy-checked attachment storage with audit logging, Microsoft Graph profile photo sync, and FIX/ITCH protocol version chips.
- **Bilingual Localization (EN/BN):** Authored English and Bengali copy across order-review fee notices, watchlist actions, news feeds, profile identity, and empty states.

## Lessons Learned & Architectural Retrospective

- **Shared UI Primitives Early:** Extracting unified headers, skeletons, and empty-state components reduced drift across 30+ feature modules; wiring an automated frontend test runner alongside ESLint would further protect high-surface UI refactors.
