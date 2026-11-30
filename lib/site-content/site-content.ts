import 'server-only'
import { cache } from 'react'
import { cookies } from 'next/headers'
import { loadSiteSnapshot, type AdapterConfig } from './transport'

export const PREVIEW_COOKIE = '__Host-hq-site-preview'

export function adapterConfig(): AdapterConfig {
  const adminUrl = process.env.NEXT_PUBLIC_ADMIN_URL?.trim() || 'https://admin.globle-trade.com'
  const tenantId = process.env.NEXT_PUBLIC_TENANT_ID?.trim()
  const domain = process.env.SITE_CONTENT_DOMAIN?.trim() || 'jindiglobal.com'
  const integrationKey = process.env.SITE_CONTENT_INTEGRATION_KEY?.trim()
  if (!tenantId || !domain || !integrationKey) throw new Error('Site content adapter is not configured')
  return { adminUrl, tenantId, domain, integrationKey }
}

export async function isPreviewMode(): Promise<boolean> {
  return Boolean((await cookies()).get(PREVIEW_COOKIE)?.value)
}

export const getSiteContent = cache(async (locale: string) => {
  const session = (await cookies()).get(PREVIEW_COOKIE)?.value ?? null
  return loadSiteSnapshot(adapterConfig(), locale, session)
})

export async function safeGetSiteContent(locale: string) {
  try {
    return await getSiteContent(locale)
  } catch (err) {
    if ((await cookies()).get(PREVIEW_COOKIE)?.value) {
      throw err
    }
    return null
  }
}

export async function siteContentMetadata(path: string, locale: string) {
  const snapshot = await safeGetSiteContent(locale)
  const page = snapshot?.pages.find((p) => p.path === path)
  const seo = page?.modules.find((m) => m.type === 'seo')?.values
  const preview = Boolean((await cookies()).get(PREVIEW_COOKIE)?.value)
  return {
    ...(typeof seo?.title === 'string' && seo.title ? { title: seo.title } : {}),
    ...(typeof seo?.description === 'string' && seo.description ? { description: seo.description } : {}),
    ...(preview ? { robots: { index: false, follow: false } } : {}),
  }
}
