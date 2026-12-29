'use client'

import { useRouter } from 'next/navigation'
import { useEffect, useState, type DragEvent, type ReactNode } from 'react'
import { usePortal } from '@/components/PortalProvider'
import { MARKETPLACE_CATALOG } from '@/lib/marketplace'
import type { TaskStatus } from '@/lib/portal-state'
import { Badge, Button, Input, Textarea } from '@/components/ui'

const WIDGET_META = new Map(MARKETPLACE_CATALOG.map((w) => [w.id, w]))

function DraggableWidgetFrame({
  widgetId,
  index,
  total,
  isDragging,
  isDropTarget,
  onDragStart,
  onDragOver,
  onDragLeave,
  onDrop,
  onDragEnd,
  children,
}: {
  widgetId: string
  index: number
  total: number
  isDragging: boolean
  isDropTarget: boolean
  onDragStart: () => void
  onDragOver: (e: DragEvent<HTMLDivElement>) => void
  onDragLeave: () => void
  onDrop: () => void
  onDragEnd: () => void
  children: ReactNode
}) {
  const { reorderWidgets, toggleWidget } = usePortal()
  const meta = WIDGET_META.get(widgetId)
  const title = meta?.name ?? widgetId
  const spanWide = widgetId === 'quick-tasks'

  return (
    <div
      draggable
      onDragStart={(e) => {
        e.dataTransfer.effectAllowed = 'move'
        e.dataTransfer.setData('text/chenki-widget', String(index))
        onDragStart()
      }}
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={(e) => {
        e.preventDefault()
        onDrop()
      }}
      onDragEnd={onDragEnd}
      className={`rounded-xl border bg-panel p-5 transition ${spanWide ? 'lg:col-span-2' : ''} ${
        isDropTarget
          ? 'border-accent ring-2 ring-accent/25'
          : 'border-line'
      } ${isDragging ? 'opacity-50' : 'opacity-100'}`}
    >
      <div className="mb-3 flex items-center justify-between gap-2 border-b border-line pb-2.5">
        <div className="flex min-w-0 items-center gap-2">
          <span
            title="Drag to reorder"
            className="cursor-grab select-none text-sm leading-none text-subtle hover:text-ink active:cursor-grabbing"
          >
            ⋮⋮
          </span>
          <h2 className="truncate text-sm font-semibold text-ink">{title}</h2>
        </div>
        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            title="Move up"
            disabled={index === 0}
            onClick={() => reorderWidgets(index, index - 1)}
            className="rounded border border-line px-1.5 py-0.5 text-[11px] text-muted transition hover:border-line-strong hover:text-ink disabled:opacity-30"
          >
            ↑
          </button>
          <button
            type="button"
            title="Move down"
            disabled={index === total - 1}
            onClick={() => reorderWidgets(index, index + 1)}
            className="rounded border border-line px-1.5 py-0.5 text-[11px] text-muted transition hover:border-line-strong hover:text-ink disabled:opacity-30"
          >
            ↓
          </button>
          <button
            type="button"
            title="Remove from dashboard"
            onClick={() => toggleWidget(widgetId)}
            className="rounded border border-line px-1.5 py-0.5 text-[11px] text-muted transition hover:border-danger/40 hover:text-danger"
          >
            ×
          </button>
        </div>
      </div>
      {children}
    </div>
  )
}

