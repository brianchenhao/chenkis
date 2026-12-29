import { NextResponse, type NextRequest } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import {
  DEFAULT_DEMO_SNAPSHOT,
  DEFAULT_WIDGET_IDS,
  type BillItem,
  type FocusItem,
  type HabitItem,
  type PortalSnapshot,
  type PortalTask,
  type TaskArea,
  type TaskStatus,
} from '@/lib/portal-state'

function isMissingTableError(error: { code?: string; message?: string } | null): boolean {
  if (!error) return false
  if (error.code === '42P01' || error.code === 'PGRST205') return true
  const msg = (error.message ?? '').toLowerCase()
  return msg.includes('does not exist') || msg.includes('schema cache')
}

function isValidStatus(v: unknown): v is TaskStatus {
  return v === 'progressing' || v === 'todo' || v === 'review' || v === 'done'
}

function isValidArea(v: unknown): v is TaskArea {
  return v === 'personal' || v === 'work'
}

function sanitizeSnapshot(raw: unknown): PortalSnapshot | null {
  if (!raw || typeof raw !== 'object') return null
  const data = raw as Record<string, unknown>

  const widgetIds = Array.isArray(data.widgetIds)
    ? data.widgetIds.filter((id): id is string => typeof id === 'string').slice(0, 20)
    : [...DEFAULT_WIDGET_IDS]

  const focusItems: FocusItem[] = Array.isArray(data.focusItems)
    ? data.focusItems
        .filter((f): f is Record<string, unknown> => !!f && typeof f === 'object')
        .map((f) => ({
          id: typeof f.id === 'string' ? f.id : `focus-${crypto.randomUUID()}`,
          text: typeof f.text === 'string' ? f.text.slice(0, 240) : '',
          done: Boolean(f.done),
        }))
        .filter((f) => f.text.trim().length > 0)
        .slice(0, 20)
    : []

  const habits: HabitItem[] = Array.isArray(data.habits)
    ? data.habits
        .filter((h): h is Record<string, unknown> => !!h && typeof h === 'object')
        .map((h) => ({
          id: typeof h.id === 'string' ? h.id : `habit-${crypto.randomUUID()}`,
          label: typeof h.label === 'string' ? h.label.slice(0, 120) : '',
          done: Boolean(h.done),
        }))
        .filter((h) => h.label.trim().length > 0)
        .slice(0, 30)
    : []

  const bills: BillItem[] = Array.isArray(data.bills)
    ? data.bills
        .filter((b): b is Record<string, unknown> => !!b && typeof b === 'object')
        .map((b) => ({
          id: typeof b.id === 'string' ? b.id : `bill-${crypto.randomUUID()}`,
          name: typeof b.name === 'string' ? b.name.slice(0, 120) : '',
          amount: typeof b.amount === 'number' && Number.isFinite(b.amount) ? Math.max(0, b.amount) : 0,
          currency: typeof b.currency === 'string' ? b.currency.slice(0, 8) : 'USD',
          dueLabel: typeof b.dueLabel === 'string' ? b.dueLabel.slice(0, 40) : 'soon',
          paid: Boolean(b.paid),
        }))
        .filter((b) => b.name.trim().length > 0)
        .slice(0, 40)
    : []

  const tasks: PortalTask[] = Array.isArray(data.tasks)
    ? data.tasks
        .filter((t): t is Record<string, unknown> => !!t && typeof t === 'object')
        .map((t, idx) => ({
          id: typeof t.id === 'string' ? t.id : `task-${crypto.randomUUID()}`,
          title: typeof t.title === 'string' ? t.title.slice(0, 240) : '',
          status: isValidStatus(t.status) ? t.status : 'todo',
          area: isValidArea(t.area) ? t.area : 'personal',
          notes: typeof t.notes === 'string' ? t.notes.slice(0, 1000) : null,
          position: typeof t.position === 'number' && Number.isFinite(t.position) ? t.position : idx,
          completed_at: typeof t.completed_at === 'string' ? t.completed_at : null,
        }))
        .filter((t) => t.title.trim().length > 0)
        .slice(0, 100)
    : []

  const notes = typeof data.notes === 'string' ? data.notes.slice(0, 5000) : ''

  return { widgetIds, focusItems, tasks, habits, bills, notes }
}

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

