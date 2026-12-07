import Link from 'next/link'
import { ArrowRight, Calendar, Factory, FileText, FlaskConical, ShieldCheck, Wrench } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { CertificateCards } from '@/components/shared/certificate-cards'
import { RevealSection } from '@/components/shared/reveal-section'
import { RfqForm } from '@/components/shared/rfq-form'
import { SectionHeading } from '@/components/shared/section-heading'
import type { Category, Product } from '@/lib/catalog-adapter'
import type { DbArticle } from '@/lib/articles-db'
import { IMG, SITE } from '@/lib/data/site'
import { siteTypographyStyle } from '@/lib/site-content/typography'

function readFieldStr(values: Record<string, unknown> | undefined, key: string, fallback: string): string {
  const raw = values?.[key]
  if (typeof raw === 'string' && raw.trim()) return raw.trim()
  if (raw && typeof raw === 'object' && !Array.isArray(raw)) {
    const en = (raw as Record<string, unknown>).en
    if (typeof en === 'string' && en.trim()) return en.trim()
  }
  return fallback
}

const CATEGORY_REAL_COVERS: Record<string, string> = {
  'wastewater-pretreatment-equipment': IMG.real.drumScreen,
  'clarifier-and-sludge-discharge-equipment': IMG.banner2,
  'sludge-thickening-equipment': IMG.banner1,
  'sludge-dewatering-equipment': IMG.real.beltPress,
  'sludge-drying-equipment': IMG.real.beltDryer,
}

export function CategoryGridSection({
  categories,
  products,
}: {
  categories: Category[]
  products: Product[]
}) {
  return (
    <section
      id="equipment-categories"
      data-section-id="equipment-categories-grid"
      className="border-b border-[#E2E8F0] bg-white py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <SectionHeading
          eyebrow={`Step-by-Step Process Guide · ${categories.length} Product Lines`}
          title="Solutions by Wastewater & Sludge Treatment Stage"
          description="Select the treatment stage matching your plant challenge to inspect dedicated equipment models and technical specifications."
          action={
            <Button asChild variant="outline" className="border-[#E2E8F0] bg-white">
              <Link href="/products">
                View All {products.length} Models
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          }
        />

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat, idx) => {
            const catProds = products.filter((p) => p.categorySlug === cat.slug)
            const cover = CATEGORY_REAL_COVERS[cat.slug] || catProds[0]?.images[0]
            const modelCodes = catProds.map((p) => p.code).join(' · ')
            return (
              <RevealSection key={cat.slug} delayMs={(idx % 3) * 55} className="h-full min-w-0">
                <Link
                  href={`/products/category/${cat.slug}`}
                  className="group flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-[#E2E8F0] bg-white transition-all hover:border-[#005EB8] hover:shadow-md"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                    {cover ? (
                      <img
                        src={cover}
                        alt={cat.name}
                        width={720}
                        height={450}
                        loading={idx < 3 ? 'eager' : 'lazy'}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    ) : null}
                    <span className="absolute top-3 left-3 rounded-md bg-[#0F172A]/85 px-2.5 py-1 font-mono text-[11px] font-semibold tracking-wider text-white backdrop-blur-xs">
                      {cat.pathway} · {catProds.length} {catProds.length === 1 ? 'Model' : 'Models'}
                    </span>
                  </div>
                  <div className="flex flex-1 min-w-0 flex-col p-5 lg:p-6">
                    <h3 className="font-display text-lg lg:text-xl font-medium tracking-tight text-[#0F172A] group-hover:text-[#005EB8] transition-colors">
                      {cat.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                      {cat.tagline}
                    </p>
                    <div className="mt-auto flex min-w-0 items-center justify-between gap-2 border-t border-[#E2E8F0] pt-4 mt-5">
                      <span className="min-w-0 flex-1 truncate font-mono text-xs text-[#64748B]" title={modelCodes}>
                        {modelCodes}
                      </span>
                      <span className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-[#005EB8]">
                        Explore
                        <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              </RevealSection>
            )
          })}
        </div>
      </div>
    </section>
  )
}

const MOTION_CLIPS = [
  {
    title: 'DN Gravity Belt Thickening',
    subtitle: 'Continuous free-water drainage on stainless steel belt assembly',
    src: IMG.motion.dn2500Thickener,
    href: '/products/category/sludge-thickening-equipment',
    tag: 'Field Motion · DN2500',
  },
  {
    title: 'DNY Thickener-Belt Filter Press',
    subtitle: 'Stable dewatered sludge cake discharge under continuous pressing',
    src: IMG.motion.dnyCakeDischarge,
    href: '/products/category/sludge-dewatering-equipment',
    tag: 'Cake Discharge · DNY Series',
  },
  {
    title: 'DYG High-Pressure Dewatering',
    subtitle: 'Multi-roller high-pressure shear zone for lower cake moisture',
    src: IMG.motion.dygHighPressure,
    href: '/products/category/sludge-dewatering-equipment',
    tag: 'High-Pressure · DYG',
  },
]

