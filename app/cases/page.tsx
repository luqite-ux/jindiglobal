import type { Metadata } from 'next'
import Link from 'next/link'
import { Globe2 } from 'lucide-react'
import { SectionHeading } from '@/components/shared/section-heading'
import { RevealSection } from '@/components/shared/reveal-section'
import { galleryScenes, pathways, personas } from '@/lib/data/content'
import { EXPORT_REGIONS } from '@/lib/data/site'
import { buildBreadcrumbSchema, SITE_URL } from '@/lib/seo-schema'

export const metadata: Metadata = {
  title: 'Application Pathways, Cases & Exports',
  description:
    'Municipal and industrial wastewater treatment pathways A–F, buyer partnerships, IE Expo W4-D17 consultations, and international client inspection delegations.',
  alternates: { canonical: `${SITE_URL}/cases` },
}

export default function CasesPage() {
  const inspections = galleryScenes.filter((s) => s.category === 'inspection')
  const exhibitions = galleryScenes.filter((s) => s.category === 'exhibition')

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', url: `${SITE_URL}/` },
    { name: 'Cases', url: `${SITE_URL}/cases` },
  ])

  return (
    <div className="bg-white py-14 lg:py-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 space-y-16">
        <SectionHeading
          eyebrow="Applications & Client Collaborations"
          title="Process Pathways, Export Markets & Field Partnerships"
          description="Continuous municipal and industrial sludge reduction trains configured across Stages A–F, supported by direct factory inspections and IE Expo technical consultations."
          action={
            <Link
              href="/contact#rfq"
              className="inline-flex items-center justify-center rounded-full bg-[#005EB8] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#004A94]"
            >
              Discuss Your Project →
            </Link>
          }
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {pathways.map((p, idx) => (
            <RevealSection key={p.id} delayMs={(idx % 3) * 55} className="h-full">
              <div className="h-full rounded-xl border border-[#E2E8F0] bg-white p-6">
                <p className="font-mono text-xs font-semibold text-[#005EB8]">Stage {p.id}</p>
                <h2 className="mt-1.5 font-display text-xl font-medium text-[#0F172A]">{p.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">{p.body}</p>
              </div>
            </RevealSection>
          ))}
        </div>

        <RevealSection>
          <section className="space-y-8 border-t border-[#E2E8F0] pt-14">
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
              <div>
                <p className="font-mono text-xs font-medium uppercase tracking-widest text-[#005EB8]">
                  Buyer Segments & Export Regions
                </p>
                <h2 className="mt-2 font-display text-2xl font-medium text-[#0F172A] lg:text-3xl">
                  Who Partners With Wuxi Jindi Environmental
                </h2>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Globe2 className="size-4 text-[#005EB8]" />
                {EXPORT_REGIONS.map((region) => (
                  <span key={region} className="rounded-full border border-[#E2E8F0] bg-white px-3 py-1 text-xs font-medium text-[#0F172A]">
                    {region}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {personas.map((item, idx) => (
                <RevealSection key={item.title} delayMs={(idx % 4) * 55} className="h-full">
                  <div className="h-full rounded-xl border border-[#E2E8F0] bg-white p-5">
                    <h3 className="font-display text-base font-medium text-[#0F172A]">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#475569]">{item.body}</p>
                  </div>
                </RevealSection>
              ))}
            </div>
          </section>
        </RevealSection>

        <RevealSection>
          <section className="space-y-8 border-t border-[#E2E8F0] pt-14">
            <SectionHeading
              eyebrow="On-Site Inspections"
              title="Overseas Client Inspections & Commissioning Reviews"
            />
            <div className="grid gap-6 md:grid-cols-2">
              {inspections.map((item, idx) => (
                <RevealSection key={item.id} delayMs={(idx % 2) * 60} className="h-full">
                  <figure className="h-full overflow-hidden rounded-xl border border-[#E2E8F0] bg-white">
                    <img
                      src={item.src}
                      alt={item.caption}
                      width={900}
                      height={600}
                      loading="lazy"
                      className="aspect-[16/10] w-full object-cover"
                    />
                    <figcaption className="p-5">
                      <p className="font-display text-lg font-medium text-[#0F172A]">{item.title}</p>
                      <p className="mt-1 text-sm text-[#475569]">{item.caption}</p>
                    </figcaption>
                  </figure>
                </RevealSection>
              ))}
            </div>
          </section>
        </RevealSection>

        <RevealSection>
          <section className="space-y-8 border-t border-[#E2E8F0] pt-14">
            <SectionHeading
              eyebrow="IE Expo China · Booth W4-D17"
              title="Environmental Exhibition & Technical Consultations"
            />
            <div className="grid gap-6 md:grid-cols-6">
              {exhibitions.map((item, idx) => (
                <RevealSection
                  key={item.id}
                  delayMs={(idx % 3) * 55}
                  className={`h-full ${idx < 2 ? 'md:col-span-3' : 'md:col-span-2'}`}
                >
                  <figure className="flex h-full flex-col overflow-hidden rounded-xl border border-[#E2E8F0] bg-white">
                    <img
                      src={item.src}
                      alt={item.caption}
                      width={800}
                      height={600}
                      loading="lazy"
                      className={`${idx < 2 ? 'aspect-[16/10]' : 'aspect-[4/3]'} w-full object-cover`}
                    />
                    <figcaption className="flex-1 p-5">
                      <p className="font-display text-base font-medium text-[#0F172A]">{item.title}</p>
                      <p className="mt-1 text-sm text-[#475569]">{item.caption}</p>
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
