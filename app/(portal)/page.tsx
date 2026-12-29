'use client'

import Link from 'next/link'
import { usePortal } from '@/components/PortalProvider'
import { DashboardWidgetGrid } from '@/components/widgets/DashboardWidgets'
import { Card, PageHeader } from '@/components/ui'

export default function DashboardPage() {
  const { snapshot, isAuthenticated } = usePortal()

  return (
    <>
      <PageHeader
        title="Dashboard"
        blurb={
          isAuthenticated
            ? 'Your private workspace. Drag widgets to arrange what matters today.'
            : 'Hardcoded interactive preview. Drag widgets or move tasks to test the flow.'
        }
        action={
          <Link
            href="/marketplace"
            className="inline-flex items-center justify-center rounded-lg border border-line bg-panel px-3 py-1.5 text-xs font-medium text-ink/85 transition hover:border-accent/50 hover:text-accent"
          >
            Add widgets
          </Link>
        }
      />

      {snapshot.widgetIds.length === 0 ? (
        <Card className="py-12 text-center">
          <h2 className="text-base font-semibold text-ink">Your dashboard is empty</h2>
          <p className="mt-1 text-sm text-muted">
            Open the Marketplace in the bottom-left corner to pick widgets for your portal.
          </p>
          <div className="mt-4">
            <Link
              href="/marketplace"
              className="inline-flex items-center justify-center rounded-lg bg-accent px-4 py-2 text-sm font-medium text-btn-ink transition hover:bg-accent-hover"
            >
              Browse Marketplace
            </Link>
          </div>
        </Card>
      ) : (
        <DashboardWidgetGrid />
      )}
    </>
  )
}
