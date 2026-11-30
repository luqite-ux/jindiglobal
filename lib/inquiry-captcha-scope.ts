const VALID_CAPTCHA_SCOPE = /^[a-zA-Z0-9][a-zA-Z0-9:_-]{1,79}$/

export function normalizeCaptchaScope(raw: unknown): string | null {
  if (typeof raw !== 'string') return null
  const scope = raw.trim()
  if (!VALID_CAPTCHA_SCOPE.test(scope)) return null
  return scope
}
