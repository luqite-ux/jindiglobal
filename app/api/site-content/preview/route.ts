import { NextResponse } from 'next/server'
import { adapterConfig, PREVIEW_COOKIE } from '@/lib/site-content/site-content'
import { exchangePreview } from '@/lib/site-content/transport'
import { allowsPreviewFormOrigin } from '@/lib/site-content/form-origin'

const privateHeaders = {
  'Cache-Control': 'no-store',
  'X-Robots-Tag': 'noindex, nofollow, noarchive',
  'Referrer-Policy': 'no-referrer',
}

export async function POST(request: Request) {
  const config = adapterConfig()
  const requestOrigin = new URL(request.url).origin
  const expectedCustomerOrigin = `https://${config.domain}`
  const originAllowed =
    allowsPreviewFormOrigin(request.headers, expectedCustomerOrigin, new URL(config.adminUrl).origin) ||
    allowsPreviewFormOrigin(request.headers, requestOrigin, new URL(config.adminUrl).origin)
  if (!originAllowed) {
    return new Response('Preview origin denied', { status: 403, headers: privateHeaders })
  }
  try {
    const form = await request.formData()
    const token = String(form.get('token') ?? '')
    const path = String(form.get('path') ?? '/')
    if (
      !/^[A-Za-z0-9_-]{43,128}$/.test(token) ||
      !/^\/(?:[a-zA-Z0-9_-]+(?:\/[a-zA-Z0-9_-]+)*)?$/.test(path) ||
      /^\/(?:admin|api|login)(?:\/|$)/.test(path)
    ) {
      throw new Error('invalid preview input')
    }
    const session = await exchangePreview(config, token)
    const targetOrigin = request.headers.get('host')?.includes(config.domain) ? expectedCustomerOrigin : requestOrigin
    const response = NextResponse.redirect(new URL(path, targetOrigin), 303)
    Object.entries(privateHeaders).forEach(([key, value]) => response.headers.set(key, value))
    response.cookies.set(PREVIEW_COOKIE, session.session, {
      httpOnly: true,
      secure: true,
      sameSite: 'lax',
      path: '/',
      expires: new Date(session.expiresAt),
    })
    return response
  } catch {
    return new Response(
      `<!DOCTYPE html><html><body style="font-family:sans-serif;padding:40px;background:#fff;color:#0f172a"><h2>Preview expired or unavailable</h2><p>Return to the admin center to start a fresh preview session.</p><form method="post" action="/api/site-content/exit-preview"><button type="submit" style="padding:10px 18px;background:#005EB8;color:#fff;border:0;border-radius:8px;cursor:pointer">Exit Preview</button></form></body></html>`,
      { status: 403, headers: { ...privateHeaders, 'Content-Type': 'text/html; charset=utf-8' } },
    )
  }
}
