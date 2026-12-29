'use client'

import Link from 'next/link'
import { Suspense, useEffect, useState, type FormEvent } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Button, Card, Input, Label, Spinner } from '@/components/ui'

function LoginFormInner() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const [mode, setMode] = useState<'signin' | 'signup'>('signin')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState<string | null>(null)

  useEffect(() => {
    if (searchParams.get('mode') === 'signup') setMode('signup')
    if (searchParams.get('error') === 'auth') {
      setMessage('Could not finish sign-in. Please try again.')
    }
  }, [searchParams])

  const signInWithGoogle = async () => {
    const supabase = createClient()
    if (!supabase) {
      setMessage('Auth is not configured in this local environment yet.')
      return
    }
    setBusy(true)
    setMessage(null)
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: `${window.location.origin}/auth/callback` },
    })
    if (error) {
      setMessage(error.message)
      setBusy(false)
    }
  }

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    const supabase = createClient()
    if (!supabase) {
      setMessage('Auth is not configured in this local environment yet.')
      return
    }

    setBusy(true)
    setMessage(null)

    if (mode === 'signin') {
      const { error } = await supabase.auth.signInWithPassword({ email, password })
      if (error) {
        setMessage(
          error.message === 'Email not confirmed'
            ? 'Confirm your email first — check your inbox.'
            : error.message,
        )
        setBusy(false)
        return
      }
      router.push('/')
      router.refresh()
      return
    }

    const { data, error } = await supabase.auth.signUp({ email, password })
    if (error) {
      setMessage(error.message)
    } else if (data.session) {
      router.push('/')
      router.refresh()
      return
    } else {
      setMessage('Account created — check your email for the confirmation link, then sign in.')
      setMode('signin')
    }
    setBusy(false)
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-bg px-4 py-12">
      <Card className="w-full max-w-sm">
        <div className="mb-6">
          <Link href="/" className="text-lg font-semibold tracking-tight text-ink">
            chenki<span className="text-accent">.</span>
          </Link>
          <p className="mt-1 text-xs text-muted">
            {mode === 'signin'
              ? 'Sign in to open your private personal management portal.'
              : 'Create an account to customize and save your own portal.'}
          </p>
        </div>

        <Button
          variant="ghost"
          className="mb-4 w-full"
          disabled={busy}
          onClick={signInWithGoogle}
        >
          Continue with Google
        </Button>

        <div className="mb-4 flex items-center gap-3 text-[11px] uppercase tracking-wider text-subtle">
          <span className="h-px flex-1 bg-line" />
          <span>or email</span>
          <span className="h-px flex-1 bg-line" />
        </div>

        <form onSubmit={submit} className="flex flex-col gap-4">
          <div>
            <Label>Email</Label>
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoFocus
              placeholder="you@example.com"
            />
          </div>
          <div>
            <Label>Password</Label>
            <Input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={8}
              placeholder="At least 8 characters"
            />
          </div>
          {message && <p className="text-xs text-amber">{message}</p>}
          <Button type="submit" disabled={busy} className="w-full">
            {busy ? 'Working…' : mode === 'signin' ? 'Sign in' : 'Create account'}
          </Button>
        </form>

        <div className="mt-5 flex items-center justify-between text-xs text-muted">
          <button
            type="button"
            className="transition hover:text-ink"
            onClick={() => {
              setMode(mode === 'signin' ? 'signup' : 'signin')
              setMessage(null)
            }}
          >
            {mode === 'signin' ? 'Need an account? Sign up' : 'Have an account? Sign in'}
          </button>
          <Link href="/" className="transition hover:text-accent">
            Back to demo
          </Link>
        </div>
        <p className="mt-4 border-t border-line pt-3 text-center text-[11px] text-subtle">
          By signing in, you agree to our{' '}
          <Link href="/privacy" className="text-muted underline underline-offset-2 hover:text-ink">
            Privacy Policy
          </Link>
          .
        </p>
      </Card>
    </div>
  )
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-bg">
          <Spinner />
        </div>
      }
    >
      <LoginFormInner />
    </Suspense>
  )
}
