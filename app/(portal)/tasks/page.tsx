'use client'

import { useState, type DragEvent } from 'react'
import { usePortal } from '@/components/PortalProvider'
import type { PortalTask, TaskArea, TaskStatus } from '@/lib/portal-state'
import { Badge, Button, Input, PageHeader } from '@/components/ui'

const COLUMNS: { key: TaskStatus; label: string }[] = [
  { key: 'progressing', label: 'Progressing' },
  { key: 'todo', label: 'All tasks' },
  { key: 'review', label: 'Review' },
]

function TaskItemCard({
  task,
  onDragStart,
  onDragEnd,
  isDragging,
}: {
  task: PortalTask
  onDragStart: () => void
  onDragEnd: () => void
  isDragging: boolean
}) {
  const { moveTask, toggleTaskArea, removeTask } = usePortal()

  return (
    <div
      draggable
      onDragStart={(e) => {
        e.dataTransfer.effectAllowed = 'move'
        e.dataTransfer.setData('text/chenki-full-task', task.id)
        onDragStart()
      }}
      onDragEnd={onDragEnd}
      className={`cursor-grab rounded-lg border border-line bg-panel p-3 text-sm transition active:cursor-grabbing ${
        task.status === 'progressing' ? 'border-l-2 border-l-accent' : ''
      } ${isDragging ? 'opacity-40' : ''}`}
    >
      <div className="flex items-start justify-between gap-2">
        <span className={`break-words text-ink ${task.status === 'done' ? 'text-subtle line-through' : ''}`}>
          {task.title}
        </span>
        <button
          type="button"
          onClick={() => toggleTaskArea(task.id)}
          title="Click to switch Personal / Work"
          className="shrink-0"
        >
          <Badge tone={task.area === 'work' ? 'sky' : 'default'}>{task.area}</Badge>
        </button>
      </div>

      {task.notes && <p className="mt-1 text-xs text-muted">{task.notes}</p>}

      <div className="mt-2.5 flex flex-wrap gap-1.5">
        {task.status !== 'progressing' && task.status !== 'done' && (
          <Button variant="ghost" size="sm" onClick={() => moveTask(task.id, 'progressing')}>
            Start
          </Button>
        )}
        {task.status !== 'review' && task.status !== 'done' && (
          <Button variant="ghost" size="sm" onClick={() => moveTask(task.id, 'review')}>
            Review
          </Button>
        )}
        {task.status !== 'done' ? (
          <Button variant="ghost" size="sm" onClick={() => moveTask(task.id, 'done')}>
            Done
          </Button>
        ) : (
          <Button variant="ghost" size="sm" onClick={() => moveTask(task.id, 'todo')}>
            Restore
          </Button>
        )}
        <Button variant="danger" size="sm" onClick={() => removeTask(task.id)}>
          Delete
        </Button>
      </div>
    </div>
  )
}

export default function TasksPage() {
  const { snapshot, addTask, moveTask } = usePortal()
  const [draggingId, setDraggingId] = useState<string | null>(null)
  const [hoverCol, setHoverCol] = useState<TaskStatus | null>(null)
  const [showDone, setShowDone] = useState(false)
  const [draftByCol, setDraftByCol] = useState<Record<TaskStatus, string>>({
    progressing: '',
    todo: '',
    review: '',
    done: '',
  })
  const [newArea, setNewArea] = useState<TaskArea>('personal')

  const doneTasks = snapshot.tasks.filter((t) => t.status === 'done')

  const handleDrop = (col: TaskStatus, e: DragEvent<HTMLDivElement>) => {
    const id = e.dataTransfer.getData('text/chenki-full-task')
    if (!id) return
    e.preventDefault()
    moveTask(id, col)
    setHoverCol(null)
    setDraggingId(null)
  }

  const handleAdd = (col: TaskStatus) => {
    const value = draftByCol[col].trim()
    if (!value) return
    addTask(value, col, newArea)
    setDraftByCol((prev) => ({ ...prev, [col]: '' }))
  }

  return (
    <>
      <PageHeader
        title="Tasks"
        blurb="Drag tasks across Progressing, All tasks, and Review — then mark Done."
        action={
          <div className="flex items-center gap-2 text-xs text-muted">
            <span>New tasks:</span>
            <button
              type="button"
              onClick={() => setNewArea(newArea === 'personal' ? 'work' : 'personal')}
              className="rounded-lg border border-line bg-panel px-2.5 py-1 font-medium text-ink transition hover:border-line-strong"
            >
              {newArea === 'personal' ? 'Personal' : 'Work'}
            </button>
          </div>
        }
      />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {COLUMNS.map((col) => {
          const items = snapshot.tasks.filter((t) => t.status === col.key)
          const activeDrop = hoverCol === col.key
          return (
            <div
              key={col.key}
              onDragOver={(e) => {
                if (!e.dataTransfer.types.includes('text/chenki-full-task')) return
                e.preventDefault()
                setHoverCol(col.key)
              }}
              onDragLeave={() => setHoverCol((c) => (c === col.key ? null : c))}
              onDrop={(e) => handleDrop(col.key, e)}
              className={`flex min-h-72 flex-col gap-3 rounded-xl border p-4 transition ${
                activeDrop ? 'border-accent bg-accent-soft' : 'border-line bg-panel2/60'
              }`}
            >
              <div className="flex items-center justify-between text-xs font-medium uppercase tracking-wider text-muted">
                <span>{col.label}</span>
                <span className="tabular-nums">{items.length}</span>
              </div>

              <div className="flex flex-1 flex-col gap-2.5">
                {items.map((task) => (
                  <TaskItemCard
                    key={task.id}
                    task={task}
                    isDragging={draggingId === task.id}
                    onDragStart={() => setDraggingId(task.id)}
                    onDragEnd={() => {
                      setDraggingId(null)
                      setHoverCol(null)
                    }}
                  />
                ))}
                {items.length === 0 && (
                  <div className="rounded-lg border border-dashed border-line py-8 text-center text-xs text-subtle">
                    Drop a task here
                  </div>
                )}
              </div>

              <div className="flex gap-2 pt-1">
                <Input
                  value={draftByCol[col.key]}
                  onChange={(e) =>
                    setDraftByCol((prev) => ({ ...prev, [col.key]: e.target.value }))
                  }
                  onKeyDown={(e) => e.key === 'Enter' && handleAdd(col.key)}
                  placeholder="Add task…"
                />
                <Button size="sm" onClick={() => handleAdd(col.key)} disabled={!draftByCol[col.key].trim()}>
                  Add
                </Button>
              </div>
            </div>
          )
        })}
      </div>

      <section className="mt-8">
        <button
          type="button"
          onClick={() => setShowDone((s) => !s)}
          className="text-xs font-medium uppercase tracking-wider text-muted transition hover:text-ink"
        >
          {showDone ? '▾' : '▸'} Done ({doneTasks.length})
        </button>

        {showDone && (
          <div className="mt-3 grid grid-cols-1 gap-2.5 md:grid-cols-2 lg:grid-cols-3">
            {doneTasks.map((task) => (
              <TaskItemCard
                key={task.id}
                task={task}
                isDragging={draggingId === task.id}
                onDragStart={() => setDraggingId(task.id)}
                onDragEnd={() => {
                  setDraggingId(null)
                  setHoverCol(null)
                }}
              />
            ))}
            {doneTasks.length === 0 && (
              <p className="text-xs text-subtle">No completed tasks yet.</p>
            )}
          </div>
        )}
      </section>
    </>
  )
}
