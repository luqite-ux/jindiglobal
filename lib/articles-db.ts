import 'server-only'
import { unstable_noStore as noStore } from 'next/cache'
import { getPublicSupabase, getTenantId } from './supabase'

export interface DbArticle {
  id: string
  slug: string
  title: string
  excerpt: string
  content: string
  featuredImage: string | null
  seoTitle: string | null
  seoDescription: string | null
  publishedAt: string | null
  sortOrder: number
}

function pickI18n(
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
  return typeof baseFallback === 'string' ? baseFallback.trim() : ''
}

function mapArticle(row: Record<string, unknown>, locale = 'en'): DbArticle {
  return {
    id: String(row.id),
    slug: String(row.slug),
    title: pickI18n(row.title_i18n as Record<string, unknown>, row.title_en as string, row.title as string, locale),
    excerpt: pickI18n(row.excerpt_i18n as Record<string, unknown>, row.excerpt_en as string, row.excerpt as string, locale),
    content: pickI18n(row.content_i18n as Record<string, unknown>, row.content_en as string, row.content as string, locale),
    featuredImage: typeof row.featured_image === 'string' && row.featured_image.trim() ? row.featured_image.trim() : null,
    seoTitle: typeof row.seo_title === 'string' && row.seo_title.trim() ? row.seo_title.trim() : null,
    seoDescription: typeof row.seo_description === 'string' && row.seo_description.trim() ? row.seo_description.trim() : null,
    publishedAt: typeof row.published_at === 'string' ? row.published_at : null,
    sortOrder: Number(row.sort_order ?? 0),
  }
}

export async function fetchPublishedArticles(locale = 'en'): Promise<DbArticle[]> {
  noStore()
  const sb = getPublicSupabase()
  const tenantId = getTenantId()
  const { data, error } = await sb
    .from('articles')
    .select('id, slug, title, title_en, title_i18n, excerpt, excerpt_en, excerpt_i18n, content, content_en, content_i18n, featured_image, seo_title, seo_description, published_at, sort_order')
    .eq('tenant_id', tenantId)
    .eq('is_published', true)
    .is('archived_at', null)
    .order('sort_order', { ascending: true })
    .order('published_at', { ascending: false, nullsFirst: false })
    .order('id', { ascending: true })

  if (error) {
    console.error('[articles-db] fetchPublishedArticles error:', error.message)
    return []
  }

  return (data || []).map((row) => mapArticle(row as Record<string, unknown>, locale))
}

export async function fetchArticleBySlug(slug: string, locale = 'en'): Promise<DbArticle | null> {
  noStore()
  const sb = getPublicSupabase()
  const tenantId = getTenantId()
  const { data, error } = await sb
    .from('articles')
    .select('id, slug, title, title_en, title_i18n, excerpt, excerpt_en, excerpt_i18n, content, content_en, content_i18n, featured_image, seo_title, seo_description, published_at, sort_order')
    .eq('tenant_id', tenantId)
    .eq('slug', slug)
    .eq('is_published', true)
    .is('archived_at', null)
    .maybeSingle()

  if (error || !data) return null
  return mapArticle(data as Record<string, unknown>, locale)
}
