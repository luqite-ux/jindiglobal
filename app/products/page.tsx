import { Suspense } from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { SectionHeading } from '@/components/shared/section-heading'
import { ProductBrowser } from '@/components/products/product-browser'
import { adaptCategory, adaptProduct } from '@/lib/catalog-adapter'
import { fetchCategories, fetchProducts } from '@/lib/products-db'
import { buildBreadcrumbSchema, SITE_URL } from '@/lib/seo-schema'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Wastewater & Sludge Equipment Catalog',
  description:
    'Browse 6 dedicated equipment lines and 19 stainless steel models across wastewater pretreatment, clarification, sludge thickening, belt dewatering, low-temperature drying, and chemical dosing.',
  alternates: { canonical: `${SITE_URL}/products` },
}

export default async function ProductsPage() {
  const [dbCats, dbProds] = await Promise.all([fetchCategories('en'), fetchProducts('en')])
  const categories = dbCats.map(adaptCategory)
  const products = dbProds.map(adaptProduct)

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', url: `${SITE_URL}/` },
    { name: 'Products', url: `${SITE_URL}/products` },
  ])

  return (
    <div className="bg-white py-14 lg:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <SectionHeading
          eyebrow={`Catalog · ${categories.length} Categories · ${products.length} Equipment Series`}
          title="Industrial Sludge Dewatering & Wastewater Equipment"
          description="Filter by treatment stage, belt width, or volumetric flow capacity, inspect detailed specifications, and add candidate models to your technical quote list."
        />

        <div className="mt-6 flex flex-wrap gap-2 border-b border-[#E2E8F0] pb-6">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/products/category/${cat.slug}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-1.5 text-xs font-medium text-[#0F172A] transition-colors hover:border-[#005EB8] hover:text-[#005EB8]"
            >
              <span className="font-mono text-[11px] text-[#005EB8]">{cat.pathway}</span>
              <span>{cat.name}</span>
            </Link>
          ))}
        </div>

        <div className="mt-8">
          <Suspense fallback={<div className="py-12 text-sm text-[#475569]">Loading equipment catalog...</div>}>
            <ProductBrowser initialCategories={categories} initialProducts={products} />
          </Suspense>
        </div>
      </div>
    </div>
  )
}
