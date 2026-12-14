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
- Use [Conventional Commits](https://www.conventionalcommits.org/).

## Database Policy (SQLite + Prisma)

- ORBIT uses **SQLite** (`provider = "sqlite"`) managed via **Prisma Migrate** (`npx prisma migrate dev`).
- Never commit `prisma/*.db` or `.env` files to version control.

## Verification Before Opening a PR

```bash
npm run format:check
npm run typecheck
npm run lint
npm test
npm run build
```
