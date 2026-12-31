import React from 'react'
import Link from 'next/link'
import { Navbar } from '@/components/navigation/Navbar'
import { Heading, Body, Caption } from '@/components/ui/typography'
import { BookingForm } from '@/components/booking/BookingForm'
import { SITE_CONFIG, getDisplayLocation, getDirectionsUrl } from '@/lib/constants'
import { buildPageMetadata } from '@/lib/seo'
import { createWhatsAppLink } from '@/lib/whatsapp'
import { JsonLd, getBreadcrumbSchema } from '@/lib/schema'
import {
  ArrowLeft,
  Clock,
  ExternalLink,
  Instagram,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  ShieldCheck,
} from 'lucide-react'

export const revalidate = 60

export const metadata = buildPageMetadata({
  title: 'Visit Sree Star in Rathinapuri, Coimbatore',
  description:
    'Find Sree Star fashion designer in PM Samy Colony, Rathinapuri, Coimbatore. Check directions, verified studio details and send a stitching or Aari work enquiry.',
  path: '/contact/',
  tamilEquivalentPath: '/ta/contact/',
})

export default function ContactPage() {
  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Visit & Contact', url: '/contact/' },
  ]

  const displayLocation = getDisplayLocation()
  const directionsUrl = getDirectionsUrl()
  const waHref = createWhatsAppLink({ type: 'general' })

  return (
    <div className="min-h-screen bg-ivory text-charcoal flex flex-col justify-between selection:bg-maroon selection:text-ivory">
      <JsonLd schema={getBreadcrumbSchema(breadcrumbs)} />
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-32 pb-24 w-full space-y-12">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-surface-border pb-4">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-charcoal-muted">
            <Link href="/" className="hover:text-maroon transition-colors inline-flex items-center gap-1.5">
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Home</span>
            </Link>
            <span className="text-surface-border">/</span>
            <span className="text-maroon font-semibold">Visit &amp; Contact</span>
          </div>

          <Link
            href="/ta/contact/"
            hrefLang="ta-IN"
            className="text-xs font-sans text-maroon font-semibold hover:underline"
          >
            தமிழில் பார்க்க (Tamil) →
          </Link>
        </div>

        {/* Header */}
        <div className="max-w-4xl space-y-3">
          <div className="flex items-center gap-2 text-maroon">
            <MapPin className="w-4 h-4" />
            <Caption>{SITE_CONFIG.listingName} • {SITE_CONFIG.locality}, {SITE_CONFIG.city}</Caption>
          </div>
          <Heading level={1} variant="serif" italic className="text-4xl sm:text-6xl text-charcoal">
            Visit Sree Star in Rathinapuri, Coimbatore
          </Heading>
          <Body size="lg" tone="muted" className="max-w-2xl">
            Bring your saree, blouse piece, chudi fabric or lehenga material to discuss fit, placement and dates—or send an enquiry below before visiting.
          </Body>
        </div>

        {/* Two-Column Layout: Studio Info & Directions + Enquiry Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Verified Location & Accessible Directions */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-surface-card p-6 rounded-sm border border-surface-border space-y-4 text-xs font-mono">
              <div className="border-b border-surface-border pb-3">
                <h2 className="font-serif text-xl font-semibold text-charcoal">
                  Studio Location &amp; Details
                </h2>
              </div>

              <div className="space-y-4 font-sans text-sm">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-maroon shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-charcoal">{SITE_CONFIG.listingName}</p>
                    <p className="text-charcoal-muted leading-relaxed">{displayLocation}</p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Navigation className="w-4 h-4 text-maroon shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-charcoal">Text Directions</p>
                    <p className="text-charcoal-muted leading-relaxed">
                      Located in {SITE_CONFIG.locality}, {SITE_CONFIG.city}, Tamil Nadu. Use the directions link below to open the neighbourhood route on Google Maps, or confirm exact street instructions before starting out.
                    </p>
                  </div>
                </div>

                {SITE_CONFIG.openingHours && (
                  <div className="flex items-start gap-2.5">
                    <Clock className="w-4 h-4 text-maroon shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold text-charcoal">Opening Hours</p>
                      <p className="text-charcoal-muted">{SITE_CONFIG.openingHours}</p>
                    </div>
                  </div>
                )}

                {SITE_CONFIG.phone && (
                  <div className="flex items-start gap-2.5">
                    <Phone className="w-4 h-4 text-maroon shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold text-charcoal">Phone</p>
                      <a href={`tel:${SITE_CONFIG.phone}`} className="text-maroon font-bold hover:underline">
                        {SITE_CONFIG.phone}
                      </a>
                    </div>
                  </div>
                )}

                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-maroon shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-charcoal">Who We Serve</p>
                    <p className="text-charcoal-muted">
                      Women and girls only. Services include saree blouse stitching, grand designer blouses, bridal blouses, Aari work (including work alone), embroidery, lehenga stitching and chudidar stitching.
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-surface-border flex flex-col gap-2.5">
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 bg-charcoal hover:bg-maroon text-ivory rounded text-xs font-mono uppercase tracking-wider font-bold transition-colors"
                >
                  <Navigation className="w-4 h-4 text-gold" />
                  <span>Open Directions in Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                {waHref && (
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 bg-emerald-700 hover:bg-emerald-800 text-white rounded text-xs font-mono uppercase tracking-wider font-bold transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Message on WhatsApp</span>
                  </a>
                )}

                {SITE_CONFIG.instagram && (
                  <a
                    href={`https://instagram.com/${SITE_CONFIG.instagram}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 border border-surface-border bg-ivory text-charcoal hover:border-maroon rounded text-xs font-mono uppercase tracking-wider transition-colors"
                  >
                    <Instagram className="w-4 h-4 text-maroon" />
                    <span>@{SITE_CONFIG.instagram}</span>
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Enquiry Form */}
          <div id="enquiry" className="lg:col-span-7 space-y-4">
            <div className="border-b border-surface-border pb-3">
              <Caption>Service Selector &amp; Enquiry</Caption>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-charcoal mt-1">
                Ask About Stitching or Aari Work
              </h2>
            </div>
            <BookingForm />
          </div>
        </div>
      </main>
    </div>
  )
}
