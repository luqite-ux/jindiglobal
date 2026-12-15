import type { MetadataRoute } from 'next'
import { fetchCategories, fetchProducts } from '@/lib/products-db'
import { fetchPublishedArticles } from '@/lib/articles-db'
import { SITE_URL } from '@/lib/seo-schema'

export const dynamic = 'force-dynamic'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [categories, products, articles] = await Promise.all([
    fetchCategories('en'),
    fetchProducts('en'),
    fetchPublishedArticles('en'),
  ])

  const staticRoutes = ['', '/products', '/references', '/about', '/news', '/download', '/contact'].map((route) => ({
    url: `${SITE_URL}${route || '/'}`,
    lastModified: new Date(),
    changeFrequency: route === '' ? ('weekly' as const) : ('monthly' as const),
    priority: route === '' ? 1.0 : 0.8,
  }))

  const categoryRoutes = categories.map((c) => ({
    url: `${SITE_URL}/products/category/${c.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.85,
  }))

  const productRoutes = products.map((p) => ({
    url: `${SITE_URL}/products/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  const articleRoutes = articles.map((a) => ({
    url: `${SITE_URL}/news/${a.slug}`,
    lastModified: a.publishedAt ? new Date(a.publishedAt) : new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }))

  return [...staticRoutes, ...categoryRoutes, ...productRoutes, ...articleRoutes]
}
