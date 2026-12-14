# ORBIT Testing Strategy

## 1. Unit & Component Tests (Vitest + React Testing Library)

- Located in `tests/unit/`
- Covers Zod schemas, auth hashing & session tokens, rate limiting, astronomy formatters, NASA clients, API route handlers, Zustand store, and UI components.
- Run: `npm test`

## 2. SQLite Database Integration Tests

- Located in `tests/integration/`
- Verifies seeded planets, celestial objects, user preferences, favorites, and exploration history against SQLite via Prisma.

## 3. End-to-End Tests (Playwright)

- Located in `tests/e2e/`
- Verifies navigation, telemetry pages, and accessibility defaults against a production Next.js server.
- Run: `npm run test:e2e`
