# ORBIT Security Architecture

## 1. Password Hashing & Session Management

- Passwords are hashed using Node.js `crypto.scrypt` with a 16-byte random salt and verified with `crypto.timingSafeEqual` (`src/lib/auth/password.ts`).
- Sessions use HMAC-SHA256 signed `HttpOnly`, `SameSite=Lax` cookies (`src/lib/auth/session.ts`).

## 2. Input Validation & SQL Injection Prevention

- Every API route validates request bodies and query parameters with **Zod**.
- All database access uses **Prisma ORM** parameterized queries against SQLite.

## 3. Rate Limiting & HTTP Security Headers

- Auth endpoints (`/api/auth/login`, `/api/auth/register`) enforce sliding-window rate limiting (`src/lib/api/rateLimit.ts`).
- `next.config.ts` sets `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, and `Permissions-Policy`.

## 4. Secret Management

- `NASA_API_KEY`, `AUTH_SECRET`, and `DATABASE_URL` are strictly server-side and excluded from Git via `.gitignore`.
