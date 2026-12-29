'use client'

import { useEffect, useState } from 'react'

export function ThemeToggle() {
  const [dark, setDark] = useState(false)

  useEffect(() => {
    setDark(document.documentElement.classList.contains('dark'))
  }, [])

  const toggle = () => {
    const next = !dark
    setDark(next)
    document.documentElement.classList.toggle('dark', next)
    try {
      localStorage.setItem('chenki-theme', next ? 'dark' : 'light')
    } catch {}
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className="mt-2 w-full rounded-lg border border-line bg-panel px-3 py-1.5 text-left text-xs text-muted transition hover:border-line-strong hover:text-ink"
    >
      {dark ? 'Light mode' : 'Dark mode'}
    </button>
  )
}
