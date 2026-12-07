'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, ChevronLeft, ChevronRight, FileText, MessageSquareQuote } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { IMG } from '@/lib/data/site'
import { siteTypographyStyle } from '@/lib/site-content/typography'

interface Slide {
  eyebrow: string
  headline: string
  subcopy: string
  image: string
  ctaLabel: string
  ctaHref: string
  metric: { label: string; value: string }
}

const SLIDES: Slide[] = [
  {
    eyebrow: '30+ Years · Wastewater & Sludge Treatment',
    headline: 'Professional Manufacturing of Sewage & Sludge Equipment',
    subcopy:
      'From fine screening and clarification to sludge thickening, belt filter pressing, low-temperature drying, and chemical dosing — engineered and built in our own Wuxi plant.',
    image: IMG.banner1,
    ctaLabel: 'Explore 6 Equipment Lines',
    ctaHref: '#equipment-categories',
    metric: { label: 'Industry Standards', value: 'JB/T 10502 & JB/T 8102' },
  },
  {
    eyebrow: 'Proven Field Performance',
    headline: 'Reliable Clarification, Thickening & Dewatering Systems',
    subcopy:
      'DYA, DYB, DYG and DNY integrated belt filter presses, clarifier scrapers, and rotary drum screens built for continuous municipal and industrial operation.',
    image: IMG.banner2,
    ctaLabel: 'View Quality & CNAS Testing',
    ctaHref: '/quality',
    metric: { label: 'CNAS L1598 Report', value: '2026FL017 · DNY2000C' },
  },
  {
    eyebrow: 'In-House Manufacturing & R&D',
    headline: 'Direct Factory Fabrication & Pre-Shipment Verification',
    subcopy:
      'ISO 9001, 14001 & 45001 certified production with full mechanical, hydraulic, and electrical testing before delivery to global wastewater projects.',
    image: IMG.banner3,
    ctaLabel: 'About Our Factory',
    ctaHref: '/about',
    metric: { label: 'Design Service Life', value: '15 Years · MOQ 1 Unit' },
  },
]

function strVal(values: Record<string, unknown> | undefined, key: string, fallback: string): string {
  const raw = values?.[key]
  if (typeof raw === 'string' && raw.trim()) return raw.trim()
  if (raw && typeof raw === 'object' && !Array.isArray(raw)) {
    const en = (raw as Record<string, unknown>).en
    if (typeof en === 'string' && en.trim()) return en.trim()
  }
  return fallback
}

