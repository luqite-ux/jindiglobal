import { NextRequest, NextResponse } from 'next/server'
import {
  createSupabaseCaptchaChallengeStore,
  issueCaptcha,
  resolveSiteScope,
} from '@/lib/inquiry-captcha'
import { normalizeCaptchaScope } from '@/lib/inquiry-captcha-scope'
import { createAdminClient } from '@/lib/supabase/server'

const NO_STORE = { 'Cache-Control': 'no-store, no-cache, must-revalidate' }

export const dynamic = 'force-dynamic'

export async function GET(request: NextRequest) {
  try {
    const scope = normalizeCaptchaScope(request.nextUrl.searchParams.get('scope') ?? 'default-inquiry')
    if (!scope) {
      return NextResponse.json(
        { error: 'Invalid CAPTCHA scope.' },
        { status: 400, headers: NO_STORE },
      )
    }

    const secret = process.env.CAPTCHA_SECRET
    if (!secret) {
      return NextResponse.json(
        { error: 'CAPTCHA verification is not configured.' },
        { status: 500, headers: NO_STORE },
      )
    }

    const tenantId = process.env.NEXT_PUBLIC_TENANT_ID
    if (!tenantId) {
      return NextResponse.json(
        { error: 'Tenant configuration is missing.' },
        { status: 500, headers: NO_STORE },
      )
    }

    const store = createSupabaseCaptchaChallengeStore(createAdminClient())
    const challenge = await issueCaptcha({
      secret,
      scope,
      store,
      tenantId,
      siteScope: resolveSiteScope(),
    })

    return NextResponse.json(challenge, { status: 200, headers: NO_STORE })
  } catch (error) {
    console.error('[api/captcha] error:', error)
    return NextResponse.json(
      { error: 'Unable to generate verification code. Please retry.' },
      { status: 500, headers: NO_STORE },
    )
  }
}
