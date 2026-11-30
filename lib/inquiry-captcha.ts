import { createHmac, randomBytes, randomInt, timingSafeEqual } from 'node:crypto'

export const CAPTCHA_LENGTH = 4
export const CAPTCHA_TTL_MS = 10 * 60 * 1000
export const CAPTCHA_ALPHABET = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ'

export interface CaptchaChallenge {
  svg: string
  token: string
  expiresAt: number
}

export interface CaptchaChallengeIssueRecord {
  tenantId: string
  siteScopeHash: string
  formScopeHash: string
  challengeHash: string
  tokenHash: string
  expiresAt: string
}

export interface CaptchaChallengeConsumeRecord {
  tenantId: string
  siteScopeHash: string
  formScopeHash: string
  challengeHash: string
  tokenHash: string | null
}

export interface CaptchaChallengeStore {
  issue(record: CaptchaChallengeIssueRecord): Promise<void>
  consume(record: CaptchaChallengeConsumeRecord): Promise<boolean>
}

export interface CaptchaContext {
  secret: string
  token: string
  scope: string
  tenantId?: string
  siteScope?: string
  now?: number
}

export interface CaptchaVerification {
  ok: boolean
  code?: 'missing' | 'invalid' | 'expired'
}

interface CaptchaTokenPayload {
  v: 2
  cid: string
  n: string
  exp: number
  scope: string
  site: string
  tid: string
  ah: string
}

interface TokenRecord {
  payload: CaptchaTokenPayload
  expectedSignature: string
  actualSignature: string
  consumeRecord: CaptchaChallengeConsumeRecord
}

export function resolveSiteScope(explicitScope?: string): string {
  const candidates = [
    explicitScope,
    process.env.CAPTCHA_SITE_SCOPE,
    process.env.NEXT_PUBLIC_SITE_URL,
    process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL,
    process.env.VERCEL_PROJECT_PRODUCTION_URL,
    process.env.VERCEL_URL,
    process.env.NEXT_PUBLIC_TENANT_ID,
  ]
  for (const candidate of candidates) {
    if (typeof candidate !== 'string') continue
    const trimmed = candidate.trim()
    if (trimmed) return trimmed.toLowerCase()
  }
  return 'default-site'
}

function resolveTenantId(explicitTenantId?: string): string {
  const value = (explicitTenantId ?? process.env.NEXT_PUBLIC_TENANT_ID ?? '').trim()
  if (!value) throw new Error('NEXT_PUBLIC_TENANT_ID is required for inquiry CAPTCHA')
  return value
}

function assertStrongSecret(secret: string): string {
  const trimmed = secret.trim()
  if (trimmed.length < 32) {
    throw new Error('CAPTCHA_SECRET must be at least 32 characters')
  }
  return trimmed
}

function normalizeAnswer(answer: string): string {
  return answer
    .trim()
    .toUpperCase()
    .replace(/[\s\-_]/g, '')
}

function hmacHex(secret: string, data: string): string {
  return createHmac('sha256', secret).update(data).digest('hex')
}

function hmacBase64Url(secret: string, data: string): string {
  return createHmac('sha256', secret).update(data).digest('base64url')
}

function safeEqual(a: string, b: string): boolean {
  const aBuf = Buffer.from(a)
  const bBuf = Buffer.from(b)
  if (aBuf.length !== bBuf.length) return false
  return timingSafeEqual(aBuf, bBuf)
}

function digest(secret: string, data: string): string {
  return hmacHex(secret, data)
}

function encodePayload(payload: CaptchaTokenPayload): string {
  return Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url')
}

function signPayload(secret: string, encoded: string): string {
  return hmacBase64Url(secret, `token:${encoded}`)
}

