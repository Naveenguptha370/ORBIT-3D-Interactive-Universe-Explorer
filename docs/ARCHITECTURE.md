# ORBIT – 3D Interactive Universe Explorer: System Architecture

> **Tagline:** "Explore Beyond Imagination."

## 1. Architectural Overview

ORBIT is a full-stack interactive 3D astronomy platform built on **Next.js (App Router)**, **React**, **TypeScript (strict mode)**, **Three.js / React Three Fiber**, and **PostgreSQL** via **Prisma ORM**.

The application separates concerns into four distinct layers:

1. **Presentation & 3D Visualization Layer (`src/app`, `src/components`)**
   - Server Components for SEO, initial metadata, and fast page loads.
   - Client Components (`'use client'`) for interactive UI, Framer Motion transitions, and lazy-loaded Three.js / React Three Fiber 3D scenes (`solar-system`, `earth`, `planets`).
   - Accessible, responsive deep-space UI with reduced-motion and low-performance mode support.

2. **Client State & Hooks Layer (`src/store`, `src/hooks`, `src/features`)**
   - Zustand stores for simulation controls (speed, pause/resume, selected planet, focus mode, camera target) and user preferences.
   - Custom hooks for reduced-motion detection, debounced global search, and API fetching.

3. **Backend API & Domain Logic Layer (`src/app/api`, `src/lib`)**
   - Next.js Route Handlers providing REST endpoints (`/api/health`, `/api/planets`, `/api/asteroids`, `/api/apod`, `/api/search`, `/api/favorites`, `/api/auth/*`, etc.).
   - **Zod** schemas (`src/lib/validation`) validating all environment variables, API inputs, and external API responses.
   - Server-side integration with NASA APIs (`APOD`, `Image and Video Library`, `NeoWs`) with explicit source attribution, retrieval timestamps, and PostgreSQL caching.

4. **Persistence Layer (`prisma/`, `src/lib/database`)**
   - **PostgreSQL** is the exclusive database for development, testing, staging, and production.
   - **SQLite is strictly prohibited** across all environments.
   - **Prisma ORM** with **Prisma Migrate** manages schema evolution, foreign keys, indexes, and referential integrity.
   - Automated tests use an isolated PostgreSQL database (`TEST_DATABASE_URL`).

---

## 2. Core Data Flow

```text
[Client Browser / 3D Canvas]
        │
        ▼  (HTTPS / REST JSON)
[Next.js App Router & Route Handlers]
        │
        ├──► [Zod Input Validation]
        │
        ├──► [Prisma Client] ──────────► [PostgreSQL 18 (orbit_dev / orbit_test)]
        │
        └──► [NASA API Clients] ───────► [NASA APOD / NeoWs / Image Library]
             (Server-side keys,           (Cached in PostgreSQL with
              rate-limit aware)            source & retrievedAt metadata)
```

---

## 3. Data Provenance & Scientific Integrity

ORBIT explicitly distinguishes three categories of data in both code and UI:

- **Live Astronomical Data:** Fetched from NASA APIs (APOD, NeoWs, Image Library) with live timestamps and attribution.
- **Cached Data:** External API payloads cached in PostgreSQL (`AstronomyImage`, `AsteroidEvent`) with `source` and `retrievedAt` fields.
- **Illustrative Simulations:** 3D planetary sizes, orbital radii, and simulation speeds in the Solar System Explorer are visually scaled for usability and clearly labeled as illustrative rather than to-scale.

---

## 4. Database Schema Design (PostgreSQL)

Core relational entities in `prisma/schema.prisma`:

- **Authentication & User:** `User`, `Account`, `Session`, `UserPreference`
- **Astronomical Catalog:** `Planet`, `CelestialObject`
- **User Activity:** `Favorite`, `SavedImage`, `ExplorationHistory`, `SearchHistory`
- **Cached NASA Data:** `AstronomyImage`, `AsteroidEvent`

All tables use explicit primary keys, foreign keys with appropriate `onDelete` cascading rules, unique constraints, and B-tree indexes for common query paths.

---

## 5. Security & Performance Standards

- **Secrets:** `DATABASE_URL`, `AUTH_SECRET`, and `NASA_API_KEY` are strictly server-side; never prefixed with `NEXT_PUBLIC_` and never committed to Git.
- **Input Validation:** Every API route validates query params, path params, and JSON bodies with Zod.
- **3D Performance:** Heavy Three.js canvases are dynamically imported (`next/dynamic` with `ssr: false`), textures are optimized, and a low-performance mode reduces geometry/pixel-ratio overhead.
- **Accessibility:** Keyboard navigation, ARIA labels, high-contrast typography (`Space Grotesk`, `Inter`, `Orbitron`), and `prefers-reduced-motion` support.
