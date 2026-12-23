# Build a Trello-Style Kanban Board with React + Supabase

**Video:** [Build a Trello-Style Kanban Board with React + Supabase](https://youtu.be/2miC_Tw835w)  
**Goes live:** Wed Dec 23, 2026, 7:00 PM PKT  
**Status:** Live

![Video thumbnail](docs/thumbnail.png)

## What you build

FlowBoard, a Trello-style Kanban board. People log in, make boards, add cards, and drag them between columns with a mouse, touch, or the keyboard. Every open tab sees the change live. The card order is saved with position numbers, so it survives a refresh. Row Level Security in Postgres keeps each person's boards private.

## Tech

React 19, Vite 8, React Router 8, dnd-kit (`@dnd-kit/core` and `@dnd-kit/sortable`), Supabase (Auth, Postgres, Row Level Security, and Realtime), and plain CSS.

## How to run it

1. Create a Supabase project, open the SQL Editor, and run `supabase/schema.sql`.
2. Copy the env file, then paste in your own project URL and publishable key (Supabase > Connect):

```bash
cp .env.example .env.local
```

3. Install and start the app:

```bash
npm install
npm run dev
```

To deploy, import the project in Vercel and add the two `VITE_` variables. `vercel.json` sends every URL to `index.html`, so refreshing a board page works.

`.env.local` is gitignored. Never commit real keys. `.env.example` holds placeholders only.

## Channel

This project is from [RKTech Learn](https://www.youtube.com/@rktech_learn), a YouTube channel that teaches coding to complete beginners.
