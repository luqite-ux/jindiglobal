import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Factory, FlaskConical, ShieldCheck, Wrench } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { CertificateCards } from '@/components/shared/certificate-cards'
import { RevealSection } from '@/components/shared/reveal-section'
import { galleryScenes } from '@/lib/data/content'
import { HERITAGE_STATS, IMG } from '@/lib/data/site'
import { buildBreadcrumbSchema, SITE_URL } from '@/lib/seo-schema'

export const metadata: Metadata = {
  title: 'About Us — 30 Years of Industry Experience',
  description:
    '30 years of experience in wastewater & sludge treatment equipment design, manufacturing and project delivery. Led the revision of industry standard JB/T 10502 & JB/T 8102.',
  alternates: { canonical: `${SITE_URL}/about` },
}

export default function AboutPage() {
  const facilityScenes = galleryScenes.filter((s) => s.category === 'facility')

  const capabilityPillars = [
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

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', url: `${SITE_URL}/` },
    { name: 'About Us', url: `${SITE_URL}/about` },
  ])

  return (
    <div className="bg-white py-14 lg:py-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 space-y-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6 space-y-5">
            <h1 className="font-display text-3xl font-medium tracking-tight text-[#0F172A] lg:text-5xl">
              30 Years of Industry Experience, 15 Years of Company Journey
            </h1>
            <p className="text-base leading-relaxed text-[#475569]">
              30 years of experience in wastewater &amp; sludge treatment equipment design, manufacturing and project delivery. Led the revision of industry standard{' '}
              <span className="font-mono font-medium text-[#0F172A]">JB/T 10502 &amp; JB/T 8102</span>. Technical team led by senior engineers. Rigorous quality control procedures. Mature supply chain system.
            </p>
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
              <div key={s.value} className="flex items-center rounded-xl border border-[#E2E8F0] bg-white p-5">
                <p className="font-display text-base font-semibold leading-snug text-[#005EB8]">{s.value}</p>
              </div>
            ))}
          </div>
        </RevealSection>

        <RevealSection>
          <section
            data-section-id="core-capabilities"
            className="space-y-10 border-t border-[#E2E8F0] pt-14"
          >
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6 space-y-4">
                <p className="font-mono text-xs font-medium uppercase tracking-widest text-[#005EB8]">
                  Why Wuxi Jindi
                </p>
                <h2 className="font-display text-3xl font-medium tracking-tight text-[#0F172A] lg:text-4xl">
                  Principals behind JB/T 10502 &amp; JB/T 8102 national belt filter press standards
                </h2>
                <p className="text-[15px] lg:text-[16px] leading-relaxed text-[#475569]">
                  Our engineering principals began specializing in sewage and sludge treatment equipment in the 1990s and presided over industry standards JB/T 10502 and JB/T 8102. Every machine is fabricated and factory-tested in our own Wuxi plant.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <Button asChild variant="outline" className="border-[#E2E8F0] bg-white">
                    <Link href="#facility">
                      About Our Factory
                      <ArrowRight className="size-4" />
                    </Link>
                  </Button>
                  <Button asChild variant="outline" className="border-[#E2E8F0] bg-white">
                    <Link href="#iso-certifications">
                      <ShieldCheck className="size-4 text-[#005EB8]" />
                      Quality &amp; Certifications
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

            <div className="grid gap-5 md:grid-cols-3">
              {capabilityPillars.map((p) => {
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
          </section>
        </RevealSection>

        <RevealSection>
          <section id="facility" className="space-y-8 border-t border-[#E2E8F0] pt-14">
            <h2 className="font-display text-2xl font-medium text-[#0F172A] lg:text-3xl">
              Wuxi In-house Manufacturing Facility
            </h2>

            <div className="grid gap-6 md:grid-cols-3">
              {facilityScenes.map((scene, idx) => (
                <RevealSection key={scene.id} delayMs={(idx % 3) * 55} className="h-full">
                  <figure className="h-full overflow-hidden rounded-xl border border-[#E2E8F0] bg-white">
                    <img
                      src={scene.src}
                      alt={scene.title}
                      width={800}
                      height={600}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover"
                    />
                    <figcaption className="p-5">
                      <p className="font-display text-base font-medium text-[#0F172A]">{scene.title}</p>
                    </figcaption>
                  </figure>
                </RevealSection>
              ))}
            </div>
          </section>
        </RevealSection>

        <RevealSection>
          <section id="iso-certifications" className="space-y-8 border-t border-[#E2E8F0] pt-14">
            <h2 className="font-display text-2xl font-medium text-[#0F172A] lg:text-3xl">
              ISO Management System Certification
            </h2>
            <CertificateCards group="iso" hideStandard />
          </section>
        </RevealSection>

        <RevealSection>
          <section id="cnas-report" className="space-y-8 border-t border-[#E2E8F0] pt-14">
            <h2 className="font-display text-2xl font-medium text-[#0F172A] lg:text-3xl">
              Test Report from a CNAS-accredited Laboratory
            </h2>
            <CertificateCards group="cnas" hideStandard />
          </section>
        </RevealSection>
      </div>
    </div>
  )
}
