'use client'

import { useState } from 'react'
import { ZoomIn } from 'lucide-react'
import { Lightbox } from '@/components/shared/lightbox'
import { cn } from '@/lib/utils'

export function ProductGallery({ name, images }: { name: string; images: string[] }) {
  const main = images.slice(0, 2)
  const [active, setActive] = useState(0)
  const [zoom, setZoom] = useState<number | null>(null)
  const items = main.map((src, i) => ({ src, alt: `${name} view ${i + 1}`, caption: name }))

  if (!main.length) return null

  return (
    <div>
      <button
        type="button"
        onClick={() => setZoom(active)}
        aria-label={`Zoom ${name} image`}
        className="group relative block aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#E2E8F0] bg-white"
      >
        <img
          src={main[active]}
          alt={`${name} view ${active + 1}`}
          width={960}
          height={720}
          loading="eager"
          fetchPriority="high"
          className="h-full w-full object-contain p-1.5"
        />
        <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-full border border-[#E2E8F0] bg-white px-3 py-1 text-xs font-medium text-[#0F172A]">
          <ZoomIn className="size-3.5" /> Click to zoom
        </span>
      </button>

      {main.length > 1 ? (
        <div className="mt-3 grid grid-cols-2 gap-3">
          {main.map((src, i) => (
            <button
              type="button"
              key={src + i}
              onClick={() => setActive(i)}
              aria-label={`Show image ${i + 1}`}
              aria-current={i === active}
              className={cn(
                'relative aspect-[4/3] overflow-hidden rounded-lg border bg-white',
                i === active ? 'border-[#005EB8] ring-2 ring-[#0EA5E9]/30' : 'border-[#E2E8F0]',
              )}
            >
              <img
                src={src}
                alt={`${name} thumbnail ${i + 1}`}
                width={320}
                height={240}
                loading="lazy"
                className="h-full w-full object-contain p-1"
              />
            </button>
          ))}
        </div>
      ) : null}

      <Lightbox items={items} index={zoom} onIndexChange={setZoom} />
    </div>
  )
}

export function VisualDetails({ name, details }: { name: string; details: { src: string; caption: string }[] }) {
  const [zoom, setZoom] = useState<number | null>(null)
  const items = details.map((d) => ({ src: d.src, alt: d.caption, caption: d.caption }))
  return (
    <>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {details.map((d, i) => (
          <li key={d.src + i}>
            <button
              type="button"
              onClick={() => setZoom(i)}
              aria-label={`Zoom: ${d.caption}`}
              className="block w-full overflow-hidden rounded-xl border border-[#E2E8F0] bg-white text-left transition-colors hover:border-[#005EB8]"
            >
              <span className="block aspect-[4/3] overflow-hidden bg-white">
                <img
                  src={d.src}
                  alt={`${name}: ${d.caption}`}
                  width={640}
                  height={480}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </span>
              <span className="block border-t border-[#E2E8F0] px-4 py-2.5 text-sm text-[#475569]">
                {d.caption}
              </span>
            </button>
          </li>
        ))}
      </ul>
      <Lightbox items={items} index={zoom} onIndexChange={setZoom} />
    </>
  )
}
