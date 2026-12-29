import Link from 'next/link'
import { Card, PageHeader } from '@/components/ui'

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="About Chenki"
        blurb="A calm personal management portal built for people who love planning but want to take action."
      />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Card>
          <h2 className="text-sm font-semibold text-ink">Try it before signing up</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Visiting chenki.com loads a live, hardcoded demo right in your browser. Drag widgets
            around, move tasks across columns, and test the AI Assistant with zero account needed.
          </p>
        </Card>

        <Card>
          <h2 className="text-sm font-semibold text-ink">Private multi-user portals</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Signing in switches your workspace to a private account protected by HttpOnly session
            cookies and database Row-Level Security so only you can read or edit your own data.
          </p>
        </Card>

        <Card>
          <h2 className="text-sm font-semibold text-ink">Widget Marketplace</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Keep your screen quiet. Open the Marketplace from the bottom-left corner to add only the
            widgets you actually use — focus lists, task lanes, habits, bills, timers, or AI.
          </p>
        </Card>

        <Card>
          <h2 className="text-sm font-semibold text-ink">Built-in AI Action Coach</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            The AI tab sits inside the portal so it can read a snapshot of your current plan and
            suggest one small, concrete step to start right now.
          </p>
        </Card>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <Link
          href="/"
          className="inline-flex items-center justify-center rounded-lg bg-accent px-4 py-2 text-sm font-medium text-btn-ink transition hover:bg-accent-hover"
        >
          Open Dashboard
        </Link>
        <Link
          href="/login?mode=signup"
          className="inline-flex items-center justify-center rounded-lg border border-line bg-panel px-4 py-2 text-sm font-medium text-ink transition hover:border-line-strong"
        >
          Create account
        </Link>
        <Link
          href="/privacy"
          className="inline-flex items-center justify-center rounded-lg border border-line bg-panel px-4 py-2 text-sm font-medium text-muted transition hover:border-line-strong hover:text-ink"
        >
          Privacy Policy
        </Link>
      </div>
    </>
  )
}
