import type { Metadata } from 'next'
import Link from 'next/link'
import { Calendar } from 'lucide-react'
import { RevealSection } from '@/components/shared/reveal-section'
import { SectionHeading } from '@/components/shared/section-heading'
import { fetchPublishedArticles } from '@/lib/articles-db'
import { buildBreadcrumbSchema, SITE_URL } from '@/lib/seo-schema'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Engineering News & Technical Guides',
  description:
    'Process comparisons, sludge dewatering equipment selection criteria, mechanical thickening, and closed-loop drying notes from Wuxi Jindi Environmental Technic.',
  alternates: { canonical: `${SITE_URL}/news` },
}

export default async function NewsPage() {
  const articles = await fetchPublishedArticles('en')
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', url: `${SITE_URL}/` },
    { name: 'News', url: `${SITE_URL}/news` },
  ])

  return (
    <div className="bg-white py-14 lg:py-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <SectionHeading
          eyebrow="Technical Insights"
          title="Sludge Dewatering & Solid-Liquid Separation Notes"
          description="Practical engineering references comparing gravity thickening, belt pressing, high-pressure dewatering, and low-temperature heat-pump drying."
        />

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-2">
          {articles.map((post, idx) => (
            <RevealSection key={post.id} delayMs={(idx % 2) * 60} className="h-full">
              <article
                className="flex h-full flex-col overflow-hidden rounded-xl border border-[#E2E8F0] bg-white transition-colors hover:border-[#005EB8]"
              >
                {post.featuredImage ? (
                  <Link href={`/news/${post.slug}`} className="block aspect-[16/9] w-full overflow-hidden bg-white">
                    <img
                      src={post.featuredImage}
                      alt={post.title}
                      width={960}
                      height={540}
                      loading={idx === 0 ? 'eager' : 'lazy'}
                      fetchPriority={idx === 0 ? 'high' : undefined}
                      className="h-full w-full object-cover"
                    />
                  </Link>
                ) : null}

                <div className="flex flex-1 flex-col p-6">
                  {post.publishedAt ? (
                    <p className="inline-flex items-center gap-1.5 font-mono text-xs text-[#64748B]">
                      <Calendar className="size-3.5" />
                      {post.publishedAt.slice(0, 10)}
                    </p>
                  ) : null}
                  <h2 className="mt-2 font-display text-xl font-medium leading-snug text-[#0F172A] line-clamp-2">
                    <Link href={`/news/${post.slug}`} className="hover:text-[#005EB8]">
                      {post.title}
                    </Link>
                  </h2>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#475569]">{post.excerpt}</p>
                  <div className="mt-auto pt-5">
                    <Link href={`/news/${post.slug}`} className="text-sm font-medium text-[#005EB8] hover:underline">
                      Read Full Note →
                    </Link>
                  </div>
                </div>
              </article>
            </RevealSection>
          ))}
        </div>
      </div>
    </div>
  )
}
