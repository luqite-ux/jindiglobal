'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

export interface LightboxItem {
  src: string
  alt: string
  caption?: string
}

interface Props {
  items: LightboxItem[]
  index: number | null
  onIndexChange: (i: number | null) => void
}

export function Lightbox({ items, index, onIndexChange }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const open = index !== null

  useEffect(() => {
    if (!open) return
    const previous = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onIndexChange(null)
      if (e.key === 'ArrowRight') onIndexChange((index! + 1) % items.length)
      if (e.key === 'ArrowLeft') onIndexChange((index! - 1 + items.length) % items.length)
    }
    window.addEventListener('keydown', onKey)
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = overflow
      previous?.focus()
    }
  }, [open, index, items.length, onIndexChange])

  if (!open) return null
  const item = items[index]

  return (
    <div role="dialog" aria-modal="true" aria-label="Image viewer" className="fixed inset-0 z-[100] flex flex-col bg-white/97 backdrop-blur-sm" style={{ backgroundColor: 'rgba(255,255,255,0.98)' }}>
      <div className="flex items-center justify-between border-b border-[#E2E8F0] px-4 py-3 sm:px-6">
        <p className="font-mono text-xs text-[#475569]">
          {index + 1} / {items.length}
        </p>
        <button
          ref={closeRef}
          onClick={() => onIndexChange(null)}
          aria-label="Close image viewer"
          className="inline-flex size-10 items-center justify-center rounded-full border border-[#E2E8F0] bg-white text-[#0F172A] hover:border-[#005EB8]"
        >
          <X className="size-5" />
        </button>
      </div>
      <div className="relative flex-1" onClick={() => onIndexChange(null)}>
        <Image src={item.src} alt={item.alt} fill sizes="100vw" className="object-contain p-4 sm:p-10" priority />
        {items.length > 1 && (
          <>
            <button
              onClick={(e) => {
                e.stopPropagation()
                onIndexChange((index - 1 + items.length) % items.length)
              }}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#E2E8F0] bg-white text-[#0F172A] hover:border-[#005EB8]"
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation()
                onIndexChange((index + 1) % items.length)
              }}
              aria-label="Next image"
              className="absolute right-3 top-1/2 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#E2E8F0] bg-white text-[#0F172A] hover:border-[#005EB8]"
            >
              <ChevronRight className="size-5" />
            </button>
          </>
        )}
      </div>
      {item.caption && <p className="border-t border-[#E2E8F0] px-6 py-3 text-center text-sm text-[#475569]">{item.caption}</p>}
    </div>
  )
}
