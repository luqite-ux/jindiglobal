'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { RevealSection } from '@/components/shared/reveal-section'
import { formatCapacity, type Category, type Product } from '@/lib/catalog-adapter'

export function FeaturedShowcase({
  categories,
  products,
}: {
  categories: Category[]
  products: Product[]
}) {
  const featured = products.slice(0, 6)
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused || featured.length <= 1) return
    const t = setInterval(() => setActive((i) => (i + 1) % featured.length), 5000)
    return () => clearInterval(t)
  }, [paused, featured.length])

  const current = featured[active]
  if (!current) return null
  const cat = categories.find((c) => c.slug === current.categorySlug)
  const specRows = Object.entries(current.specs).slice(0, 4)

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="grid gap-6 lg:grid-cols-12"
    >
      <div className="flex flex-col justify-between gap-2 lg:col-span-5">
        {featured.map((p, idx) => {
          const isActive = idx === active
          return (
            <RevealSection key={p.slug} delayMs={(idx % 3) * 45}>
              <button
                type="button"
                onClick={() => setActive(idx)}
                className={`group w-full rounded-xl border p-4 text-left transition-colors ${
                  isActive
                    ? 'border-[#005EB8] bg-white shadow-xs'
                    : 'border-[#E2E8F0] bg-white hover:border-[#005EB8]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-[#005EB8]">{p.code}</span>
                  <span className="font-mono text-xs text-[#64748B]">{formatCapacity(p)}</span>
                </div>
                <p className="mt-1 font-display text-base font-medium text-[#0F172A]">
                  {p.name}
                </p>
              </button>
            </RevealSection>
          )
        })}
      </div>

      <div className="flex flex-col overflow-hidden rounded-xl border border-[#E2E8F0] bg-white lg:col-span-7">
        <Link href={`/products/${current.slug}`} className="relative block aspect-[16/10] w-full overflow-hidden bg-white">
          {current.images[0] ? (
            <img
              src={current.images[0]}
              alt={current.name}
              width={960}
              height={600}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
            />
          ) : null}
          <span className="absolute top-3 left-3 rounded-md bg-white/95 px-2.5 py-1 font-mono text-xs font-semibold text-[#005EB8]">
            {current.code} · {cat?.name ?? current.category}
          </span>
        </Link>

        <div className="flex flex-1 flex-col p-6">
          <h3 className="font-display text-2xl font-medium tracking-tight text-[#0F172A]">
            {current.name}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">{current.summary}</p>

          <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-[#E2E8F0] pt-4 text-xs sm:grid-cols-4">
            {specRows.map(([label, val]) => (
              <div key={label}>
                <dt className="font-mono text-[#64748B]">{label}</dt>
                <dd className="mt-0.5 font-medium text-[#0F172A]">{val}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-auto flex items-center justify-between pt-5">
            <Link
              href={`/products/${current.slug}`}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#005EB8] hover:underline"
            >
              Inspect Full Specifications
              <ArrowRight className="size-4" />
            </Link>
            <Link href="/contact#rfq" className="text-xs font-medium text-[#475569] hover:text-[#0F172A]">
              Request CAD Drawing →
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
