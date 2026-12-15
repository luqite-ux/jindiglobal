import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, FileText } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { RevealSection } from '@/components/shared/reveal-section'
import { brochures } from '@/lib/data/content'
import { buildBreadcrumbSchema, SITE_URL } from '@/lib/seo-schema'

export const metadata: Metadata = {
  title: 'Download Product Catalogues',
  description:
    'Browse Wuxi Jindi Environmental English product catalogues for Sludge Thickening and Dewatering Systems and Rotary Drum Screens. Contact us to request the full PDF brochure.',
  alternates: { canonical: `${SITE_URL}/download` },
}

export default function DownloadPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', url: `${SITE_URL}/` },
    { name: 'Download', url: `${SITE_URL}/download` },
  ])

  return (
    <div className="bg-white py-14 lg:py-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 space-y-12">
        <div className="max-w-3xl space-y-3">
          <h1 className="font-display text-3xl font-medium tracking-tight text-[#0F172A] lg:text-5xl">
            Product Catalogues
          </h1>
          <p className="text-base leading-relaxed text-[#475569]">
            Select any English product brochure below to contact our technical team and receive the complete PDF catalogue.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {brochures.map((item, idx) => (
            <RevealSection key={item.id} delayMs={idx * 65} className="h-full">
              <Link
                href="/contact#rfq"
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-xs transition-all hover:border-[#005EB8] hover:shadow-lg"
              >
                <div className="relative aspect-[3/4.24] w-full overflow-hidden bg-slate-50 border-b border-[#E2E8F0]">
                  <img
                    src={item.image}
                    alt={item.title}
                    width={900}
                    height={1272}
                    loading="eager"
                    fetchPriority={idx === 0 ? 'high' : undefined}
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h2 className="font-display text-lg font-medium text-[#0F172A] group-hover:text-[#005EB8] transition-colors">
                    {item.title}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">{item.subtitle}</p>
                  <div className="mt-auto pt-4">
                    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#005EB8]">
                      Contact Us to Get Catalogue
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </Link>
            </RevealSection>
          ))}
        </div>

        <RevealSection>
          <div
            id="catalogue"
            className="flex flex-col items-start justify-between gap-5 rounded-xl border border-[#BAE6FD] bg-[#F0F9FF] p-6 sm:flex-row sm:items-center lg:px-8"
          >
            <div className="flex items-start gap-4">
              <div className="grid size-11 shrink-0 place-items-center rounded-lg bg-[#005EB8] text-white">
                <FileText className="size-5" />
              </div>
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#005EB8]">
                  Technical Documentation · PDF
                </p>
                <h2 className="mt-0.5 font-display text-lg font-medium text-[#0F172A]">
                  Wuxi Jindi Equipment Product Catalogue (PDF)
                </h2>
                <p className="mt-1 text-sm text-[#475569]">
                  Complete selection tables, dimensional drawings, and process specs across all 6 equipment lines.
                </p>
              </div>
            </div>
            <Button asChild className="shrink-0 rounded-full bg-[#005EB8] px-6 text-white hover:bg-[#004A94]">
              <Link href="/contact#rfq">
                Request PDF Catalogue
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
        </RevealSection>
      </div>
    </div>
  )
}
