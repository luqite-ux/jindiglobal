import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { FileText } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ProductCard } from '@/components/shared/product-card'
import { RevealSection } from '@/components/shared/reveal-section'
import { adaptCategory, adaptProduct } from '@/lib/catalog-adapter'
import { fetchCategories, fetchProducts } from '@/lib/products-db'
import { IMG } from '@/lib/data/site'
import { buildBreadcrumbSchema, SITE_URL } from '@/lib/seo-schema'

export const dynamic = 'force-dynamic'

const CATEGORY_HERO_IMAGES: Record<string, string> = {
  'wastewater-pretreatment-equipment': IMG.real.drumScreen,
  'clarifier-and-sludge-discharge-equipment': IMG.real.highDensityClarifier,
  'sludge-thickening-equipment': IMG.real.thickenerCover,
  'sludge-dewatering-equipment': IMG.real.beltPress,
  'sludge-drying-equipment': IMG.real.beltDryer,
  'chemical-dosing-equipment': IMG.real.chemicalDosing,
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const dbCats = await fetchCategories('en')
  const cat = dbCats.find((c) => c.slug === slug)
  if (!cat) return { title: 'Product Line Not Found' }
  return {
    title: `${cat.name} | Wuxi Jindi Environmental`,
    description: cat.description,
    alternates: { canonical: `${SITE_URL}/products/category/${cat.slug}` },
  }
}

export default async function ProductCategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const [dbCats, dbProds] = await Promise.all([fetchCategories('en'), fetchProducts('en')])
  const categories = dbCats.map(adaptCategory)
  const category = categories.find((c) => c.slug === slug)

  if (!category) notFound()

  const products = dbProds.map(adaptProduct).filter((p) => p.categorySlug === category.slug)
  const heroImg = CATEGORY_HERO_IMAGES[category.slug] || products[0]?.images[0]

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', url: `${SITE_URL}/` },
    { name: 'Products', url: `${SITE_URL}/products` },
    { name: category.name, url: `${SITE_URL}/products/category/${category.slug}` },
  ])

  return (
    <div className="bg-white py-12 lg:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Category Hero Banner */}
        <div className="grid gap-8 overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] lg:grid-cols-12 lg:items-center">
          <div className="p-6 sm:p-8 lg:col-span-6 lg:p-10 space-y-4">
            <span className="inline-flex items-center rounded-full border border-[#BAE6FD] bg-white px-3 py-1 font-mono text-xs font-medium text-[#005EB8]">
              Product Line {category.pathway}
            </span>
            <h1 className="font-display text-3xl font-medium tracking-tight text-[#0F172A] lg:text-4xl">
              {category.name}
            </h1>
            <p className="text-base leading-relaxed text-[#475569]">{category.tagline}</p>
            <div className="pt-2">
              <Button asChild className="rounded-full bg-[#005EB8] px-6 text-white hover:bg-[#004A94]">
                <Link href="/download">
                  <FileText className="size-4" />
                  Download Catalogue
                </Link>
              </Button>
            </div>
          </div>

          <div className="aspect-[16/10] w-full overflow-hidden bg-white lg:col-span-6 lg:h-full">
            {heroImg ? (
              <img
                src={heroImg}
                alt={category.name}
                width={960}
                height={600}
                loading="eager"
                fetchPriority="high"
                className="h-full w-full object-contain p-2"
              />
            ) : null}
          </div>
        </div>

        {/* Product Line switcher */}
        <nav
          aria-label="Product lines"
          className="mt-8 flex flex-wrap items-center gap-2 border-b border-[#E2E8F0] pb-6"
        >
          {categories.map((c) => {
            const active = c.slug === category.slug
            return (
              <Link
                key={c.slug}
                href={`/products/category/${c.slug}`}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? 'border-[#005EB8] bg-[#005EB8] text-white'
                    : 'border-[#E2E8F0] bg-white text-[#475569] hover:border-[#005EB8] hover:text-[#005EB8]'
                }`}
              >
                <span className="font-mono text-[11px] opacity-80">{c.pathway}</span>
                <span>{c.name}</span>
              </Link>
            )
          })}
        </nav>

        {/* Equipment Series in this product line */}
        <section className="mt-10">
          <div className="mb-6">
            <h2 className="font-display text-2xl font-medium text-[#0F172A]">
              Equipment Series
            </h2>
          </div>

          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product, idx) => (
              <li key={product.slug} className="h-full">
                <RevealSection delayMs={(idx % 3) * 55} className="h-full">
                  <ProductCard product={product} category={category} priority={idx === 0} />
                </RevealSection>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  )
}
