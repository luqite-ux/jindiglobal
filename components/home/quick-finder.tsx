'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { formatCapacity, type Category, type ProcessStage, type Product } from '@/lib/catalog-adapter'

const QUICK_STAGES: { id: string; label: string; stages: ProcessStage[] }[] = [
  { id: 'all', label: 'All stages', stages: [] },
  { id: 'screen', label: 'Screening', stages: ['Screening'] },
  { id: 'clarify', label: 'Clarification', stages: ['Clarification'] },
  { id: 'thicken', label: 'Thickening', stages: ['Thickening', 'Integrated Thickening & Dewatering'] },
  { id: 'dewater', label: 'Dewatering', stages: ['Dewatering', 'Integrated Thickening & Dewatering'] },
  { id: 'dry', label: 'Drying', stages: ['Thermal Drying'] },
  { id: 'dose', label: 'Dosing', stages: ['Conditioning'] },
]

export function QuickFinder({
  categories,
  products,
}: {
  categories: Category[]
  products: Product[]
}) {
  const [stageId, setStageId] = useState<string>('all')
  const [capacity, setCapacity] = useState<number>(30)

  const catMap = useMemo(() => new Map(categories.map((c) => [c.slug, c])), [categories])

  const matches = useMemo(() => {
    const active = QUICK_STAGES.find((s) => s.id === stageId)
    return products
      .filter((p) => {
        if (active && active.stages.length > 0 && !active.stages.includes(p.stage)) return false
        if (capacity <= 0) return true
        const max = p.flow.max ?? p.flow.min ?? 999
        return max >= capacity * 0.4
      })
      .slice(0, 4)
  }, [products, stageId, capacity])

  return (
    <div className="rounded-xl border border-[#E2E8F0] bg-white p-6 lg:p-8">
      <div className="flex flex-col justify-between gap-4 border-b border-[#E2E8F0] pb-6 lg:flex-row lg:items-end">
        <div>
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-[#005EB8]">
            Quick Selection Finder
          </p>
          <h2 className="mt-1 font-display text-2xl font-medium tracking-tight text-[#0F172A] lg:text-3xl">
            Filter by treatment stage and flowrate
          </h2>
        </div>

        <div className="flex items-center gap-4">
          <div className="w-48">
            <div className="flex items-center justify-between text-xs text-[#475569]">
              <span>Min capacity</span>
              <span className="font-mono font-medium text-[#005EB8]">{capacity} m³/h+</span>
            </div>
            <input
              type="range"
              min={5}
              max={150}
              step={5}
              value={capacity}
              onChange={(e) => setCapacity(Number(e.target.value))}
              aria-label="Minimum capacity filter"
              className="mt-1.5 w-full accent-[#005EB8]"
            />
          </div>
          <Button asChild variant="outline" size="sm" className="border-[#E2E8F0] bg-white">
            <Link href="/products">All {products.length} units</Link>
          </Button>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {QUICK_STAGES.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setStageId(s.id)}
            className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${
              stageId === s.id
                ? 'border-[#005EB8] bg-[#005EB8] text-white'
                : 'border-[#E2E8F0] bg-white text-[#475569] hover:border-[#005EB8] hover:text-[#0F172A]'
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {matches.map((p) => {
          const cat = catMap.get(p.categorySlug)
          return (
            <Link
              key={p.slug}
              href={`/products/${p.slug}`}
              className="group flex flex-col justify-between rounded-lg border border-[#E2E8F0] bg-white p-4 transition-colors hover:border-[#005EB8]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-[#005EB8]">{p.code}</span>
                  <span className="text-xs text-[#64748B]">{p.power}</span>
                </div>
                <h3 className="mt-1.5 font-display text-base font-medium text-[#0F172A] group-hover:text-[#005EB8]">
                  {p.name}
                </h3>
                <p className="mt-1 text-xs text-[#64748B]">{cat?.name ?? p.category}</p>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-[#E2E8F0] pt-3 font-mono text-xs text-[#0F172A]">
                <span>{formatCapacity(p)}</span>
                <ArrowRight className="size-3.5 text-[#005EB8] transition-transform group-hover:translate-x-0.5" />
              </div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
