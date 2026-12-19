import type { Metadata } from 'next'
import { RevealSection } from '@/components/shared/reveal-section'
import { galleryScenes, personas } from '@/lib/data/content'
import { IMG } from '@/lib/data/site'
import { buildBreadcrumbSchema, SITE_URL } from '@/lib/seo-schema'

export const metadata: Metadata = {
  title: 'Extensive Global Track Record of Reliable References',
  description:
    '15 Years of Company Journey, Diverse Water Treatment Equipment References, Across Asia, Africa, Europe & America — Client Site Visit, FAT & Exhibitions.',
  alternates: { canonical: `${SITE_URL}/references` },
}

export default function ReferencesPage() {
  const inspections = galleryScenes.filter((s) => s.category === 'inspection')
  const exhibitions = galleryScenes.filter((s) => s.category === 'exhibition')

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', url: `${SITE_URL}/` },
    { name: 'References', url: `${SITE_URL}/references` },
  ])

  return (
    <div className="bg-white py-14 lg:py-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 space-y-16">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7 space-y-4">
            <h1 className="font-display text-3xl font-medium tracking-tight text-[#0F172A] lg:text-5xl">
              Extensive Global Track Record of Reliable References
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#475569]">
              15 years of company journey, diverse water treatment equipment references, across Asia, Africa, Europe &amp; America
            </p>
          </div>
          <div className="lg:col-span-5 overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white">
            <img
              src={IMG.scenes.refContainerWwtp}
              alt="Containerized wastewater treatment plant installation reference"
              width={1200}
              height={900}
              loading="eager"
              fetchPriority="high"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
        </div>

        <RevealSection>
          <section className="space-y-8 border-t border-[#E2E8F0] pt-14">
            <h2 className="font-display text-2xl font-medium text-[#0F172A] lg:text-3xl">
              Who Partners With JINDI
            </h2>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {personas.map((item, idx) => (
                <RevealSection key={item.title} delayMs={(idx % 3) * 55} className="h-full">
                  <div className="h-full rounded-xl border border-[#E2E8F0] bg-white p-6">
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
            <h2 className="font-display text-2xl font-medium text-[#0F172A] lg:text-3xl">
              Client Site Visit &amp; FAT
            </h2>
            <div className="grid gap-6 md:grid-cols-2">
              {inspections.map((item, idx) => (
                <RevealSection key={item.id} delayMs={(idx % 2) * 60} className="h-full">
                  <figure className="h-full overflow-hidden rounded-xl border border-[#E2E8F0] bg-white">
                    <img
                      src={item.src}
                      alt={item.caption}
                      width={900}
                      height={600}
                      loading={idx < 2 ? 'eager' : 'lazy'}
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
            <h2 className="font-display text-2xl font-medium text-[#0F172A] lg:text-3xl">
              Exhibition &amp; Technical Consultations
            </h2>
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
                      alt={item.title}
                      width={800}
                      height={600}
                      loading="lazy"
                      className={`${idx < 2 ? 'aspect-[16/10]' : 'aspect-[4/3]'} w-full object-cover`}
                    />
                    <figcaption className="flex-1 p-5">
                      <p className="font-display text-base font-semibold text-[#0F172A]">{item.title}</p>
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