export function FieldMotionSection() {
  return (
    <section
      data-section-id="field-operation-motion"
      className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <SectionHeading
          eyebrow="Live Equipment Close-Ups"
          title="Real Industrial Operation in Motion"
          description="Actual factory test runs and on-site cake discharge footage — showing mechanical reliability without synthetic renders."
        />

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {MOTION_CLIPS.map((clip, idx) => (
            <RevealSection key={clip.title} delayMs={idx * 65} className="h-full">
              <Link
                href={clip.href}
                className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#E2E8F0] bg-white transition-all hover:border-[#005EB8] hover:shadow-md"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0F172A]">
                  <img
                    src={clip.src}
                    alt={clip.title}
                    width={720}
                    height={450}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-md bg-[#0F172A]/80 px-2.5 py-1 font-mono text-[11px] font-medium text-white backdrop-blur-xs">
                    <span className="size-1.5 rounded-full bg-emerald-400" />
                    {clip.tag}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-base font-medium text-[#0F172A] group-hover:text-[#005EB8]">
                    {clip.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">{clip.subtitle}</p>
                </div>
              </Link>
            </RevealSection>
          ))}
        </div>
      </div>
    </section>
  )
}

export function CoreCapabilitiesSection({
  values,
  styles,
}: {
  values?: Record<string, unknown>
  styles?: Record<string, unknown>
}) {
  const title = readFieldStr(
    values,
    'title',
    'Built on 30+ Years of Wastewater & Sludge Engineering',
  )
  const body = readFieldStr(
    values,
    'body',
    'Our engineering principals began specializing in sewage and sludge treatment equipment in the 1990s and presided over industry standards JB/T 10502 and JB/T 8102. Every machine is fabricated and factory-tested in our own Wuxi plant.',
  )
  const bodyStyle = siteTypographyStyle(styles, 'body')

  const pillars = [
    {
      icon: Wrench,
      label: '01 · Specialized Manufacturing',
      title: '30+ Years of Sewage & Sludge Experience',
      text: 'Deep application knowledge across municipal utilities and industrial wastewater plants, presiding over JB/T 10502 and JB/T 8102 belt filter press standards.',
    },
    {
      icon: FlaskConical,
      label: '02 · R&D & Verified Quality',
      title: 'Certified Systems & CNAS Testing',
      text: 'ISO 9001, ISO 14001 & ISO 45001 management systems paired with independent CNAS L1598 laboratory inspection report 2026FL017.',
    },
    {
      icon: Factory,
      label: '03 · Own Factory Production',
      title: 'Direct In-House Fabrication & FAT',
      text: 'Full control over stainless steel fabrication, assembly, and live hydraulic/electrical factory acceptance testing before export crating.',
    },
  ]

  return (
    <section
      data-section-id="core-capabilities"
      className="border-b border-[#E2E8F0] bg-white py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6 space-y-4">
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-[#005EB8]">
              Why Wuxi Jindi
            </p>
            <h2 className="font-display text-3xl font-medium tracking-tight text-[#0F172A] lg:text-4xl">
              {title}
            </h2>
            <p
              data-hq-field="heritage.body"
              style={bodyStyle}
              className="hq-typography text-[15px] lg:text-[16px] leading-relaxed text-[#475569]"
            >
              {body}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Button asChild variant="outline" className="border-[#E2E8F0] bg-white">
                <Link href="/about">
                  About Our Factory
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" className="border-[#E2E8F0] bg-white">
                <Link href="/quality">
                  <ShieldCheck className="size-4 text-[#005EB8]" />
                  Quality & Certifications
                </Link>
              </Button>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            <div className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-white">
              <img
                src={IMG.real.workshopWide}
                alt="Wuxi Jindi stainless steel equipment assembly hall"
                width={800}
                height={600}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <div className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-white">
              <img
                src={IMG.real.scraperWorkshop}
                alt="Clarifier bridge trusses fabricated in Wuxi Jindi workshop"
                width={800}
                height={600}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {pillars.map((p) => {
            const Icon = p.icon
            return (
              <div key={p.label} className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-6">
                <div className="flex items-center gap-2 font-mono text-xs font-medium text-[#005EB8]">
                  <Icon className="size-4" />
                  <span>{p.label}</span>
                </div>
                <h3 className="mt-2.5 font-display text-lg font-medium text-[#0F172A]">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">{p.text}</p>
              </div>
            )
          })}
        </div>

        {/* Dedicated Product Catalogue / Brochure PDF entry */}
        <div
          id="catalogue"
          className="mt-10 flex flex-col items-start justify-between gap-5 rounded-xl border border-[#BAE6FD] bg-[#F0F9FF] p-6 sm:flex-row sm:items-center lg:px-8"
        >
          <div className="flex items-start gap-4">
            <div className="grid size-11 shrink-0 place-items-center rounded-lg bg-[#005EB8] text-white">
              <FileText className="size-5" />
            </div>
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#005EB8]">
                Technical Documentation · PDF
              </p>
              <h3 className="mt-0.5 font-display text-lg font-medium text-[#0F172A]">
                Wuxi Jindi Equipment Product Catalogue (PDF)
              </h3>
              <p className="mt-1 text-sm text-[#475569]">
                Complete selection tables, dimensional drawings, and process specs across all 6 equipment lines.
              </p>
            </div>
          </div>
          <Button asChild className="shrink-0 rounded-full bg-[#005EB8] px-6 text-white hover:bg-[#004A94]">
            <Link href="/contact?topic=brochure#rfq">
              Request PDF Catalogue
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}

export function QualitySection() {
  return (
    <section data-section-id="certifications-and-cnas-lab" className="border-b border-[#E2E8F0] bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <SectionHeading
          eyebrow="Quality Verification"
          title="ISO 9001, 14001, 45001 & CNAS Report 2026FL017"
          description="Click any certificate or laboratory inspection scan to inspect full accreditation details."
          action={
            <Button asChild variant="outline" className="border-[#E2E8F0] bg-white">
              <Link href="/quality">
                <ShieldCheck className="size-4 text-[#005EB8]" />
                Inspect All Scans
              </Link>
            </Button>
          }
        />
        <div className="mt-10">
          <CertificateCards />
        </div>
      </div>
    </section>
  )
}

export function NewsHighlightsSection({ articles }: { articles: DbArticle[] }) {
  if (!articles.length) return null
  const top = articles.slice(0, 3)

  return (
    <section className="border-b border-[#E2E8F0] bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <SectionHeading
          eyebrow="Technical Notes"
          title="Engineering & Selection Insights"
          description="Practical guidance on sludge thickening, belt filter pressing, fine screening, and low-temperature drying."
          action={
            <Button asChild variant="outline" className="border-[#E2E8F0] bg-white">
              <Link href="/news">View All Insights →</Link>
            </Button>
          }
        />

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {top.map((post, idx) => (
            <RevealSection key={post.id} delayMs={idx * 60} className="h-full">
              <article className="flex h-full flex-col overflow-hidden rounded-xl border border-[#E2E8F0] bg-white transition-colors hover:border-[#005EB8]">
                {post.featuredImage ? (
                  <Link href={`/news/${post.slug}`} className="block aspect-[16/10] w-full overflow-hidden bg-white">
                    <img
                      src={post.featuredImage}
                      alt={post.title}
                      width={800}
                      height={500}
                      loading="lazy"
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
                  <h3 className="mt-2 font-display text-lg font-medium leading-snug text-[#0F172A] line-clamp-2">
                    <Link href={`/news/${post.slug}`} className="hover:text-[#005EB8]">
                      {post.title}
                    </Link>
                  </h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#475569]">{post.excerpt}</p>
                  <div className="mt-auto pt-4">
                    <Link href={`/news/${post.slug}`} className="text-sm font-medium text-[#005EB8] hover:underline">
                      Read Technical Note →
                    </Link>
                  </div>
                </div>
              </article>
            </RevealSection>
          ))}
        </div>
      </div>
    </section>
  )
}

export function HomeRfqSection() {
  return (
    <section id="rfq" data-section-id="engineering-rfq-contact" className="bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-5">
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-[#005EB8]">
              Technical Consultation
            </p>
            <h2 className="font-display text-3xl font-medium tracking-tight text-[#0F172A] lg:text-4xl">
              Discuss your wastewater or sludge project
            </h2>
            <p className="text-sm leading-relaxed text-[#475569]">
              Share your feed solids concentration, daily flow volume, and target cake dryness to receive model recommendations and footprint drawings from our Wuxi engineering team.
            </p>
            <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 space-y-2 text-sm text-[#475569]">
              <p className="font-medium text-[#0F172A]">{SITE.legalName}</p>
              <p>{SITE.address}</p>
              <p>
                Email:{' '}
                <a href={`mailto:${SITE.email}`} className="text-[#005EB8] hover:underline">
                  {SITE.email}
                </a>
              </p>
              <p>Tel: {SITE.phones.map((p) => p.display).join(' / ')}</p>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-8">
            <RfqForm captchaScope="home-rfq" source="home-rfq" />
          </div>
        </div>
      </div>
    </section>
  )
}
