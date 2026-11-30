import { NextResponse } from 'next/server'
import { adapterConfig, PREVIEW_COOKIE } from '@/lib/site-content/site-content'
import { allowsPreviewFormOrigin } from '@/lib/site-content/form-origin'

export async function POST(request: Request) {
  const config = adapterConfig()
  const requestOrigin = new URL(request.url).origin
  const expectedCustomerOrigin = `https://${config.domain}`
  const allowed =
    allowsPreviewFormOrigin(request.headers, expectedCustomerOrigin) ||
    allowsPreviewFormOrigin(request.headers, requestOrigin)
  if (!allowed) return new Response('Forbidden', { status: 403 })
  const targetOrigin = request.headers.get('host')?.includes(config.domain) ? expectedCustomerOrigin : requestOrigin
  const response = NextResponse.redirect(`${targetOrigin}/`, 303)
  response.cookies.set(PREVIEW_COOKIE, '', { httpOnly: true, secure: true, sameSite: 'lax', path: '/', maxAge: 0 })
  response.headers.set('Cache-Control', 'no-store')
  return response
}
