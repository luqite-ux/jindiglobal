import { NextRequest, NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/server'
import { getTenantId } from '@/lib/supabase'
import {
  createSupabaseCaptchaChallengeStore,
  resolveSiteScope,
  verifyCaptchaSubmission,
} from '@/lib/inquiry-captcha'
import { normalizeCaptchaScope } from '@/lib/inquiry-captcha-scope'

export const dynamic = 'force-dynamic'

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>
  try {
    body = (await request.json()) as Record<string, unknown>
  } catch {
    return NextResponse.json({ error: 'Invalid request payload.' }, { status: 400 })
  }

  const name = typeof body.name === 'string' ? body.name.trim() : ''
  const email = typeof body.email === 'string' ? body.email.trim() : ''
  const phone = typeof body.phone === 'string' ? body.phone.trim() : ''
  const company = typeof body.company === 'string' ? body.company.trim() : ''
  const subject = typeof body.subject === 'string' ? body.subject.trim() : ''
  const message = typeof body.message === 'string' ? body.message.trim() : ''
  const attachmentUrl = typeof body.attachmentUrl === 'string' ? body.attachmentUrl.trim() : ''
  const attachmentName = typeof body.attachmentName === 'string' ? body.attachmentName.trim() : ''
  const productInterest =
    typeof body.product === 'string'
      ? body.product.trim()
      : typeof body.productModel === 'string'
        ? body.productModel.trim()
        : ''

  if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: 'Please provide your name and a valid business email.' }, { status: 400 })
  }
  if (!message || message.length < 4) {
    return NextResponse.json({ error: 'Please enter project details or equipment inquiry notes.' }, { status: 400 })
  }

  const captchaScope = normalizeCaptchaScope(body.captchaScope ?? 'default-inquiry')
  const captchaToken = typeof body.captchaToken === 'string' ? body.captchaToken.trim() : ''
  const captchaAnswer = typeof body.captchaAnswer === 'string' ? body.captchaAnswer.trim() : ''
  const secret = process.env.CAPTCHA_SECRET?.trim()

  if (!captchaScope || !captchaToken || !captchaAnswer || !secret) {
    return NextResponse.json({ error: 'Please enter the 4-character verification code.' }, { status: 400 })
  }

  const tenantId = getTenantId()
  const supabase = createAdminClient()

  // Atomic verification and consumption BEFORE writing inquiry row
  const captchaResult = await verifyCaptchaSubmission({
    secret,
    tenantId,
    siteScope: resolveSiteScope(),
    scope: captchaScope,
    token: captchaToken,
    answer: captchaAnswer,
    store: createSupabaseCaptchaChallengeStore(supabase),
  })

  if (!captchaResult.ok) {
    const errorMsg =
      captchaResult.code === 'expired'
        ? 'Verification code expired. Please refresh and try again.'
        : 'Verification code did not match. Please re-enter.'
    return NextResponse.json({ error: errorMsg, code: captchaResult.code }, { status: 400 })
  }

  let finalMessage = message
  if (attachmentUrl && /^https:\/\/[a-z0-9.-]+\/site-assets\/jindiglobal\/inquiries\//i.test(attachmentUrl)) {
    const label = attachmentName ? attachmentName.replace(/[\r\n]/g, ' ').slice(0, 140) : 'Technical Attachment'
    finalMessage = `${message}\n\nAttachment: ${label}\n${attachmentUrl}`
  }

  const combinedSubject = subject || (productInterest ? `RFQ: ${productInterest}` : 'Equipment Technical RFQ')
  const { data: inserted, error: insertError } = await supabase
    .from('inquiries')
    .insert({
      tenant_id: tenantId,
      name,
      email,
      phone: phone || null,
      company: company || null,
      subject: combinedSubject,
      message: finalMessage,
      status: 'unread',
    })
    .select('id, created_at')
    .single()

  if (insertError) {
    console.error('[api/inquiries] insert error:', insertError)
    return NextResponse.json({ error: 'Unable to save inquiry at this moment.' }, { status: 500 })
  }

  // Trigger centralized Huanqiu Admin inquiry email notification (Tencent SES)
  const notifySecret = process.env.INQUIRY_NOTIFY_SECRET?.trim()
  const notifyUrl =
    process.env.INQUIRY_NOTIFY_URL?.trim() ||
    `${(process.env.NEXT_PUBLIC_ADMIN_URL || 'https://admin.globle-trade.com').replace(/\/$/, '')}/api/inquiries/notify`

  if (notifySecret) {
    try {
      const notifyRes = await fetch(notifyUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-inquiry-notify-secret': notifySecret,
        },
        body: JSON.stringify({ tenantId, inquiryId: inserted.id }),
        signal: AbortSignal.timeout(8000),
      })
      if (!notifyRes.ok) {
        const errText = await notifyRes.text().catch(() => '')
        console.warn('[api/inquiries] notify HTTP error:', notifyRes.status, errText.slice(0, 200))
      }
    } catch (notifyErr) {
      console.warn('[api/inquiries] notify request failed:', notifyErr)
    }
  } else {
    console.warn('[api/inquiries] INQUIRY_NOTIFY_SECRET not configured; skipped email notification')
  }

  return NextResponse.json({ ok: true, id: inserted.id, createdAt: inserted.created_at }, { status: 201 })
}
