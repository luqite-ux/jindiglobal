import { NextRequest, NextResponse } from 'next/server'
import { randomUUID } from 'node:crypto'
import bcrypt from 'bcryptjs'
import { createAdminClient } from '@/lib/supabase/server'
import { getTenantId } from '@/lib/supabase'
import { SESSION_COOKIE, TENANT_COOKIE } from '@/lib/admin-session'

const SESSION_DAYS = 7

function errorRedirect(request: NextRequest, code: string) {
  const url = new URL('/admin/login', request.url)
  url.searchParams.set('error', code)
  return NextResponse.redirect(url, 303)
}

export async function POST(request: NextRequest) {
  let form: FormData
  try {
    form = await request.formData()
  } catch {
    return errorRedirect(request, 'invalid')
  }

  const email = String(form.get('email') ?? '').trim().toLowerCase()
  const password = String(form.get('password') ?? '')
  if (!email || !password) return errorRedirect(request, 'invalid')

  const tenantId = getTenantId()
  const supabase = createAdminClient()

  const { data: user, error } = await supabase
    .from('admin_users')
    .select('id, email, password_hash, role, is_active, tenant_id')
    .eq('email', email)
    .eq('tenant_id', tenantId)
    .maybeSingle()

  if (error || !user || !user.is_active) {
    return errorRedirect(request, 'invalid')
  }

  const valid = await bcrypt.compare(password, user.password_hash)
  if (!valid) return errorRedirect(request, 'invalid')

  const token = randomUUID()
  const expiresAt = new Date(Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000)
  const ip = request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || ''
  const ua = request.headers.get('user-agent') || ''

  const { error: sessErr } = await supabase.from('admin_user_sessions').insert({
    admin_user_id: user.id,
    token,
    expires_at: expiresAt.toISOString(),
    ip,
    user_agent: ua,
  })
  if (sessErr) {
    console.error('[api/auth/login] session insert error:', sessErr)
    return errorRedirect(request, 'invalid')
  }

  await supabase
    .from('admin_users')
    .update({ last_login_at: new Date().toISOString() })
    .eq('id', user.id)

  const response = NextResponse.redirect(new URL('/admin', request.url), 303)
  response.cookies.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: true,
    sameSite: 'lax',
    path: '/',
    expires: expiresAt,
  })
  response.cookies.set(TENANT_COOKIE, tenantId, {
    httpOnly: true,
    secure: true,
    sameSite: 'lax',
    path: '/',
    expires: expiresAt,
  })
  response.headers.set('Cache-Control', 'no-store')
  return response
}