function TodaysFocusWidget() {
  const { snapshot, toggleFocusItem, addFocusItem, removeFocusItem } = usePortal()
  const [draft, setDraft] = useState('')

  const submit = () => {
    if (!draft.trim()) return
    addFocusItem(draft)
    setDraft('')
  }

  return (
    <div className="space-y-3">
      <p className="text-xs text-muted">
        Pick 1 to 3 concrete steps for today. Finish these before tweaking your plan.
      </p>
      <ul className="space-y-2">
        {snapshot.focusItems.map((item) => (
          <li
            key={item.id}
            className="flex items-start gap-2.5 rounded-lg border border-line bg-bg/60 px-3 py-2"
          >
            <input
              type="checkbox"
              checked={item.done}
              onChange={() => toggleFocusItem(item.id)}
              className="mt-0.5 h-4 w-4 shrink-0 accent-accent"
            />
            <span
              className={`min-w-0 flex-1 text-sm ${
                item.done ? 'text-subtle line-through' : 'text-ink'
              }`}
            >
              {item.text}
            </span>
            <button
              type="button"
              onClick={() => removeFocusItem(item.id)}
              title="Remove"
              className="text-xs text-subtle hover:text-danger"
            >
              ×
            </button>
          </li>
        ))}
        {snapshot.focusItems.length === 0 && (
          <li className="text-xs text-subtle">No focus actions yet. Add one small step below.</li>
        )}
      </ul>
      <div className="flex gap-2">
        <Input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && submit()}
          placeholder="Add one concrete action…"
        />
        <Button size="sm" onClick={submit} disabled={!draft.trim()}>
          Add
        </Button>
      </div>
    </div>
  )
}

const MINI_COLUMNS: { key: TaskStatus; label: string }[] = [
  { key: 'progressing', label: 'Progressing' },
  { key: 'todo', label: 'Up next' },
  { key: 'done', label: 'Done' },
]

function QuickTasksWidget() {
  const { snapshot, moveTask, addTask } = usePortal()
  const [draggingTaskId, setDraggingTaskId] = useState<string | null>(null)
  const [hoverCol, setHoverCol] = useState<TaskStatus | null>(null)
  const [draft, setDraft] = useState('')

  const submit = () => {
    if (!draft.trim()) return
    addTask(draft, 'todo', 'personal')
    setDraft('')
  }

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        {MINI_COLUMNS.map((col) => {
          const items = snapshot.tasks.filter((t) =>
            col.key === 'todo' ? t.status === 'todo' || t.status === 'review' : t.status === col.key,
          )
          const activeDrop = hoverCol === col.key
          return (
            <div
              key={col.key}
              onDragOver={(e) => {
                if (!e.dataTransfer.types.includes('text/chenki-task')) return
                e.preventDefault()
                e.stopPropagation()
                setHoverCol(col.key)
              }}
              onDragLeave={() => setHoverCol((c) => (c === col.key ? null : c))}
              onDrop={(e) => {
                const taskId = e.dataTransfer.getData('text/chenki-task')
                if (!taskId) return
                e.preventDefault()
                e.stopPropagation()
                moveTask(taskId, col.key)
                setHoverCol(null)
                setDraggingTaskId(null)
              }}
              className={`min-h-28 rounded-lg border p-2.5 transition ${
                activeDrop
                  ? 'border-accent bg-accent-soft'
                  : 'border-line bg-bg/60'
              }`}
            >
              <div className="mb-2 flex items-center justify-between text-[11px] font-medium uppercase tracking-wider text-muted">
                <span>{col.label}</span>
                <span>{items.length}</span>
              </div>
              <div className="space-y-2">
                {items.map((task) => (
                  <div
                    key={task.id}
                    draggable
                    onDragStart={(e) => {
                      e.stopPropagation()
                      e.dataTransfer.effectAllowed = 'move'
                      e.dataTransfer.setData('text/chenki-task', task.id)
                      setDraggingTaskId(task.id)
                    }}
                    onDragEnd={() => {
                      setDraggingTaskId(null)
                      setHoverCol(null)
                    }}
                    className={`cursor-grab rounded-lg border border-line bg-panel px-2.5 py-2 text-xs text-ink shadow-[0_1px_1px_rgba(0,0,0,0.03)] active:cursor-grabbing ${
                      draggingTaskId === task.id ? 'opacity-40' : ''
                    } ${col.key === 'progressing' ? 'border-l-2 border-l-accent' : ''}`}
                  >
                    <div className={col.key === 'done' ? 'text-subtle line-through' : ''}>
                      {task.title}
                    </div>
                  </div>
                ))}
                {items.length === 0 && (
                  <div className="py-3 text-center text-[11px] text-subtle">Drop task here</div>
                )}
              </div>
            </div>
          )
        })}
      </div>

      <div className="flex gap-2">
        <Input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && submit()}
          placeholder="Quick add a task (then drag between lanes)…"
        />
        <Button size="sm" onClick={submit} disabled={!draft.trim()}>
          Add
        </Button>
      </div>
    </div>
  )
}

