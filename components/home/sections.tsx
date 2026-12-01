import Link from 'next/link'
import { ArrowRight, Check, Factory, Globe2, ShieldCheck, Calendar } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { CertificateCards } from '@/components/shared/certificate-cards'
import { RevealSection } from '@/components/shared/reveal-section'
import { RfqForm } from '@/components/shared/rfq-form'
import { SectionHeading } from '@/components/shared/section-heading'
import { OriginalGroupedFaqMotion } from '@/components/anli-motion/original-grouped-faq'
import { ProcessLabLazy } from '@/components/three/process-lab-lazy'
import { formatCapacity, type Category, type Product } from '@/lib/catalog-adapter'
import type { DbArticle } from '@/lib/articles-db'
import { faqGroups, personas } from '@/lib/data/content'
import { EXPORT_REGIONS, HERITAGE_STATS, IMG, MANUFACTURING, SITE } from '@/lib/data/site'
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

export function CategoryGridSection({
  categories,
  products,
}: {
  categories: Category[]
  products: Product[]
}) {
  return (
    <section data-section-id="equipment-categories-grid" className="border-b border-[#E2E8F0] bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <SectionHeading
          eyebrow={`${categories.length} Treatment Stages`}
          title="Full-chain solid-liquid separation"
          description="From headworks fine screening to final low-temperature belt drying, engineered in stainless steel inside one custom fabrication line."
          action={
            <Button asChild variant="outline" className="border-[#E2E8F0] bg-white">
              <Link href="/products">
                Explore {products.length} Equipment Series
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          }
        />

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((cat, idx) => {
            const catProds = products.filter((p) => p.categorySlug === cat.slug)
            const cover = catProds[0]?.images[0]
            return (
              <RevealSection key={cat.slug} delayMs={(idx % 4) * 55} className="h-full">
                <Link
                  href={`/products?category=${cat.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#E2E8F0] bg-white transition-colors hover:border-[#005EB8]"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-white">
                    {cover ? (
                      <img
                        src={cover}
                        alt={cat.name}
                        width={640}
                        height={480}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    ) : null}
                    <span className="absolute top-3 left-3 rounded-md bg-white/95 px-2 py-0.5 font-mono text-[11px] font-semibold text-[#005EB8]">
                      Stage {cat.pathway}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center justify-between gap-2 text-xs text-[#64748B]">
                      <span>{cat.stage}</span>
                      <span className="font-mono">{catProds.length} models</span>
                    </div>
                    <h3 className="mt-1.5 font-display text-lg font-medium tracking-tight text-[#0F172A] group-hover:text-[#005EB8]">
                      {cat.name}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-sm text-[#475569]">{cat.tagline}</p>
                    {catProds[0] ? (
                      <p className="mt-auto pt-4 font-mono text-xs text-[#005EB8]">
                        e.g. {catProds[0].code} · {formatCapacity(catProds[0])} →
                      </p>
                    ) : null}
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

export function ThreeLabSection() {
  return (
    <section data-section-id="threejs-process-stage" className="border-b border-[#E2E8F0] bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <SectionHeading
          eyebrow="Interactive WebGL Three.js Inspection"
          title="Explore Internal Separation Mechanics in 3D"
          description="Orbit and inspect internal rotary drum slots, multi-roller belt pressing zones, and closed-loop heat-pump airflow directly inside the browser."
        />
        <div className="mt-8">
          <ProcessLabLazy />
        </div>
      </div>
    </section>
  )
}

export function ManufacturingSection() {
  return (
    <section className="border-b border-[#E2E8F0] bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <SectionHeading
          eyebrow="Factory Capacity"
          title="Built in Buildings No. 2 & No. 6, Wuxi"
          description="Laser cutting, plate rolling, heavy roller framing, welding, and live hydraulic/electrical factory acceptance runs inside our 2,000 m² workshop."
          action={
            <Button asChild variant="outline" className="border-[#E2E8F0] bg-white">
              <Link href="/about">Manufacturing & Welding Specs →</Link>
            </Button>
          }
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <div className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-white lg:col-span-6">
            <img
              src={IMG.scenes.workshopBay}
              alt="10-ton overhead crane assembly hall and export wooden crates at Wuxi Jindi"
              width={1200}
              height={900}
              loading="lazy"
              className="aspect-[16/10] w-full object-cover"
            />
            <div className="p-6">
              <div className="grid grid-cols-3 gap-4 border-b border-[#E2E8F0] pb-4 text-center">
                <div>
                  <p className="font-mono text-xl font-semibold text-[#005EB8]">{MANUFACTURING.area}</p>
                  <p className="mt-0.5 text-xs text-[#475569]">Workshop Area</p>
                </div>
                <div>
                  <p className="font-mono text-xl font-semibold text-[#005EB8]">{MANUFACTURING.monthlyOutput}</p>
                  <p className="mt-0.5 text-xs text-[#475569]">Monthly Output</p>
                </div>
                <div>
                  <p className="font-mono text-xl font-semibold text-[#005EB8]">30–60d</p>
                  <p className="mt-0.5 text-xs text-[#475569]">Standard Lead Time</p>
                </div>
              </div>
              <p className="mt-4 text-sm text-[#475569]">
                Every press frame and thickener drum undergoes mechanical runout checks, pneumatic seal tests, and pre-dispatch crating in {MANUFACTURING.buildings}.
              </p>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-6">
            <div className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-white flex flex-col">
              <img
                src={IMG.scenes.inspectDualTroughs}
                alt="Overseas buyers and engineers inspecting stainless screw troughs"
                width={800}
                height={600}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="p-5 flex-1">
                <p className="font-mono text-xs text-[#005EB8]">Joint Client Walkthrough</p>
                <p className="mt-1 font-display text-base font-medium text-[#0F172A]">
                  Overseas engineering inspections in workshop bay
                </p>
              </div>
            </div>

            <div className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-white flex flex-col">
              <img
                src={IMG.scenes.inspectElectrical}
                alt="Engineers checking control panels and pneumatic piping"
                width={800}
                height={600}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="p-5 flex-1">
                <p className="font-mono text-xs text-[#005EB8]">Pre-Shipment FAT</p>
                <p className="mt-1 font-display text-base font-medium text-[#0F172A]">
                  PLC control & pneumatic loop commissioning
                </p>
              </div>
            </div>

            <div className="sm:col-span-2 rounded-xl border border-[#E2E8F0] bg-white p-5">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#005EB8]">
                <Factory className="size-4" />
                In-House Machining & Welding Capabilities
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {MANUFACTURING.equipment.map((eq) => (
                  <span key={eq} className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-white px-3 py-1 text-xs text-[#0F172A]">
                    <Check className="size-3 text-[#005EB8]" />
                    {eq}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function HeritageSection({
  values,
  styles,
}: {
  values?: Record<string, unknown>
  styles?: Record<string, unknown>
}) {
  const title = readFieldStr(values, 'title', 'Principals behind JB/T 10502 & JB/T 8102 national belt filter press standards')
  const body = readFieldStr(
    values,
    'body',
    'Jindi’s engineering team began specializing in municipal sewage and industrial sludge machinery in the 1990s before incorporating Wuxi Jindi Environmental Technic Co., Ltd. in 2011. Our principals presided over industry standards JB/T 10502 and JB/T 8102.',
  )
  const bodyStyle = siteTypographyStyle(styles, 'body')

  return (
    <section data-section-id="trust-heritage-strip" className="border-b border-[#E2E8F0] bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-[#005EB8]">
              Standards Leadership
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium tracking-tight text-[#0F172A] lg:text-4xl">
              {title}
            </h2>
            <p
              data-hq-field="heritage.body"
              style={bodyStyle}
              className="hq-typography mt-4 text-[15px] lg:text-[16px] font-normal leading-relaxed text-[#475569]"
            >
              {body}
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7 lg:grid-cols-3">
            {HERITAGE_STATS.map((s) => (
              <div key={s.label} className="rounded-xl border border-[#E2E8F0] bg-white p-5">
                <p className="font-mono text-2xl font-semibold text-[#005EB8]">{s.value}</p>
                <p className="mt-1.5 text-sm leading-snug text-[#475569]">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export function QualitySection() {
  return (
    <section data-section-id="certifications-and-cnas-lab" className="border-b border-[#E2E8F0] bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <SectionHeading
          eyebrow="Certified Systems & CNAS Testing"
          title="ISO 9001, 14001, 45001 & CNAS Report 2026FL017"
          description="Every management certificate and independent laboratory inspection scan is presented individually for buyer verification prior to ordering."
          action={
            <Button asChild variant="outline" className="border-[#E2E8F0] bg-white">
              <Link href="/quality">
                <ShieldCheck className="size-4 text-[#005EB8]" />
                Inspect All 5 Scans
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

export function BuyerPersonasSection() {
  return (
    <section data-section-id="client-segments-and-cases" className="border-b border-[#E2E8F0] bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="flex flex-col lg:col-span-5">
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-[#005EB8]">
              Partnerships & Export Reach
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium tracking-tight text-[#0F172A] lg:text-4xl">
              Trusted by Engineering Advisors, Plant Operators & EPC Contractors
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#475569]">
              Wuxi Jindi regularly exhibits at IE Expo China (Booth W4-D17) and hosts domestic and international inspection delegations at our Wuxi plant.
            </p>
            <div className="mt-6 rounded-xl border border-[#E2E8F0] bg-white p-5">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#005EB8]">
                <Globe2 className="size-4" />
                Verified Export Regions
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {EXPORT_REGIONS.map((region) => (
                  <span key={region} className="rounded-full border border-[#E2E8F0] bg-white px-3 py-1 text-xs font-medium text-[#0F172A]">
                    {region}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-4 grid flex-1 grid-cols-12 gap-3 min-h-[220px]">
              <div className="col-span-7 overflow-hidden rounded-xl border border-[#E2E8F0] bg-white">
                <img
                  src={IMG.scenes.inspectWalkaround}
                  alt="Overseas buyers and Wuxi Jindi engineers inspecting stainless drum and belt filter press assembly"
                  width={800}
                  height={600}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="col-span-5 grid grid-rows-2 gap-3">
                <div className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-white">
                  <img
                    src={IMG.scenes.expoConsult}
                    alt="Technical application consultations with wastewater plant engineers at IE Expo"
                    width={640}
                    height={400}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-white">
                  <img
                    src={IMG.scenes.expoRoundtable}
                    alt="Project sizing roundtable with EPC buyers at IE Expo Booth W4-D17"
                    width={640}
                    height={400}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {personas.map((persona, idx) => (
              <RevealSection key={persona.title} delayMs={(idx % 2) * 55} className="h-full">
                <div className="h-full rounded-xl border border-[#E2E8F0] bg-white p-6">
                  <h3 className="font-display text-lg font-medium text-[#0F172A]">{persona.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">{persona.body}</p>
                </div>
              </RevealSection>
            ))}
            <div className="sm:col-span-2 overflow-hidden rounded-xl border border-[#E2E8F0] bg-white grid sm:grid-cols-2">
              <img
                src={IMG.scenes.sitePlatformDelegation}
                alt="International engineering delegation alongside Wuxi Jindi team on sludge thickener walkway"
                width={800}
                height={520}
                loading="lazy"
                className="h-full w-full object-cover aspect-[16/10]"
              />
              <img
                src={IMG.scenes.expoTeam}
                alt="Wuxi Jindi team at IE Expo booth W4-D17"
                width={800}
                height={520}
                loading="lazy"
                className="h-full w-full object-cover aspect-[16/10]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function NewsHighlightsSection({ articles }: { articles: DbArticle[] }) {
  if (!articles.length) return null
  const top = articles.slice(0, 3)

  return (
    <section className="border-b border-[#E2E8F0] bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <SectionHeading
          eyebrow="Technical Notes"
          title="Process Engineering & Selection Insights"
          description="Practical comparisons across mechanical dewatering, belt thickening, rotary drum screens, and closed-loop low-temperature sludge drying."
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
                      Read Engineering Note →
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

export function FaqSection({ items }: { items?: typeof faqGroups }) {
  return (
    <section data-section-id="grouped-engineering-faq" className="border-b border-[#E2E8F0] bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <OriginalGroupedFaqMotion groups={items || faqGroups} />
      </div>
    </section>
  )
}

export function HomeRfqSection() {
  return (
    <section id="rfq" data-section-id="engineering-rfq-contact" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-5">
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-[#005EB8]">
              Request Technical Proposal
            </p>
            <h2 className="font-display text-3xl font-medium tracking-tight text-[#0F172A] lg:text-4xl">
              Configure equipment sizing for your sludge line
            </h2>
            <p className="text-sm leading-relaxed text-[#475569]">
              Send feed solids percentage, daily hydraulic volume, and required dewatered cake dryness to receive sizing sheets and footprint drawings from our Wuxi engineering team.
            </p>
            <div className="rounded-xl border border-[#E2E8F0] bg-white p-5 space-y-2 text-sm text-[#475569]">
              <p className="font-medium text-[#0F172A]">{SITE.legalName}</p>
              <p>{SITE.address}</p>
              <p>Email: <a href={`mailto:${SITE.email}`} className="text-[#005EB8] hover:underline">{SITE.email}</a></p>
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