export async function GET() {
  const supabase = await createClient()
  if (!supabase) {
    return NextResponse.json({ error: 'unauthenticated' }, { status: 401 })
  }

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ error: 'unauthenticated' }, { status: 401 })
  }

  const [stateRes, tasksRes] = await Promise.all([
    supabase
      .from('chenki_portal_state')
      .select('widget_ids, focus_items, habits, bills, notes')
      .eq('user_id', user.id)
      .maybeSingle(),
    supabase
      .from('chenki_tasks')
      .select('id, title, status, area, notes, position, completed_at')
      .eq('user_id', user.id)
      .order('position', { ascending: true }),
  ])

  if (isMissingTableError(stateRes.error) || isMissingTableError(tasksRes.error)) {
    return NextResponse.json({
      synced: false,
      reason: 'migration_pending',
      snapshot: DEFAULT_DEMO_SNAPSHOT,
    })
  }

  if (stateRes.error || tasksRes.error) {
    return NextResponse.json(
      { error: stateRes.error?.message || tasksRes.error?.message || 'failed to load portal state' },
      { status: 500 },
    )
  }

  if (!stateRes.data && (!tasksRes.data || tasksRes.data.length === 0)) {
    return NextResponse.json({
      synced: true,
      isNewUser: true,
      snapshot: DEFAULT_DEMO_SNAPSHOT,
    })
  }

  const snapshot: PortalSnapshot = {
    widgetIds: Array.isArray(stateRes.data?.widget_ids)
      ? stateRes.data.widget_ids
      : [...DEFAULT_WIDGET_IDS],
    focusItems: Array.isArray(stateRes.data?.focus_items) ? (stateRes.data.focus_items as FocusItem[]) : [],
    habits: Array.isArray(stateRes.data?.habits) ? (stateRes.data.habits as HabitItem[]) : [],
    bills: Array.isArray(stateRes.data?.bills) ? (stateRes.data.bills as BillItem[]) : [],
    notes: typeof stateRes.data?.notes === 'string' ? stateRes.data.notes : '',
    tasks: (tasksRes.data ?? []) as PortalTask[],
  }

  return NextResponse.json({ synced: true, snapshot })
}

export async function PUT(request: NextRequest) {
  const supabase = await createClient()
  if (!supabase) {
    return NextResponse.json({ error: 'unauthenticated' }, { status: 401 })
  }

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ error: 'unauthenticated' }, { status: 401 })
  }

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'invalid json' }, { status: 400 })
  }

  const snapshot = sanitizeSnapshot(
    body && typeof body === 'object' && 'snapshot' in body
      ? (body as { snapshot: unknown }).snapshot
      : body,
  )

  if (!snapshot) {
    return NextResponse.json({ error: 'invalid portal state payload' }, { status: 400 })
  }

  const stateUpsert = await supabase.from('chenki_portal_state').upsert({
    user_id: user.id,
    widget_ids: snapshot.widgetIds,
    focus_items: snapshot.focusItems,
    habits: snapshot.habits,
    bills: snapshot.bills,
    notes: snapshot.notes,
    updated_at: new Date().toISOString(),
  })

  if (isMissingTableError(stateUpsert.error)) {
    return NextResponse.json({ synced: false, reason: 'migration_pending' })
  }

  if (stateUpsert.error) {
    return NextResponse.json({ error: stateUpsert.error.message }, { status: 500 })
  }

  const deleteRes = await supabase.from('chenki_tasks').delete().eq('user_id', user.id)
  if (isMissingTableError(deleteRes.error)) {
    return NextResponse.json({ synced: false, reason: 'migration_pending' })
  }
  if (deleteRes.error) {
    return NextResponse.json({ error: deleteRes.error.message }, { status: 500 })
  }

  if (snapshot.tasks.length > 0) {
    const taskRows = snapshot.tasks.map((task, idx) => ({
      ...(UUID_RE.test(task.id) ? { id: task.id } : {}),
      user_id: user.id,
      title: task.title,
      status: task.status,
      area: task.area,
      notes: task.notes ?? null,
      position: typeof task.position === 'number' ? task.position : idx,
      completed_at: task.completed_at ?? null,
      updated_at: new Date().toISOString(),
    }))

    const insertRes = await supabase.from('chenki_tasks').insert(taskRows)
    if (isMissingTableError(insertRes.error)) {
      return NextResponse.json({ synced: false, reason: 'migration_pending' })
    }
    if (insertRes.error) {
      return NextResponse.json({ error: insertRes.error.message }, { status: 500 })
    }
  }

  return NextResponse.json({ synced: true })
}
