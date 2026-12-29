# Chenki

The personal management portal at [**chenki.com**](https://chenki.com) — built for people who love planning but want to take action.

Signing out loads an interactive, hardcoded drag-and-drop demo straight in the browser (nothing saved to the database). Signing in opens each user's private workspace with a Widget Marketplace and a built-in AI Action Coach.

## Stack

| Layer | Tech |
| --- | --- |
| Framework | Next.js 15 (App Router, React 19) |
| Styling | Tailwind CSS v4 (calm light-first + optional dark mode) |
| Auth & Data | Supabase Auth (`@supabase/ssr` HttpOnly cookies) + Postgres RLS |
| AI Backend | Server proxy to `brianchenhao-chenki-llm.hf.space` (Qwen 2.5 1.5B) |
| Hosting | Vercel (DNS on Cloudflare, DNS-only) |

## Local development

```bash
npm install
cp .env.example .env.local   # fill in Supabase URL + publishable anon key
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Verification

```bash
npx tsc --noEmit   # TypeScript type check
npm test           # Unit tests for pure portal, marketplace, and AI logic
npm run build      # Production build
```

Note: `eslint` is not installed in this repo.

## Environment variables

| Var | Required | What |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | For auth/sync | Supabase project URL (`https://uuwlkgmsfrxjbmkenhyi.supabase.co` in v1) |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | For auth/sync | Publishable (anon) key — safe in browser code; protected by RLS |
| `CHENKI_LLM_ENDPOINT` | Optional | Override OpenAI-compatible chat completions URL for `/api/ai/chat` |

## Shared Supabase setup (v1)

For v1, Chenki shares Supabase project `brianchenhaov2` (`uuwlkgmsfrxjbmkenhyi`) with `portal.brianchenhao.com`:

- **Tables:** Only `public.chenki_portal_state` and `public.chenki_tasks` (created by `supabase/migrations/001_chenki_portal.sql`).
- **Isolation:** Both tables enforce Row-Level Security (`auth.uid() = user_id`), while `portal` uses its own `portal_is_admin` allowlist. Do not modify `portal_*` tables or overwrite the shared Auth **Site URL**.
- **Redirect URLs:** `https://chenki.com/auth/callback` and `http://localhost:3000/auth/callback`.
- **Scaling plan:** Move Chenki to a dedicated Supabase project before onboarding paying customers at scale.

## Structure

```text
app/
  (portal)/page.tsx         # Drag-and-drop dashboard (demo signed out, synced signed in)
  (portal)/tasks/page.tsx   # Full drag-and-drop tasks board
  (portal)/ai/page.tsx      # Built-in AI Action Coach
  (portal)/marketplace/     # Widget search & toggle catalog (pinned bottom-left)
  (portal)/about/page.tsx   # Plain product overview
  login/page.tsx            # Google OAuth + Email/Password sign-in
  auth/callback/route.ts    # OAuth code-to-session cookie exchange
  api/portal/state/route.ts # Authenticated GET/PUT portal state & tasks
  api/ai/chat/route.ts      # Server proxy to chenki-llm
components/                 # AppShell, PortalProvider, ThemeToggle, UI kit, DashboardWidgets
lib/                        # Pure domain logic + Supabase SSR helpers
supabase/migrations/        # 001_chenki_portal.sql (tables + RLS policies)
tests/portal.test.ts        # Node unit tests
middleware.ts               # HttpOnly session refresh + 401 guard for /api/portal/*
```

The previous restaurant-LLM landing page is archived locally on git branch `archive/llm-landing`.

## License

MIT
