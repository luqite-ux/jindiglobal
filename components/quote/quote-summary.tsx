'use client'

import { X } from 'lucide-react'
import { useQuote } from './quote-provider'

export function QuoteSummary() {
  const { codes, remove, findByCode } = useQuote()
  return (
    <div className="rounded-xl border border-[#E2E8F0] bg-white p-5">
      <h2 className="text-base font-bold text-[#0F172A]">Quote List ({codes.length})</h2>
      {codes.length === 0 ? (
        <p className="mt-2 text-sm text-[#475569]">
          No models selected yet. Add equipment from the catalog, or describe your requirements in the form below.
        </p>
      ) : (
        <ul className="mt-3 divide-y divide-[#E2E8F0] border-t border-[#E2E8F0]">
          {codes.map((c) => (
            <li key={c} className="flex items-center justify-between gap-3 py-2.5 text-sm">
              <span>
                <span className="font-mono font-semibold text-[#005EB8]">{c}</span>{' '}
                <span className="text-[#475569]">{findByCode(c)?.name}</span>
              </span>
              <button onClick={() => remove(c)} aria-label={`Remove ${c}`} className="rounded p-1 hover:bg-[#E2E8F0]/60">
                <X className="size-4" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
