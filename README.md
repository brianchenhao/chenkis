# chenkis

The marketing site for [**chenki**](https://github.com/brianchenhao/chenki) — a self-hostable LLM client for restaurant tech.

A modern rebuild of the original React/Vite landing page on **Next.js 15 (App Router) + Tailwind CSS v4**, with a **Supabase**-backed launch waitlist, deployed on **Vercel**.

## Stack

| Layer     | Tech                                        |
| --------- | ------------------------------------------- |
| Framework | Next.js 15 (App Router, React 19)           |
| Styling   | Tailwind CSS v4                             |
| Data      | Supabase (Postgres, insert-only RLS)        |
| Hosting   | Vercel                                       |

## Local development

```bash
npm install
cp .env.example .env.local   # fill in your Supabase URL + publishable key
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment variables

| Var                             | What                                              |
| ------------------------------- | ------------------------------------------------- |
| `NEXT_PUBLIC_SUPABASE_URL`      | Supabase project URL                              |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Publishable (anon) key — safe to expose           |

The waitlist writes to the `chenki_waitlist` table, which has **insert-only**
row-level security: the public key can add signups but cannot read the list
back.

### Table

```sql
create table public.chenki_waitlist (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  source text not null default 'landing',
  referrer text,
  created_at timestamptz not null default now()
);
```

## Structure

```
app/
  layout.tsx            # metadata, fonts, global CSS
  page.tsx              # section composition
  globals.css           # Tailwind v4 theme + animations
  api/waitlist/route.ts # POST handler → Supabase insert
components/             # Nav, Hero, Features, Install, Playground, HowItWorks, Waitlist, Footer
lib/supabase.ts         # public Supabase client
```

## License

MIT
