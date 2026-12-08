## System Architecture & Domain Scope

WanderLast was built in **October 2024** as a guided full-stack MVC learning project following the **Apna College** web development curriculum.

The application models an Airbnb-style property marketplace where authenticated hosts publish and manage property listings with cloud-hosted photos, and signed-in guests browse properties, toggle tax-inclusive pricing, and post 1–5 star reviews. For example, a host can upload a villa listing to **Cloudinary**, and guests can leave star-rated feedback that automatically cleans up if the listing is deleted.

```mermaid
flowchart LR
  Browser["<b>Browser Client</b><br/>EJS + Bootstrap 5"] -->|"HTTP & Method-Override"| Express["<b>Express 4 Server</b><br/>MVC Routers & Controllers"]
  Express -->|"Session & Role Guards"| Auth["<b>Passport.js</b><br/>Local Strategy & Flash"]
  Express -->|"Joi Validation"| Mongo["<b>MongoDB + Mongoose</b><br/>Users, Listings & Reviews"]
  Express -->|"Multer Stream"| Cloud["<b>Cloudinary</b><br/>Image Storage & Resizing"]
```

## Core Engineering Innovations

- **Layered Express MVC Structure:** Separated HTTP routing, controller logic, Mongoose models, Joi validation schemas, and authorization middleware so each concern stays isolated and easy to trace.
- **Cloud Media Pipeline:** Integrated Multer with Cloudinary storage to upload listing images directly to a dedicated cloud folder and serve resized 250px-wide previews on the edit form.
- **Session Auth & Ownership Middleware:** Combined Passport Local Strategy with redirect-URL memory so unauthenticated users are returned to their intended page after signing in, while owner and author checks guard mutations.

## Database Design & Concurrency

MongoDB with Mongoose stores three core collections linked by `ObjectId` references:

- **Users:** Managed via `passport-local-mongoose` for salted password hashing, email storage, and session serialization.
- **Listings:** Store title, description, Cloudinary `{ url, filename }`, price, location, country, an `owner` reference, and an array of `Review` references.
- **Cascading Review Cleanup:** A database post-delete hook deletes all associated review documents whenever a listing is removed, and deleting an individual review pulls its reference from the parent listing.

## Performance Benchmarks & Reliability

- **Manual Verification Only:** Verified manually against a local MongoDB database using seed data; no automated unit or integration tests were written.
- **Prototype Boundaries:** Built for local development with environment-based configuration. A few edge-case gaps remain—such as missing login guard middleware on the listing creation endpoint and assuming an image file is always uploaded when creating a listing.

## Lessons Learned & Architectural Retrospective

WanderLast was an early stepping stone in full-stack JavaScript development:

- **Server-Rendered MVC Fundamentals:** Implementing sessions, flash messages, method-override forms, and Joi validation from scratch clarified how request pipelines and middleware ordering work under the hood.
- **Motivation for Later Architectures:** Working with server-rendered templates and local MongoDB here directly preceded later client-server separations in **UniFlow** (Vue/Quasar + Firestore), **WildPlan** (FastAPI + PostgreSQL), and production multi-tenant systems.
