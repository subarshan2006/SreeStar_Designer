'use client'

import React, { useCallback, useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowLeft,
  ArrowRight,
  MessageCircle,
  Pause,
  Play,
  Scissors,
  Sparkles,
  X,
} from 'lucide-react'
import { CUSTOMER_RESULTS, CustomerResultItem } from '@/data/customer-results'
import { SITE_CONFIG } from '@/lib/constants'
import { createWhatsAppLink } from '@/lib/whatsapp'
import { trackEvent } from '@/lib/analytics'
import { DesignCodeBadge } from '@/components/ui/typography'
import { OptimizedImage } from '@/components/ui/OptimizedImage'

const AUTO_ADVANCE_MS = 2800

export interface CustomerResultsCarouselProps {
  onOpenBooking?: (code?: string) => void
}

export function CustomerResultsCarousel({
  onOpenBooking,
}: CustomerResultsCarouselProps) {
  const total = CUSTOMER_RESULTS.length
  const slides = [...CUSTOMER_RESULTS, ...CUSTOMER_RESULTS]

  const [activeIndex, setActiveIndex] = useState(0)
  const [animate, setAnimate] = useState(true)
  const [isHovered, setIsHovered] = useState(false)
  const [isManualPaused, setIsManualPaused] = useState(false)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)
  const [selectedItem, setSelectedItem] = useState<CustomerResultItem | null>(null)

  const trackRef = useRef<HTMLDivElement>(null)
  const touchStartXRef = useRef<number | null>(null)

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    setPrefersReducedMotion(mediaQuery.matches)

    const onChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches)
    }

    mediaQuery.addEventListener('change', onChange)
    return () => mediaQuery.removeEventListener('change', onChange)
  }, [])

  const handleNext = useCallback(() => {
    if (activeIndex >= total) {
      setAnimate(false)
      setActiveIndex(0)
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setAnimate(true)
          setActiveIndex(1)
        })
      })
      return
    }
    setAnimate(true)
    setActiveIndex((prev) => prev + 1)
  }, [activeIndex, total])

  const handlePrev = useCallback(() => {
    if (activeIndex <= 0) {
      setAnimate(false)
      setActiveIndex(total)
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setAnimate(true)
          setActiveIndex(total - 1)
        })
      })
      return
    }
    setAnimate(true)
    setActiveIndex((prev) => prev - 1)
  }, [activeIndex, total])

  const handleTransitionEnd = (e: React.TransitionEvent<HTMLDivElement>) => {
    if (e.target !== trackRef.current || e.propertyName !== 'transform') return
    if (activeIndex >= total) {
      setAnimate(false)
      setActiveIndex(0)
    }
  }

  const isPaused = isHovered || isManualPaused || prefersReducedMotion || Boolean(selectedItem)

  useEffect(() => {
    if (isPaused) return
    const timer = window.setInterval(() => {
      handleNext()
    }, AUTO_ADVANCE_MS)

    return () => window.clearInterval(timer)
  }, [isPaused, handleNext])

  useEffect(() => {
    if (!selectedItem) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedItem(null)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedItem])

  const displayIndex = ((activeIndex % total) + total) % total
  const progressPercent = ((displayIndex + 1) / total) * 100

  return (
    <>
      <div
        className="max-w-7xl mx-auto px-2"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onTouchStart={(e) => {
          touchStartXRef.current = e.touches[0]?.clientX ?? null
        }}
        onTouchEnd={(e) => {
          if (touchStartXRef.current === null) return
          const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current
          const deltaX = endX - touchStartXRef.current
          touchStartXRef.current = null
          if (Math.abs(deltaX) < 40) return
          if (deltaX < 0) handleNext()
          else handlePrev()
        }}
      >
        {/* Sliding Track Viewport */}
        <div className="overflow-hidden pt-2 pb-10 sm:pb-14 -mx-1.5 sm:-mx-2 md:-mx-3">
          <div
            ref={trackRef}
            onTransitionEnd={handleTransitionEnd}
            className={`customer-carousel-track flex w-full ${
              animate
                ? 'transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]'
                : 'transition-none'
            }`}
            style={{
              transform: `translate3d(calc(${activeIndex} * var(--slide-step) * -1), 0, 0)`,
            }}
          >
            {slides.map((garment, idx) => {
              const staggerClass =
                idx % 2 === 1 ? 'sm:translate-y-6 md:translate-y-8' : 'translate-y-0'
              const isPriority = idx < 4

              return (
                <div
                  key={`${garment.id}-${idx}`}
                  className={`flex-shrink-0 w-1/2 md:w-1/3 lg:w-1/4 px-1.5 sm:px-2 md:px-3 ${staggerClass}`}
                >
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => setSelectedItem(garment)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        setSelectedItem(garment)
                      }
                    }}
                    aria-label={`View customer result ${garment.title}`}
                    className="group relative flex flex-col bg-surface-card rounded-sm overflow-hidden shadow-xl border border-surface-border transition-all duration-500 ease-out hover:-translate-y-2 hover:shadow-2xl cursor-pointer"
                  >
                    <div className="relative overflow-hidden">
                      <OptimizedImage
                        src={garment.imageUrl}
                        alt={garment.title}
                        aspectRatio={3 / 4}
                        priority={isPriority}
                        sizes="(max-width: 767px) 50vw, (max-width: 1023px) 33vw, 25vw"
                        className="object-top group-hover:scale-105 transition-transform duration-700 ease-out"
                      />

                      {/* Gradient overlay for readability */}
                      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/15 to-transparent opacity-70 group-hover:opacity-85 transition-opacity" />

                      {/* Category badge */}
                      <div className="absolute top-2.5 right-2.5 z-20">
                        <span className="font-mono text-[10px] uppercase font-bold px-2 py-0.5 bg-maroon text-white rounded">
                          {garment.category}
                        </span>
                      </div>

                      {/* Bottom floating details inside photo */}
                      <div className="absolute bottom-3 left-3 right-3 z-20 text-white flex justify-between items-end gap-2">
                        <div className="min-w-0">
                          <p className="text-[10px] font-mono tracking-widest uppercase text-gold-shimmer truncate">
                            {garment.workType}
                          </p>
                          <h3 className="text-xs sm:text-sm font-serif font-medium line-clamp-1">
                            {garment.title}
                          </h3>
                        </div>
                        <Link
                          href={garment.collectionSlug}
                          onClick={(e) => e.stopPropagation()}
                          className="text-white hover:text-gold transition-colors p-1 flex-shrink-0"
                          aria-label={`Explore ${garment.category}`}
                        >
                          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Minimal Editorial Controls & Live Counter */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-1">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest text-maroon font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              Real Customer Results
            </span>
            <span className="font-mono text-xs text-charcoal-muted">
              {String(displayIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:block w-36 h-1 bg-surface-border rounded-full overflow-hidden">
              <div
                className="h-full bg-maroon transition-all duration-500 ease-out"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setIsManualPaused((prev) => !prev)}
                aria-label={isManualPaused ? 'Resume sliding showcase' : 'Pause sliding showcase'}
                className="w-8 h-8 rounded border border-surface-border bg-surface-card hover:border-maroon hover:text-maroon flex items-center justify-center transition-colors"
              >
                {isManualPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
              </button>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous customer result"
                className="w-8 h-8 rounded border border-surface-border bg-surface-card hover:border-maroon hover:text-maroon flex items-center justify-center transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next customer result"
                className="w-8 h-8 rounded border border-surface-border bg-surface-card hover:border-maroon hover:text-maroon flex items-center justify-center transition-colors"
              >
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Customer Result Lightbox Modal */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
          onClick={() => setSelectedItem(null)}
          className="fixed inset-0 z-50 bg-charcoal/85 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl bg-ivory border border-surface-border rounded-sm shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2"
          >
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              aria-label="Close customer result preview"
              className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-ivory/90 text-charcoal hover:bg-maroon hover:text-white flex items-center justify-center transition-colors shadow"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="relative aspect-[3/4] bg-charcoal/5">
              <Image
                src={selectedItem.imageUrl}
                alt={selectedItem.title}
                fill
                sizes="(max-width: 767px) 95vw, 380px"
                className="object-cover object-top"
              />
            </div>

            <div className="p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <DesignCodeBadge code={selectedItem.code} />
                  <span className="font-mono text-[10px] uppercase font-bold px-2 py-0.5 bg-maroon-light text-maroon rounded">
                    {selectedItem.category}
                  </span>
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl text-charcoal leading-snug">
                  {selectedItem.title}
                </h3>
                <p className="font-mono text-xs uppercase tracking-widest text-gold-dark">
                  {selectedItem.workType}
                </p>
                <p className="font-sans text-sm text-charcoal-muted leading-relaxed pt-2">
                  Custom garment finished at {SITE_CONFIG.shopName} in {SITE_CONFIG.locality}, {SITE_CONFIG.city}. Tailored around shoulder balance, neckline comfort and saree drape.
                </p>
              </div>

              <div className="flex flex-col gap-2.5">
                {onOpenBooking && (
                  <button
                    type="button"
                    onClick={() => {
                      const code = selectedItem.code
                      setSelectedItem(null)
                      onOpenBooking(code)
                    }}
                    className="w-full inline-flex items-center justify-center gap-2 bg-maroon text-white px-4 py-3 text-xs font-mono uppercase tracking-wider rounded hover:bg-maroon-hover transition-colors"
                  >
                    <Scissors className="w-3.5 h-3.5" />
                    <span>Enquire About This Look</span>
                  </button>
                )}
                {(() => {
                  const waHref = createWhatsAppLink({
                    type: 'gallery',
                    refCode: selectedItem.code,
                    title: selectedItem.title,
                  })
                  if (!waHref) return null
                  return (
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackEvent('whatsapp_click', {
                          service: selectedItem.category,
                          design_id: selectedItem.code,
                        })
                      }
                      className="w-full inline-flex items-center justify-center gap-2 border border-surface-border bg-surface-card text-charcoal hover:border-maroon hover:text-maroon px-4 py-3 text-xs font-mono uppercase tracking-wider rounded transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Ask on WhatsApp</span>
                    </a>
                  )
                })()}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