export function HeroCarousel({
  values,
  styles,
}: {
  values?: Record<string, unknown>
  styles?: Record<string, unknown>
}) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return
    const t = setInterval(() => setIndex((i) => (i + 1) % SLIDES.length), 6500)
    return () => clearInterval(t)
  }, [paused])

  const resolvedSlides = SLIDES.map((s, idx) =>
    idx === 0
      ? {
          ...s,
          eyebrow: strVal(values, 'eyebrow', s.eyebrow),
          headline: strVal(values, 'title', s.headline),
          subcopy: strVal(values, 'subtitle', s.subcopy),
          ctaLabel: strVal(values, 'primary_label', s.ctaLabel),
        }
      : s,
  )

  const slide = resolvedSlides[index]
  const eyebrowStyle = siteTypographyStyle(styles, 'eyebrow')
  const titleStyle = siteTypographyStyle(styles, 'title')
  const subtitleStyle = siteTypographyStyle(styles, 'subtitle')

  return (
    <section
      data-section-id="hero-carousel"
      aria-label="Real-world wastewater and sludge treatment showcase"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative border-b border-[#E2E8F0] bg-white py-4 lg:py-6"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="relative overflow-hidden rounded-2xl border border-[#CBD5E1] bg-[#0F172A] shadow-sm">
          {/* Desktop full-bleed real industrial photography */}
          <div className="pointer-events-none absolute inset-0 hidden lg:block">
            {resolvedSlides.map((s, i) => (
              <div
                key={s.image}
                className={`absolute inset-0 transition-opacity duration-700 ${
                  i === index ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <img
                  src={s.image}
                  alt={s.headline}
                  width={1800}
                  height={1200}
                  loading="eager"
                  fetchPriority={i === 0 ? 'high' : undefined}
                  className="h-full w-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-[linear-gradient(95deg,rgba(15,23,42,0.84)_0%,rgba(15,23,42,0.68)_42%,rgba(15,23,42,0.22)_78%,rgba(15,23,42,0.08)_100%)]" />
              </div>
            ))}
          </div>

          {/* Mobile clean 16:10 real industrial photo */}
          <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/10 bg-[#0F172A] lg:hidden">
            {resolvedSlides.map((s, i) => (
              <div
                key={`mobile-${s.image}`}
                className={`absolute inset-0 transition-opacity duration-700 ${
                  i === index ? 'opacity-100' : 'pointer-events-none opacity-0'
                }`}
              >
                <img
                  src={s.image}
                  alt={s.headline}
                  width={1200}
                  height={750}
                  loading="eager"
                  fetchPriority={i === 0 ? 'high' : undefined}
                  className="h-full w-full object-cover object-center"
                />
              </div>
            ))}
          </div>

          {/* Copy & Controls Panel */}
          <div className="relative z-20 flex min-h-0 items-center lg:min-h-[540px]">
            <div className="w-full p-5 sm:p-7 lg:w-[60%] lg:px-12 lg:py-14">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1 backdrop-blur-sm">
                <span className="size-1.5 rounded-full bg-[#38BDF8]" />
                <span
                  data-hq-field="hero.eyebrow"
                  style={eyebrowStyle}
                  className="hq-typography font-mono text-[12px] lg:text-[13px] font-medium tracking-wide text-white"
                >
                  {slide.eyebrow}
                </span>
              </div>

              <h1
                data-hq-field="hero.title"
                style={titleStyle}
                className="hq-typography mt-3.5 lg:mt-5 font-display text-[26px] sm:text-[34px] lg:text-[46px] font-medium leading-[1.12] tracking-[-0.02em] text-white"
              >
                {slide.headline}
              </h1>

              <p
                data-hq-field="hero.subtitle"
                style={subtitleStyle}
                className="hq-typography mt-3 lg:mt-5 max-w-xl text-[15px] lg:text-[17px] font-normal leading-relaxed text-slate-200"
              >
                {slide.subcopy}
              </p>

              <div className="mt-5 lg:mt-8 flex flex-wrap items-center gap-2.5 lg:gap-3">
                <Button
                  asChild
                  size="lg"
                  className="h-10 lg:h-11 rounded-full bg-[#005EB8] px-5 lg:px-6 text-white hover:bg-[#0284C7]"
                >
                  <Link href={slide.ctaHref}>
                    {slide.ctaLabel}
                    <ArrowRight className="size-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="h-10 lg:h-11 rounded-full border-white/30 bg-white/10 px-5 lg:px-6 text-white backdrop-blur-sm hover:border-white hover:bg-white hover:text-[#0F172A]"
                >
                  <Link href="#catalogue">
                    <FileText className="size-4" />
                    Product Brochure (PDF)
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="h-10 lg:h-11 rounded-full border-white/25 bg-slate-900/40 px-4 lg:px-5 text-white backdrop-blur-sm hover:border-white hover:bg-white hover:text-[#0F172A]"
                >
                  <Link href="/contact#rfq">
                    <MessageSquareQuote className="size-4" />
                    Request Quote
                  </Link>
                </Button>
              </div>

              <div className="mt-6 lg:mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-4 lg:pt-5">
                <div className="flex items-center gap-2">
                  {resolvedSlides.map((s, i) => (
                    <button
                      key={s.headline}
                      type="button"
                      onClick={() => setIndex(i)}
                      aria-label={`View slide ${i + 1}`}
                      aria-pressed={i === index}
                      className={`h-2 rounded-full transition-all ${
                        i === index ? 'w-8 bg-[#38BDF8]' : 'w-2 bg-white/40 hover:bg-white/70'
                      }`}
                    />
                  ))}
                  <button
                    type="button"
                    onClick={() => setIndex((i) => (i - 1 + resolvedSlides.length) % resolvedSlides.length)}
                    aria-label="Previous slide"
                    className="ml-2 grid size-8 place-items-center rounded-full border border-white/25 bg-white/10 text-white hover:border-white hover:bg-white/20"
                  >
                    <ChevronLeft className="size-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setIndex((i) => (i + 1) % resolvedSlides.length)}
                    aria-label="Next slide"
                    className="grid size-8 place-items-center rounded-full border border-white/25 bg-white/10 text-white hover:border-white hover:bg-white/20"
                  >
                    <ChevronRight className="size-4" />
                  </button>
                </div>

                <div className="text-right">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-slate-300">{slide.metric.label}</p>
                  <p className="font-mono text-sm font-medium text-white">{slide.metric.value}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