function DailyHabitsWidget() {
  const { snapshot, toggleHabit, addHabit, removeHabit } = usePortal()
  const [draft, setDraft] = useState('')
  const doneCount = snapshot.habits.filter((h) => h.done).length
  const pct = snapshot.habits.length
    ? Math.round((doneCount / snapshot.habits.length) * 100)
    : 0

  const submit = () => {
    if (!draft.trim()) return
    addHabit(draft)
    setDraft('')
  }

  return (
    <div className="space-y-3">
      <div>
        <div className="mb-1 flex items-center justify-between text-xs text-muted">
          <span>
            {doneCount} of {snapshot.habits.length} done today
          </span>
          <span className="tabular-nums font-medium text-ink">{pct}%</span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-panel2">
          <div
            className="h-full rounded-full bg-accent transition-all"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      <ul className="space-y-1.5">
        {snapshot.habits.map((h) => (
          <li key={h.id} className="flex items-center gap-2.5 text-sm">
            <input
              type="checkbox"
              checked={h.done}
              onChange={() => toggleHabit(h.id)}
              className="h-4 w-4 shrink-0 accent-accent"
            />
            <span className={`min-w-0 flex-1 ${h.done ? 'text-subtle line-through' : 'text-ink'}`}>
              {h.label}
            </span>
            <button
              type="button"
              onClick={() => removeHabit(h.id)}
              className="text-xs text-subtle hover:text-danger"
              title="Remove habit"
            >
              ×
            </button>
          </li>
        ))}
      </ul>

      <div className="flex gap-2">
        <Input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && submit()}
          placeholder="Add daily habit…"
        />
        <Button size="sm" onClick={submit} disabled={!draft.trim()}>
          Add
        </Button>
      </div>
    </div>
  )
}

function FinancePulseWidget() {
  const { snapshot, markBillPaid } = usePortal()

  const totals = new Map<string, number>()
  for (const bill of snapshot.bills) {
    totals.set(bill.currency, (totals.get(bill.currency) ?? 0) + bill.amount)
  }
  const summary = [...totals.entries()]
    .map(([cur, amt]) => `${cur} ${amt.toFixed(0)}`)
    .join(' · ')

  return (
    <div className="space-y-3">
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-xs text-muted">Recurring total</span>
        <span className="text-sm font-semibold tabular-nums text-ink">{summary || '—'}</span>
      </div>

      <div className="divide-y divide-line">
        {snapshot.bills.map((bill) => (
          <div key={bill.id} className="flex items-center justify-between gap-2 py-2 text-sm">
            <div className="min-w-0">
              <div className={`truncate ${bill.paid ? 'text-subtle line-through' : 'text-ink'}`}>
                {bill.name}
              </div>
              <div className="text-xs text-subtle">
                {bill.currency} {bill.amount} · {bill.dueLabel}
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              {bill.paid ? (
                <Badge tone="green">Paid</Badge>
              ) : (
                <Badge tone="amber">{bill.dueLabel}</Badge>
              )}
              <Button variant="ghost" size="sm" onClick={() => markBillPaid(bill.id)}>
                {bill.paid ? 'Undo' : 'Paid'}
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function FocusTimerWidget() {
  const INITIAL_SECONDS = 25 * 60
  const [secondsLeft, setSecondsLeft] = useState(INITIAL_SECONDS)
  const [running, setRunning] = useState(false)

  useEffect(() => {
    if (!running) return
    const timer = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          setRunning(false)
          return 0
        }
        return s - 1
      })
    }, 1000)
    return () => clearInterval(timer)
  }, [running])

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0')
  const secs = String(secondsLeft % 60).padStart(2, '0')

  return (
    <div className="flex flex-col items-center justify-center gap-4 py-3 text-center">
      <div className="font-mono text-4xl font-semibold tracking-tight tabular-nums text-ink">
        {mins}:{secs}
      </div>
      <p className="text-xs text-muted">
        {secondsLeft === 0
          ? 'Block complete. Take a short break.'
          : 'Just start for 25 minutes. No planning during the timer.'}
      </p>
      <div className="flex gap-2">
        <Button onClick={() => setRunning((r) => !r)}>
          {running ? 'Pause' : secondsLeft === 0 ? 'Restart' : 'Start'}
        </Button>
        <Button
          variant="ghost"
          onClick={() => {
            setRunning(false)
            setSecondsLeft(INITIAL_SECONDS)
          }}
        >
          Reset
        </Button>
      </div>
    </div>
  )
}

