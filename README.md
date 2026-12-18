# LAMP · LSAT Analysis & Mastery Platform

A personal LSAT study app for the June 2027 LSAT: practice tests in a LawHub-style player, custom drills, a mistake journal, spaced repetition, analytics, a study guide and Argumentative Writing practice.

Stack: Vite + React 18 + TypeScript, Tailwind, Radix UI, TanStack Query, Zustand, Supabase (auth + Postgres with RLS), hosted on GitHub Pages.

## Local development

```bash
npm install
cp .env.example .env.local   # fill in Supabase values, or skip and use the dev bypass
npm run dev
```

Without Supabase configured, the lock screen offers **Continue without Supabase (dev only)**. That option never ships in a production build.

| Script | What it does |
|---|---|
| `npm run dev` | Dev server |
| `npm run check` | Content validation, typecheck and unit tests |
| `npm run build` | Production build into `dist/` |

## One-time setup

### Supabase
1. Create a free project.
2. Run `supabase/migrations/*.sql` (SQL editor, or `supabase db push`).
3. **Authentication → Users → Add user**: your email plus a passcode, with **Auto Confirm** on.
4. **Authentication → Sign In / Providers**: turn off **Allow new users to sign up**.

### GitHub Pages
1. Push to a public repo named `lamp` (or anything else; the workflow sets the base path from the repo name).
2. **Settings → Pages → Source: GitHub Actions**.
3. **Settings → Secrets and variables → Actions → Variables**: add `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` and `VITE_OWNER_EMAIL`. These are public by design; RLS protects the data.

`keepalive.yml` pings Supabase every 3 days so the free project doesn't pause.

## Content

All questions and lessons are original and live in `content/` as JSON and Markdown. See `CLAUDE.md` for the rules.
