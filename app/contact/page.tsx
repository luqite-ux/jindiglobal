import type { Metadata } from 'next'
import { Mail, MapPin, Phone } from 'lucide-react'
import { RevealSection } from '@/components/shared/reveal-section'
import { SectionHeading } from '@/components/shared/section-heading'
import { RfqForm } from '@/components/shared/rfq-form'
import { QuoteSummary } from '@/components/quote/quote-summary'
import { IMG, SITE } from '@/lib/data/site'
import { buildBreadcrumbSchema, SITE_URL } from '@/lib/seo-schema'

export const metadata: Metadata = {
  title: 'Contact & Request Technical Proposal',
  description:
    'Contact Wuxi Jindi Environmental Technic Co., Ltd. at No. 229 Xida Road, Wuxi or info@jindiglobal.com for sludge dewatering sizing and CAD drawings.',
  alternates: { canonical: `${SITE_URL}/contact` },
}

export default function ContactPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', url: `${SITE_URL}/` },
    { name: 'Contact', url: `${SITE_URL}/contact` },
  ])

  return (
    <div className="bg-white py-14 lg:py-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <SectionHeading
          eyebrow="Engineering & Export Desk"
          title="Request Equipment Sizing or Custom Drawings"
          description="Send sludge flow, dry solids %, target cake moisture, or equipment series codes to receive formal specifications and schedule details."
        />

        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-6">
            <div className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-white">
              <img
                src={IMG.scenes.gate}
                alt="Wuxi Jindi Environmental Technic entrance monument at No. 229 Xida Road"
                width={900}
                height={600}
                loading="eager"
                fetchPriority="high"
                className="aspect-[16/10] w-full object-cover"
              />
              <div className="p-6 space-y-4">
                <h2 className="font-display text-xl font-medium text-[#0F172A]">{SITE.legalName}</h2>
                <div className="flex items-start gap-3 text-sm text-[#475569]">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-[#005EB8]" />
                  <span>{SITE.address}</span>
                </div>
                <div className="flex items-start gap-3 text-sm text-[#475569]">
                  <Mail className="mt-0.5 size-4 shrink-0 text-[#005EB8]" />
                  <a href={`mailto:${SITE.email}`} className="font-medium text-[#005EB8] hover:underline">
                    {SITE.email}
                  </a>
                </div>
                <div className="flex items-start gap-3 text-sm text-[#475569]">
                  <Phone className="mt-0.5 size-4 shrink-0 text-[#005EB8]" />
                  <div className="space-y-1 font-mono text-xs text-[#0F172A]">
                    {SITE.phones.map((p) => (
                      <div key={p.display}>
                        <a href={p.href} className="hover:text-[#005EB8]">{p.display}</a>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <QuoteSummary />
          </div>

          <div id="rfq" className="lg:col-span-7">
            <RevealSection>
              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-10">
                <h2 className="mb-5 font-display text-2xl font-medium text-[#0F172A]">Technical Inquiry Form</h2>
                <RfqForm captchaScope="contact-rfq" source="contact-page" />
              </div>
            </RevealSection>
          </div>
        </div>
      </div>
    </div>
  )
}
