# Build Your First SaaS with Next.js 16: Login, Postgres & Stripe

**Video:** [Build Your First SaaS with Next.js 16: Login, Postgres & Stripe](https://youtu.be/PXN-D8KpNMM)  
**Goes live:** Mon Dec 14, 2026, 7:00 PM PKT  
**Status:** Live

![Video thumbnail](docs/thumbnail.png)

## What you build

LaunchPad, a small SaaS with a landing page, login, and a dashboard. People sign up and log in with email and password (GitHub login is optional, once you add keys). Each person gets their own projects, stored in Postgres, and can create and delete only their own. The free plan allows 3 projects. Pro is $9 a month and removes the limit, with a Pro badge on the dashboard.

Checkout runs through Stripe. With `STRIPE_MOCK=true`, there is no Stripe account, no card, and no real money: a test checkout page sends a signed event to the same webhook Stripe would call, and the plan flips to Pro. Set `STRIPE_MOCK=false` and add test keys to use real Stripe test mode instead.

## Tech

Next.js 16.5.0, React 19.3.1, Better Auth 1.7.29, Postgres + Drizzle ORM 0.45.4 (drizzle-kit 0.31.11), Stripe 23.2.0 in test mode (`STRIPE_MOCK`), Tailwind CSS 4.3.3, Zod 4.6.7

## How to run it

1. Run Postgres and point `DATABASE_URL` at it. The example uses a local database named `saas_starter`.
2. Copy the env file, then set `BETTER_AUTH_SECRET` to a long random string (`openssl rand -base64 32`). Leave `STRIPE_MOCK=true` to stay in test mode:

```bash
cp .env.example .env.local
```

3. Install, run the Drizzle migration, and start the app:

```bash
npm install
npm run db:migrate
npm run dev
```

Then open http://localhost:3000.

`.env.local` is gitignored. Never commit a real secret, database URL, or Stripe key. `.env.example` holds placeholders only.

Other scripts: `npm run build`, `npm run start`, `npm run lint`, `npm run db:generate`.

## Channel

This project is from [RKTech Learn](https://www.youtube.com/@rktech_learn), a YouTube channel that teaches coding to complete beginners.