function QuickNotesWidget() {
  const { snapshot, setNotes } = usePortal()
  return (
    <div className="space-y-2">
      <p className="text-xs text-muted">
        Park distractions here so you can finish your current action first.
      </p>
      <Textarea
        value={snapshot.notes}
        onChange={(e) => setNotes(e.target.value)}
        placeholder="Jot down a thought…"
        className="min-h-32"
      />
    </div>
  )
}

function AiBriefWidget() {
  const router = useRouter()
  const [prompt, setPrompt] = useState('')

  const ask = () => {
    const q = prompt.trim() || 'Turn my open tasks into one 5-minute action I can finish right now.'
    router.push(`/ai?q=${encodeURIComponent(q)}`)
  }

  return (
    <div className="space-y-3">
      <p className="text-xs text-muted">
        Stuck planning? Send your task list to Chenki AI and ask for one tiny next step.
      </p>
      <Input
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && ask()}
        placeholder="What am I stuck on today?"
      />
      <div className="flex flex-wrap gap-2">
        <Button size="sm" onClick={ask}>
          Ask AI coach
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() =>
            router.push('/ai?q=' + encodeURIComponent('What should I do first today?'))
          }
        >
          Pick my first step
        </Button>
      </div>
    </div>
  )
}

function renderWidgetBody(widgetId: string) {
  switch (widgetId) {
    case 'todays-focus':
      return <TodaysFocusWidget />
    case 'quick-tasks':
      return <QuickTasksWidget />
    case 'daily-habits':
      return <DailyHabitsWidget />
    case 'finance-pulse':
      return <FinancePulseWidget />
    case 'focus-timer':
      return <FocusTimerWidget />
    case 'quick-notes':
      return <QuickNotesWidget />
    case 'ai-brief':
      return <AiBriefWidget />
    default:
      return <p className="text-xs text-muted">Unknown widget.</p>
  }
}

export function DashboardWidgetGrid() {
  const { snapshot, reorderWidgets } = usePortal()
  const [draggingIndex, setDraggingIndex] = useState<number | null>(null)
  const [dropIndex, setDropIndex] = useState<number | null>(null)

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      {snapshot.widgetIds.map((widgetId, index) => (
        <DraggableWidgetFrame
          key={widgetId}
          widgetId={widgetId}
          index={index}
          total={snapshot.widgetIds.length}
          isDragging={draggingIndex === index}
          isDropTarget={dropIndex === index && draggingIndex !== index}
          onDragStart={() => setDraggingIndex(index)}
          onDragOver={(e) => {
            if (!e.dataTransfer.types.includes('text/chenki-widget')) return
            e.preventDefault()
            setDropIndex(index)
          }}
          onDragLeave={() => setDropIndex((d) => (d === index ? null : d))}
          onDrop={() => {
            if (draggingIndex !== null && draggingIndex !== index) {
              reorderWidgets(draggingIndex, index)
            }
            setDraggingIndex(null)
            setDropIndex(null)
          }}
          onDragEnd={() => {
            setDraggingIndex(null)
            setDropIndex(null)
          }}
        >
          {renderWidgetBody(widgetId)}
        </DraggableWidgetFrame>
      ))}
    </div>
  )
}
