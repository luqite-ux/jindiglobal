'use client'

import { useMemo, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { Filter, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ProductCard } from '@/components/shared/product-card'
import { RevealSection } from '@/components/shared/reveal-section'
import { BELT_WIDTH_OPTIONS, type Category, type ProcessStage, type Product } from '@/lib/catalog-adapter'

const STAGES: ProcessStage[] = [
  'Screening',
  'Clarification',
  'Thickening',
  'Dewatering',
  'Integrated Thickening & Dewatering',
  'Thermal Drying',
  'Conditioning',
]

export function ProductBrowser({
  initialCategories,
  initialProducts,
}: {
  initialCategories: Category[]
  initialProducts: Product[]
}) {
  const searchParams = useSearchParams()
  const initialCat = searchParams.get('category') ?? 'all'
  const initialQ = searchParams.get('q') ?? ''

  const [categorySlug, setCategorySlug] = useState<string>(initialCat)
  const [stage, setStage] = useState<ProcessStage | 'all'>('all')
  const [beltWidth, setBeltWidth] = useState<number | 'all'>('all')
  const [minFlow, setMinFlow] = useState<number>(0)
  const [query, setQuery] = useState<string>(initialQ)
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)

  const catMap = useMemo(() => new Map(initialCategories.map((c) => [c.slug, c])), [initialCategories])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return initialProducts.filter((p) => {
      if (categorySlug !== 'all' && p.categorySlug !== categorySlug) return false
      if (stage !== 'all' && p.stage !== stage) return false
      if (beltWidth !== 'all' && !p.beltWidthMm.includes(beltWidth)) return false
      if (minFlow > 0) {
        const cap = p.flow.max ?? p.flow.min ?? 0
        if (cap < minFlow) return false
      }
      if (q) {
        const hay = `${p.code} ${p.name} ${p.tagline} ${p.stage} ${p.category}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })
  }, [initialProducts, categorySlug, stage, beltWidth, minFlow, query])

  const resetAll = () => {
    setCategorySlug('all')
    setStage('all')
    setBeltWidth('all')
    setMinFlow(0)
    setQuery('')
  }

  const filterBody = (
    <div className="flex flex-col gap-6">
      <div>
        <label htmlFor="product-search" className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
          Keyword Search
        </label>
        <input
          id="product-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Model code, e.g. DNYA, RDS, BD"
          className="mt-2 h-9 w-full rounded-lg border border-[#E2E8F0] bg-white px-3 text-sm text-[#0F172A] outline-none focus:border-[#005EB8]"
        />
      </div>

      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">Category ({initialCategories.length})</p>
        <ul className="mt-2 flex flex-col gap-1">
          <li>
            <button
              type="button"
              onClick={() => setCategorySlug('all')}
              className={`w-full rounded-md px-2.5 py-1.5 text-left text-sm transition-colors ${
                categorySlug === 'all'
                  ? 'border border-[#005EB8] bg-white font-medium text-[#005EB8]'
                  : 'text-[#475569] hover:bg-white hover:text-[#0F172A]'
              }`}
            >
              All Equipment ({initialProducts.length})
            </button>
          </li>
          {initialCategories.map((c) => {
            const count = initialProducts.filter((p) => p.categorySlug === c.slug).length
            return (
              <li key={c.slug}>
                <button
                  type="button"
                  onClick={() => setCategorySlug(c.slug)}
                  className={`flex w-full items-start justify-between gap-2 rounded-md px-2.5 py-1.5 text-left text-sm transition-colors ${
                    categorySlug === c.slug
                      ? 'border border-[#005EB8] bg-white font-medium text-[#005EB8]'
                      : 'text-[#475569] hover:bg-white hover:text-[#0F172A]'
                  }`}
                >
                  <span className="leading-snug">{c.name}</span>
                  <span className="shrink-0 pt-0.5 font-mono text-xs">{count}</span>
                </button>
              </li>
            )
          })}
        </ul>
      </div>

      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">Process Stage</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setStage('all')}
            className={`rounded-md border px-2.5 py-1 text-xs transition-colors ${
              stage === 'all'
                ? 'border-[#005EB8] bg-[#005EB8] text-white'
                : 'border-[#E2E8F0] bg-white text-[#475569] hover:border-[#005EB8]'
            }`}
          >
            All
          </button>
          {STAGES.map((s) => (
            <button
              type="button"
              key={s}
              onClick={() => setStage(s)}
              className={`rounded-md border px-2.5 py-1 text-xs transition-colors ${
                stage === s
                  ? 'border-[#005EB8] bg-[#005EB8] text-white'
                  : 'border-[#E2E8F0] bg-white text-[#475569] hover:border-[#005EB8]'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">Belt Width (mm)</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setBeltWidth('all')}
            className={`rounded-md border px-2.5 py-1 font-mono text-xs transition-colors ${
              beltWidth === 'all'
                ? 'border-[#005EB8] bg-[#005EB8] text-white'
                : 'border-[#E2E8F0] bg-white text-[#475569] hover:border-[#005EB8]'
            }`}
          >
            Any
          </button>
          {BELT_WIDTH_OPTIONS.map((w) => (
            <button
              type="button"
              key={w}
              onClick={() => setBeltWidth(w)}
              className={`rounded-md border px-2.5 py-1 font-mono text-xs transition-colors ${
                beltWidth === w
                  ? 'border-[#005EB8] bg-[#005EB8] text-white'
                  : 'border-[#E2E8F0] bg-white text-[#475569] hover:border-[#005EB8]'
              }`}
            >
              {w}
            </button>
          ))}
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#64748B]">
          <span>Min Capacity Target</span>
          <span className="font-mono text-[#005EB8]">{minFlow === 0 ? 'Any' : `${minFlow}+`}</span>
        </div>
        <input
          type="range"
          min={0}
          max={120}
          step={10}
          value={minFlow}
          onChange={(e) => setMinFlow(Number(e.target.value))}
          aria-label="Minimum capacity target"
          className="mt-2 w-full accent-[#005EB8]"
        />
      </div>

      <Button variant="outline" size="sm" onClick={resetAll} className="border-[#E2E8F0] bg-white">
        Reset filters
      </Button>
    </div>
  )

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="flex items-center justify-between lg:hidden">
        <p className="font-mono text-xs text-[#475569]">
          Showing <span className="font-semibold text-[#0F172A]">{filtered.length}</span> of {initialProducts.length} models
        </p>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setMobileFiltersOpen((v) => !v)}
          className="border-[#E2E8F0] bg-white"
        >
          {mobileFiltersOpen ? <X className="size-4" /> : <Filter className="size-4" />}
          {mobileFiltersOpen ? 'Close filters' : 'Filters'}
        </Button>
      </div>

      {mobileFiltersOpen && (
        <div className="rounded-xl border border-[#E2E8F0] bg-white p-5 lg:hidden">{filterBody}</div>
      )}

      <aside className="hidden lg:col-span-3 lg:block">
        <div className="sticky top-24 rounded-xl border border-[#E2E8F0] bg-white p-5">
          {filterBody}
        </div>
      </aside>

      <div className="lg:col-span-9">
        <div className="mb-6 hidden items-center justify-between border-b border-[#E2E8F0] pb-3 lg:flex">
          <p className="font-mono text-xs text-[#475569]">
            Showing <span className="font-semibold text-[#0F172A]">{filtered.length}</span> of {initialProducts.length} models
          </p>
          {categorySlug !== 'all' && (
            <button
              type="button"
              onClick={() => setCategorySlug('all')}
              className="text-xs font-medium text-[#005EB8] hover:underline"
            >
              Show all categories
            </button>
          )}
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-xl border border-dashed border-[#E2E8F0] bg-white p-12 text-center">
            <p className="font-display text-lg text-[#0F172A]">No equipment matches those filters.</p>
            <p className="mt-1 text-sm text-[#475569]">Reset filters or request custom sizing directly for your sludge characteristics.</p>
            <Button onClick={resetAll} className="mt-5 bg-[#005EB8] text-white hover:bg-[#004a91]">
              Reset all filters
            </Button>
          </div>
        ) : (
          <ul className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {filtered.map((product, idx) => (
              <li key={product.slug} className="h-full">
                <RevealSection delayMs={(idx % 3) * 55} className="h-full">
                  <ProductCard product={product} category={catMap.get(product.categorySlug)} priority={idx === 0} />
                </RevealSection>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
