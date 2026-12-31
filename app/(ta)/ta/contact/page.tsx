import React from 'react'
import Link from 'next/link'
import { Navbar } from '@/components/navigation/Navbar'
import { BookingForm } from '@/components/booking/BookingForm'
import { SITE_CONFIG, getDisplayLocation, getDirectionsUrl } from '@/lib/constants'
import { buildPageMetadata } from '@/lib/seo'
import { createWhatsAppLink } from '@/lib/whatsapp'
import { JsonLd, getBreadcrumbSchema } from '@/lib/schema'
import { ArrowLeft, Clock, ExternalLink, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react'

export const revalidate = 60

export const metadata = buildPageMetadata({
  title: 'ரத்தினபுரி, கோயம்புத்தூர் ஸ்ரீ ஸ்டார் முகவரி & தொடர்பு',
  description:
    'பி.எம். சாமி காலனி, ரத்தினபுரி, கோயம்புத்தூரில் உள்ள Sree Star fashion designer நிலையத்தின் முகவரி, வழித்தடம் மற்றும் தையல் விசாரணை.',
  path: '/ta/contact/',
  englishEquivalentPath: '/contact/',
})

export default function TamilContactPage() {
  const displayLocation = getDisplayLocation()
  const directionsUrl = getDirectionsUrl()
  const waHref = createWhatsAppLink({ type: 'general' })
  const breadcrumbs = [
    { name: 'முகப்பு', url: '/ta/' },
    { name: 'முகவரி & தொடர்பு', url: '/ta/contact/' },
  ]

  return (
    <div className="min-h-screen bg-ivory text-charcoal flex flex-col justify-between">
      <JsonLd schema={getBreadcrumbSchema(breadcrumbs)} />
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-32 pb-24 w-full space-y-12">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-surface-border pb-4 text-xs">
          <div className="inline-flex items-center gap-2 text-charcoal-muted">
            <Link href="/ta/" className="hover:text-maroon inline-flex items-center gap-1">
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>முகப்பு</span>
            </Link>
            <span>/</span>
            <span className="text-maroon font-semibold">முகவரி &amp; தொடர்பு</span>
          </div>
          <Link href="/contact/" hrefLang="en-IN" className="text-maroon font-semibold hover:underline">
            English Version →
          </Link>
        </div>

        <div className="max-w-4xl space-y-3">
          <h1 className="font-serif italic text-3xl sm:text-5xl text-charcoal leading-tight">
            ரத்தினபுரி, கோயம்புத்தூர் ஸ்ரீ ஸ்டாரை நேரில் சந்திக்க
          </h1>
          <p className="text-sm sm:text-base text-charcoal-muted leading-relaxed">
            உங்கள் புடவை, பிளவுஸ் துணி, சுடிதார் அல்லது லெஹங்கா துணியுடன் நேரில் வரவும் அல்லது கீழே உள்ள படிவத்தில் விவரங்களை அனுப்பவும்.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 bg-surface-card p-6 rounded-sm border border-surface-border space-y-4">
            <h2 className="font-serif text-xl font-semibold text-charcoal border-b border-surface-border pb-3">
              நிலைய முகவரி &amp; வழித்தடம்
            </h2>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-maroon shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-charcoal">{SITE_CONFIG.listingName}</p>
                  <p className="text-charcoal-muted">{displayLocation}</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Navigation className="w-4 h-4 text-maroon shrink-0 mt-1" />
                <p className="text-charcoal-muted">
                  கோயம்புத்தூர் ரத்தினபுரி பி.எம். சாமி காலனியில் அமைந்துள்ளது. Google Maps வழித்தட இணைப்பைப் பயன்படுத்திப் பகுதியை அடையலாம்.
                </p>
              </div>
              {SITE_CONFIG.openingHours && (
                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-maroon shrink-0 mt-1" />
                  <p className="text-charcoal-muted">{SITE_CONFIG.openingHours}</p>
                </div>
              )}
              {SITE_CONFIG.phone && (
                <div className="flex items-start gap-2.5">
                  <Phone className="w-4 h-4 text-maroon shrink-0 mt-1" />
                  <a href={`tel:${SITE_CONFIG.phone}`} className="text-maroon font-bold hover:underline">
                    {SITE_CONFIG.phone}
                  </a>
                </div>
              )}
            </div>

            <div className="pt-2 flex flex-col gap-2.5">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 bg-charcoal text-white rounded text-xs font-semibold"
              >
                <Navigation className="w-4 h-4 text-gold" />
                <span>Google Maps வழித்தடம்</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              {waHref && (
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 bg-emerald-700 text-white rounded text-xs font-semibold"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp-ல் விசாரிக்க</span>
                </a>
              )}
            </div>
          </div>

          <div className="lg:col-span-7">
            <BookingForm />
          </div>
        </div>
      </main>
    </div>
  )
}
