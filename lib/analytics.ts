'use client'

/**
 * ====================================================================
 * Sree Star — Consent-Aware, Zero-PII Analytics Helpers
 * Tracks only page, service, and optional public design_id.
 * Never logs customer names, contact numbers, free text, or photo URLs.
 * ====================================================================
 */

export type ConversionEventName =
  | 'whatsapp_click'
  | 'call_click'
  | 'directions_click'
  | 'design_enquiry'
  | 'form_submit'
  | 'wishlist_add'
  | 'wishlist_share'
  | 'scroll_depth'

export interface ConversionEventParams {
  page?: string
  service?: string
  design_id?: string
  percent?: number
}

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
    fbq?: (...args: unknown[]) => void
    dataLayer?: unknown[]
  }
}

export function trackEvent(
  eventName: ConversionEventName,
  params: ConversionEventParams = {}
) {
  if (typeof window === 'undefined') return

  const safePayload: ConversionEventParams = {
    ...(params.page ? { page: params.page } : { page: window.location.pathname }),
    ...(params.service ? { service: params.service } : {}),
    ...(params.design_id ? { design_id: params.design_id } : {}),
    ...(typeof params.percent === 'number' ? { percent: params.percent } : {}),
  }

  if (window.gtag && process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID) {
    window.gtag('event', eventName, safePayload)
  }

  if (window.fbq && process.env.NEXT_PUBLIC_META_PIXEL_ID) {
    if (eventName === 'whatsapp_click' || eventName === 'form_submit') {
      window.fbq('track', 'Lead', {
        content_name: safePayload.service || 'Tailoring Enquiry',
        content_ids: safePayload.design_id ? [safePayload.design_id] : undefined,
      })
    } else if (eventName === 'call_click' || eventName === 'directions_click') {
      window.fbq('track', 'Contact', {
        content_name: eventName,
      })
    } else if (eventName === 'design_enquiry') {
      window.fbq('track', 'ViewContent', {
        content_ids: safePayload.design_id ? [safePayload.design_id] : undefined,
      })
    }
  }
}

export function trackWhatsAppClick(page: string, service?: string, designId?: string) {
  trackEvent('whatsapp_click', { page, service, design_id: designId })
}

export function trackPhoneClick(page: string, service?: string) {
  trackEvent('call_click', { page, service })
}

export function trackDirectionsClick(page: string) {
  trackEvent('directions_click', { page })
}

export function trackDesignEnquiry(page: string, designId: string, service?: string) {
  trackEvent('design_enquiry', { page, design_id: designId, service })
}

export function trackFormSubmission(page: string, service: string, designId?: string) {
  trackEvent('form_submit', { page, service, design_id: designId })
}
