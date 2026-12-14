# Contributing to ORBIT – 3D Interactive Universe Explorer

Thank you for contributing to ORBIT! Please follow these engineering standards.

## Branching & Pull Request Workflow

- **Never commit directly to `main`.**
- Create a descriptive branch from `main`:
  - `feature/<topic>`
  - `fix/<topic>`
  - `perf/<topic>`
  - `test/<topic>`
  - `docs/<topic>`
  - `chore/<topic>`
- Use [Conventional Commits](https://www.conventionalcommits.org/):
  - `feat: add interactive solar system`
  - `fix: resolve mobile layout overflow`
  - `perf: optimize planet textures`
  - `test: add planet explorer tests`
  - `docs: update installation guide`

## Database Policy (PostgreSQL Only)

- **PostgreSQL** is the exclusive database for ORBIT across development, testing, staging, and production.
- **SQLite is strictly prohibited** (never configure SQLite as a fallback or test database).
- All schema changes must use **Prisma Migrate** (`npx prisma migrate dev`).

## Verification Before Opening a PR

```bash
npm run format:check
npm run typecheck
npm run lint
npm run build
```
