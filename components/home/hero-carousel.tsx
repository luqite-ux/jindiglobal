'use client'

import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { IMG } from '@/lib/data/site'

interface Slide {
  headline: string
  image: string
  tag: string
}

const SLIDES: Slide[] = [
  {
    headline: 'A Professional Manufacturer of Sludge and Wastewater Treatment Equipment',
    image: IMG.banner1,
    tag: 'Led the Revision of Industry Standard JB/T 10502 & JB/T 8102',
  },
  {
    headline: 'Focusing on Technological Advances in Sludge and Wastewater Treatment for 30 Years',
    image: IMG.banner2,
    tag: 'In-House Manufacturing and R&D',
  },
  {
    headline: 'Extensive Global Track Record of Reliable References',
    image: IMG.banner3,
    tag: '1000+ References',
  },
]

export function HeroCarousel(_props: {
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

  const slide = SLIDES[index]

  return (
    <section
      data-section-id="hero-carousel"
      aria-label="Wuxi Jindi wastewater and sludge treatment showcase"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative border-b border-[#E2E8F0] bg-white py-4 lg:py-6"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="relative overflow-hidden rounded-2xl border border-[#CBD5E1] bg-[#0F172A] shadow-sm">
          {/* Desktop full-bleed real industrial photography */}
          <div className="pointer-events-none absolute inset-0 hidden lg:block">
            {SLIDES.map((s, i) => (
              <div
                key={s.image}
                className={`absolute inset-0 transition-opacity duration-700 ${
                  i === index ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <img
                  src={s.image}
                  alt={s.headline}
                  width={1920}
                  height={1080}
                  loading="eager"
                  fetchPriority={i === 0 ? 'high' : undefined}
                  className="h-full w-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-[linear-gradient(95deg,rgba(15,23,42,0.82)_0%,rgba(15,23,42,0.62)_46%,rgba(15,23,42,0.22)_78%,rgba(15,23,42,0.12)_100%)]" />
              </div>
            ))}
          </div>

          {/* Mobile clean 16:10 real industrial photo */}
          <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/10 bg-[#0F172A] lg:hidden">
            {SLIDES.map((s, i) => (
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
          <div className="relative z-20 flex min-h-0 flex-col justify-between lg:min-h-[520px]">
            <div className="flex flex-1 items-center p-6 sm:p-8 lg:w-[66%] lg:px-12 lg:py-16">
              <h1 className="font-display text-[26px] sm:text-[34px] lg:text-[46px] font-medium leading-[1.15] tracking-[-0.02em] text-white">
                {slide.headline}
              </h1>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 bg-slate-950/35 px-6 py-4 backdrop-blur-xs sm:px-8 lg:px-12 lg:py-5">
              <div className="flex items-center gap-2">
                {SLIDES.map((s, i) => (
                  <button
                    key={s.headline}
                    type="button"
                    onClick={() => setIndex(i)}
                    aria-label={`View slide ${i + 1}`}
                    aria-pressed={i === index}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      i === index ? 'w-8 bg-[#38BDF8]' : 'w-2 bg-white/40 hover:bg-white/70'
                    }`}
                  />
                ))}
                <button
                  type="button"
                  onClick={() => setIndex((i) => (i - 1 + SLIDES.length) % SLIDES.length)}
                  aria-label="Previous slide"
                  className="ml-2 grid size-8 place-items-center rounded-full border border-white/25 bg-white/10 text-white hover:border-white hover:bg-white/20 cursor-pointer"
                >
                  <ChevronLeft className="size-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIndex((i) => (i + 1) % SLIDES.length)}
                  aria-label="Next slide"
                  className="grid size-8 place-items-center rounded-full border border-white/25 bg-white/10 text-white hover:border-white hover:bg-white/20 cursor-pointer"
                >
                  <ChevronRight className="size-4" />
                </button>
              </div>

              <p className="font-mono text-xs sm:text-sm font-medium text-white text-right">
                {slide.tag}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
