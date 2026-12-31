import React from 'react'
import Link from 'next/link'
import { Navbar } from '@/components/navigation/Navbar'
import { Heading, Body, Caption } from '@/components/ui/typography'
import { SERVICES_LIST } from '@/data/services'
import { SITE_CONFIG } from '@/lib/constants'
import { buildPageMetadata } from '@/lib/seo'
import { JsonLd, getBreadcrumbSchema } from '@/lib/schema'
import { BookingForm } from '@/components/booking/BookingForm'
import { ArrowLeft, ArrowRight, CheckCircle2, Scissors, Sparkles } from 'lucide-react'

export const revalidate = 60

export const metadata = buildPageMetadata({
  title: `Women’s Tailoring & Aari Services in Coimbatore | ${SITE_CONFIG.shopName}`,
  description:
    'Choose between saree blouse stitching, grand designer blouses, bridal blouses, Aari work alone, custom embroidery, lehenga stitching and chudidar stitching at Sree Star in Rathinapuri, Coimbatore.',
  path: '/services/',
})

export default function ServicesIndexPage() {
  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Services', url: '/services/' },
  ]

  return (
    <div className="min-h-screen bg-ivory text-charcoal flex flex-col justify-between selection:bg-maroon selection:text-ivory">
      <JsonLd schema={getBreadcrumbSchema(breadcrumbs)} />
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-32 pb-24 w-full space-y-16">
        <div className="flex items-center justify-between border-b border-surface-border pb-4">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-charcoal-muted">
            <Link href="/" className="hover:text-maroon transition-colors inline-flex items-center gap-1.5">
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Home</span>
            </Link>
            <span className="text-surface-border">/</span>
            <span className="text-maroon font-semibold">Services</span>
          </div>
          <span className="font-mono text-xs text-charcoal-subtle">
            {SITE_CONFIG.audience}
          </span>
        </div>

        {/* Header */}
        <div className="max-w-4xl space-y-4">
          <div className="flex items-center gap-2 text-maroon">
            <Scissors className="w-4 h-4" />
            <Caption>{SITE_CONFIG.listingName} • {SITE_CONFIG.locality}, {SITE_CONFIG.city}</Caption>
          </div>
          <Heading level={1} variant="serif" italic className="text-4xl sm:text-6xl text-charcoal">
            Tailoring, Embroidery &amp; Aari Services for Women and Girls
          </Heading>
          <Body size="lg" tone="muted" className="max-w-2xl">
            Not sure whether to ask for stitching, Aari work alone, or a combined bridal or lehenga enquiry? Compare our seven confirmed services below before sending your fabric details.
          </Body>
        </div>

        {/* Choosing Between Stitching, Embroidery Only & Combined Enquiry */}
        <section aria-label="How to choose your enquiry type" className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="p-6 bg-surface-card rounded-sm border border-surface-border space-y-2.5">
            <span className="font-mono text-[10px] uppercase tracking-widest text-maroon font-bold">Option 01</span>
            <h2 className="font-serif text-xl font-semibold text-charcoal">Stitching Only</h2>
            <p className="text-xs sm:text-sm font-sans text-charcoal-muted leading-relaxed">
              Ideal for everyday cotton or silk saree blouses, grand cuts without extra handwork, chudi sets and custom lehengas where fit, lining and neckline structure are the main focus.
            </p>
            <Link href="/services/blouse-stitching/" className="inline-flex items-center gap-1 text-xs font-mono text-maroon font-bold pt-1 hover:underline">
              <span>Explore Blouse Stitching</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="p-6 bg-surface-card rounded-sm border border-maroon/40 space-y-2.5">
            <span className="font-mono text-[10px] uppercase tracking-widest text-maroon font-bold">Option 02</span>
            <h2 className="font-serif text-xl font-semibold text-charcoal">Aari Work Alone</h2>
            <p className="text-xs sm:text-sm font-sans text-charcoal-muted leading-relaxed">
              Already have a preferred tailor or an existing blouse piece? Tell us whether your fabric is uncut, already cut or stitched so we can check motif placement and feasibility first.
            </p>
            <Link href="/services/aari-work/" className="inline-flex items-center gap-1 text-xs font-mono text-maroon font-bold pt-1 hover:underline">
              <span>See Aari Work Options</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="p-6 bg-surface-card rounded-sm border border-surface-border space-y-2.5">
            <span className="font-mono text-[10px] uppercase tracking-widest text-maroon font-bold">Option 03</span>
            <h2 className="font-serif text-xl font-semibold text-charcoal">Combined Design &amp; Stitching</h2>
            <p className="text-xs sm:text-sm font-sans text-charcoal-muted leading-relaxed">
              Best for muhurtham bridal blouses, grand function blouses, embroidered chudi yokes and custom lehengas where pattern lines and embroidery placement are planned together.
            </p>
            <Link href="/services/bridal-blouse-stitching/" className="inline-flex items-center gap-1 text-xs font-mono text-maroon font-bold pt-1 hover:underline">
              <span>Plan Bridal or Grand Blouse</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </section>

        {/* All 7 Confirmed Services Directory */}
        <section aria-label="All seven services" className="space-y-8">
          <div className="border-b border-surface-border pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <Caption>Confirmed Services</Caption>
              <h2 className="font-serif text-2xl sm:text-4xl font-semibold text-charcoal mt-1">
                Explore Each Service in Detail
              </h2>
            </div>
            <Link href="/gallery/" className="text-xs font-mono uppercase tracking-wider text-maroon font-bold hover:underline">
              Browse Real Photos in Our Work →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SERVICES_LIST.map((svc, idx) => (
              <div
                key={svc.slug}
                className="bg-surface-card rounded-sm border border-surface-border p-6 sm:p-8 flex flex-col justify-between space-y-6 hover:border-maroon/50 transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-charcoal-subtle">0{idx + 1} • {svc.shortLabel}</span>
                    {svc.tamilEquivalentPath && (
                      <Link
                        href={svc.tamilEquivalentPath}
                        className="text-[11px] font-sans text-maroon hover:underline"
                      >
                        தமிழில் பார்க்க
                      </Link>
                    )}
                  </div>
                  <h3 className="font-serif text-2xl font-semibold text-charcoal">
                    <Link href={`/services/${svc.slug}/`} className="hover:text-maroon transition-colors">
                      {svc.name}
                    </Link>
                  </h3>
                  <p className="text-sm font-sans text-charcoal-muted leading-relaxed">
                    {svc.summary}
                  </p>
                  <ul className="space-y-1.5 pt-2">
                    {svc.whatToBring.slice(0, 3).map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs text-charcoal-muted font-sans">
                        <CheckCircle2 className="w-3.5 h-3.5 text-maroon shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-surface-border/70 flex flex-wrap items-center justify-between gap-3">
                  <Link
                    href={`/services/${svc.slug}/`}
                    className="inline-flex items-center gap-2 bg-charcoal hover:bg-maroon text-ivory px-4 py-2.5 rounded text-xs font-mono uppercase tracking-wider font-semibold transition-colors"
                  >
                    <span>{svc.ctaLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    href={`/journal/${svc.guideSlug}/`}
                    className="text-xs font-mono text-maroon hover:underline"
                  >
                    Read Fit Guide →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Direct Enquiry Section */}
        <section id="enquiry" aria-label="Send a service enquiry" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-4">
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-2 text-maroon">
              <Sparkles className="w-4 h-4" />
              <Caption>Start an Enquiry</Caption>
            </div>
            <Heading level={2} variant="serif" italic className="text-3xl text-charcoal">
              Ask About Stitching or Aari Work
            </Heading>
            <Body size="sm" tone="muted">
              Select the service you are considering, note whether you are bringing a saree, blouse piece or chudi material, and mention your function date if you have one.
            </Body>
          </div>
          <div className="lg:col-span-7">
            <BookingForm />
          </div>
        </section>
      </main>
    </div>
  )
}
