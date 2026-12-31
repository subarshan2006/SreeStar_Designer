'use client'

import React from 'react'
import Script from 'next/script'
import { trackEvent } from '@/lib/analytics'

const GA_MEASUREMENT_ID = (process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID || '').trim()

export function trackGaEvent(
  eventName:
    | 'whatsapp_click'
    | 'fitting_booked'
    | 'design_enquiry'
    | 'collection_view'
    | 'search_query'
    | 'wishlist_add'
    | 'call_click'
    | 'directions_click'
    | 'wishlist_share',
  eventParams?: Record<string, unknown>
) {
  const page =
    (typeof eventParams?.page === 'string' && eventParams.page) ||
    (typeof eventParams?.source === 'string' && eventParams.source) ||
    (typeof window !== 'undefined' ? window.location.pathname : '/')
  const service =
    (typeof eventParams?.service === 'string' && eventParams.service) ||
    (typeof eventParams?.garmentType === 'string' && eventParams.garmentType) ||
    undefined
  const designId =
    (typeof eventParams?.design_id === 'string' && eventParams.design_id) ||
    (typeof eventParams?.designCode === 'string' && eventParams.designCode) ||
    undefined

  if (eventName === 'fitting_booked') {
    trackEvent('form_submit', { page, service, design_id: designId })
  } else if (
    eventName === 'whatsapp_click' ||
    eventName === 'call_click' ||
    eventName === 'directions_click' ||
    eventName === 'design_enquiry' ||
    eventName === 'wishlist_add' ||
    eventName === 'wishlist_share'
  ) {
    trackEvent(eventName, { page, service, design_id: designId })
  }
}

export function GoogleAnalytics() {
  if (!GA_MEASUREMENT_ID) return null

  return (
    <>
      <Script
        strategy="afterInteractive"
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
      />
      <Script
        id="google-analytics-init"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}', {
              page_path: window.location.pathname,
              send_page_view: true
            });
          `,
        }}
      />
    </>
  )
}
