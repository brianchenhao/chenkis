import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'
import { getSupabaseEnv } from '@/lib/supabase/env'

// Refreshes Supabase HttpOnly session cookies on every request while keeping
// demo routes public so visitors can test Chenki without signing up first.
export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  const isProtectedApi = pathname.startsWith('/api/portal')
  const isLogin = pathname.startsWith('/login')
  const env = getSupabaseEnv()

  if (!env) {
    if (isProtectedApi) {
      return NextResponse.json({ error: 'unauthenticated' }, { status: 401 })
    }
    return NextResponse.next({ request })
  }

  let response = NextResponse.next({ request })
  const supabase = createServerClient(env.url, env.anonKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll()
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value))
        response = NextResponse.next({ request })
        cookiesToSet.forEach(({ name, value, options }) =>
          response.cookies.set(name, value, options),
        )
      },
    },
  })

  const {
    data: { user },
  } = await supabase.auth.getUser()

  const withCookies = (res: NextResponse) => {
    response.cookies.getAll().forEach((cookie) => res.cookies.set(cookie))
    return res
  }

  if (!user && isProtectedApi) {
    return withCookies(NextResponse.json({ error: 'unauthenticated' }, { status: 401 }))
  }

  if (user && isLogin) {
    const url = request.nextUrl.clone()
    url.pathname = '/'
    return withCookies(NextResponse.redirect(url))
  }

  return response
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon\\.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)'],
}
