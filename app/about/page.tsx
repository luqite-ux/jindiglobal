import type { Metadata } from 'next'
import Link from 'next/link'
import { Check, Factory } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { SectionHeading } from '@/components/shared/section-heading'
import { RevealSection } from '@/components/shared/reveal-section'
import { galleryScenes } from '@/lib/data/content'
import { HERITAGE_STATS, IMG, MANUFACTURING, SITE } from '@/lib/data/site'
import { buildBreadcrumbSchema, SITE_URL } from '@/lib/seo-schema'

export const metadata: Metadata = {
  title: 'About Wuxi Jindi Environmental Technic',
  description:
    'Wuxi Jindi Environmental Technic Co., Ltd. — 30+ years of wastewater and sludge equipment manufacturing in Wuxi, presiding over JB/T 10502 & 8102 standards.',
  alternates: { canonical: `${SITE_URL}/about` },
}

export default function AboutPage() {
  const facilityScenes = galleryScenes.filter((s) => s.category === 'facility')
  const inspectionScenes = galleryScenes.filter((s) => s.category === 'inspection')

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', url: `${SITE_URL}/` },
    { name: 'About', url: `${SITE_URL}/about` },
  ])

  return (
    <div className="bg-white py-14 lg:py-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 space-y-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-[#005EB8]">
              Since the 1990s · Incorporated {SITE.incorporated}
            </p>
            <h1 className="font-display text-3xl font-medium tracking-tight text-[#0F172A] lg:text-5xl">
              {SITE.legalName}
            </h1>
            <p className="text-base leading-relaxed text-[#475569]">
              Starting from sewage and sludge separation R&D in the 1990s and incorporated as{' '}
              {SITE.legalName} in 2011, our principals presided over national belt filter press standards{' '}
              <span className="font-mono font-medium text-[#0F172A]">JB/T 10502</span> and{' '}
              <span className="font-mono font-medium text-[#0F172A]">JB/T 8102</span>. Today we build complete municipal and industrial sludge dewatering, thickening, fine screening, clarification, and low-temperature drying lines from No. 229 Xida Road in Wuxi, Jiangsu.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Button asChild className="bg-[#005EB8] text-white hover:bg-[#004A94]">
                <Link href="/products">Explore 19 Equipment Series →</Link>
              </Button>
              <Button asChild variant="outline" className="border-[#E2E8F0] bg-white">
                <Link href="/quality">Inspect ISO & CNAS Certifications</Link>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-6 overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white">
            <img
              src={IMG.scenes.factoryExterior}
              alt="Wuxi Jindi manufacturing facility in Meicun Industrial Park"
              width={1200}
              height={800}
              loading="eager"
              fetchPriority="high"
              className="aspect-[16/10] w-full object-cover"
            />
          </div>
        </div>

        <RevealSection>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {HERITAGE_STATS.map((s) => (
              <div key={s.label} className="rounded-xl border border-[#E2E8F0] bg-white p-5">
                <p className="font-mono text-xl font-semibold text-[#005EB8]">{s.value}</p>
                <p className="mt-1.5 text-xs leading-snug text-[#475569]">{s.label}</p>
              </div>
            ))}
          </div>
        </RevealSection>

        <RevealSection>
          <section className="space-y-8 border-t border-[#E2E8F0] pt-14">
            <SectionHeading
              eyebrow="Production Base"
              title="Wuxi In-House Manufacturing & Testing Base"
              description="Dedicated stainless steel fabrication, precision roller assembly, welding, and live hydraulic/electrical factory acceptance testing."
            />

            <div className="grid gap-6 md:grid-cols-3">
              {facilityScenes.map((scene, idx) => (
                <RevealSection key={scene.id} delayMs={(idx % 3) * 55} className="h-full">
                  <figure className="h-full overflow-hidden rounded-xl border border-[#E2E8F0] bg-white">
                    <img
                      src={scene.src}
                      alt={scene.caption}
                      width={800}
                      height={600}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover"
                    />
                    <figcaption className="p-5">
                      <p className="font-display text-base font-medium text-[#0F172A]">{scene.title}</p>
                      <p className="mt-1 text-sm text-[#475569]">{scene.caption}</p>
                    </figcaption>
                  </figure>
                </RevealSection>
              ))}
            </div>

            <div className="rounded-xl border border-[#E2E8F0] bg-white p-6">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-[#005EB8]">
                <Factory className="size-4" />
                Workshop Machining & Welding Assets
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {MANUFACTURING.equipment.map((item) => (
                  <div key={item} className="flex items-center gap-2 rounded-lg border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-sm text-[#0F172A]">
                    <Check className="size-4 text-[#005EB8] shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </RevealSection>

        <RevealSection>
          <section className="space-y-8 border-t border-[#E2E8F0] pt-14">
            <SectionHeading
              eyebrow="Customer Acceptance"
              title="Live Factory Inspections & Delegation Walkthroughs"
              description="Engineering advisors and overseas buyers inspect screw troughs, drum screens, and electrical/pneumatic commissioning on-site before crating."
            />

            <div className="grid gap-6 md:grid-cols-2">
              {inspectionScenes.map((scene, idx) => (
                <RevealSection key={scene.id} delayMs={(idx % 2) * 60} className="h-full">
                  <figure className="h-full overflow-hidden rounded-xl border border-[#E2E8F0] bg-white">
                    <img
                      src={scene.src}
                      alt={scene.caption}
                      width={900}
                      height={600}
                      loading="lazy"
                      className="aspect-[16/10] w-full object-cover"
                    />
                    <figcaption className="p-5">
                      <p className="font-display text-lg font-medium text-[#0F172A]">{scene.title}</p>
                      <p className="mt-1 text-sm text-[#475569]">{scene.caption}</p>
                    </figcaption>
                  </figure>
                </RevealSection>
              ))}
            </div>
          </section>
        </RevealSection>
      </div>
    </div>
  )
}
