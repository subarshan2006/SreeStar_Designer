'use client'

import React from 'react'
import Link from 'next/link'
import { SITE_CONFIG } from '@/lib/constants'
import { createWhatsAppLink } from '@/lib/whatsapp'
import { trackEvent } from '@/lib/analytics'
import { CustomerResultsCarousel } from '@/components/home/CustomerResultsCarousel'
import { MessageCircle, Scissors, ArrowRight, MapPin } from 'lucide-react'

export function HeroSection({
  onOpenBooking,
}: {
  onOpenBooking?: (code?: string) => void
}) {
  const waUrl = createWhatsAppLink({ type: 'general' })

  return (
    <section
      aria-label="Hero Showcase"
      className="relative w-full pt-20 sm:pt-24 md:pt-28 pb-12 sm:pb-20 overflow-hidden bg-ivory selection:bg-maroon selection:text-ivory"
    >
      <div className="absolute top-0 right-0 w-[45vw] h-[45vw] rounded-full bg-gold-shimmer/35 blur-3xl -z-10 pointer-events-none" />
      <div className="absolute top-1/4 left-[-10vw] w-[35vw] h-[35vw] rounded-full bg-maroon-light/40 blur-3xl -z-10 pointer-events-none" />

      {/* Top Studio Meta Bar */}
      <div className="max-w-[96vw] mx-auto px-4 sm:px-6 md:px-8 mb-4 sm:mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-surface-border/60 pb-3">
        <div className="flex items-center gap-2.5">
          <MapPin className="w-3.5 h-3.5 text-maroon shrink-0" />
          <span className="font-mono text-xs uppercase tracking-widest text-charcoal-muted">
            {SITE_CONFIG.listingName} • {SITE_CONFIG.locality}, {SITE_CONFIG.city}
          </span>
        </div>
        <div className="hidden sm:flex items-center gap-4 font-mono text-xs text-charcoal-subtle">
          <span>Women &amp; Girls Only</span>
          <span>•</span>
          <span>Blouses, Aari Work, Lehengas &amp; Chudidars</span>
        </div>
      </div>

      {/* Giant Wordmark & Editorial Opening Container */}
      <div className="relative w-full max-w-[98vw] mx-auto px-2 sm:px-4">
        <div className="relative z-20 flex flex-col lg:flex-row lg:items-end justify-between gap-6 lg:gap-8">
          <div className="space-y-3 max-w-4xl">
            <p
              aria-hidden="true"
              className="font-display font-black uppercase text-charcoal leading-none select-none tracking-tighter m-0 p-0 text-[15.5vw] sm:text-[14vw] md:text-[12vw] lg:text-[9.5vw] xl:text-[9vw]"
              style={{
                letterSpacing: '-0.04em',
                lineHeight: 0.88,
              }}
            >
              SREE STAR
            </p>
            <h1 className="font-serif italic text-2xl sm:text-4xl md:text-5xl text-charcoal leading-tight pl-1">
              Custom tailoring for women and girls in Coimbatore
            </h1>
            <p className="font-sans text-sm sm:text-base text-charcoal-muted max-w-2xl pl-1 leading-relaxed">
              Have a saree, a blouse piece or a design saved on your phone? At Sree Star in PM Samy Colony, Rathinapuri, we stitch for women and girls. Choose a garment below, or ask about Aari work alone.
            </p>
          </div>

          {/* Tagline & Primary Actions */}
          <div className="relative z-20 mt-2 lg:mt-0 lg:max-w-xs xl:max-w-sm pl-2 lg:pl-4 text-left flex-shrink-0">
            <p className="font-serif italic text-lg sm:text-xl text-charcoal leading-snug">
              Custom-tailored to your style and budget.
            </p>
            <p className="font-sans text-xs sm:text-sm text-charcoal-muted mt-2 tracking-normal">
              From grand bridal blouses and custom lehengas to daily-wear sarees and chudidars — crafted around your fabric and comfort.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <Link
                href="/gallery/"
                className="inline-flex items-center gap-2 bg-charcoal text-white px-4 py-2.5 text-xs font-mono uppercase tracking-wider rounded hover:bg-maroon transition-colors"
              >
                <span>Explore designs</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <button
                type="button"
                onClick={() => onOpenBooking?.()}
                className="inline-flex items-center gap-2 bg-maroon text-white px-4 py-2.5 text-xs font-mono uppercase tracking-wider rounded hover:bg-maroon-hover transition-colors"
              >
                <span>Enquire about stitching</span>
                <Scissors className="w-3.5 h-3.5" />
              </button>
              {waUrl && (
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('whatsapp_click', { page: '/' })}
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-charcoal hover:text-maroon transition-colors py-2"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
                  <span>WhatsApp</span>
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Moving Customer Showcase */}
        <div className="relative z-10 mt-6 sm:mt-8 md:mt-10 pt-2">
          <CustomerResultsCarousel onOpenBooking={onOpenBooking} />
        </div>
      </div>
    </section>
  )
}
