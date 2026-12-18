# LAMP: conventions for Claude Code

LAMP (LSAT Analysis & Mastery Platform) is a **single-user personal** LSAT study app. Favor simplicity over abstraction.

## Hard rules
- **No AI/LLM API calls, SDKs or keys anywhere.**
- **Never add official LSAC/LawHub questions or text to `content/`.** All content is original. The repo and site are public.
- Content is the source of truth in files (`content/`); the database stores only user activity. Never write content into Supabase.
- Every new table gets RLS with `user_id = auth.uid()` (see `supabase/migrations/`).
- Never commit the passcode, `.env.local`, or a service-role key.

## Workflow
- Run `npm run check` (validate + typecheck + tests) before every commit. CI runs the same, then builds and deploys to GitHub Pages.
- Local Node is 18.x: keep deps compatible (Vite 5, Tailwind 3, React Router 6, Vitest 2). CI uses Node 20.
- Routing uses `createHashRouter`, so links look like `#/drills`. The Vite `base` is `/lamp/` for builds.

## Structure
- Feature code lives in `src/features/<feature>`; keep components small and colocated.
- Design-system components live in `src/components/ui`. Colors are CSS variables in `src/styles/index.css`, exposed as Tailwind colors (`bg-surface`, `text-brass`, …). Don't hard-code hex values in components.
- The shared question player lives in `src/features/player`; tests, drills, SRS and guide embeds must reuse it, not fork it.
- Mobile layouts are first-class; check every screen at 375px width.
- Correct/incorrect states always pair color with an icon. Respect `prefers-reduced-motion`.
