import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound, permanentRedirect } from 'next/navigation'
import { ArrowLeft, Calendar } from 'lucide-react'
import { RevealSection } from '@/components/shared/reveal-section'
import { fetchArticleBySlug, fetchPublishedArticles } from '@/lib/articles-db'
import { adapterConfig } from '@/lib/site-content/site-content'
import { loadEntryRedirect } from '@/lib/site-content/transport'
import { buildArticleSchema, buildBreadcrumbSchema, SITE_URL } from '@/lib/seo-schema'

export const dynamic = 'force-dynamic'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const post = await fetchArticleBySlug(slug, 'en')
  if (!post) return { title: 'Article Not Found' }
  const rawTitle = post.seoTitle || post.title
  const conciseTitle = rawTitle.length > 54 ? `${rawTitle.slice(0, 51).trimEnd()}...` : rawTitle
  return {
    title: conciseTitle,
    description: post.seoDescription || post.excerpt,
    alternates: { canonical: `${SITE_URL}/news/${post.slug}` },
    openGraph: {
      type: 'article',
      title: post.seoTitle || post.title,
      description: post.seoDescription || post.excerpt,
      images: post.featuredImage ? [{ url: post.featuredImage, width: 1200, height: 800, alt: post.title }] : undefined,
    },
  }
}

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const [post, allArticles] = await Promise.all([
    fetchArticleBySlug(slug, 'en'),
    fetchPublishedArticles('en'),
  ])

  if (!post) {
    try {
      const redirected = await loadEntryRedirect(adapterConfig(), 'article', slug)
      if (redirected) permanentRedirect(`/news/${redirected}`)
    } catch {
      // Fall through to 404
    }
    notFound()
  }

  const others = allArticles.filter((a) => a.slug !== post.slug).slice(0, 3)
  const paragraphs = post.content.split(/\n\n+/).map((s) => s.trim()).filter(Boolean)

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', url: `${SITE_URL}/` },
    { name: 'News', url: `${SITE_URL}/news` },
    { name: post.title, url: `${SITE_URL}/news/${post.slug}` },
  ])
  const articleSchema = buildArticleSchema({
    headline: post.title,
    description: post.excerpt,
    url: `${SITE_URL}/news/${post.slug}`,
    image: post.featuredImage || undefined,
    datePublished: post.publishedAt || undefined,
  })

  return (
    <article className="bg-white py-12 lg:py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />

      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="border-b border-[#E2E8F0] pb-4">
          <Link href="/news" className="inline-flex items-center gap-1.5 text-sm font-medium text-[#005EB8] hover:underline">
            <ArrowLeft className="size-4" />
            All Technical Insights
          </Link>
        </div>

        <div className="mt-10 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            {post.publishedAt ? (
              <p className="inline-flex items-center gap-1.5 font-mono text-xs text-[#64748B]">
                <Calendar className="size-3.5" />
                {post.publishedAt.slice(0, 10)}
              </p>
            ) : null}
            <h1 className="mt-3 font-display text-3xl font-medium tracking-tight text-[#0F172A] lg:text-4xl">
              {post.title}
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-[#475569]">{post.excerpt}</p>

            {post.featuredImage ? (
              <div className="mt-8 overflow-hidden rounded-xl border border-[#E2E8F0] bg-white">
                <img
                  src={post.featuredImage}
                  alt={post.title}
                  width={1200}
                  height={750}
                  loading="eager"
                  fetchPriority="high"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            ) : null}

            <div className="mt-8 space-y-5 text-base leading-relaxed text-[#334155]">
              {paragraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <RevealSection>
              <div className="rounded-xl border border-[#E2E8F0] bg-white p-6">
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#005EB8]">
                  Need Sizing Help?
                </p>
                <h2 className="mt-2 font-display text-xl font-medium text-[#0F172A]">
                  Share Sludge Flow & Target Moisture
                </h2>
                <p className="mt-2 text-sm text-[#475569]">
                  Our Wuxi application team helps evaluate filter area, drum sizing, and polymer make-down capacity.
                </p>
                <Link
                  href="/contact#rfq"
                  className="mt-4 inline-flex items-center justify-center rounded-full bg-[#005EB8] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#004A94]"
                >
                  Request Engineering Quote →
                </Link>
              </div>
            </RevealSection>

            {others.length > 0 ? (
              <RevealSection delayMs={60}>
                <div className="rounded-xl border border-[#E2E8F0] bg-white p-6">
                  <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#005EB8]">
                    More Engineering Notes
                  </p>
                  <ul className="mt-4 space-y-4">
                    {others.map((o) => (
                      <li key={o.slug} className="border-t border-[#E2E8F0] pt-4 first:border-t-0 first:pt-0">
                        <Link href={`/news/${o.slug}`} className="text-sm font-medium text-[#0F172A] hover:text-[#005EB8]">
                          {o.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </RevealSection>
            ) : null}
          </aside>
        </div>
      </div>
    </article>
  )
}
