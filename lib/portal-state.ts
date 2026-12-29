export type TaskStatus = 'progressing' | 'todo' | 'review' | 'done'
export type TaskArea = 'personal' | 'work'

export type PortalTask = {
  id: string
  title: string
  status: TaskStatus
  area: TaskArea
  notes?: string | null
  position: number
  completed_at?: string | null
}

export type FocusItem = {
  id: string
  text: string
  done: boolean
}

export type HabitItem = {
  id: string
  label: string
  done: boolean
}

export type BillItem = {
  id: string
  name: string
  amount: number
  currency: string
  dueLabel: string
  paid: boolean
}

export type PortalSnapshot = {
  widgetIds: string[]
  focusItems: FocusItem[]
  tasks: PortalTask[]
  habits: HabitItem[]
  bills: BillItem[]
  notes: string
}

export const DEFAULT_WIDGET_IDS: string[] = [
  'todays-focus',
  'quick-tasks',
  'daily-habits',
  'finance-pulse',
]

export const DEFAULT_DEMO_SNAPSHOT: PortalSnapshot = {
  widgetIds: [...DEFAULT_WIDGET_IDS],
  focusItems: [
    { id: 'focus-1', text: 'Spend 15 minutes outlining tomorrow’s main goal', done: false },
    { id: 'focus-2', text: 'Clear the two small replies waiting in inbox', done: true },
  ],
  tasks: [
    {
      id: 'task-1',
      title: 'Break Q1 side-project plan into 3 tiny steps',
      status: 'progressing',
      area: 'personal',
      notes: 'Start with a 10-minute draft only.',
      position: 0,
      completed_at: null,
    },
    {
      id: 'task-2',
      title: 'Review weekly spending summary',
      status: 'todo',
      area: 'personal',
      notes: 'Check recurring subscriptions.',
      position: 0,
      completed_at: null,
    },
    {
      id: 'task-3',
      title: 'Draft Monday client status update',
      status: 'todo',
      area: 'work',
      notes: null,
      position: 1,
      completed_at: null,
    },
    {
      id: 'task-4',
      title: 'Double-check presentation slides',
      status: 'review',
      area: 'work',
      notes: 'Keep it under 10 slides.',
      position: 0,
      completed_at: null,
    },
    {
      id: 'task-5',
      title: 'Morning 20-minute walk',
      status: 'done',
      area: 'personal',
      notes: null,
      position: 0,
      completed_at: '2026-12-29T00:30:00.000Z',
    },
  ],
  habits: [
    { id: 'habit-1', label: 'Drink water before coffee', done: true },
    { id: 'habit-2', label: 'Pick 1 concrete action by 9 AM', done: true },
    { id: 'habit-3', label: '25-minute distraction-free block', done: false },
    { id: 'habit-4', label: 'Evening 5-line wrap-up note', done: false },
  ],
  bills: [
    { id: 'bill-1', name: 'Cloud Hosting', amount: 20, currency: 'USD', dueLabel: 'in 3d', paid: false },
    { id: 'bill-2', name: 'Mobile Plan', amount: 65, currency: 'MYR', dueLabel: 'in 8d', paid: false },
    { id: 'bill-3', name: 'Domain Renewal', amount: 12, currency: 'USD', dueLabel: 'in 19d', paid: true },
  ],
  notes: 'Stop polishing the plan. Pick one step small enough to finish in 10 minutes and start.',
}

export function cloneSnapshot(snapshot: PortalSnapshot): PortalSnapshot {
  return {
    widgetIds: [...snapshot.widgetIds],
    focusItems: snapshot.focusItems.map((item) => ({ ...item })),
    tasks: snapshot.tasks.map((task) => ({ ...task })),
    habits: snapshot.habits.map((habit) => ({ ...habit })),
    bills: snapshot.bills.map((bill) => ({ ...bill })),
    notes: snapshot.notes,
  }
}

export function reorderList<T>(items: readonly T[], fromIndex: number, toIndex: number): T[] {
  if (
    fromIndex === toIndex ||
    fromIndex < 0 ||
    toIndex < 0 ||
    fromIndex >= items.length ||
    toIndex >= items.length
  ) {
    return [...items]
  }
  const next = [...items]
  const [moved] = next.splice(fromIndex, 1)
  next.splice(toIndex, 0, moved)
  return next
}

export function moveTaskStatus(
  tasks: readonly PortalTask[],
  taskId: string,
  nextStatus: TaskStatus,
  nowIso: string = new Date().toISOString(),
): PortalTask[] {
  return tasks.map((task) => {
    if (task.id !== taskId) return task
    return {
      ...task,
      status: nextStatus,
      completed_at: nextStatus === 'done' ? task.completed_at ?? nowIso : null,
    }
  })
}

export function addTaskItem(
  tasks: readonly PortalTask[],
  title: string,
  status: TaskStatus = 'todo',
  area: TaskArea = 'personal',
  id?: string,
): PortalTask[] {
  const cleanTitle = title.trim()
  if (!cleanTitle) return [...tasks]
  const maxPosition = tasks
    .filter((t) => t.status === status)
    .reduce((max, t) => Math.max(max, t.position), -1)
  const newTask: PortalTask = {
    id: id ?? `task-${crypto.randomUUID()}`,
    title: cleanTitle,
    status,
    area,
    notes: null,
    position: maxPosition + 1,
    completed_at: status === 'done' ? new Date().toISOString() : null,
  }
  return [...tasks, newTask]
}

export function deleteTaskItem(tasks: readonly PortalTask[], taskId: string): PortalTask[] {
  return tasks.filter((task) => task.id !== taskId)
}
