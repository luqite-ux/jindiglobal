import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound, permanentRedirect } from 'next/navigation'
import { ArrowLeft, CheckCircle2, ShieldCheck } from 'lucide-react'
import { AddToQuoteButton } from '@/components/quote/add-to-quote'
import { ProductCard } from '@/components/shared/product-card'
import { RevealSection } from '@/components/shared/reveal-section'
import { ProductGallery, VisualDetails } from '@/components/products/product-gallery'
import { RfqForm } from '@/components/shared/rfq-form'
import { ProcessLabLazy } from '@/components/three/process-lab-lazy'
import { adaptCategory, adaptProduct, getSpecRows } from '@/lib/catalog-adapter'
import { fetchCategories, fetchProductBySlug, fetchProducts } from '@/lib/products-db'
import { adapterConfig } from '@/lib/site-content/site-content'
import { loadEntryRedirect } from '@/lib/site-content/transport'
import { buildBreadcrumbSchema, buildProductSchema, SITE_URL } from '@/lib/seo-schema'

export const dynamic = 'force-dynamic'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const dbProd = await fetchProductBySlug(slug, 'en')
  if (!dbProd) return { title: 'Equipment Not Found' }
  const rawTitle = dbProd.seoTitle || `${dbProd.name} (${dbProd.model})`
  const conciseTitle = rawTitle.length > 54 ? `${rawTitle.slice(0, 51).trimEnd()}...` : rawTitle
  return {
    title: conciseTitle,
    description: dbProd.seoDescription || dbProd.description,
    alternates: { canonical: `${SITE_URL}/products/${dbProd.slug}` },
    openGraph: {
      title: dbProd.seoTitle || `${dbProd.name} | Wuxi Jindi Environmental`,
      description: dbProd.seoDescription || dbProd.description,
      images: dbProd.imageUrl ? [{ url: dbProd.imageUrl, width: 1200, height: 1200, alt: dbProd.name }] : undefined,
    },
  }
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const [dbProd, dbCats, dbAllProds] = await Promise.all([
    fetchProductBySlug(slug, 'en'),
    fetchCategories('en'),
    fetchProducts('en'),
  ])

  if (!dbProd) {
    try {
      const redirected = await loadEntryRedirect(adapterConfig(), 'product', slug)
      if (redirected) permanentRedirect(`/products/${redirected}`)
    } catch {
      // Fall through to 404 when redirect lookup unavailable
    }
    notFound()
  }

  const product = adaptProduct(dbProd)
  const categories = dbCats.map(adaptCategory)
  const category = categories.find((c) => c.slug === product.categorySlug)
  const specRows = getSpecRows(product)
  const related = dbAllProds
    .map(adaptProduct)
    .filter((p) => p.categorySlug === product.categorySlug && p.slug !== product.slug)
    .slice(0, 3)

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', url: `${SITE_URL}/` },
    { name: 'Products', url: `${SITE_URL}/products` },
    { name: product.name, url: `${SITE_URL}/products/${product.slug}` },
  ])
  const productSchema = buildProductSchema({
    name: product.name,
    description: product.description,
    url: `${SITE_URL}/products/${product.slug}`,
    image: product.images[0],
    sku: product.code,
    category: category?.name ?? product.category,
    specs: product.specs,
  })

  return (
    <div className="bg-white py-12 lg:py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }} />

      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E2E8F0] pb-4 text-sm text-[#475569]">
          <Link href="/products" className="inline-flex items-center gap-1.5 font-medium text-[#005EB8] hover:underline">
            <ArrowLeft className="size-4" />
            Back to All Equipment
          </Link>
          <span className="font-mono text-xs text-[#64748B]">
            {category?.name ?? product.category} · Stage {product.pathway}
          </span>
        </div>

        <div className="mt-8 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <ProductGallery images={product.images} name={product.name} />
          </div>

          <div className="lg:col-span-6 flex flex-col">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-[#005EB8] px-2.5 py-1 font-mono text-xs font-semibold text-white">
                {product.code}
              </span>
              <span className="rounded-md border border-[#E2E8F0] bg-white px-2.5 py-1 font-mono text-xs text-[#475569]">
                {product.stage}
              </span>
              {product.certificationNo ? (
                <Link
                  href="/quality"
                  className="inline-flex items-center gap-1 rounded-md border border-[#BAE6FD] bg-white px-2.5 py-1 font-mono text-xs font-medium text-[#005EB8] hover:border-[#005EB8]"
                >
                  <ShieldCheck className="size-3.5" />
                  {product.certificationNo}
                </Link>
              ) : null}
            </div>

            <h1 className="mt-4 font-display text-3xl font-medium tracking-tight text-[#0F172A] lg:text-4xl">
              {product.name}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#475569]">
              {product.overview}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <AddToQuoteButton code={product.code} />
              <a
                href="#product-rfq"
                className="inline-flex h-10 items-center justify-center rounded-md border border-[#CBD5E1] bg-white px-5 text-sm font-medium text-[#0F172A] hover:border-[#005EB8] hover:text-[#005EB8] transition-colors"
              >
                Direct Technical RFQ ↓
              </a>
            </div>

            <div className="mt-8 rounded-xl border border-[#E2E8F0] bg-white p-6">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-[#005EB8]">
                Technical Parameter Schedule
              </h2>
              <dl className="mt-4 divide-y divide-[#E2E8F0] border-t border-[#E2E8F0] text-sm">
                {specRows.map((row) => (
                  <div key={row.label} className="grid grid-cols-12 gap-2 py-2.5">
                    <dt className="col-span-5 font-mono text-xs text-[#64748B]">{row.label}</dt>
                    <dd className="col-span-7 font-medium text-[#0F172A]">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        <RevealSection>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {product.features.length > 0 ? (
              <div className="rounded-xl border border-[#E2E8F0] bg-white p-6">
                <h2 className="font-display text-lg font-medium text-[#0F172A]">Design Highlights</h2>
                <ul className="mt-4 space-y-2.5 text-sm text-[#475569]">
                  {product.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#005EB8]" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {product.applications.length > 0 ? (
              <div className="rounded-xl border border-[#E2E8F0] bg-white p-6">
                <h2 className="font-display text-lg font-medium text-[#0F172A]">Process Applications</h2>
                <ul className="mt-4 space-y-2.5 text-sm text-[#475569]">
                  {product.applications.map((a) => (
                    <li key={a} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#005EB8]" />
                      <span>{a}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {product.advantages.length > 0 ? (
              <div className="rounded-xl border border-[#E2E8F0] bg-white p-6">
                <h2 className="font-display text-lg font-medium text-[#0F172A]">Engineering Details</h2>
                <ul className="mt-4 space-y-2.5 text-sm text-[#475569]">
                  {product.advantages.map((d) => (
                    <li key={d} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#005EB8]" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </RevealSection>

        {product.images.length > 1 ? (
          <RevealSection>
            <div className="mt-14">
              <h2 className="mb-5 font-display text-2xl font-medium text-[#0F172A]">
                Workshop Assembly & Field Views ({product.images.length} Photos)
              </h2>
              <VisualDetails
                name={product.name}
                details={product.images.map((src, i) => ({
                  src,
                  caption: `${product.code} · View ${i + 1}`,
                }))}
              />
            </div>
          </RevealSection>
        ) : null}

        {product.assembly ? (
          <RevealSection>
            <div className="mt-14">
              <ProcessLabLazy initial={product.assembly} />
            </div>
          </RevealSection>
        ) : null}

        <RevealSection>
          <div id="product-rfq" className="mt-14 rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-10">
            <div className="max-w-2xl mb-6">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#005EB8]">
                Project Inquiry · {product.code}
              </p>
              <h2 className="mt-1 font-display text-2xl font-medium text-[#0F172A]">
                Request Sizing & GA Drawings for {product.name}
              </h2>
            </div>
            <RfqForm
              captchaScope={`product-${product.code.toLowerCase()}-rfq`}
              source={`product-${product.code}`}
              defaultEquipment={`${product.code} (${product.name})`}
            />
          </div>
        </RevealSection>

        {related.length > 0 ? (
          <RevealSection>
            <div className="mt-16 border-t border-[#E2E8F0] pt-12">
              <h2 className="font-display text-2xl font-medium text-[#0F172A]">
                Related Equipment in {category?.name}
              </h2>
              <div className="mt-6 grid gap-6 md:grid-cols-3">
                {related.map((item, idx) => (
                  <RevealSection key={item.slug} delayMs={idx * 60} className="h-full">
                    <ProductCard product={item} category={category} />
                  </RevealSection>
                ))}
              </div>
            </div>
          </RevealSection>
        ) : null}
      </div>
    </div>
  )
}
