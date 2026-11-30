'use client'

import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'

/**
 * Progressive viewport entrance wrapper:
 * - Renders visible (opacity: 1) in SSR HTML and when JS is disabled or reduced-motion is requested.
 * - Below-the-fold sections wait genuinely for IntersectionObserver without premature global timers.
 */
export function RevealSection({
  children,
  className,
  id,
  delayMs = 0,
}: {
  children: React.ReactNode
  className?: string
  id?: string
  delayMs?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [phase, setPhase] = useState<'idle' | 'waiting' | 'entered'>('idle')

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setPhase('entered')
      return
    }
    const rect = el.getBoundingClientRect()
    if (rect.top < window.innerHeight * 0.94) {
      setPhase('entered')
      return
    }
    setPhase('waiting')

    const reveal = () => setPhase('entered')
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          reveal()
          io.disconnect()
        }
      },
      { threshold: 0.06, rootMargin: '0px 0px -4% 0px' },
    )
    io.observe(el)

    const onScroll = () => {
      const r = el.getBoundingClientRect()
      if (r.top < window.innerHeight * 0.96 && r.bottom > 0) {
        reveal()
        io.disconnect()
        window.removeEventListener('scroll', onScroll)
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      io.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <div
      ref={ref}
      id={id}
      data-reveal-state={phase}
      style={{
        transitionDelay: phase === 'entered' && delayMs ? `${delayMs}ms` : undefined,
      }}
      className={cn('jindi-reveal', className)}
    >
      {children}
    </div>
  )
}
