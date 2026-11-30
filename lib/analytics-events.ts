export type ConversionEventName =
  | 'generate_lead'
  | 'form_start'
  | 'form_error'
  | 'rfq_click'
  | 'thank_you_view'
  | 'whatsapp_click'
  | 'email_click'
  | 'phone_click'
  | 'product_view'
  | 'download_datasheet'

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
    dataLayer?: unknown[]
    hqTrack?: (name: string, params?: Record<string, unknown>) => void
  }
}

export function trackConversionEvent(event: ConversionEventName, params: Record<string, unknown> = {}) {
  if (typeof window === 'undefined') return
  try {
    if (typeof window.hqTrack === 'function') {
      window.hqTrack(event, params)
    }
    if (typeof window.gtag === 'function') {
      window.gtag('event', event, params)
    }
    if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({ event, ...params })
    }
  } catch {
    // Non-blocking analytics call
  }
}
