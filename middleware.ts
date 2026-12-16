import { NextResponse, type NextRequest } from 'next/server'

// The root layout needs the requested language before rendering <html>.
export function middleware(request: NextRequest) {
  const headers = new Headers(request.headers)
  headers.set('x-profile-language', request.nextUrl.searchParams.get('lang') === 'es' ? 'es' : 'en')
  return NextResponse.next({ request: { headers } })
}

export const config = { matcher: ['/', '/services', '/services/:slug'] }
