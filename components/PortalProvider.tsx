'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import {
  DEFAULT_DEMO_SNAPSHOT,
  addTaskItem,
  cloneSnapshot,
  deleteTaskItem,
  moveTaskStatus,
  reorderList,
  type PortalSnapshot,
  type TaskArea,
  type TaskStatus,
} from '@/lib/portal-state'
import { toggleWidgetInLayout } from '@/lib/marketplace'

export type SyncStatus = 'demo' | 'loading' | 'synced' | 'saving' | 'migration_pending' | 'error'

type PortalContextValue = {
  snapshot: PortalSnapshot
  isAuthenticated: boolean
  userEmail: string | null
  syncStatus: SyncStatus
  reorderWidgets: (fromIndex: number, toIndex: number) => void
  toggleWidget: (widgetId: string) => void
  toggleFocusItem: (id: string) => void
  addFocusItem: (text: string) => void
  removeFocusItem: (id: string) => void
  addTask: (title: string, status?: TaskStatus, area?: TaskArea) => void
  moveTask: (taskId: string, nextStatus: TaskStatus) => void
  toggleTaskArea: (taskId: string) => void
  removeTask: (taskId: string) => void
  toggleHabit: (id: string) => void
  addHabit: (label: string) => void
  removeHabit: (id: string) => void
  markBillPaid: (id: string) => void
  addBill: (name: string, amount: number, currency: string, dueLabel: string) => void
  setNotes: (notes: string) => void
  resetDemo: () => void
}

const PortalContext = createContext<PortalContextValue | null>(null)

