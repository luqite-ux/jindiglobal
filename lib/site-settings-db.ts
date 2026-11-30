import 'server-only'
import { unstable_noStore as noStore } from 'next/cache'
import { getPublicSupabase, getTenantId } from './supabase'
import { SITE } from './data/site'

export interface SiteSettingsData {
  legalNameEn: string
  siteTitle: string
  siteTagline: string
  siteDescription: string
  seoTitle: string
  seoDescription: string
  contactEmail: string
  contactPhone: string
  contactWhatsapp: string
  contactAddressEn: string
  logoUrl: string | null
  faviconUrl: string | null
}

function readLocale(map: unknown, locale = 'en'): string {
  if (!map || typeof map !== 'object') return ''
  const rec = map as Record<string, unknown>
  if (typeof rec[locale] === 'string' && rec[locale]) return (rec[locale] as string).trim()
  if (typeof rec.en === 'string' && rec.en) return (rec.en as string).trim()
  return ''
}

export async function fetchSiteSettings(locale = 'en'): Promise<SiteSettingsData> {
  noStore()
  try {
    const sb = getPublicSupabase()
    const tenantId = getTenantId()
    const { data } = await sb
      .from('tenants')
      .select(
        'logo_url, favicon_url, contact_email, contact_phone, contact_whatsapp, contact_address_i18n, site_title_i18n, site_tagline_i18n, site_description_i18n, seo_title_i18n, seo_description_i18n, extra_settings',
      )
      .eq('id', tenantId)
      .maybeSingle()

    const extra = (data?.extra_settings && typeof data.extra_settings === 'object' ? data.extra_settings : {}) as Record<string, unknown>
    return {
      legalNameEn: typeof extra.legal_name_en === 'string' && extra.legal_name_en ? extra.legal_name_en : SITE.companyEn,
      siteTitle: readLocale(data?.site_title_i18n, locale) || SITE.brandEn,
      siteTagline: readLocale(data?.site_tagline_i18n, locale) || SITE.tagline,
      siteDescription: readLocale(data?.site_description_i18n, locale) || SITE.tagline,
      seoTitle: readLocale(data?.seo_title_i18n, locale) || SITE.brandEn,
      seoDescription: readLocale(data?.seo_description_i18n, locale) || SITE.tagline,
      contactEmail: data?.contact_email?.trim() || SITE.email,
      contactPhone: data?.contact_phone?.trim() || SITE.phones[0].display,
      contactWhatsapp: data?.contact_whatsapp?.trim() || SITE.phones[0].display,
      contactAddressEn: readLocale(data?.contact_address_i18n, locale) || SITE.address,
      logoUrl: data?.logo_url || null,
      faviconUrl: data?.favicon_url || null,
    }
  } catch {
    return {
      legalNameEn: SITE.companyEn,
      siteTitle: SITE.brandEn,
      siteTagline: SITE.tagline,
      siteDescription: SITE.tagline,
      seoTitle: SITE.brandEn,
      seoDescription: SITE.tagline,
      contactEmail: SITE.email,
      contactPhone: SITE.phones[0].display,
      contactWhatsapp: SITE.phones[0].display,
      contactAddressEn: SITE.address,
      logoUrl: null,
      faviconUrl: null,
    }
  }
}