function parseTokenRecord(input: Omit<CaptchaContext, 'now'>): TokenRecord | null {
  const secret = assertStrongSecret(input.secret)
  const tenantId = resolveTenantId(input.tenantId)
  const siteScope = resolveSiteScope(input.siteScope)
  const scope = input.scope.trim()
  if (!scope) return null

  const parts = input.token.trim().split('.')
  if (parts.length !== 2) return null
  const [encoded, actualSignature] = parts
  if (!encoded || !actualSignature) return null

  const decoded = Buffer.from(encoded, 'base64url').toString('utf8')
  const parsed = JSON.parse(decoded) as Partial<CaptchaTokenPayload> | null
  if (!parsed || parsed.v !== 2) return null
  if (
    typeof parsed.cid !== 'string' ||
    typeof parsed.n !== 'string' ||
    typeof parsed.exp !== 'number' ||
    typeof parsed.scope !== 'string' ||
    typeof parsed.site !== 'string' ||
    typeof parsed.tid !== 'string' ||
    typeof parsed.ah !== 'string'
  ) {
    return null
  }
  if (parsed.tid !== tenantId || parsed.scope !== scope) return null

  const expectedSiteHash = hmacHex(secret, `site:${siteScope}`)
  if (!safeEqual(parsed.site, expectedSiteHash)) return null

  const expectedSignature = signPayload(secret, encoded)
  const consumeRecord: CaptchaChallengeConsumeRecord = {
    tenantId,
    siteScopeHash: expectedSiteHash,
    formScopeHash: hmacHex(secret, `form:${scope}`),
    challengeHash: hmacHex(secret, `cid:${parsed.cid}`),
    tokenHash: hmacHex(secret, `tok:${input.token.trim()}`),
  }

  return {
    payload: parsed as CaptchaTokenPayload,
    expectedSignature,
    actualSignature,
    consumeRecord,
  }
}

export function generateCaptchaCode(length = CAPTCHA_LENGTH): string {
  let code = ''
  for (let i = 0; i < length; i++) {
    code += CAPTCHA_ALPHABET[randomInt(0, CAPTCHA_ALPHABET.length)]
  }
  return code
}

