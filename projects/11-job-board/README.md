# Build a Job Board with React + Supabase: Login, Search, Saved Jobs

**Video:** [Build a Job Board with React + Supabase: Login, Search, Saved Jobs](https://youtu.be/4wcc70SQ3j8)  
**Goes live:** Wed Dec 9, 2026, 7:00 PM PKT  
**Status:** Live

![Video thumbnail](docs/thumbnail.png)

## What you build

HireBoard, a full-stack job board with no backend server to write. People sign up and log in, post jobs with a form that checks every field, search and filter jobs (the search and filters stay in the URL), page through results, and open a page for each job with an Apply button. Logged-in users can edit and delete only their own posts, and save jobs to a private bookmark list. The video starts with a real bug: with Row Level Security off, a stranger can delete someone else's job post.

## Tech

React 19.3.1, Vite 8.4.0, React Router 8.5.3, Supabase (Postgres, email login, Row Level Security) via `@supabase/supabase-js` 2.119.2, plain JavaScript, plain CSS, Vercel

## How to run it

1. Create a free project at [supabase.com](https://supabase.com).
2. In the SQL Editor, paste and run `supabase/schema.sql`. This creates the `jobs` and `saved_jobs` tables, their indexes, and the 7 Row Level Security policies.
3. Copy the env file and paste your Project URL and publishable key from Supabase (Connect, or Project Settings → API Keys):

```bash
cp .env.example .env.local
```

4. Install and start the app:

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

`.env.local` is gitignored. Never commit a real key. The publishable key is safe to use in a browser app, but the `service_role` key is not — this project never uses it.

Other scripts: `npm run build`, `npm run preview`, `npm run lint`.

To deploy on Vercel, set the same `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` in the Vercel project. `vercel.json` rewrites every path to `index.html`, so refreshing a page like `/jobs/3` doesn't give a 404.

## Build steps (same order as the video)

1. **Create the project.** A Vite + React app, cleaned out, with React Router added. The routes are in `src/App.jsx`.
2. **Supabase project + the jobs table.** `supabase/schema.sql` creates `public.jobs` with check constraints on every text field, a fixed list of job types, an apply link that must start with `https://` or `mailto:`, and a generated `search` column that joins title, company and location in lowercase.
3. **Row Level Security, failing first.** With RLS off, anyone holding the publishable key can change any row. The SQL file turns RLS on and adds policies: anyone can read jobs, and only the poster can insert, edit or delete their own. `saved_jobs` is private to each user.
4. **Connect React to Supabase.** `src/lib/supabase.js` calls `createClient` with `import.meta.env.VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY`.
5. **Sign up + log in.** `Login.jsx` calls `supabase.auth.signUp` or `signInWithPassword`. `SessionProvider` reads the saved session and listens to `onAuthStateChange`, so every page knows who is logged in.
6. **Layout + routes (and a log-out bug).** `Layout.jsx` is the shared header and nav. `RequireAuth` sends logged-out visitors to `/login`. The log-out bug: signing out while on a protected page bounced you to the login page, so `logOut` goes to `/` first and then signs out.
7. **Post a job.** `JobForm.jsx` is one form used for posting and editing. `validateJob` in `src/lib/validate.js` uses the same rules as the database checks. `createJob` uses `insert().select().single()`.
8. **Search + filters in the URL.** `Jobs.jsx` keeps `q`, `type`, `remote` and `page` in the URL with `useSearchParams`. `listJobs` builds the query with `ilike` on the `search` column and `eq` for the filters. An `ignore` flag drops out-of-order answers.
9. **Pagination with range().** `listJobs` asks for an exact `count` and uses `range(from, to)` to load 10 jobs per page.
10. **Job details page.** `JobDetails.jsx` loads one job with `maybeSingle()`, which returns `null` for an unknown id, so the page can say "not found".
11. **Edit + delete only your own.** RLS doesn't return an error when it blocks an update or delete; it just changes 0 rows. `updateJob` and `deleteJob` add `.select()` and check `data.length === 0` to show "You can only edit your own job posts."
12. **Saved jobs.** `useSavedJobs` loads the saved ids and updates the star straight away (optimistic update). `listSavedJobs` uses an embedded select, `saved_jobs` with `jobs (...)`, to load the saved jobs.
13. **Phone layout, tests, deploy.** A responsive layout for phones, then deploy to Vercel with the two env variables.
14. **Recap + challenges.**

## Channel

This project is from [RKTech Learn](https://www.youtube.com/@rktech_learn), a YouTube channel that teaches coding to complete beginners.
