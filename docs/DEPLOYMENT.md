# ORBIT Deployment Guide (Vercel + Managed PostgreSQL)

## 1. Managed PostgreSQL Setup

Provision a managed PostgreSQL 16+ database (e.g., Neon, Supabase, AWS RDS, or Railway).  
**SQLite is strictly prohibited.**

Set these environment variables in your hosting provider:

- `DATABASE_URL`: `postgresql://USER:PASSWORD@HOST:PORT/DATABASE?sslmode=require`
- `AUTH_SECRET`: 32+ character cryptographically random secret
- `NASA_API_KEY`: Your NASA Open API key from `https://api.nasa.gov/`
- `NEXT_PUBLIC_APP_URL`: Your production URL (e.g., `https://orbit.example.com`)

## 2. Database Migration & Seed

Run Prisma migrations and seed verified solar system data against your production PostgreSQL database:

```bash
npx prisma migrate deploy
npx prisma db seed
```

## 3. Vercel Deployment

1. Connect the GitHub repository (`Naveenguptha370/ORBIT-3D-Interactive-Universe-Explorer`) to Vercel.
2. Build Command: `npx prisma generate && npm run build`
3. Install Command: `npm install --legacy-peer-deps`
4. Verify `/api/health` returns `status: "ok"` and `database.status: "connected"`.
