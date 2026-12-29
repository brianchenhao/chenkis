# RESUME.md — Chenki

## Status (2026-12-29)
- **Archived:** Old dark-neon restaurant-LLM landing page preserved on local branch `archive/llm-landing`.
- **Committed, pushed & deployed:** v1 personal management portal pushed to `origin/master` (`c29a9fb`) and deployed live to **`https://chenki.com`** on Vercel (`geyam/chenkis`).
- **Vercel env vars configured:** `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` added (encrypted) for Production, Preview, and Development.
- **Verified in Cloudflare (`Brianchen.crisp@gmail.com's Account`):** All 4 DNS-only records already point to Vercel (`chenki.com`, `www.chenki.com`, `r.chenki.com`, `recipe.chenki.com`).
- **Verified in Supabase (`brianchenhaov2` / `uuwlkgmsfrxjbmkenhyi`, shared with `portal` for v1):**
  - Ran `supabase/migrations/001_chenki_portal.sql` (`chenki_portal_state`, `chenki_tasks` with RLS `auth.uid() = user_id`).
  - Added Redirect URLs: `https://chenki.com/auth/callback` and `http://localhost:3000/auth/callback`.
  - Google OAuth provider: **ENABLED** (dedicated GCP project `chenki-519214`, client `Chenki Web`, zero secrets committed).
- **Verified in Google Cloud (`chenki-519214`):**
  - Branding saved (`https://chenki.com`, `https://chenki.com/privacy`).
  - Publishing status switched from **Testing** to **`In production`**.
- **Tested:** `npm test` (7/7), `npx tsc --noEmit` (0 errors), `next build`, local Google Sign-In + Kanban sync across F5 reload (confirmed by Brian), and live `https://chenki.com` endpoint checks (`/`, `/privacy`, `/login` -> `200`, `/api/portal/state` -> `401`).

## Next Steps
1. Test Google Sign-In and task persistence live on `https://chenki.com`.
2. Plan v2 safe JSON-schema custom AI widgets (no arbitrary container per widget).
3. Move Chenki to its own dedicated Supabase project before scaling paying customers.

## Open Questions / Known Limitations
- Free Hugging Face Space (`brianchenhao-chenki-llm.hf.space`) takes ~30s to wake up after idle.
- `eslint` is not installed in `package.json`; `npm run lint` is unused.
- Brave's `brave://inspect/#remote-debugging` toggle persists across Antigravity restarts, **but** resets when Brave is fully closed or the laptop reboots.
