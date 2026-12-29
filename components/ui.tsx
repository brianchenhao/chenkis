'use client'

import type {
  ButtonHTMLAttributes,
  InputHTMLAttributes,
  ReactNode,
  TextareaHTMLAttributes,
} from 'react'

export function Card({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div className={`rounded-xl border border-line bg-panel p-5 ${className}`}>
      {children}
    </div>
  )
}

export function Label({ children }: { children: ReactNode }) {
  return (
    <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-muted">
      {children}
    </label>
  )
}

export function Input(props: InputHTMLAttributes<HTMLInputElement>) {
  const { className = '', ...rest } = props
  return (
    <input
      {...rest}
      className={`w-full rounded-lg border border-line bg-input-bg px-3 py-2 text-sm text-ink placeholder:text-subtle outline-none transition focus:border-accent ${className}`}
    />
  )
}

export function Textarea(props: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const { className = '', ...rest } = props
  return (
    <textarea
      {...rest}
      className={`min-h-24 w-full rounded-lg border border-line bg-input-bg px-3 py-2 text-sm leading-relaxed text-ink placeholder:text-subtle outline-none transition focus:border-accent ${className}`}
    />
  )
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'ghost' | 'danger'
  size?: 'sm' | 'md'
}

export function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  ...rest
}: ButtonProps) {
  const styles = {
    primary:
      'bg-accent text-btn-ink hover:bg-accent-hover disabled:opacity-40',
    ghost:
      'border border-line bg-panel text-ink/80 hover:border-line-strong hover:text-ink disabled:opacity-40',
    danger:
      'border border-danger/30 text-danger hover:bg-danger-soft disabled:opacity-40',
  }[variant]
  const sizing = size === 'sm' ? 'px-2.5 py-1 text-xs' : 'px-3.5 py-2 text-sm'
  return (
    <button
      type="button"
      {...rest}
      className={`inline-flex items-center justify-center rounded-lg font-medium transition disabled:cursor-not-allowed ${sizing} ${styles} ${className}`}
    />
  )
}

export function Badge({
  children,
  tone = 'default',
  className = '',
}: {
  children: ReactNode
  tone?: 'default' | 'green' | 'amber' | 'red' | 'sky'
  className?: string
}) {
  const styles = {
    default: 'border-line text-muted',
    green: 'border-accent/30 bg-accent-soft text-accent',
    amber: 'border-amber/30 bg-amber-soft text-amber',
    red: 'border-danger/30 bg-danger-soft text-danger',
    sky: 'border-sky/30 bg-sky-soft text-sky',
  }[tone]
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-medium ${styles} ${className}`}
    >
      {children}
    </span>
  )
}

export function Spinner() {
  return (
    <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-line-strong border-t-accent align-middle" />
  )
}

export function PageHeader({
  title,
  blurb,
  action,
}: {
  title: string
  blurb: string
  action?: ReactNode
}) {
  return (
    <header className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="text-xl font-semibold tracking-tight text-ink">{title}</h1>
        <p className="mt-1 text-sm text-muted">{blurb}</p>
      </div>
      {action}
    </header>
  )
}
