'use client'

import React from 'react'
import { SITE_CONFIG } from '@/lib/constants'
import { CustomerResultsCarousel } from '@/components/home/CustomerResultsCarousel'
import { Sparkles, MessageCircle, Scissors } from 'lucide-react'

export function HeroSection({
  onOpenBooking,
}: {
  onOpenBooking?: (code?: string) => void
}) {
  return (
    <section
      aria-label="Hero Showcase"
      className="relative w-full pt-20 sm:pt-24 md:pt-28 pb-16 sm:pb-24 overflow-hidden bg-ivory selection:bg-maroon selection:text-ivory"
    >
      {/* Background Subtle Luxury Glow */}
      <div className="absolute top-0 right-0 w-[45vw] h-[45vw] rounded-full bg-gold-shimmer/35 blur-3xl -z-10 pointer-events-none" />
      <div className="absolute top-1/4 left-[-10vw] w-[35vw] h-[35vw] rounded-full bg-maroon-light/40 blur-3xl -z-10 pointer-events-none" />

      {/* Top Studio Meta Bar */}
      <div className="max-w-[96vw] mx-auto px-4 sm:px-6 md:px-8 mb-4 sm:mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-surface-border/60 pb-3">
        <div className="flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-maroon animate-ping" />
          <span className="font-mono text-xs uppercase tracking-widest text-charcoal-muted">
            Women&apos;s Tailoring Studio • {SITE_CONFIG.city}
          </span>
        </div>
        <div className="hidden sm:flex items-center gap-6 font-mono text-xs text-charcoal-subtle">
          <span>500+ Bespoke Designs</span>
          <span>•</span>
          <span>Zero Saree Sales</span>
          <span>•</span>
          <span className="text-maroon font-semibold flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5" />
            Wedding Slots Open
          </span>
        </div>
      </div>

      {/* Giant Wordmark & Tagline Container */}
      <div className="relative w-full max-w-[98vw] mx-auto px-2 sm:px-4">
        {/* Layer 0: Wordmark & Tagline Header (kept above carousel so CTA never gets covered) */}
        <div className="relative z-20 flex flex-col lg:flex-row lg:items-end justify-between gap-6 lg:gap-8 select-none">
          <h1
            className="font-display font-black uppercase text-charcoal leading-none select-none tracking-tighter m-0 p-0 text-[17.2vw] sm:text-[17vw] md:text-[16.5vw] lg:text-[12.2vw] xl:text-[12.8vw]"
            style={{
              letterSpacing: '-0.05em',
              lineHeight: 0.85,
            }}
          >
            {SITE_CONFIG.shopName.toUpperCase()}
          </h1>

          {/* Tagline & CTA block */}
          <div className="relative z-20 mt-2 lg:mt-0 lg:max-w-xs xl:max-w-sm pl-2 lg:pl-4 text-left flex-shrink-0">
            <p className="font-serif italic text-lg sm:text-xl md:text-2xl text-charcoal leading-snug">
              Custom-tailored to your style and budget.
            </p>
            <p className="font-sans text-xs sm:text-sm text-charcoal-muted mt-2 tracking-normal">
              From grand bridal blouses and custom lehengas to effortless festive wear — luxury craftsmanship designed around you.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenBooking?.()}
                className="inline-flex items-center gap-2 bg-maroon text-white px-4 py-2 text-xs font-mono uppercase tracking-wider rounded hover:bg-maroon-hover transition-colors"
              >
                <span>Book a Fitting</span>
                <Scissors className="w-3.5 h-3.5" />
              </button>
              <a
                href={`https://wa.me/${SITE_CONFIG.whatsappNumber}?text=Hi%20${encodeURIComponent(SITE_CONFIG.shopName)}!%20I%20would%20like%20to%20enquire%20about%20blouse%20stitching.`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-charcoal hover:text-maroon transition-colors py-2"
              >
                <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Layer 1: Customer results moving one by one cleanly below the header & CTA */}
        <div className="relative z-10 mt-6 sm:mt-8 md:mt-10 pt-2">
          <CustomerResultsCarousel onOpenBooking={onOpenBooking} />
        </div>
      </div>
    </section>
  )
}
