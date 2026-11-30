'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, ChevronLeft, ChevronRight, MessageSquareQuote } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { IMG } from '@/lib/data/site'
import { siteTypographyStyle } from '@/lib/site-content/typography'
import { JindiHeroFlowCanvas } from '@/components/three/hero-flow-canvas'

interface Slide {
  eyebrow: string
  headline: string
  subcopy: string
  image: string
  imagePosition: 'right' | 'left'
  ctaLabel: string
  ctaHref: string
  metric: { label: string; value: string }
}

const SLIDES: Slide[] = [
  {
    eyebrow: 'Three Decades · Wuxi, China',
    headline: 'Municipal & Industrial Sludge Dewatering Equipment',
    subcopy:
      'Presided over national belt filter press standards JB/T 10502 and JB/T 8102. Integrated fine screens, clarifiers, thickener-dewatering systems and closed-loop low-temperature dryers built in-house.',
    image: IMG.banner1,
    imagePosition: 'right',
    ctaLabel: 'Browse 19 Equipment Series',
    ctaHref: '/products',
    metric: { label: 'CNAS L1598 Report', value: '2026FL017 · DNY2000C' },
  },
  {
    eyebrow: 'Integrated Thickening & Pressing',
    headline: 'High-Dryness Filter Cake Down to <70% Moisture',
    subcopy:
      'DNYA, DNYGA and DYG high-pressure systems take 0.5–3.5% feed sludge through multi-stage shear pressing, paired with closed-loop BD heat-pump drying down to 10–30%.',
    image: IMG.banner2,
    imagePosition: 'left',
    ctaLabel: 'Inspect Standards & CNAS',
    ctaHref: '/quality',
    metric: { label: 'Low-Temp Drying Savings', value: '>40% Energy Reduction' },
  },
  {
    eyebrow: 'Custom Stainless Steel Fabrication',
    headline: '2,000 m² Wuxi Workshop · 20 Sets Monthly Capacity',
    subcopy:
      'Buildings No. 2 and No. 6 housing CNC laser cutting, bending, plate rolling and multi-process TIG/MIG welding, delivering exported lines on predictable 30–60 day schedules.',
    image: IMG.banner3,
    imagePosition: 'right',
    ctaLabel: 'Tour Our Facility',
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
      aria-label="Featured equipment showcase"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative overflow-hidden border-b border-[#E2E8F0] bg-white pt-6 pb-10 lg:pt-14 lg:pb-20"
    >
      <JindiHeroFlowCanvas paused={paused} zone={slide.imagePosition === 'right' ? 'left' : 'right'} />

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div
          className={`grid items-center gap-6 lg:grid-cols-12 lg:gap-12 ${
            slide.imagePosition === 'left' ? 'lg:[&>*:first-child]:order-2' : ''
          }`}
        >
          <div className="rounded-xl bg-white/95 p-3 sm:p-4 lg:col-span-6 lg:bg-transparent lg:p-0">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#BAE6FD] bg-white px-3.5 py-1">
              <span className="size-1.5 rounded-full bg-[#005EB8]" />
              <span
                data-hq-field="hero.eyebrow"
                style={eyebrowStyle}
                className="hq-typography font-mono text-[13px] lg:text-[14px] font-medium tracking-wide text-[#005EB8]"
              >
                {slide.eyebrow}
              </span>
            </div>

            <h1
              data-hq-field="hero.title"
              style={titleStyle}
              className="hq-typography mt-2.5 lg:mt-5 font-display text-[34px] lg:text-[52px] font-medium leading-[1.08] tracking-[-0.025em] text-[#0F172A]"
            >
              {slide.headline}
            </h1>

            <p
              data-hq-field="hero.subtitle"
              style={subtitleStyle}
              className="hq-typography mt-2.5 lg:mt-5 max-w-xl text-[16px] lg:text-[18px] font-normal leading-relaxed text-[#475569]"
            >
              {slide.subcopy}
            </p>

            <div className="mt-4 lg:mt-8 flex flex-wrap items-center gap-2.5 lg:gap-3">
              <Button asChild size="lg" className="h-10 lg:h-11 rounded-full bg-[#005EB8] px-5 lg:px-6 text-white hover:bg-[#004a91]">
                <Link href={slide.ctaHref}>
                  {slide.ctaLabel}
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="h-10 lg:h-11 rounded-full border-[#CBD5E1] bg-white px-5 lg:px-6 text-[#0F172A] hover:border-[#005EB8] hover:text-[#005EB8]">
                <Link href="/contact#rfq">
                  <MessageSquareQuote className="size-4 text-[#005EB8]" />
                  Request Quote
                </Link>
              </Button>
            </div>

            <div className="mt-4 lg:mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-[#E2E8F0] pt-3 lg:pt-5">
              <div className="flex items-center gap-2">
                {resolvedSlides.map((s, i) => (
                  <button
                    key={s.headline}
                    type="button"
                    onClick={() => setIndex(i)}
                    aria-label={`View banner slide ${i + 1}`}
                    aria-pressed={i === index}
                    className={`h-2 rounded-full transition-all ${
                      i === index ? 'w-8 bg-[#005EB8]' : 'w-2 bg-[#CBD5E1] hover:bg-[#94A3B8]'
                    }`}
                  />
                ))}
                <button
                  type="button"
                  onClick={() => setIndex((i) => (i - 1 + resolvedSlides.length) % resolvedSlides.length)}
                  aria-label="Previous slide"
                  className="ml-2 grid size-8 place-items-center rounded-full border border-[#E2E8F0] bg-white text-[#475569] hover:border-[#005EB8] hover:text-[#0F172A]"
                >
                  <ChevronLeft className="size-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIndex((i) => (i + 1) % resolvedSlides.length)}
                  aria-label="Next slide"
                  className="grid size-8 place-items-center rounded-full border border-[#E2E8F0] bg-white text-[#475569] hover:border-[#005EB8] hover:text-[#0F172A]"
                >
                  <ChevronRight className="size-4" />
                </button>
              </div>

              <div className="text-right">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#64748B]">{slide.metric.label}</p>
                <p className="font-mono text-sm font-medium text-[#0F172A]">{slide.metric.value}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#E2E8F0] bg-white shadow-sm">
              {resolvedSlides.map((s, i) => (
                <div
                  key={s.image}
                  className={`absolute inset-0 transition-opacity duration-700 ${
                    i === index ? 'opacity-100' : 'pointer-events-none opacity-0'
                  }`}
                >
                  <img
                    src={s.image}
                    alt={s.headline}
                    width={1920}
                    height={1200}
                    loading={i === 0 ? 'eager' : 'lazy'}
                    fetchPriority={i === 0 ? 'high' : undefined}
                    className="h-full w-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
