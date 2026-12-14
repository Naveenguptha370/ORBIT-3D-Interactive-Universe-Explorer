# ORBIT – 3D Interactive Universe Explorer

> **Explore Beyond Imagination.**

ORBIT is a full-stack interactive 3D astronomy platform built with **Next.js (App Router)**, **React**, **TypeScript**, **Three.js / React Three Fiber**, **Tailwind CSS**, **Zustand**, **Zod**, and **SQLite** via **Prisma ORM**.

## Core Modules

- **Landing Page (`/`)**: Lazy-loaded 3D solar system hero, featured planets, and NASA discovery previews.
- **3D Solar System Explorer (`/explore`)**: Sun + all 8 planets with orbital paths, Saturn/Uranus rings, focus mode, speed multiplier, pause/resume, labels, and illustrative-scale notice.
- **Planet Explorer (`/planets`, `/planets/[slug]`)**: Individual telemetry pages for all 8 planets with interactive 3D previews, physical metrics, atmospheres, moons, and NASA source citations.
- **Earth Explorer (`/earth`)**: 3D rotating Earth with procedural day/night GLSL shader, night lights, clouds, atmospheric glow, and orbiting Moon.
- **Astronomy Discovery Center (`/discoveries`, `/discoveries/[id]`)**: NASA APOD spotlight and NASA Image & Video Library search with SQLite caching.
- **Asteroid Tracker (`/asteroids`)**: NASA NeoWs Near-Earth Object feed with close-approach dates, diameter charts, velocity, miss distance, and source-provided hazard classifications.
- **Global Search (`Ctrl+K`)**: Instant search across planets, moons, cached asteroids, and NASA images.
- **User Accounts, Dashboard, Favorites & Settings**: `/login`, `/register`, `/dashboard`, `/favorites`, `/settings`.

## Local Development (SQLite)

```bash
# 1. Install dependencies
npm install --legacy-peer-deps

# 2. Configure environment variables
cp .env.example .env

# 3. Generate Prisma Client, run SQLite migrations, and seed verified planet data
npx prisma generate
npx prisma migrate dev
npx prisma db seed

# 4. Run development server
npm run dev
```

## Verification Commands

```bash
npm run typecheck
npm run lint
npm run format:check
npm test
npm run build
```

## Documentation

- [System Architecture](./docs/ARCHITECTURE.md)
- [SQLite Database Guide](./docs/DATABASE.md)
- [Deployment Guide](./docs/DEPLOYMENT.md)
- [Implementation Tracker](./docs/PR_TRACKER.md)
- [Contributing Guide](./CONTRIBUTING.md)
