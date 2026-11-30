'use client'

import { useEffect } from 'react'
import { trackConversionEvent } from '@/lib/analytics-events'

export function AnalyticsListener() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target instanceof Element ? event.target.closest('a') : null
      if (!target) return
      const href = target.getAttribute('href') || ''
      if (href.startsWith('mailto:')) {
        trackConversionEvent('email_click', { target: href.replace('mailto:', '') })
      } else if (href.startsWith('tel:')) {
        trackConversionEvent('phone_click', { target: href.replace('tel:', '') })
      } else if (href.includes('wa.me') || href.includes('whatsapp')) {
        trackConversionEvent('whatsapp_click', { target: href })
      }
    }
    document.addEventListener('click', onClick, { passive: true })
    return () => document.removeEventListener('click', onClick)
  }, [])

  return null
}
