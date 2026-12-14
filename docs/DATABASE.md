# ORBIT PostgreSQL Database Guide

> **Policy:** PostgreSQL is the **only** supported database for ORBIT. SQLite is strictly prohibited in all environments (development, testing, staging, and production).

## 1. Local PostgreSQL Setup (Windows / macOS / Linux)

1. Ensure PostgreSQL 16+ (PostgreSQL 18 verified locally) is installed and running.
2. Create dedicated databases for development and isolated automated tests:

```sql
CREATE DATABASE orbit_dev;
CREATE DATABASE orbit_test;
```

3. Copy `.env.example` to `.env` and configure your PostgreSQL connection strings:

```env
DATABASE_URL="postgresql://postgres:your_password@localhost:5432/orbit_dev?schema=public"
TEST_DATABASE_URL="postgresql://postgres:your_password@localhost:5432/orbit_test?schema=public"
```

## 2. Prisma Commands

```bash
# Generate Prisma Client
npx prisma generate

# Create and apply a migration in development
npx prisma migrate dev --name init

# Apply migrations in CI / production
npx prisma migrate deploy

# Seed verified solar system & sample data
npx prisma db seed

# Open Prisma Studio
npx prisma studio
```

## 3. Backup & Recovery

### Logical Backup (`pg_dump`)

```bash
pg_dump -U postgres -h localhost -F c -b -v -f orbit_dev_backup.dump orbit_dev
```

### Restore (`pg_restore`)

```bash
pg_restore -U postgres -h localhost -d orbit_dev -v orbit_dev_backup.dump
```
