export type WidgetCategory = 'all' | 'action' | 'tracking' | 'finance' | 'ai'

export type MarketplaceWidget = {
  id: string
  name: string
  summary: string
  category: Exclude<WidgetCategory, 'all'>
  tags: string[]
  defaultEnabled: boolean
}

export const MARKETPLACE_CATEGORIES: { key: WidgetCategory; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'action', label: 'Action' },
  { key: 'tracking', label: 'Tracking' },
  { key: 'finance', label: 'Finance' },
  { key: 'ai', label: 'AI' },
]

export const MARKETPLACE_CATALOG: MarketplaceWidget[] = [
  {
    id: 'todays-focus',
    name: "Today's One Action",
    summary: 'Limit yourself to 1–3 concrete actions so plans actually turn into finished work.',
    category: 'action',
    tags: ['focus', 'daily', 'priority', 'action'],
    defaultEnabled: true,
  },
  {
    id: 'quick-tasks',
    name: 'Action Board',
    summary: 'Compact drag-and-drop task lanes for Progressing, Up next, and Done.',
    category: 'action',
    tags: ['tasks', 'kanban', 'drag', 'board'],
    defaultEnabled: true,
  },
  {
    id: 'daily-habits',
    name: 'Daily Check-in',
    summary: 'Track repeatable daily habits with a simple completion progress bar.',
    category: 'tracking',
    tags: ['habits', 'routine', 'streak', 'monitor'],
    defaultEnabled: true,
  },
  {
    id: 'finance-pulse',
    name: 'Recurring Bills',
    summary: 'See upcoming subscriptions and mark payments done in one click.',
    category: 'finance',
    tags: ['money', 'bills', 'subscriptions', 'finance'],
    defaultEnabled: true,
  },
  {
    id: 'focus-timer',
    name: '25-Min Start Timer',
    summary: 'A quiet countdown timer designed to break hesitation and start working.',
    category: 'action',
    tags: ['timer', 'pomodoro', 'deep work', 'focus'],
    defaultEnabled: false,
  },
  {
    id: 'quick-notes',
    name: 'Scratchpad',
    summary: 'Keep messy thoughts out of your task board with one plain text pad.',
    category: 'tracking',
    tags: ['notes', 'journal', 'scratchpad', 'thoughts'],
    defaultEnabled: false,
  },
  {
    id: 'ai-brief',
    name: 'AI Action Coach',
    summary: 'Ask Chenki AI to shrink a big goal into one 5-minute starter step.',
    category: 'ai',
    tags: ['ai', 'coach', 'llm', 'assistant', 'prompt'],
    defaultEnabled: false,
  },
]

const VALID_WIDGET_IDS = new Set(MARKETPLACE_CATALOG.map((w) => w.id))

export function filterWidgets(
  query: string,
  category: WidgetCategory = 'all',
): MarketplaceWidget[] {
  const needle = query.trim().toLowerCase()
  return MARKETPLACE_CATALOG.filter((widget) => {
    if (category !== 'all' && widget.category !== category) return false
    if (!needle) return true
    return (
      widget.name.toLowerCase().includes(needle) ||
      widget.summary.toLowerCase().includes(needle) ||
      widget.tags.some((tag) => tag.toLowerCase().includes(needle))
    )
  })
}

export function toggleWidgetInLayout(
  widgetIds: readonly string[],
  widgetId: string,
): string[] {
  if (!VALID_WIDGET_IDS.has(widgetId)) return [...widgetIds]
  if (widgetIds.includes(widgetId)) {
    return widgetIds.filter((id) => id !== widgetId)
  }
  return [...widgetIds, widgetId]
}
