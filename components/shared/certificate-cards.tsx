'use client'

import { useState } from 'react'
import { Award, ShieldCheck, ZoomIn } from 'lucide-react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { RevealSection } from '@/components/shared/reveal-section'
import { certificates, type Certificate } from '@/lib/data/content'

export function CertificateCards({
  showGallery = true,
  prioritizeFirst = false,
}: {
  showGallery?: boolean
  prioritizeFirst?: boolean
}) {
  const [active, setActive] = useState<{ cert: Certificate; imageSrc: string; label: string } | null>(null)

  return (
    <>
      <div className="grid gap-6 md:grid-cols-2">
        {certificates.map((cert, idx) => (
          <RevealSection key={cert.id} delayMs={(idx % 2) * 60} className="h-full">
            <article className="flex h-full flex-col rounded-xl border border-[#E2E8F0] bg-white p-6 transition-colors hover:border-[#005EB8]">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-xs font-medium uppercase tracking-widest text-[#005EB8]">
                    {cert.standard}
                  </p>
                  <h3 className="mt-1.5 font-display text-xl font-medium tracking-tight text-[#0F172A]">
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
                <div className={`mt-4 grid gap-3 ${cert.secondaryImage ? 'grid-cols-2' : 'grid-cols-1'}`}>
                  <button
                    type="button"
                    onClick={() =>
                      setActive({ cert, imageSrc: cert.image, label: cert.title })
                    }
                    className="group relative flex h-44 w-full items-center justify-center overflow-hidden rounded-lg border border-[#E2E8F0] bg-white p-2 text-left transition-colors hover:border-[#005EB8]"
                  >
                    <img
                      src={cert.image}
                      alt={cert.title}
                      width={600}
                      height={800}
                      loading={prioritizeFirst && idx === 0 ? 'eager' : 'lazy'}
                      fetchPriority={prioritizeFirst && idx === 0 ? 'high' : undefined}
                      className="h-full w-full object-contain"
                    />
                    <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-md border border-[#E2E8F0] bg-white px-2.5 py-1 text-[11px] font-medium text-[#0F172A] shadow-sm transition-colors group-hover:border-[#005EB8] group-hover:text-[#005EB8]">
                      <ZoomIn className="size-3.5" />
                      {cert.secondaryImage ? 'Page 1 Cover' : 'Inspect Scan'}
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
                      className="group relative flex h-44 w-full items-center justify-center overflow-hidden rounded-lg border border-[#E2E8F0] bg-white p-2 text-left transition-colors hover:border-[#005EB8]"
                    >
                      <img
                        src={cert.secondaryImage}
                        alt={cert.secondaryCaption || `${cert.title} Page 2`}
                        width={600}
                        height={800}
                        loading="lazy"
                        className="h-full w-full object-contain"
                      />
                      <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-md border border-[#E2E8F0] bg-white px-2.5 py-1 text-[11px] font-medium text-[#0F172A] shadow-sm transition-colors group-hover:border-[#005EB8] group-hover:text-[#005EB8]">
                        <ZoomIn className="size-3.5" />
                        Page 2 Params
                      </span>
                    </button>
                  ) : null}
                </div>
              )}

              <p className="mt-4 text-sm leading-relaxed text-[#475569]">{cert.summary}</p>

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
