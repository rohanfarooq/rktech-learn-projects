# Build a Secure REST API with Node.js, Express & Postgres

**Video:** [Build a Secure REST API with Node.js, Express & Postgres](https://youtu.be/0CweQ_A670E)  
**Goes live:** Fri Dec 18, 2026, 7:00 PM PKT  
**Status:** Live

![Video thumbnail](docs/thumbnail.png)

## What you build

A books API. People sign up and log in with email and password, and the API returns a JWT. Each person can list, search, add, edit, and delete only their own books. An admin can see everyone's books. Requests are checked with Zod, and search goes through Drizzle as a query parameter, so a search string is never glued into the SQL.

## Tech

Node.js, Express 5, Postgres, Drizzle ORM 0.45, Zod 4, bcryptjs, JSON Web Tokens, Vitest and Supertest.

## How to run it

1. Run Postgres and point `DATABASE_URL` at it.
2. Copy the env file, then set `JWT_SECRET` to a long random string:

```bash
cp .env.example .env
```

3. Install, migrate, optionally seed the demo users, and start the API:

```bash
npm install
npm run db:migrate
npm run db:seed
npm run dev
```

The API listens on http://localhost:4000.

Seeded demo accounts (password `correct-horse-1`): `ali@example.com`, `sara@example.com`, and `admin@example.com`.

Tests: `npm test`.

`.env` is gitignored. Never commit a real secret or database URL. `.env.example` holds placeholders only.

## Channel

This project is from [RKTech Learn](https://www.youtube.com/@rktech_learn), a YouTube channel that teaches coding to complete beginners.
