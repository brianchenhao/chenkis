# RESUME.md — Chenki

## Status (2026-12-29)
- **Archived:** Old dark-neon restaurant-LLM landing page preserved on local branch `archive/llm-landing`.
- **Implemented locally:** Full v1 light-first personal management portal in `c:\Programming_Local\chenkis` (Dashboard drag-and-drop demo, Tasks board, AI Assistant proxy, bottom-left Widget Marketplace, About, Privacy Policy at `/privacy`, Login with Google + Email, HttpOnly SSR cookie middleware, RLS SQL migration file).
- **Verified in Cloudflare (`Brianchen.crisp@gmail.com's Account`):** `chenki.com` already has all 4 DNS-only records pointing to Vercel — `chenki.com`, `www.chenki.com` (`A 76.76.21.21`), `r.chenki.com`, and `recipe.chenki.com` (`CNAME cname.vercel-dns.com`). No DNS edits needed.
- **Shared Supabase v1 decision confirmed & documented:** `AGENTS.md` and `README.md` record sharing `brianchenhaov2` (`uuwlkgmsfrxjbmkenhyi`) with `portal` for v1 (RLS-isolated Chenki tables; move to dedicated project before scaling paid customers).
- **Configured & verified in Supabase (`uuwlkgmsfrxjbmkenhyi`):**
  - Ran `supabase/migrations/001_chenki_portal.sql` (`Success. No rows returned`) — created `public.chenki_portal_state` and `public.chenki_tasks` with RLS (`auth.uid() = user_id`).
  - Added Redirect URLs: `https://chenki.com/auth/callback` and `http://localhost:3000/auth/callback`.
  - Google OAuth provider: **ENABLED** and verified after reload (dedicated GCP project `chenki-519214`, client `Chenki Web`, zero secrets committed). Note: GCP consent screen is in **Testing** mode with `brianchenhao@gmail.com` and `brianchenjunhao@gmail.com` added as test users until homepage + privacy policy URLs are added to publish publicly.
- **Tested locally:** `npm test` (7/7), `npm run build`, `npx tsc --noEmit`, and local HTTP smoke checks all passed.
- **Not yet committed, pushed, or deployed:** All code changes sit locally for Brian's review.

## Next Steps
1. Add a homepage URL and privacy policy URL on `chenki-519214` Branding page before switching Google OAuth from **Testing** to **In production** (for public sign-ups).
2. Test Google + email/password sign-in locally (`npm run dev`), then approve committing, pushing to `origin/master`, and deploying to Vercel (`chenki.com`).
3. Plan v2 safe JSON-schema custom AI widgets (no arbitrary container per widget).

## Open Questions / Known Limitations
- Free Hugging Face Space (`brianchenhao-chenki-llm.hf.space`) takes ~30s to wake up after idle.
- `eslint` is not installed in `package.json`; `npm run lint` is unused.
- Brave's `brave://inspect/#remote-debugging` toggle persists across Antigravity restarts, **but** resets when Brave is fully closed or the laptop reboots.
