# AGENTS.md — Chenki

Shared rules and code map for `chenkis` (commercial Chenki personal management portal at `chenki.com`).

## Rules
- Follow plain, light-first UI matching `portal.brianchenhao.com` (semantic tokens in `app/globals.css`, emerald accent, optional dark mode via `html.dark`).
- Keep signed-out demo mode strictly in memory (`PortalProvider.tsx`). Do not write demo state to Supabase or `localStorage`.
- Always protect `/api/portal/*` with Supabase `getUser()` and return `401` JSON when unauthenticated.
- Keep user data scoped by `auth.uid() = user_id` via Row-Level Security (`supabase/migrations/001_chenki_portal.sql`).
- Wrap untrusted user content inside `<user_content>` tags via `lib/ai-context.ts` before sending it to the LLM.
- Never commit secrets, deploy, push, or alter production Supabase without Brian's approval.
- Keep old landing page safely archived on git branch `archive/llm-landing`.
- Note: `eslint` is not installed here; verify with `npx tsc --noEmit`, `npm test`, and `npm run build`.

## Shared Supabase Setup (v1)
- **Project:** `brianchenhaov2` (`https://uuwlkgmsfrxjbmkenhyi.supabase.co`), intentionally shared with `portal.brianchenhao.com` for v1.
- **Isolation:** Chenki uses only `public.chenki_portal_state` and `public.chenki_tasks` with RLS (`auth.uid() = user_id`). `portal` gates access behind `portal_is_admin` allowlist. Never alter `portal_*` tables or overwrite the shared Auth **Site URL** (`http://localhost:3000`).
- **Auth Redirect URLs:** `https://chenki.com/auth/callback` and `http://localhost:3000/auth/callback`.
- **Google OAuth:** **ENABLED** using dedicated GCP project `chenki-519214` (currently in Testing mode with Brian's two Gmail addresses as test users; add homepage + privacy policy URLs on GCP Branding before publishing to all public users). Never reuse unrelated project credentials or commit secrets.
- **Future split:** Move Chenki to its own dedicated Supabase project before onboarding paying customers at scale.

## Code Map
- `app/(portal)/page.tsx` — Portal-first drag-and-drop dashboard
- `app/(portal)/tasks/page.tsx` — Full drag-and-drop tasks board
- `app/(portal)/ai/page.tsx` — Built-in AI Action Coach sub-feature
- `app/(portal)/marketplace/page.tsx` — Widget search & add/remove catalog (pinned bottom-left in sidebar)
- `app/(portal)/about/page.tsx` — Plain product overview
- `app/(portal)/privacy/page.tsx` — Plain-English Privacy Policy (for Google OAuth publishing)
- `app/login/page.tsx` — Google OAuth + Email/Password auth card
- `app/auth/callback/route.ts` — OAuth code-to-session cookie exchange
- `app/api/portal/state/route.ts` — Authenticated GET/PUT portal state & tasks
- `app/api/ai/chat/route.ts` — Server proxy to `brianchenhao-chenki-llm.hf.space`
- `middleware.ts` — Session cookie refresh + `401` guard for `/api/portal/*`
- `components/PortalProvider.tsx` — In-memory demo state + debounced cloud sync
- `components/AppShell.tsx` — Fixed sidebar, bottom-left Marketplace link, mobile drawer
- `components/widgets/DashboardWidgets.tsx` — 7 draggable dashboard widgets
- `lib/portal-state.ts`, `lib/marketplace.ts`, `lib/ai-context.ts` — Pure unit-tested domain logic
- `supabase/migrations/001_chenki_portal.sql` — Multi-user tables + RLS policies
- `tests/portal.test.ts` — Node test suite for pure logic
