'use client'

import { useState } from 'react'
import { usePortal } from '@/components/PortalProvider'
import {
  MARKETPLACE_CATEGORIES,
  filterWidgets,
  type WidgetCategory,
} from '@/lib/marketplace'
import { Badge, Button, Card, Input, PageHeader } from '@/components/ui'

export default function MarketplacePage() {
  const { snapshot, toggleWidget } = usePortal()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<WidgetCategory>('all')

  const matches = filterWidgets(query, category)

  return (
    <>
      <PageHeader
        title="Marketplace"
        blurb="Search and add widgets to your portal. Toggle any card to place it on your Dashboard."
      />

      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="w-full sm:max-w-sm">
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search widgets (e.g. timer, bills, ai)…"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {MARKETPLACE_CATEGORIES.map((cat) => {
            const active = category === cat.key
            return (
              <button
                key={cat.key}
                type="button"
                onClick={() => setCategory(cat.key)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                  active
                    ? 'border-accent/40 bg-accent-soft text-accent'
                    : 'border-line bg-panel text-muted hover:border-line-strong hover:text-ink'
                }`}
              >
                {cat.label}
              </button>
            )
          })}
        </div>
      </div>

      {matches.length === 0 ? (
        <Card className="py-10 text-center text-sm text-muted">
          No widgets match “{query}”. Try clearing the search or choosing All.
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {matches.map((widget) => {
            const installed = snapshot.widgetIds.includes(widget.id)
            return (
              <Card key={widget.id} className="flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h2 className="text-sm font-semibold text-ink">{widget.name}</h2>
                    <Badge tone={installed ? 'green' : 'default'}>{widget.category}</Badge>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-muted">{widget.summary}</p>
                </div>
                <div className="flex items-center justify-between gap-2 border-t border-line pt-3">
                  <span className="truncate text-[11px] text-subtle">
                    {widget.tags.slice(0, 3).join(' · ')}
                  </span>
                  <Button
                    variant={installed ? 'ghost' : 'primary'}
                    size="sm"
                    onClick={() => toggleWidget(widget.id)}
                  >
                    {installed ? 'Added — Remove' : 'Add to portal'}
                  </Button>
                </div>
              </Card>
            )
          })}
        </div>
      )}

      <Card className="mt-8 border-dashed">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm font-semibold text-ink">Custom AI Widgets</h2>
          <Badge tone="amber">Coming soon</Badge>
        </div>
        <p className="mt-2 max-w-2xl text-xs leading-relaxed text-muted">
          Describe a widget you need and Chenki will generate it as a safe, JSON-configured block
          running inside your own account boundary — without unsafe access to other users or your
          database.
        </p>
      </Card>
    </>
  )
}
