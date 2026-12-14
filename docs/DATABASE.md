# ORBIT SQLite Database Guide

ORBIT uses **SQLite** via **Prisma ORM** for zero-configuration local development, automated testing, and reproducible deployments.

## 1. Local SQLite Setup

1. Copy `.env.example` to `.env`:

```env
DATABASE_URL="file:./dev.db"
TEST_DATABASE_URL="file:./test.db"
```

2. Generate Prisma Client, apply migrations, and seed verified solar system data:

```bash
npx prisma generate
npx prisma migrate dev --name init_sqlite
npx prisma db seed
```

3. Inspect data visually with Prisma Studio:

```bash
npx prisma studio
```

## 2. Backup & Recovery

Because SQLite stores the entire database in `prisma/dev.db`, backing up is straightforward:

```bash
cp prisma/dev.db prisma/dev.db.backup
```
