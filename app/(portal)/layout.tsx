import type { ReactNode } from 'react'
import { createClient } from '@/lib/supabase/server'
import { PortalProvider } from '@/components/PortalProvider'
import { AppShell } from '@/components/AppShell'

export const dynamic = 'force-dynamic'

export default async function PortalLayout({ children }: { children: ReactNode }) {
  let userEmail: string | null = null
  let isAuthenticated = false

  const supabase = await createClient()
  if (supabase) {
    const {
      data: { user },
    } = await supabase.auth.getUser()
    if (user) {
      isAuthenticated = true
      userEmail = user.email ?? null
    }
  }

  return (
    <PortalProvider isAuthenticated={isAuthenticated} userEmail={userEmail}>
      <AppShell>{children}</AppShell>
    </PortalProvider>
  )
}
