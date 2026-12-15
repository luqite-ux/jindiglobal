import type { Metadata } from 'next'
import { HeroCarousel } from '@/components/home/hero-carousel'
import { CategoryGridSection } from '@/components/home/sections'
import { adaptCategory, adaptProduct } from '@/lib/catalog-adapter'
import { fetchCategories, fetchProducts } from '@/lib/products-db'
import { safeGetSiteContent, siteContentMetadata } from '@/lib/site-content/site-content'
import { SITE_URL } from '@/lib/seo-schema'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const cmsMeta = await siteContentMetadata('/', 'en')
  const rawTitle = cmsMeta.title || 'Wastewater & Sludge Dewatering Equipment | Wuxi Jindi'
  return {
    title: {
      absolute: rawTitle.length > 62 ? `${rawTitle.slice(0, 59).trimEnd()}...` : rawTitle,
    },
    description:
      cmsMeta.description ||
      'Wuxi Jindi Environmental Technic Co., Ltd. manufactures wastewater pretreatment, clarifier scrapers, sludge thickeners, belt filter presses, low-temperature dryers, and chemical dosing equipment.',
    alternates: { canonical: `${SITE_URL}/` },
    ...(cmsMeta.robots ? { robots: cmsMeta.robots } : {}),
  }
}

export default async function HomePage() {
  const [snapshot, dbCats, dbProds] = await Promise.all([
    safeGetSiteContent('en'),
    fetchCategories('en'),
    fetchProducts('en'),
  ])

  const categories = dbCats.map(adaptCategory)
  const products = dbProds.map(adaptProduct)

  const content = (
    <>
      <HeroCarousel />
      <CategoryGridSection categories={categories} products={products} />
    </>
  )

  return snapshot?.version ? (
    <div data-hq-content-version={snapshot.version}>{content}</div>
  ) : (
    content
  )
}
