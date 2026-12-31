'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { DesignRecord } from '@/lib/api'
import { JournalPostRecord } from '@/lib/journal'
import { SERVICES_LIST } from '@/data/services'
import { SITE_CONFIG, getDisplayLocation, getDirectionsUrl } from '@/lib/constants'
import { createWhatsAppLink } from '@/lib/whatsapp'
import { trackEvent } from '@/lib/analytics'
import { Navbar } from '@/components/navigation/Navbar'
import { BookingModal } from '@/components/navigation/BookingModal'
import { HeroSection } from '@/components/home/HeroSection'
import { ImageWall } from '@/components/home/ImageWall'
import { DesignLightbox } from '@/components/home/DesignLightbox'
import { TestimonialsAndFAQ } from '@/components/home/TestimonialsAndFAQ'
import { GiantWordmark } from '@/components/ui/GiantWordmark'
import { OptimizedImage } from '@/components/ui/OptimizedImage'
import { Heading, Body, Caption } from '@/components/ui/typography'
import {
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  Scissors,
  Sparkles,
} from 'lucide-react'

export interface HomeViewProps {
  initialDesigns: DesignRecord[]
  latestGuides: JournalPostRecord[]
}

const WHAT_TO_BRING_ITEMS = [
  {
    title: 'Your Saree, Blouse Piece or Fabric',
    detail:
      'Bring the fabric you plan to stitch—whether an uncut blouse piece, pre-cut piece for Aari work alone, chudi set or lehenga yardage.',
  },
  {
    title: 'A Reference Garment (If You Have One)',
    detail:
      'A well-fitting blouse or chudi top—or one whose shoulder, neckline or armhole fit you want improved—helps us measure accurately.',
  },
  {
    title: 'Saved Design Photos on Your Phone',
    detail:
      'Share necklines, sleeve shapes or motifs you like so we can compare placement against your saree border or dupatta drape.',
  },
  {
    title: 'Planned Footwear for Lehenga Fittings',
    detail:
      'Bring the heels or flats you expect to wear at the function so skirt length is checked before the hem is stitched.',
  },
  {
    title: 'Your Function or Wedding Date',
    detail:
      'Sharing your ceremony or event date helps us check schedule availability before confirming stitching or bridal Aari work.',
  },
  {
    title: 'Jewellery Photos for Bridal Blouses',
    detail:
      'A quick photo of your bridal necklace or choker helps align neckline depth and embroidery framing.',
  },
]