export function renderCaptchaSvg(code: string): string {
  const width = 148
  const height = 48
  const palette = ['#0F172A', '#005EB8', '#0284C7', '#1E293B']
  const glyphs = [...code]
    .map((ch, i) => {
      const x = 18 + i * 30 + randomInt(-2, 3)
      const y = 32 + randomInt(-4, 5)
      const rot = randomInt(-16, 17)
      const color = palette[i % palette.length]
      return `<text x="${x}" y="${y}" fill="${color}" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="25" font-weight="700" transform="rotate(${rot} ${x} ${y})">${ch}</text>`
    })
    .join('')

  const decoys = Array.from({ length: 4 }, (_, i) => {
    const x1 = randomInt(4, 30)
    const y1 = 10 + i * 9 + randomInt(-3, 4)
    const x2 = randomInt(115, width - 4)
    const y2 = 10 + randomInt(2, 34)
    const cx = randomInt(45, 105)
    const cy = randomInt(6, height - 6)
    const stroke = i % 2 === 0 ? '#94A3B8' : '#38BDF8'
    return `<path d="M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}" fill="none" stroke="${stroke}" stroke-width="1.3" opacity="0.55" />`
  }).join('')

  const dots = Array.from({ length: 18 }, () => {
    const cx = randomInt(6, width - 6)
    const cy = randomInt(6, height - 6)
    const r = (randomInt(8, 18) / 10).toFixed(1)
    return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#94A3B8" opacity="0.45" />`
  }).join('')

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="Verification code image"><rect width="${width}" height="${height}" rx="6" fill="#ffffff"/>${dots}${decoys}${glyphs}</svg>`
}

export function createChallenge(input: {
  secret: string
  scope: string
  tenantId?: string
  siteScope?: string
  now?: number
  ttlMs?: number
}): {
  code: string
  challenge: CaptchaChallenge
  issueRecord: CaptchaChallengeIssueRecord
} {
  const secret = assertStrongSecret(input.secret)
  const scope = input.scope.trim()
  if (!scope) throw new Error('CAPTCHA scope is required')
  const tenantId = resolveTenantId(input.tenantId)
  const siteScope = resolveSiteScope(input.siteScope)
  const now = input.now ?? Date.now()
  const exp = now + (input.ttlMs ?? CAPTCHA_TTL_MS)
  const cid = randomBytes(16).toString('base64url')
  const nonce = randomBytes(12).toString('base64url')
  const code = generateCaptchaCode()
  const siteScopeHash = hmacHex(secret, `site:${siteScope}`)
  const answerHash = digest(secret, `answer:${nonce}:${code}:${scope}:${tenantId}:${siteScopeHash}:${cid}`)

  const payload: CaptchaTokenPayload = {
    v: 2,
    cid,
    n: nonce,
    exp,
    scope,
    site: siteScopeHash,
    tid: tenantId,
    ah: answerHash,
  }
  const encoded = encodePayload(payload)
  const token = `${encoded}.${signPayload(secret, encoded)}`

  return {
    code,
    challenge: {
      svg: renderCaptchaSvg(code),
      token,
      expiresAt: exp,
    },
    issueRecord: {
      tenantId,
      siteScopeHash,
      formScopeHash: hmacHex(secret, `form:${scope}`),
      challengeHash: hmacHex(secret, `cid:${cid}`),
      tokenHash: hmacHex(secret, `tok:${token}`),
      expiresAt: new Date(exp).toISOString(),
    },
  }
}

export async function issueCaptcha(input: {
  secret: string
  scope: string
  store: CaptchaChallengeStore
  tenantId?: string
  siteScope?: string
  now?: number
  ttlMs?: number
}): Promise<CaptchaChallenge> {
  if (!input.store?.issue) throw new Error('CAPTCHA challenge store is required')
  const generated = createChallenge({ ...input, now: input.now ?? Date.now() })
  await input.store.issue(generated.issueRecord)
  return generated.challenge
}

export function verifyCaptcha(input: CaptchaContext & { answer: string }): CaptchaVerification {
  const token = input.token?.trim() ?? ''
  const scope = input.scope?.trim() ?? ''
  if (!token || !scope) return { ok: false, code: 'missing' }

  let record: TokenRecord | null
  try {
    record = parseTokenRecord(input)
  } catch {
    return { ok: false, code: 'invalid' }
  }
  if (!record) return { ok: false, code: 'invalid' }
  if (!safeEqual(record.actualSignature, record.expectedSignature)) {
    return { ok: false, code: 'invalid' }
  }

  const now = input.now ?? Date.now()
  if (now > record.payload.exp) return { ok: false, code: 'expired' }

  const answer = normalizeAnswer(input.answer ?? '')
  if (!answer) return { ok: false, code: 'missing' }
  const answerHash = digest(
    input.secret,
    `answer:${record.payload.n}:${answer}:${record.payload.scope}:${record.consumeRecord.tenantId}:${record.consumeRecord.siteScopeHash}:${record.payload.cid}`,
  )
  return safeEqual(record.payload.ah, answerHash) ? { ok: true } : { ok: false, code: 'invalid' }
}

export async function consumeCaptchaChallenge(input: CaptchaContext & {
  store: CaptchaChallengeStore
}): Promise<boolean> {
  if (!input.store?.consume) throw new Error('CAPTCHA challenge store is required')
  let record: TokenRecord | null
  try {
    record = parseTokenRecord(input)
  } catch {
    return false
  }
  if (!record) return false
  const signatureMatches = safeEqual(record.actualSignature, record.expectedSignature)
  return Boolean(await input.store.consume({
    ...record.consumeRecord,
    tokenHash: signatureMatches ? record.consumeRecord.tokenHash : null,
  }))
}

export async function verifyCaptchaSubmission(input: CaptchaContext & {
  answer: string
  store: CaptchaChallengeStore
}): Promise<CaptchaVerification> {
  const verification = verifyCaptcha(input)
  if (!verification.ok) {
    if (verification.code === 'expired') {
      await consumeCaptchaChallenge(input).catch(() => false)
    }
    return verification
  }
  const consumed = await consumeCaptchaChallenge(input)
  return consumed ? { ok: true } : { ok: false, code: 'expired' }
}

export function createSupabaseCaptchaChallengeStore(
  supabase: { rpc: (fn: string, params: Record<string, unknown>) => PromiseLike<{ data: unknown; error: { message: string } | null }> },
): CaptchaChallengeStore {
  return {
    async issue(record) {
      const { data, error } = await supabase.rpc('issue_inquiry_captcha_challenge', {
        p_tenant_id: record.tenantId,
        p_site_scope_hash: record.siteScopeHash,
        p_form_scope_hash: record.formScopeHash,
        p_challenge_hash: record.challengeHash,
        p_token_hash: record.tokenHash,
        p_expires_at: record.expiresAt,
      })
      if (error || data !== true) {
        throw new Error(error?.message || 'Failed to store inquiry CAPTCHA challenge')
      }
    },
    async consume(record) {
      const { data, error } = await supabase.rpc('consume_inquiry_captcha_challenge', {
        p_tenant_id: record.tenantId,
        p_site_scope_hash: record.siteScopeHash,
        p_form_scope_hash: record.formScopeHash,
        p_challenge_hash: record.challengeHash,
        p_token_hash: record.tokenHash,
      })
      if (error) {
        throw new Error(error.message || 'Failed to consume inquiry CAPTCHA challenge')
      }
      return data === true
    },
  }
}
