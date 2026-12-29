'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useState, type ReactNode } from 'react'
import { createClient } from '@/lib/supabase/client'
import { usePortal } from '@/components/PortalProvider'
import { ThemeToggle } from '@/components/ThemeToggle'
import { Badge, Button } from '@/components/ui'

const WORKSPACE_LINKS = [
  { href: '/', label: 'Dashboard' },
  { href: '/tasks', label: 'Tasks' },
  { href: '/ai', label: 'AI Assistant' },
]

const PRODUCT_LINKS = [
  { href: '/about', label: 'About' },
  { href: '/privacy', label: 'Privacy' },
]

function NavItem({
  href,
  label,
  active,
  onClick,
}: {
  href: string
  label: string
  active: boolean
  onClick?: () => void
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`rounded-lg px-3 py-2 text-sm transition ${
        active
          ? 'bg-panel font-medium text-ink shadow-[0_1px_2px_rgba(0,0,0,0.04)]'
          : 'text-muted hover:bg-hover hover:text-ink'
      }`}
    >
      {label}
    </Link>
  )
}

function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname()
  const router = useRouter()
  const { isAuthenticated, userEmail, snapshot } = usePortal()
  const [signingOut, setSigningOut] = useState(false)

  const handleSignOut = async () => {
    setSigningOut(true)
    const supabase = createClient()
    if (supabase) {
      await supabase.auth.signOut()
    }
    router.push('/')
    router.refresh()
    setSigningOut(false)
  }

  const marketplaceActive = pathname === '/marketplace'

  return (
    <div className="flex h-full flex-col px-4 py-6">
      <Link
        href="/"
        onClick={onNavigate}
        className="mb-8 px-2 text-base font-semibold tracking-tight text-ink"
      >
        chenki<span className="text-accent">.</span>
      </Link>

      <nav className="flex flex-1 flex-col gap-0.5">
        <div className="mb-1 px-3 text-[11px] font-medium uppercase tracking-wider text-subtle">
          Workspace
        </div>
        {WORKSPACE_LINKS.map((item) => (
          <NavItem
            key={item.href}
            href={item.href}
            label={item.label}
            active={pathname === item.href}
            onClick={onNavigate}
          />
        ))}

        <div className="mt-5 mb-1 px-3 text-[11px] font-medium uppercase tracking-wider text-subtle">
          Product
        </div>
        {PRODUCT_LINKS.map((item) => (
          <NavItem
            key={item.href}
            href={item.href}
            label={item.label}
            active={pathname === item.href}
            onClick={onNavigate}
          />
        ))}
      </nav>

      {/* Bottom-left pinned Marketplace entry */}
      <div className="mt-4 pt-3">
        <Link
          href="/marketplace"
          onClick={onNavigate}
          className={`flex items-center justify-between gap-2 rounded-lg border px-3 py-2 text-sm transition ${
            marketplaceActive
              ? 'border-accent/40 bg-accent-soft font-medium text-accent'
              : 'border-line bg-panel text-ink/85 hover:border-line-strong hover:text-ink'
          }`}
        >
          <span className="flex items-center gap-2">
            <span
              className={`h-2 w-2 rounded-full ${
                marketplaceActive ? 'bg-accent' : 'bg-accent/60'
              }`}
            />
            Marketplace
          </span>
          <span className="rounded-full border border-line px-1.5 py-0.5 text-[10px] font-medium text-muted">
            {snapshot.widgetIds.length} active
          </span>
        </Link>
      </div>

      <div className="mt-4 border-t border-line pt-4">
        <div className="truncate px-2 text-xs text-muted" title={userEmail ?? 'Demo mode'}>
          {isAuthenticated ? userEmail ?? 'Signed in' : 'Demo mode'}
        </div>
        <ThemeToggle />
        {isAuthenticated ? (
          <button
            type="button"
            disabled={signingOut}
            onClick={handleSignOut}
            className="mt-2 w-full rounded-lg border border-line bg-panel px-3 py-1.5 text-left text-xs text-muted transition hover:border-line-strong hover:text-ink disabled:opacity-50"
          >
            {signingOut ? 'Signing out…' : 'Sign out'}
          </button>
        ) : (
          <Link
            href="/login"
            onClick={onNavigate}
            className="mt-2 block w-full rounded-lg border border-line bg-panel px-3 py-1.5 text-left text-xs font-medium text-ink/85 transition hover:border-accent/50 hover:text-accent"
          >
            Sign in
          </Link>
        )}
      </div>
    </div>
  )
}

export function AppShell({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const { isAuthenticated, syncStatus, resetDemo } = usePortal()

  return (
    <div className="flex min-h-screen bg-bg text-ink">
      {/* Desktop fixed left sidebar */}
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-60 border-r border-line bg-panel2 md:block">
        <SidebarContent />
      </aside>

      {/* Mobile top bar + drawer */}
      <header className="fixed inset-x-0 top-0 z-30 flex h-14 items-center justify-between border-b border-line bg-panel2 px-4 md:hidden">
        <Link href="/" className="text-base font-semibold tracking-tight text-ink">
          chenki<span className="text-accent">.</span>
        </Link>
        <div className="flex items-center gap-2">
          <Link
            href="/marketplace"
            className="rounded-lg border border-line bg-panel px-2.5 py-1 text-xs font-medium text-ink/85"
          >
            Marketplace
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            className="rounded-lg border border-line bg-panel px-2.5 py-1 text-xs text-muted"
            aria-label="Toggle menu"
          >
            {menuOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </header>

      {menuOpen && (
        <div className="fixed inset-0 z-40 flex md:hidden">
          <div className="w-64 border-r border-line bg-panel2 shadow-xl">
            <SidebarContent onNavigate={() => setMenuOpen(false)} />
          </div>
          <button
            type="button"
            aria-label="Close navigation"
            className="flex-1 bg-black/30"
            onClick={() => setMenuOpen(false)}
          />
        </div>
      )}

      <main className="w-full min-w-0 flex-1 px-5 pt-20 pb-12 md:ml-60 md:max-w-5xl md:px-8 md:pt-10">
        {!isAuthenticated && (
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-panel px-4 py-3">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 text-sm font-medium text-ink">
                <Badge tone="green">Demo mode</Badge>
                <span>Drag widgets to reorder or test the AI. Nothing is saved yet.</span>
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <Button variant="ghost" size="sm" onClick={resetDemo}>
                Reset demo
              </Button>
              <Link
                href="/login?mode=signup"
                className="inline-flex items-center justify-center rounded-lg bg-accent px-3 py-1.5 text-xs font-medium text-btn-ink transition hover:bg-accent-hover"
              >
                Create account
              </Link>
            </div>
          </div>
        )}

        {isAuthenticated && syncStatus === 'migration_pending' && (
          <div className="mb-6 rounded-xl border border-amber/30 bg-amber-soft px-4 py-3 text-xs text-amber">
            Cloud sync is waiting on the database setup. Run{' '}
            <code className="rounded bg-panel px-1.5 py-0.5 font-mono text-[11px] text-ink">
              supabase/migrations/001_chenki_portal.sql
            </code>{' '}
            in your Supabase SQL Editor to save changes across sessions.
          </div>
        )}

        {isAuthenticated && syncStatus === 'saving' && (
          <div className="mb-4 text-right text-xs text-subtle">Saving…</div>
        )}
        {isAuthenticated && syncStatus === 'error' && (
          <div className="mb-4 rounded-lg border border-danger/30 bg-danger-soft px-3 py-2 text-xs text-danger">
            Could not sync changes right now. Check your connection and try again.
          </div>
        )}

        {children}
      </main>
    </div>
  )
}
