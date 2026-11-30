'use client'

import { useEffect } from 'react'
import { trackConversionEvent } from '@/lib/analytics-events'

export function ThankYouTracker() {
  useEffect(() => {
    trackConversionEvent('thank_you_view', { page: '/thank-you' })
  }, [])
  return null
}
