import { NextResponse, type NextRequest } from 'next/server'
import { isServiceGuardExcludedPath, isWebsiteServiceAvailable } from '@/lib/service-status'
import { SESSION_COOKIE } from '@/lib/admin-session'
import { protectPreviewResponse } from '@/lib/site-content/preview-protection'

const PREVIEW_COOKIE = '__Host-hq-site-preview'

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  const isPreview = request.cookies.has(PREVIEW_COOKIE)

  const protectedAdmin =
    (pathname === '/admin' || pathname.startsWith('/admin/')) &&
    pathname !== '/admin/login' &&
    pathname !== '/admin/logout'

  if (protectedAdmin) {
    const hasSession = Boolean(request.cookies.get(SESSION_COOKIE)?.value)
    if (!hasSession) {
      const loginUrl = new URL('/admin/login', request.url)
      loginUrl.searchParams.set('reason', 'unauthorized')
      return NextResponse.redirect(loginUrl)
    }
  }

  if (!isServiceGuardExcludedPath(pathname)) {
    const available = await isWebsiteServiceAvailable(request)
    if (!available) {
      const response = NextResponse.rewrite(new URL('/service-expired', request.url))
      protectPreviewResponse(response.headers, isPreview)
      return response
    }
  }

  const response = NextResponse.next()
  protectPreviewResponse(response.headers, isPreview)
  return response
}

export const config = {
  matcher: ['/:path*'],
}
