import type { Metadata } from 'next'
import Link from 'next/link'
import { CertificateCards } from '@/components/shared/certificate-cards'
import { RevealSection } from '@/components/shared/reveal-section'
import { SectionHeading } from '@/components/shared/section-heading'
import { galleryScenes } from '@/lib/data/content'
import { buildBreadcrumbSchema, SITE_URL } from '@/lib/seo-schema'

export const metadata: Metadata = {
  title: 'ISO 9001, 14001, 45001 & CNAS Report 2026FL017 Quality Verification',
  description:
    'Inspect full ISO 9001, ISO 14001, ISO 45001 certificates and third-party CNAS L1598 laboratory test report 2026FL017 for Model DNY2000C under JB/T 8102-2008.',
  alternates: { canonical: `${SITE_URL}/quality` },
}

export default function QualityPage() {
  const inspections = galleryScenes.filter((s) => s.category === 'inspection').slice(0, 3)
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', url: `${SITE_URL}/` },
    { name: 'Quality', url: `${SITE_URL}/quality` },
  ])

  return (
    <div className="bg-white py-14 lg:py-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 space-y-16">
        <SectionHeading
          eyebrow="Standards & Third-Party Verification"
          title="ISO Management Systems & CNAS Test Report 2026FL017"
          description="Our principals presided over national machinery standards JB/T 10502 and JB/T 8102. Every quality system certificate and accredited inspection document is presented individually below."
          action={
            <Link
              href="/contact#rfq"
              className="inline-flex items-center justify-center rounded-full bg-[#005EB8] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#004A94]"
            >
              Request Pre-Shipment QC Dossier →
            </Link>
          }
        />

        <CertificateCards prioritizeFirst />

        <RevealSection>
          <section className="space-y-8 border-t border-[#E2E8F0] pt-14">
            <SectionHeading
              eyebrow="Workshop Verification"
              title="Customer Factory Acceptance & Third-Party Witnessing"
              description="Every unit completes mechanical balance checks, belt tracking tests, electrical insulation resistance checks, and client witness sign-off prior to crating."
            />

            <div className="grid gap-6 md:grid-cols-3">
              {inspections.map((item, idx) => (
                <RevealSection key={item.id} delayMs={(idx % 3) * 55} className="h-full">
                  <figure className="h-full overflow-hidden rounded-xl border border-[#E2E8F0] bg-white">
                    <img
                      src={item.src}
                      alt={item.caption}
                      width={800}
                      height={600}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover"
                    />
                    <figcaption className="p-5">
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