export function PortalProvider({
  isAuthenticated,
  userEmail,
  children,
}: {
  isAuthenticated: boolean
  userEmail: string | null
  children: ReactNode
}) {
  const [snapshot, setSnapshot] = useState<PortalSnapshot>(() =>
    cloneSnapshot(DEFAULT_DEMO_SNAPSHOT),
  )
  const [syncStatus, setSyncStatus] = useState<SyncStatus>(
    isAuthenticated ? 'loading' : 'demo',
  )
  const hasLoadedRef = useRef(!isAuthenticated)
  const canPersistRef = useRef(false)
  const saveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    if (!isAuthenticated) {
      setSyncStatus('demo')
      hasLoadedRef.current = true
      canPersistRef.current = false
      return
    }

    let cancelled = false
    setSyncStatus('loading')

    fetch('/api/portal/state', { cache: 'no-store' })
      .then(async (res) => {
        if (!res.ok) throw new Error('failed to load portal state')
        return (await res.json()) as {
          synced?: boolean
          reason?: string
          snapshot?: PortalSnapshot
        }
      })
      .then((data) => {
        if (cancelled) return
        if (data.snapshot) setSnapshot(data.snapshot)
        if (data.synced === false && data.reason === 'migration_pending') {
          canPersistRef.current = false
          setSyncStatus('migration_pending')
        } else {
          canPersistRef.current = true
          setSyncStatus('synced')
        }
        hasLoadedRef.current = true
      })
      .catch(() => {
        if (cancelled) return
        canPersistRef.current = false
        setSyncStatus('error')
        hasLoadedRef.current = true
      })

    return () => {
      cancelled = true
    }
  }, [isAuthenticated])

  useEffect(() => {
    return () => {
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current)
    }
  }, [])

  const scheduleSave = useCallback((next: PortalSnapshot) => {
    if (!isAuthenticated || !hasLoadedRef.current || !canPersistRef.current) return
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current)
    setSyncStatus('saving')
    saveTimerRef.current = setTimeout(() => {
      fetch('/api/portal/state', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ snapshot: next }),
      })
        .then(async (res) => {
          if (!res.ok) throw new Error('save failed')
          const data = (await res.json()) as { synced?: boolean; reason?: string }
          if (data.synced === false && data.reason === 'migration_pending') {
            canPersistRef.current = false
            setSyncStatus('migration_pending')
          } else {
            setSyncStatus('synced')
          }
        })
        .catch(() => {
          setSyncStatus('error')
        })
    }, 500)
  }, [isAuthenticated])

  const updateSnapshot = useCallback(
    (updater: (prev: PortalSnapshot) => PortalSnapshot) => {
      setSnapshot((prev) => {
        const next = updater(prev)
        scheduleSave(next)
        return next
      })
    },
    [scheduleSave],
  )

  const reorderWidgets = useCallback(
    (fromIndex: number, toIndex: number) => {
      updateSnapshot((prev) => ({
        ...prev,
        widgetIds: reorderList(prev.widgetIds, fromIndex, toIndex),
      }))
    },
    [updateSnapshot],
  )

  const toggleWidget = useCallback(
    (widgetId: string) => {
      updateSnapshot((prev) => ({
        ...prev,
        widgetIds: toggleWidgetInLayout(prev.widgetIds, widgetId),
      }))
    },
    [updateSnapshot],
  )

  const toggleFocusItem = useCallback(
    (id: string) => {
      updateSnapshot((prev) => ({
        ...prev,
        focusItems: prev.focusItems.map((item) =>
          item.id === id ? { ...item, done: !item.done } : item,
        ),
      }))
    },
    [updateSnapshot],
  )

  const addFocusItem = useCallback(
    (text: string) => {
      const clean = text.trim()
      if (!clean) return
      updateSnapshot((prev) => ({
        ...prev,
        focusItems: [
          ...prev.focusItems,
          { id: `focus-${crypto.randomUUID()}`, text: clean, done: false },
        ],
      }))
    },
    [updateSnapshot],
  )

  const removeFocusItem = useCallback(
    (id: string) => {
      updateSnapshot((prev) => ({
        ...prev,
        focusItems: prev.focusItems.filter((item) => item.id !== id),
      }))
    },
    [updateSnapshot],
  )

  const addTask = useCallback(
    (title: string, status: TaskStatus = 'todo', area: TaskArea = 'personal') => {
      updateSnapshot((prev) => ({
        ...prev,
        tasks: addTaskItem(prev.tasks, title, status, area),
      }))
    },
    [updateSnapshot],
  )

  const moveTask = useCallback(
    (taskId: string, nextStatus: TaskStatus) => {
      updateSnapshot((prev) => ({
        ...prev,
        tasks: moveTaskStatus(prev.tasks, taskId, nextStatus),
      }))
    },
    [updateSnapshot],
  )

  const toggleTaskArea = useCallback(
    (taskId: string) => {
      updateSnapshot((prev) => ({
        ...prev,
        tasks: prev.tasks.map((task) =>
          task.id === taskId
            ? { ...task, area: task.area === 'personal' ? 'work' : 'personal' }
            : task,
        ),
      }))
    },
    [updateSnapshot],
  )

  const removeTask = useCallback(
    (taskId: string) => {
      updateSnapshot((prev) => ({
        ...prev,
        tasks: deleteTaskItem(prev.tasks, taskId),
      }))
    },
    [updateSnapshot],
  )

  const toggleHabit = useCallback(
    (id: string) => {
      updateSnapshot((prev) => ({
        ...prev,
        habits: prev.habits.map((h) => (h.id === id ? { ...h, done: !h.done } : h)),
      }))
    },
    [updateSnapshot],
  )

  const addHabit = useCallback(
    (label: string) => {
      const clean = label.trim()
      if (!clean) return
      updateSnapshot((prev) => ({
        ...prev,
        habits: [...prev.habits, { id: `habit-${crypto.randomUUID()}`, label: clean, done: false }],
      }))
    },
    [updateSnapshot],
  )

  const removeHabit = useCallback(
    (id: string) => {
      updateSnapshot((prev) => ({
        ...prev,
        habits: prev.habits.filter((h) => h.id !== id),
      }))
    },
    [updateSnapshot],
  )

  const markBillPaid = useCallback(
    (id: string) => {
      updateSnapshot((prev) => ({
        ...prev,
        bills: prev.bills.map((b) => (b.id === id ? { ...b, paid: !b.paid } : b)),
      }))
    },
    [updateSnapshot],
  )

  const addBill = useCallback(
    (name: string, amount: number, currency: string, dueLabel: string) => {
      const cleanName = name.trim()
      if (!cleanName) return
      updateSnapshot((prev) => ({
        ...prev,
        bills: [
          ...prev.bills,
          {
            id: `bill-${crypto.randomUUID()}`,
            name: cleanName,
            amount: Math.max(0, Number.isFinite(amount) ? amount : 0),
            currency: currency || 'USD',
            dueLabel: dueLabel.trim() || 'soon',
            paid: false,
          },
        ],
      }))
    },
    [updateSnapshot],
  )

  const setNotes = useCallback(
    (notes: string) => {
      updateSnapshot((prev) => ({ ...prev, notes }))
    },
    [updateSnapshot],
  )

  const resetDemo = useCallback(() => {
    setSnapshot(cloneSnapshot(DEFAULT_DEMO_SNAPSHOT))
  }, [])

  return (
    <PortalContext.Provider
      value={{
        snapshot,
        isAuthenticated,
        userEmail,
        syncStatus,
        reorderWidgets,
        toggleWidget,
        toggleFocusItem,
        addFocusItem,
        removeFocusItem,
        addTask,
        moveTask,
        toggleTaskArea,
        removeTask,
        toggleHabit,
        addHabit,
        removeHabit,
        markBillPaid,
        addBill,
        setNotes,
        resetDemo,
      }}
    >
      {children}
    </PortalContext.Provider>
  )
}

export function usePortal(): PortalContextValue {
  const ctx = useContext(PortalContext)
  if (!ctx) {
    throw new Error('usePortal must be used inside PortalProvider')
  }
  return ctx
}
