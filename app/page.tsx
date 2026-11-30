import type { Metadata } from 'next'
import { HeroCarousel } from '@/components/home/hero-carousel'
import { QuickFinder } from '@/components/home/quick-finder'
import { FeaturedShowcase } from '@/components/home/featured-showcase'
import {
  BuyerPersonasSection,
  CategoryGridSection,
  FaqSection,
  HeritageSection,
  HomeRfqSection,
  ManufacturingSection,
  NewsHighlightsSection,
  QualitySection,
  ThreeLabSection,
} from '@/components/home/sections'
import { SectionHeading } from '@/components/shared/section-heading'
import { RevealSection } from '@/components/shared/reveal-section'
import { adaptCategory, adaptProduct } from '@/lib/catalog-adapter'
import { fetchCategories, fetchProducts } from '@/lib/products-db'
import { fetchPublishedArticles } from '@/lib/articles-db'
import { faqGroups } from '@/lib/data/content'
import { safeGetSiteContent, siteContentMetadata } from '@/lib/site-content/site-content'
import { SITE_URL, buildFaqSchema } from '@/lib/seo-schema'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const cmsMeta = await siteContentMetadata('/', 'en')
  const rawTitle = cmsMeta.title || 'Sludge Dewatering Equipment | Wuxi Jindi'
  return {
    title: {
      absolute: rawTitle.length > 62 ? `${rawTitle.slice(0, 59).trimEnd()}...` : rawTitle,
    },
    description:
      cmsMeta.description ||
      'Wuxi Jindi Environmental Technic Co., Ltd. engineers rotary drum screens, clarifiers, belt filter presses, thickener-presses, dosing units, and low-temperature belt dryers.',
    alternates: { canonical: `${SITE_URL}/` },
    ...(cmsMeta.robots ? { robots: cmsMeta.robots } : {}),
  }
}

export default async function HomePage() {
  const [snapshot, dbCats, dbProds, articles] = await Promise.all([
    safeGetSiteContent('en'),
    fetchCategories('en'),
    fetchProducts('en'),
    fetchPublishedArticles('en'),
  ])

  const categories = dbCats.map(adaptCategory)
  const products = dbProds.map(adaptProduct)

  const homePage = snapshot?.pages.find((p) => p.path === '/')
  const heroMod = homePage?.modules.find((m) => m.key === 'hero' || m.type === 'hero')
  const heritageMod = homePage?.modules.find((m) => m.key === 'heritage' || m.type === 'heritage')
  const faqMod = homePage?.modules.find((m) => m.key === 'faq' || m.type === 'faq')

  const rawFaqItems = faqMod?.values?.items
  let resolvedFaq = faqGroups
  if (Array.isArray(rawFaqItems) && rawFaqItems.length > 0) {
    const itemsList = rawFaqItems
      .map((item) => {
        const rec = item as Record<string, unknown>
        const qObj = rec.question as Record<string, unknown> | string | undefined
        const aObj = rec.answer as Record<string, unknown> | string | undefined
        const q = typeof qObj === 'string' ? qObj : typeof qObj?.en === 'string' ? qObj.en : ''
        const a = typeof aObj === 'string' ? aObj : typeof aObj?.en === 'string' ? aObj.en : ''
        return q && a ? { q, a } : null
      })
      .filter((x): x is { q: string; a: string } => Boolean(x))
    if (itemsList.length > 0) {
      resolvedFaq = [{ title: 'Questions & Answers', items: itemsList }]
    }
  }

  const faqSchema = buildFaqSchema(resolvedFaq.flatMap((g) => g.items.map((i) => ({ question: i.q, answer: i.a }))))

  const content = (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <HeroCarousel values={heroMod?.values} styles={heroMod?.styles} />

      <section data-section-id="hero-quick-finder" className="border-b border-[#E2E8F0] bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <QuickFinder categories={categories} products={products} />
        </div>
      </section>

      <CategoryGridSection categories={categories} products={products} />

      <RevealSection>
        <section data-section-id="featured-equipment-catalog" className="border-b border-[#E2E8F0] bg-white py-20 lg:py-24">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
            <SectionHeading
              eyebrow="Flagship Systems"
              title="Core Dewatering, Screening & Drying Models"
              description="Inspect flowrate envelope, installed motor power, and wetted stainless construction across primary treatment lines."
            />
            <div className="mt-10">
              <FeaturedShowcase categories={categories} products={products} />
            </div>
          </div>
        </section>
      </RevealSection>

      <RevealSection>
        <ThreeLabSection />
      </RevealSection>

      <RevealSection>
        <ManufacturingSection />
      </RevealSection>

      <RevealSection>
        <HeritageSection values={heritageMod?.values} styles={heritageMod?.styles} />
      </RevealSection>

      <RevealSection>
        <QualitySection />
      </RevealSection>

      <RevealSection>
        <BuyerPersonasSection />
      </RevealSection>

      <RevealSection>
        <NewsHighlightsSection articles={articles} />
      </RevealSection>

      <RevealSection>
        <FaqSection items={resolvedFaq} />
      </RevealSection>

      <RevealSection>
        <HomeRfqSection />
      </RevealSection>
    </>
  )

  return snapshot?.version ? (
    <div data-hq-content-version={snapshot.version}>{content}</div>
  ) : (
    content
  )
}
