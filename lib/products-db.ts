import 'server-only'
import { unstable_noStore as noStore } from 'next/cache'
import { getPublicSupabase, getTenantId } from './supabase'

export interface DbCategory {
  id: string
  slug: string
  name: string
  description: string
  sortOrder: number
}

export interface DbProduct {
  id: string
  slug: string
  model: string
  name: string
  category: string
  categorySlug: string
  sortOrder: number
  description: string
  overview: string
  imageUrl: string
  gallery: string[]
  specs: Record<string, string>
  features: string[]
  applications: string[]
  advantages: string[]
  certificationNo: string | null
  standard: string | null
  seoTitle: string | null
  seoDescription: string | null
}

function pickI18nText(
  i18n: Record<string, unknown> | null | undefined,
  enFallback: string | null | undefined,
  baseFallback: string | null | undefined,
  locale = 'en',
): string {
  const fromLocale = i18n && typeof i18n[locale] === 'string' ? (i18n[locale] as string).trim() : ''
  if (fromLocale) return fromLocale
  if (locale !== 'en') {
    const fromEn = i18n && typeof i18n.en === 'string' ? (i18n.en as string).trim() : ''
    if (fromEn) return fromEn
  }
  const fEn = typeof enFallback === 'string' ? enFallback.trim() : ''
  if (fEn) return fEn
  const base = typeof baseFallback === 'string' ? baseFallback.trim() : ''
  return base
}

function pickI18nList(
  i18n: Record<string, unknown> | null | undefined,
  baseArray: unknown,
  locale = 'en',
): string[] {
  const fromLocale = i18n && Array.isArray(i18n[locale]) ? (i18n[locale] as unknown[]) : null
  if (fromLocale && fromLocale.length) return fromLocale.map(String)
  if (locale !== 'en') {
    const fromEn = i18n && Array.isArray(i18n.en) ? (i18n.en as unknown[]) : null
    if (fromEn && fromEn.length) return fromEn.map(String)
  }
  if (Array.isArray(baseArray)) return baseArray.map(String)
  return []
}

function normalizeSpecs(raw: unknown): Record<string, string> {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {}
  const out: Record<string, string> = {}
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
    if (v !== null && v !== undefined && String(v).trim()) {
      out[k] = String(v).trim()
    }
  }
  return out
}

function mapProductRow(row: Record<string, unknown>, locale = 'en'): DbProduct {
  const extra = (row.extra_data && typeof row.extra_data === 'object' ? row.extra_data : {}) as Record<string, unknown>
  const extraImages = Array.isArray(extra.images) ? extra.images.map(String).filter(Boolean) : []
  const imageUrl = typeof row.image_url === 'string' && row.image_url.trim() ? row.image_url.trim() : extraImages[0] || ''
  const gallery = extraImages.length ? extraImages : imageUrl ? [imageUrl] : []
  const seoTitleI18n = (extra.seo_title_i18n && typeof extra.seo_title_i18n === 'object' ? extra.seo_title_i18n : null) as Record<string, unknown> | null
  const seoDescI18n = (extra.seo_description_i18n && typeof extra.seo_description_i18n === 'object' ? extra.seo_description_i18n : null) as Record<string, unknown> | null

  return {
    id: String(row.id),
    slug: String(row.slug),
    model: String(row.model || row.slug),
    name: pickI18nText(row.name_i18n as Record<string, unknown>, row.name_en as string, row.name as string, locale),
    category: String(row.category || ''),
    categorySlug: String(row.category_slug || ''),
    sortOrder: Number(row.sort_order ?? 0),
    description: pickI18nText(
      row.description_i18n as Record<string, unknown>,
      row.description_en as string,
      row.description as string,
      locale,
    ),
    overview: pickI18nText(
      row.overview_i18n as Record<string, unknown>,
      row.overview_en as string,
      (row.overview as string) || (row.description_en as string) || (row.description as string),
      locale,
    ),
    imageUrl,
    gallery,
    specs: normalizeSpecs(row.specs),
    features: pickI18nList(row.features_i18n as Record<string, unknown>, row.features, locale),
    applications: pickI18nList(row.applications_i18n as Record<string, unknown>, row.applications, locale),
    advantages: pickI18nList(row.advantages_i18n as Record<string, unknown>, row.advantages, locale),
    certificationNo: typeof row.certification_no === 'string' ? row.certification_no : null,
    standard: typeof row.standard === 'string' ? row.standard : null,
    seoTitle: pickI18nText(seoTitleI18n, null, null, locale) || null,
    seoDescription: pickI18nText(seoDescI18n, null, null, locale) || null,
  }
}

export async function fetchCategories(locale = 'en'): Promise<DbCategory[]> {
  noStore()
  const sb = getPublicSupabase()
  const tenantId = getTenantId()
  const { data, error } = await sb
    .from('product_categories')
    .select('id, slug, name, name_en, name_i18n, description, description_en, description_i18n, sort_order')
    .eq('tenant_id', tenantId)
    .eq('is_active', true)
    .order('sort_order', { ascending: true })
    .order('id', { ascending: true })

  if (error) {
    console.error('[products-db] fetchCategories error:', error.message)
    return []
  }

  return (data || []).map((row) => ({
    id: String(row.id),
    slug: String(row.slug),
    name: pickI18nText(row.name_i18n, row.name_en, row.name, locale),
    description: pickI18nText(row.description_i18n, row.description_en, row.description, locale),
    sortOrder: Number(row.sort_order ?? 0),
  }))
}

export async function fetchProducts(locale = 'en'): Promise<DbProduct[]> {
  noStore()
  const sb = getPublicSupabase()
  const tenantId = getTenantId()
  const { data, error } = await sb
    .from('products')
    .select('*')
    .eq('tenant_id', tenantId)
    .eq('is_active', true)
    .order('sort_order', { ascending: true })
    .order('id', { ascending: true })

  if (error) {
    console.error('[products-db] fetchProducts error:', error.message)
    return []
  }

  return (data || []).map((row) => mapProductRow(row as Record<string, unknown>, locale))
}

export async function fetchProductBySlug(slug: string, locale = 'en'): Promise<DbProduct | null> {
  noStore()
  const sb = getPublicSupabase()
  const tenantId = getTenantId()
  const { data, error } = await sb
    .from('products')
    .select('*')
    .eq('tenant_id', tenantId)
    .eq('slug', slug)
    .eq('is_active', true)
    .maybeSingle()

  if (error || !data) return null
  return mapProductRow(data as Record<string, unknown>, locale)
}
