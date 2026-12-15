'use client'

import { useState } from 'react'
import { Award, ShieldCheck, ZoomIn } from 'lucide-react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { RevealSection } from '@/components/shared/reveal-section'
import { certificates, type Certificate } from '@/lib/data/content'

export function CertificateCards({
  showGallery = true,
  prioritizeFirst = false,
  group = 'all',
  hideStandard = false,
}: {
  showGallery?: boolean
  prioritizeFirst?: boolean
  group?: 'iso' | 'cnas' | 'all'
  hideStandard?: boolean
}) {
  const [active, setActive] = useState<{ cert: Certificate; imageSrc: string; label: string } | null>(null)
  const items = group === 'all' ? certificates : certificates.filter((c) => c.group === group)
  const gridCols = items.length === 1 ? 'grid-cols-1 max-w-4xl' : 'md:grid-cols-2'

  return (
    <>
      <div className={`grid gap-6 ${gridCols}`}>
        {items.map((cert, idx) => (
          <RevealSection key={cert.id} delayMs={(idx % 2) * 60} className="h-full">
            <article className="flex h-full flex-col rounded-xl border border-[#E2E8F0] bg-white p-6 transition-colors hover:border-[#005EB8]">
              <div className="flex items-start justify-between gap-4">
                <div>
                  {!hideStandard ? (
                    <p className="font-mono text-xs font-medium uppercase tracking-widest text-[#005EB8]">
                      {cert.standard}
                    </p>
                  ) : null}
                  <h3 className={`${hideStandard ? '' : 'mt-1.5'} font-display text-xl font-medium tracking-tight text-[#0F172A]`}>
                    {cert.title}
                  </h3>
                </div>
                <div className="grid size-10 shrink-0 place-items-center rounded-lg border border-[#BAE6FD] bg-white text-[#005EB8]">
                  {cert.id === 'cnas-2026fl017' ? (
                    <ShieldCheck className="size-5" />
                  ) : (
                    <Award className="size-5" />
                  )}
                </div>
              </div>

              {showGallery && (
                <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-start">
                  <div
                    className={
                      cert.secondaryImage
                        ? 'grid shrink-0 grid-cols-2 gap-3 sm:w-[272px]'
                        : 'w-[144px] shrink-0 sm:w-[152px]'
                    }
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setActive({ cert, imageSrc: cert.image, label: cert.title })
                      }
                      className="group relative block aspect-[3/4] w-full overflow-hidden rounded-lg border border-[#E2E8F0] bg-white p-1 text-left transition-colors hover:border-[#005EB8] cursor-pointer"
                    >
                      <img
                        src={cert.image}
                        alt={cert.title}
                        width={600}
                        height={840}
                        loading={prioritizeFirst && idx === 0 ? 'eager' : 'lazy'}
                        fetchPriority={prioritizeFirst && idx === 0 ? 'high' : undefined}
                        className="h-full w-full object-contain"
                      />
                      <span className="absolute right-1.5 bottom-1.5 inline-flex items-center gap-1 rounded-md border border-[#E2E8F0] bg-white/95 px-2 py-0.5 text-[10px] font-medium text-[#0F172A] shadow-xs transition-colors group-hover:border-[#005EB8] group-hover:text-[#005EB8]">
                        <ZoomIn className="size-3" />
                        {cert.secondaryImage ? 'Page 1' : 'Inspect'}
                      </span>
                    </button>

                    {cert.secondaryImage ? (
                      <button
                        type="button"
                        onClick={() =>
                          setActive({
                            cert,
                            imageSrc: cert.secondaryImage!,
                            label: `${cert.title} — ${cert.secondaryCaption || 'Page 2'}`,
                          })
                        }
                        className="group relative block aspect-[3/4] w-full overflow-hidden rounded-lg border border-[#E2E8F0] bg-white p-1 text-left transition-colors hover:border-[#005EB8] cursor-pointer"
                      >
                        <img
                          src={cert.secondaryImage}
                          alt={cert.secondaryCaption || `${cert.title} Page 2`}
                          width={600}
                          height={840}
                          loading="lazy"
                          className="h-full w-full object-contain"
                        />
                        <span className="absolute right-1.5 bottom-1.5 inline-flex items-center gap-1 rounded-md border border-[#E2E8F0] bg-white/95 px-2 py-0.5 text-[10px] font-medium text-[#0F172A] shadow-xs transition-colors group-hover:border-[#005EB8] group-hover:text-[#005EB8]">
                          <ZoomIn className="size-3" />
                          Page 2
                        </span>
                      </button>
                    ) : null}
                  </div>

                  <div className="min-w-0 flex-1 space-y-3">
                    <p className="text-sm leading-relaxed text-[#475569]">{cert.summary}</p>
                    <button
                      type="button"
                      onClick={() => setActive({ cert, imageSrc: cert.image, label: cert.title })}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#CBD5E1] bg-white px-3.5 py-1.5 text-xs font-medium text-[#0F172A] transition-colors hover:border-[#005EB8] hover:text-[#005EB8] cursor-pointer"
                    >
                      <ZoomIn className="size-3.5 text-[#005EB8]" />
                      View Full Certificate Scan
                    </button>
                  </div>
                </div>
              )}

              {!showGallery && (
                <p className="mt-4 text-sm leading-relaxed text-[#475569]">{cert.summary}</p>
              )}

              <dl className="mt-4 divide-y divide-[#E2E8F0] border-t border-[#E2E8F0] text-sm">
                {cert.rows.map((r) => (
                  <div key={r.label} className="grid grid-cols-12 gap-2 py-2.5">
                    <dt className="col-span-4 font-mono text-xs text-[#64748B]">{r.label}</dt>
                    <dd className="col-span-8 text-xs sm:text-sm font-medium text-[#0F172A] leading-snug">
                      {r.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </article>
          </RevealSection>
        ))}
      </div>

      <Dialog open={Boolean(active)} onOpenChange={(v) => !v && setActive(null)}>
        <DialogContent className="max-w-3xl bg-white">
          <DialogHeader>
            <DialogTitle className="font-display text-lg text-[#0F172A]">
              {active?.label}
            </DialogTitle>
          </DialogHeader>
          {active ? (
            <div className="relative h-[74vh] w-full overflow-hidden rounded-lg border border-[#E2E8F0] bg-white p-2 flex items-center justify-center">
              <img
                src={active.imageSrc}
                alt={active.label}
                className="max-h-full max-w-full object-contain"
              />
            </div>
          ) : null}
        </DialogContent>
      </Dialog>
    </>
  )
}
