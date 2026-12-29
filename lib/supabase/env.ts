export type SupabaseEnv = {
  url: string
  anonKey: string
}

/**
 * Returns the public Supabase URL and anon key when both are configured.
 * Returning null lets static builds and signed-out demo mode run safely.
 */
export function getSupabaseEnv(): SupabaseEnv | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim()
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim()
  if (!url || !anonKey) return null
  return { url, anonKey }
}