export function HomeView({ initialDesigns, latestGuides }: HomeViewProps) {
  const [selectedDesign, setSelectedDesign] = useState<DesignRecord | null>(null)
  const [isBookingOpen, setIsBookingOpen] = useState<boolean>(false)
  const [preselectedCode, setPreselectedCode] = useState<string>('')

  const waUrl = createWhatsAppLink({ type: 'general' })
  const directionsUrl = getDirectionsUrl()
  const displayLocation = getDisplayLocation()

  const handleOpenBooking = (code?: string) => {
    if (code) setPreselectedCode(code)
    setIsBookingOpen(true)
  }

  const handleNextDesign = () => {
    if (!selectedDesign) return
    const currentIndex = initialDesigns.findIndex((d) => d.id === selectedDesign.id)
    if (currentIndex !== -1 && currentIndex < initialDesigns.length - 1) {
      setSelectedDesign(initialDesigns[currentIndex + 1])
    } else {
      setSelectedDesign(initialDesigns[0])
    }
  }

  const handlePrevDesign = () => {
    if (!selectedDesign) return
    const currentIndex = initialDesigns.findIndex((d) => d.id === selectedDesign.id)
    if (currentIndex > 0) {
      setSelectedDesign(initialDesigns[currentIndex - 1])
    } else {
      setSelectedDesign(initialDesigns[initialDesigns.length - 1])
    }
  }

  return (
    <main className="min-h-screen bg-ivory text-charcoal flex flex-col justify-between selection:bg-maroon selection:text-ivory">
      <Navbar />

      {/* 1. Hero + Real Customer Showcase */}
      <HeroSection onOpenBooking={(code) => handleOpenBooking(code)} />

      {/* 2. Seven Confirmed Tailoring & Embroidery Services */}
      <section
        id="services"
        aria-label="Tailoring and Aari Services"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 w-full border-t border-surface-border"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-surface-border pb-6 mb-10">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Scissors className="w-4 h-4 text-maroon" />
              <Caption>Women &amp; Girls Only • {SITE_CONFIG.locality}, {SITE_CONFIG.city}</Caption>
            </div>
            <Heading level={2} variant="serif" italic className="text-3xl sm:text-5xl text-charcoal">
              Our Tailoring &amp; Aari Services
            </Heading>
          </div>
          <Link
            href="/services/"
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-maroon font-bold hover:underline"
          >
            <span>Compare All 7 Services</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
          {SERVICES_LIST.map((service, idx) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}/`}
              className="group p-6 bg-surface-card rounded-sm border border-surface-border hover:border-maroon/60 transition-all hover:-translate-y-1 hover:shadow-lg flex flex-col justify-between space-y-5"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-[11px] font-mono">
                  <span className="text-charcoal-subtle">0{idx + 1}</span>
                  {service.slug === 'aari-work' && (
                    <span className="px-2 py-0.5 rounded bg-maroon-light text-maroon font-bold uppercase text-[10px]">
                      Work Alone Option
                    </span>
                  )}
                </div>
                <h3 className="font-serif text-xl font-semibold text-charcoal group-hover:text-maroon transition-colors">
                  {service.name}
                </h3>
                <p className="text-xs sm:text-sm font-sans text-charcoal-muted leading-relaxed">
                  {service.summary}
                </p>
              </div>

              <div className="pt-3 border-t border-surface-border/70 flex items-center justify-between text-xs font-mono uppercase tracking-wider text-maroon font-semibold">
                <span>{service.ctaLabel}</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}

          {/* Quick Enquiry Card */}
          <div className="p-6 bg-charcoal text-ivory rounded-sm border border-charcoal flex flex-col justify-between space-y-5">
            <div className="space-y-2.5">
              <div className="flex items-center gap-1.5 text-gold text-[11px] font-mono uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Need Advice First?</span>
              </div>
              <h3 className="font-serif text-xl font-semibold">
                Unsure Between Stitching &amp; Aari Alone?
              </h3>
              <p className="text-xs sm:text-sm font-sans text-ivory/80 leading-relaxed">
                Tell us whether your blouse piece is uncut, cut or stitched, or share your event date to check next steps.
              </p>
            </div>
            <button
              type="button"
              onClick={() => handleOpenBooking()}
              className="w-full inline-flex items-center justify-center gap-2 bg-maroon hover:bg-maroon-hover text-white px-4 py-3 rounded text-xs font-mono uppercase tracking-wider font-bold transition-colors"
            >
              <span>Enquire About Stitching</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* 3. Real Studio Work Gallery Preview */}
      <ImageWall
        designs={initialDesigns}
        onSelectDesign={(design) => setSelectedDesign(design)}
        onOpenBooking={(code) => handleOpenBooking(code)}
      />

      {/* 4. Practical "What to Bring" Section */}
      <section
        id="what-to-bring"
        aria-label="What to bring to your tailoring consultation"
        className="w-full bg-surface-card border-y border-surface-border py-16 sm:py-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-3xl space-y-3">
            <Caption>Before You Visit • {SITE_CONFIG.locality}, {SITE_CONFIG.city}</Caption>
            <Heading level={2} variant="serif" italic className="text-3xl sm:text-5xl text-charcoal">
              What to Bring for a Smooth Fitting
            </Heading>
            <Body size="base" tone="muted">
              A few everyday items help us confirm placement, comfort and measurements quickly—whether you are stitching for yourself or enquiring as a parent or guardian for a girl’s outfit.
            </Body>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {WHAT_TO_BRING_ITEMS.map((item) => (
              <div
                key={item.title}
                className="p-6 bg-ivory rounded-sm border border-surface-border space-y-2"
              >
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-maroon shrink-0 mt-1" />
                  <h3 className="font-serif text-lg font-semibold text-charcoal">
                    {item.title}
                  </h3>
                </div>
                <p className="text-xs sm:text-sm font-sans text-charcoal-muted leading-relaxed pl-6">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Latest Tailoring & Fit Guides (Journal) */}
      <section
        aria-label="Latest Fitting and Design Guides"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 w-full"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-surface-border pb-6 mb-10">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-maroon" />
              <Caption>Practical Guides • Dressmaker Notes</Caption>
            </div>
            <Heading level={2} variant="serif" italic className="text-3xl sm:text-5xl text-charcoal">
              Latest Fitting &amp; Design Guides
            </Heading>
          </div>
          <Link
            href="/journal/"
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-maroon font-bold hover:underline"
          >
            <span>Read All Guides</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {latestGuides.slice(0, 3).map((guide) => (
            <Link
              key={guide.id}
              href={`/journal/${guide.slug}/`}
              className="group bg-surface-card rounded-sm border border-surface-border overflow-hidden hover:border-maroon/50 transition-all hover:-translate-y-1 hover:shadow-lg flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[16/10] bg-ivory overflow-hidden">
                  <OptimizedImage
                    src={guide.imageUrl}
                    alt={guide.imageAlt}
                    width={600}
                    height={375}
                    aspectRatio={16 / 10}
                    quality={70}
                    sizes="(max-width: 767px) 92vw, (max-width: 1023px) 46vw, 31vw"
                    className="group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 font-mono text-[10px] uppercase font-bold px-2.5 py-0.5 bg-charcoal/90 text-ivory rounded">
                    {guide.categoryLabel}
                  </span>
                </div>
                <div className="p-5 space-y-2">
                  <div className="flex items-center gap-2 text-[11px] font-mono text-charcoal-subtle">
                    <Calendar className="w-3 h-3" />
                    <span>{guide.publishDate}</span>
                    <span>•</span>
                    <span>{guide.readTime}</span>
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-charcoal group-hover:text-maroon transition-colors line-clamp-2">
                    {guide.headline}
                  </h3>
                  <p className="text-xs font-sans text-charcoal-muted line-clamp-2 leading-relaxed">
                    {guide.cardExcerpt}
                  </p>
                </div>
              </div>
              <div className="px-5 pb-5 pt-2 flex items-center justify-between text-xs font-mono text-maroon font-semibold">
                <span>Read Guide</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 6. Practical Studio FAQs */}
      <TestimonialsAndFAQ />

      {/* 7. Local Visit & Contact Section */}
      <section
        id="visit"
        aria-label="Visit Sree Star in Rathinapuri, Coimbatore"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full"
      >
        <div className="bg-surface-card border border-surface-border rounded-sm p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-2 text-maroon">
              <MapPin className="w-4 h-4" />
              <Caption>{SITE_CONFIG.listingName} • {SITE_CONFIG.city}</Caption>
            </div>
            <Heading level={2} variant="serif" italic className="text-2xl sm:text-4xl text-charcoal">
              Visit Sree Star in Rathinapuri, Coimbatore
            </Heading>
            <p className="font-sans text-sm text-charcoal-muted leading-relaxed">
              Located in <strong>{displayLocation}</strong>. Serving women and girls with saree blouse stitching, grand designer blouses, bridal blouses, Aari work (including work alone), custom embroidery, lehengas and chudidars.
            </p>
            <div className="space-y-1.5 text-xs font-mono text-charcoal-muted">
              {SITE_CONFIG.openingHours && (
                <p>
                  <strong className="text-charcoal">Hours:</strong> {SITE_CONFIG.openingHours}
                </p>
              )}
              {SITE_CONFIG.phone && (
                <p>
                  <strong className="text-charcoal">Phone:</strong>{' '}
                  <a href={`tel:${SITE_CONFIG.phone}`} className="text-maroon font-bold hover:underline">
                    {SITE_CONFIG.phone}
                  </a>
                </p>
              )}
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-3">
            <button
              type="button"
              onClick={() => handleOpenBooking()}
              className="w-full inline-flex items-center justify-center gap-2 bg-maroon hover:bg-maroon-hover text-white px-5 py-3.5 rounded font-mono text-xs uppercase tracking-wider font-bold transition-colors"
            >
              <Scissors className="w-4 h-4" />
              <span>Enquire About Stitching</span>
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('directions_click', { page: '/' })}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-3 bg-ivory hover:bg-surface border border-surface-border rounded font-mono text-xs uppercase tracking-wider text-charcoal font-semibold transition-colors"
              >
                <MapPin className="w-3.5 h-3.5 text-maroon" />
                <span>Get Directions</span>
                <ExternalLink className="w-3 h-3" />
              </a>

              {waUrl ? (
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('whatsapp_click', { page: '/' })}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-3 bg-emerald-700 hover:bg-emerald-800 text-white rounded font-mono text-xs uppercase tracking-wider font-semibold transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </a>
              ) : (
                <Link
                  href="/contact/"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-3 bg-ivory hover:bg-surface border border-surface-border rounded font-mono text-xs uppercase tracking-wider text-charcoal font-semibold transition-colors"
                >
                  <span>Visit &amp; Contact</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Modals */}
      <DesignLightbox
        design={selectedDesign}
        onClose={() => setSelectedDesign(null)}
        onNext={handleNextDesign}
        onPrev={handlePrevDesign}
        onOpenBooking={(code) => handleOpenBooking(code)}
      />

      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => {
          setIsBookingOpen(false)
          setPreselectedCode('')
        }}
        preselectedDesignCode={preselectedCode}
      />

      {/* Footer */}
      <footer id="contact" className="w-full border-t border-surface-border pt-12 pb-8 bg-surface-card/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-xs font-mono">
            <div>
              <span className="text-[10px] uppercase font-bold tracking-widest text-maroon block mb-3">
                Services
              </span>
              <ul className="space-y-2 text-charcoal-muted">
                <li>
                  <Link href="/services/blouse-stitching/" className="hover:text-maroon transition-colors">
                    Saree Blouse Stitching
                  </Link>
                </li>
                <li>
                  <Link href="/services/grand-blouse-designs/" className="hover:text-maroon transition-colors">
                    Grand Designer Blouses
                  </Link>
                </li>
                <li>
                  <Link href="/services/bridal-blouse-stitching/" className="hover:text-maroon transition-colors">
                    Bridal &amp; Wedding Blouses
                  </Link>
                </li>
                <li>
                  <Link href="/services/aari-work/" className="hover:text-maroon transition-colors">
                    Aari Work (Alone or Stitched)
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <span className="text-[10px] uppercase font-bold tracking-widest text-maroon block mb-3">
                More Services
              </span>
              <ul className="space-y-2 text-charcoal-muted">
                <li>
                  <Link href="/services/embroidery/" className="hover:text-maroon transition-colors">
                    Custom Embroidery
                  </Link>
                </li>
                <li>
                  <Link href="/services/lehenga-stitching/" className="hover:text-maroon transition-colors">
                    Lehenga Stitching
                  </Link>
                </li>
                <li>
                  <Link href="/services/chudidar-stitching/" className="hover:text-maroon transition-colors">
                    Chudi &amp; Chudidar Stitching
                  </Link>
                </li>
                <li>
                  <Link href="/gallery/" className="hover:text-maroon transition-colors">
                    Our Work Gallery
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <span className="text-[10px] uppercase font-bold tracking-widest text-maroon block mb-3">
                Journal &amp; Languages
              </span>
              <ul className="space-y-2 text-charcoal-muted">
                <li>
                  <Link href="/journal/" className="hover:text-maroon transition-colors">
                    All Fitting &amp; Design Guides
                  </Link>
                </li>
                <li>
                  <Link href="/journal/saree-blouse-fitting-checklist/" className="hover:text-maroon transition-colors">
                    Blouse Fitting Checklist
                  </Link>
                </li>
                <li>
                  <Link href="/journal/aari-work-blouse-cost/" className="hover:text-maroon transition-colors">
                    Aari Work Cost Factors
                  </Link>
                </li>
                <li>
                  <Link href="/ta/" className="hover:text-maroon transition-colors font-semibold text-charcoal">
                    தமிழ் பதிப்பு (Tamil)
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <span className="text-[10px] uppercase font-bold tracking-widest text-maroon block mb-3">
                Visit &amp; Contact
              </span>
              <p className="text-charcoal font-semibold">{SITE_CONFIG.listingName}</p>
              <p className="text-charcoal-muted leading-relaxed mt-1">
                {displayLocation}
              </p>
              {SITE_CONFIG.openingHours && (
                <p className="text-[11px] text-maroon mt-1.5">{SITE_CONFIG.openingHours}</p>
              )}
              {SITE_CONFIG.phone && (
                <a
                  href={`tel:${SITE_CONFIG.phone}`}
                  className="inline-flex items-center gap-1 text-charcoal font-bold mt-2 hover:text-maroon"
                >
                  <Phone className="w-3 h-3" />
                  <span>{SITE_CONFIG.phone}</span>
                </a>
              )}
              <div className="mt-2">
                <Link href="/contact/" className="text-maroon font-semibold hover:underline">
                  Directions &amp; Enquiry →
                </Link>
              </div>
            </div>
          </div>
        </div>

        <GiantWordmark
          text={SITE_CONFIG.shopName.toUpperCase()}
          cityNote={`${SITE_CONFIG.locality}, ${SITE_CONFIG.city}`}
          variant="footer"
        />
      </footer>
    </main>
  )
}
