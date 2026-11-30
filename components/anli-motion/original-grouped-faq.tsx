'use client'

import { createElement, useEffect, useMemo, useRef } from 'react'
import type { faqGroups as defaultFaqGroups } from '@/lib/data/content'

export type FaqGroupInput = typeof defaultFaqGroups

export function OriginalGroupedFaqMotion({
  eyebrow = 'Procurement & Engineering FAQ',
  title = 'Answers before you request a quote',
  description = 'Sizing inputs, delivery terms, testing standards and export coordination.',
  note = 'One open question per topic. Keyboard Arrow, Home and End keys supported.',
  groups,
}: {
  eyebrow?: string
  title?: string
  description?: string
  note?: string
  groups: FaqGroupInput
}) {
  const hostRef = useRef<HTMLElement | null>(null)

  const config = useMemo(
    () =>
      JSON.stringify({
        eyebrow,
        title,
        description,
        note,
        groups: groups.map((g) => ({
          title: g.title,
          items: g.items.map((it) => ({
            question: it.q,
            answer: it.a,
          })),
        })),
      }),
    [eyebrow, title, description, note, groups],
  )

  useEffect(() => {
    let mounted = true
    import('./original-grouped-faq/component.js').then(() => {
      if (!mounted || !hostRef.current) return
      hostRef.current.setAttribute('config', config)
    })
    return () => {
      mounted = false
    }
  }, [config])

  useEffect(() => {
    if (hostRef.current && customElements.get('original-grouped-faq')) {
      hostRef.current.setAttribute('config', config)
    }
  }, [config])

  return createElement(
    'original-grouped-faq',
    {
      ref: hostRef,
      config,
      className: 'block w-full',
      style: { ['--faq-accent' as string]: '#005EB8' },
    },
    <section data-faq-fallback aria-labelledby="faq-fallback-heading" className="bg-white">
      <div className="grid gap-10 lg:grid-cols-[0.62fr_1.38fr]">
        <div>
          <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#005EB8]">{eyebrow}</p>
          <h2 id="faq-fallback-heading" className="mt-2 font-display text-3xl font-bold leading-tight text-[#0F172A] md:text-4xl">
            {title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#475569]">{description}</p>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-1">
          {groups.map((g) => (
            <div key={g.title}>
              <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-[#005EB8]">{g.title}</h3>
              <div className="mt-3 border-t border-[#E2E8F0]">
                {g.items.map((it) => (
                  <details key={it.q} className="group border-b border-[#E2E8F0] py-4">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-[#0F172A]">
                      {it.q}
                      <span aria-hidden className="text-xl leading-none text-[#005EB8]">
                        +
                      </span>
                    </summary>
                    <p className="mt-3 text-sm leading-relaxed text-[#475569]">{it.a}</p>
                  </details>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>,
  )
}
