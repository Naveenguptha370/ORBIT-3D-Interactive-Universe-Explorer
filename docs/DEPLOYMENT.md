# ORBIT Deployment Guide (Vercel / Node.js + SQLite)

## 1. Environment Variables

Set these environment variables in your hosting provider:

- `DATABASE_URL`: `file:./dev.db` (or persistent volume path such as `file:/data/orbit.db`)
- `AUTH_SECRET`: 32+ character cryptographically random secret
- `NASA_API_KEY`: Your NASA Open API key from `https://api.nasa.gov/`
- `NEXT_PUBLIC_APP_URL`: Your production URL (e.g., `https://orbit.example.com`)

## 2. Database Migration & Seed

```bash
npx prisma migrate deploy
npx prisma db seed
```

## 3. Production Build & Start

```bash
npm install --legacy-peer-deps
npx prisma generate
npm run build
npm run start
```

Verify `/api/health` returns `status: "ok"`, `database.provider: "sqlite"`, and `database.status: "connected"`.
