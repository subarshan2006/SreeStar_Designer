'use client'

import React, { useEffect, useRef } from 'react'
import Link from 'next/link'
import { X, ChevronLeft, ChevronRight, MessageCircle, Scissors, ArrowRight } from 'lucide-react'
import { DesignRecord } from '@/lib/api'
import { OptimizedImage } from '@/components/ui/OptimizedImage'
import { DesignCodeBadge, Heading, Caption, Body } from '@/components/ui/typography'
import { HeartButton } from '@/components/ui/HeartButton'
import { createWhatsAppLink } from '@/lib/whatsapp'
import { trackEvent } from '@/lib/analytics'

export interface DesignLightboxProps {
  design: DesignRecord | null
  onClose: () => void
  onNext?: () => void
  onPrev?: () => void
  onOpenBooking?: (code?: string) => void
}

export function DesignLightbox({
  design,
  onClose,
  onNext,
  onPrev,
  onOpenBooking,
}: DesignLightboxProps) {
  const touchStartX = useRef<number | null>(null)
  const touchEndX = useRef<number | null>(null)
  const dialogRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!design) return
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight' && onNext) onNext()
      if (e.key === 'ArrowLeft' && onPrev) onPrev()
    }

    if (design) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', handleKeyDown)
    } else {
      document.body.style.overflow = ''
    }

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [design, onClose, onNext, onPrev])

  if (!design) return null

  const waUrl = createWhatsAppLink({
    type: 'gallery',
    refCode: design.refCode,
    title: design.title,
  })

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX
  }

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return
    const distance = touchStartX.current - touchEndX.current
    if (distance > 50 && onNext) onNext()
    else if (distance < -50 && onPrev) onPrev()
    touchStartX.current = null
    touchEndX.current = null
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${design.title} details`}
      ref={dialogRef}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
      className="fixed inset-0 z-[120] flex items-center justify-center bg-charcoal/85 backdrop-blur-md p-3 sm:p-6 lg:p-10 animate-fade-up select-none"
    >
      <div className="relative w-full max-w-5xl bg-ivory rounded-sm shadow-2xl border border-surface-border overflow-hidden flex flex-col md:flex-row max-h-[92vh]">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close Lightbox"
          className="absolute top-4 right-4 z-30 p-2 rounded-full bg-ivory/90 text-charcoal hover:bg-maroon hover:text-white transition-colors shadow-md"
        >
          <X className="w-5 h-5" />
        </button>

        {onPrev && (
          <button
            type="button"
            onClick={onPrev}
            aria-label="Previous Design"
            className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-2.5 rounded-full bg-ivory/90 text-charcoal hover:bg-maroon hover:text-white transition-all shadow-lg hidden sm:block"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        )}

        {onNext && (
          <button
            type="button"
            onClick={onNext}
            aria-label="Next Design"
            className="absolute right-4 md:right-[42%] top-1/2 -translate-y-1/2 z-30 p-2.5 rounded-full bg-ivory/90 text-charcoal hover:bg-maroon hover:text-white transition-all shadow-lg hidden sm:block"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        )}

        <div className="relative md:w-3/5 bg-surface-card flex items-center justify-center overflow-hidden min-h-[300px] sm:min-h-[440px] md:min-h-[580px]">
          <OptimizedImage
            src={design.imageUrl}
            alt={design.title}
            width={design.width}
            height={design.height}
            aspectRatio={design.aspectRatio}
            blurDataURL={design.blurDataURL}
            quality={84}
            sizes="(max-width: 767px) 95vw, 55vw"
            priority={true}
            className="object-contain max-h-[85vh] w-full"
          />
        </div>

        <div className="md:w-2/5 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <DesignCodeBadge code={design.refCode} />
                <HeartButton designCode={design.refCode} size="sm" />
              </div>
              <span className="font-mono text-xs uppercase tracking-wider text-charcoal-subtle">
                {design.serviceCategory}
              </span>
            </div>

            <div>
              <Heading level={2} variant="serif" italic className="text-2xl sm:text-3xl text-charcoal">
                {design.title}
              </Heading>
              <p className="font-mono text-xs text-maroon font-semibold mt-1">
                {design.workType}
              </p>
              <div className="flex flex-wrap items-center gap-2 mt-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 bg-surface-card border border-surface-border rounded text-charcoal">
                  <span
                    className="w-2 h-2 rounded-full border border-black/20"
                    style={{ backgroundColor: design.colorHex }}
                  />
                  {design.color}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 bg-surface-card border border-surface-border rounded text-charcoal-muted">
                  {design.designStyle}
                </span>
              </div>
            </div>

            <Body size="sm" tone="muted" className="leading-relaxed">
              {design.description}
            </Body>

            <div className="pt-2">
              <Caption>Suitability & Pairing</Caption>
              <div className="flex flex-wrap gap-1.5 mt-2">
                {design.fabricOptions?.map((fab) => (
                  <span
                    key={fab}
                    className="font-mono text-[11px] px-2.5 py-1 bg-surface-card border border-surface-border rounded text-charcoal-muted"
                  >
                    {fab}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-3 pt-4 border-t border-surface-border">
            {waUrl && (
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent('whatsapp_click', {
                    service: design.serviceCategory,
                    design_id: design.refCode,
                  })
                }
                className="w-full inline-flex items-center justify-center gap-2 bg-maroon text-white hover:bg-maroon-hover px-5 py-3.5 rounded text-xs font-mono uppercase tracking-widest font-bold shadow-md transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Ask About {design.refCode} on WhatsApp</span>
              </a>
            )}

            <button
              type="button"
              onClick={() => {
                onClose()
                if (onOpenBooking) onOpenBooking(design.refCode)
              }}
              className="w-full inline-flex items-center justify-center gap-2 border border-charcoal/30 hover:border-maroon hover:text-maroon px-5 py-3 rounded text-xs font-mono uppercase tracking-widest font-semibold transition-colors"
            >
              <Scissors className="w-3.5 h-3.5" />
              <span>Enquire With Reference {design.refCode}</span>
            </button>

            <div className="flex items-center justify-between pt-1 text-[11px] font-mono">
              <Link
                href={design.serviceSlug}
                onClick={onClose}
                className="text-maroon hover:underline uppercase tracking-wider font-semibold"
              >
                View {design.serviceCategory} Service →
              </Link>
              <Link
                href={`/gallery/${design.slug}/`}
                onClick={onClose}
                className="inline-flex items-center gap-1 text-charcoal-muted hover:text-maroon uppercase tracking-wider"
              >
                <span>Open Page</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
