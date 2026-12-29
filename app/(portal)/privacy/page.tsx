import Link from 'next/link'
import { Card, PageHeader } from '@/components/ui'

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        title="Privacy Policy"
        blurb="Effective December 29, 2026. Plain-English summary of how Chenki handles your data."
      />

      <div className="space-y-4">
        <Card>
          <h2 className="text-sm font-semibold text-ink">1. What we collect</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            When you browse <span className="text-ink">chenki.com</span> signed out, Demo Mode runs
            entirely in your browser memory. Nothing you drag, add, or edit is saved to our servers.
          </p>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            When you create an account or sign in with Google, we store your email address and basic
            account profile along with the portal data you save: active widgets, focus items, tasks,
            daily habits, recurring bills, and scratchpad notes.
          </p>
        </Card>

        <Card>
          <h2 className="text-sm font-semibold text-ink">2. How your data is protected</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Saved portal data lives in Supabase Postgres protected by Row-Level Security so only
            your authenticated account can read, update, or delete your rows. Active sign-in
            sessions use <code className="font-mono text-xs text-ink">HttpOnly</code> cookies so
            browser page scripts cannot read your session token.
          </p>
        </Card>

        <Card>
          <h2 className="text-sm font-semibold text-ink">3. AI Assistant</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Messages sent inside the AI Assistant (<code className="font-mono text-xs text-ink">/ai</code>)
            are proxied through our server to our self-hosted{' '}
            <span className="text-ink">chenki-llm</span> Hugging Face Space. When{' '}
            <span className="text-ink">Include my portal snapshot</span> is checked, a summary of
            your current portal items is included so the assistant can suggest a concrete next step.
            You can uncheck that option at any time.
          </p>
        </Card>

        <Card>
          <h2 className="text-sm font-semibold text-ink">4. Google user data &amp; no selling</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            When you use Continue with Google, Chenki requests only your basic sign-in identity
            (email address and profile). We never sell personal data, never share Google user data
            with third parties for advertising, and never read your Gmail, Drive, or Calendar.
          </p>
        </Card>

        <Card>
          <h2 className="text-sm font-semibold text-ink">5. Data deletion &amp; contact</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            You can edit or delete tasks, habits, and focus items directly inside your portal. To
            request full account deletion or ask a privacy question, email{' '}
            <a
              href="mailto:brianchenjunhao@gmail.com"
              className="text-accent underline-offset-4 hover:underline"
            >
              brianchenjunhao@gmail.com
            </a>
            .
          </p>
        </Card>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <Link
          href="/"
          className="inline-flex items-center justify-center rounded-lg bg-accent px-4 py-2 text-sm font-medium text-btn-ink transition hover:bg-accent-hover"
        >
          Back to Dashboard
        </Link>
        <Link
          href="/about"
          className="inline-flex items-center justify-center rounded-lg border border-line bg-panel px-4 py-2 text-sm font-medium text-ink transition hover:border-line-strong"
        >
          About Chenki
        </Link>
      </div>
    </>
  )
}
