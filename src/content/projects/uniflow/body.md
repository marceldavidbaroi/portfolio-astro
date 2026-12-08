## System Architecture & Domain Scope

UniFlow was built solo over 12 weeks (**March 22 – June 14, 2025**, 181 commits) as a comprehensive exploration of **Cloud Firestore** data modeling and modular **Quasar + Pinia** application design.

The platform serves three distinct university roles—**Students**, **Teachers**, and **Admins**—organized around an academic hierarchy (*Faculty → Department → Course*) that anchors study groups, live class sessions, rubric-graded tasks, shared notes, and personal to-do lists. For example, a **CSE 101** lab group under the **Computer Science** department links shared course resources, numbered class sessions, and graded task rubrics in one workspace.

```mermaid
flowchart LR
  User["<b>Student / Teacher / Admin</b><br/>Quasar & Vue 3 SPA"] -->|"Role-Guarded Routes"| State["<b>Persisted Pinia Stores</b><br/>9 Domain State Modules"]
  State -->|"Embedded Docs & Queries"| Firestore["<b>Cloud Firestore</b><br/>11+ Collections"]
  Firestore -->|"Nested Subcollections"| Subcols["<b>Scoped Data</b><br/>Group Resources & User Todos"]
  Firestore -->|"Atomic Increments"| Counters["<b>Metadata Counters</b><br/>Sequential Session Numbers"]
  User -->|"Static SPA Hosting"| Hosting["<b>Firebase Hosting</b><br/>SPA Rewrites"]
```

## Core Engineering Innovations

- **Hybrid Document & Subcollection Modeling:** Group documents embed snapshots of their parent course, department, owner, and member list so group cards render in a single read, while unbounded child records—such as shared links and group resources—live in nested subcollections under each group.
- **Sequential Session Join Codes:** Rather than exposing raw document IDs, class sessions request the next sequential number from a shared metadata counter using atomic server-side increments, allowing students to search and join active sessions by number.
- **Role-Differentiated Workflows & Analytics:** Teachers create sessions with coding-playground links, live question prompts, and multi-criteria grading rubrics; students join sessions, submit responses, and track deadlines; admins manage faculties, departments, courses, bulk deletions, and activity logs alongside role-specific **ApexCharts** and **Chart.js** dashboards.

## Database Design & Concurrency

Cloud Firestore acts as the single source of truth, combining top-level collections, embedded references, and user-scoped subcollections:

- **Academic Reference Collections:** Faculties, departments, and courses link via unique codes and initials, with sample seed datasets for rapid environment setup.
- **Collaborative Collections:** Groups, sessions, tasks, submissions, and notes use server timestamps for ordering and atomic array-union updates so concurrent participants joining a group or answering a session question do not overwrite each other.
- **User-Scoped Subcollections:** Personal to-do items are partitioned directly under each user's document path (`todos/{user}/items`), keeping personal task queries isolated by user ID.
- **Schema & Store Documentation:** Includes a full entity-relationship summary and per-store documentation covering every collection and field contract.

## Performance Benchmarks & Reliability

- **Manual Verification Only:** No automated unit or integration tests were written; all workflows were verified manually during development.
- **Prototype Boundaries:** Real-time screen sharing (`Live Share`) was initialized as a UI shell only, and authentication relied on client-side password hashing against a Firestore users collection rather than server-verified Firebase Auth tokens.

## Lessons Learned & Architectural Retrospective

UniFlow was my first large-scale Quasar and Firebase build, and it taught two lasting architectural lessons:

- **Client-Side Auth & Query Limits:** Querying user documents from the client and relying on persisted local state for role checks highlighted why production systems must enforce access control on the server with verified tokens and strict database security rules.
- **Denormalization Trade-Offs:** Embedding course and user objects inside group documents simplified early reads but made cascading updates harder—directly motivating the move toward relational schemas in **WildPlan** and strict PostgreSQL + Row-Level Security architectures in **TradeFlow BD** and **The Commons**.
