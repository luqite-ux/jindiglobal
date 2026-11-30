import type { NextRequest } from 'next/server'

export const SERVICE_GUARD_VERSION = '1'
const TIMEOUT_MS = 1200

const EXCLUDED_PREFIXES = ['/admin', '/api', '/_next', '/service-expired']
const EXCLUDED_EXACT = new Set(['/favicon.ico', '/robots.txt', '/sitemap.xml', '/icon.svg'])

export function isServiceGuardExcludedPath(pathname: string): boolean {
  const normalized = (pathname || '/').split('?')[0]
  if (EXCLUDED_EXACT.has(normalized)) return true
  for (const prefix of EXCLUDED_PREFIXES) {
    if (normalized === prefix || normalized.startsWith(`${prefix}/`)) return true
  }
  if (/\.[a-z0-9]{1,8}$/i.test(normalized)) return true
  return false
}

export async function isWebsiteServiceAvailable(_request?: NextRequest): Promise<boolean> {
  const adminUrl = process.env.NEXT_PUBLIC_ADMIN_URL?.trim()
  const tenantId = process.env.NEXT_PUBLIC_TENANT_ID?.trim()
  if (!adminUrl || !tenantId) return true

  try {
    const base = adminUrl.replace(/\/+$/, '')
    const endpoint = `${base}/api/public/service-status/${encodeURIComponent(tenantId)}`
    const response = await fetch(endpoint, {
      method: 'GET',
      cache: 'no-store',
      headers: { Accept: 'application/json' },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    })
    if (!response.ok) return true
    const payload = (await response.json()) as {
      available?: unknown
      status?: unknown
      version?: unknown
    } | null
    const expectedVer = Number(SERVICE_GUARD_VERSION)
    if (!payload || payload.version !== 1 || Number(payload.version) !== expectedVer) return true
    if (payload.available === false && payload.status === 'expired') {
      return false
    }
    return true
  } catch {
    return true
  }
}
