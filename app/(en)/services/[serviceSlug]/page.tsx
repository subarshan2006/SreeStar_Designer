import React from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Navbar } from '@/components/navigation/Navbar'
import { Heading, Body, Caption } from '@/components/ui/typography'
import { OptimizedImage } from '@/components/ui/OptimizedImage'
import { BookingForm } from '@/components/booking/BookingForm'
import { AariServiceInteractive } from '@/components/services/AariServiceInteractive'
import { SERVICES_LIST, getServiceBySlug } from '@/data/services'
import { getDesignsByServiceCategory } from '@/lib/api'
import { SITE_CONFIG } from '@/lib/constants'
import { buildPageMetadata, generateSeoAltText } from '@/lib/seo'
import { createWhatsAppLink } from '@/lib/whatsapp'
import { JsonLd, getBreadcrumbSchema, getServiceSchema } from '@/lib/schema'
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  MessageCircle,
  Scissors,
  ShieldCheck,
} from 'lucide-react'

export const revalidate = 60

export async function generateStaticParams() {
  return SERVICES_LIST.map((s) => ({
    serviceSlug: s.slug,
  }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ serviceSlug: string }>
}) {
  const { serviceSlug } = await params
  const service = getServiceBySlug(serviceSlug)

  if (!service) {
    return {
      title: `Service Not Found | ${SITE_CONFIG.shopName}`,
    }
  }

  return buildPageMetadata({
    title: service.browserTitle,
    description: service.metaDescription,
    path: `/services/${service.slug}/`,
    tamilEquivalentPath: service.tamilEquivalentPath,
  })
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ serviceSlug: string }>
}) {
  const { serviceSlug } = await params
  const service = getServiceBySlug(serviceSlug)

  if (!service) {
    notFound()
  }

  const samples = (await getDesignsByServiceCategory(service.galleryCategory)).slice(0, 4)

  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Services', url: '/services/' },
    { name: service.name, url: `/services/${service.slug}/` },
  ]

  const waHref = createWhatsAppLink({
    type: service.whatsappContext,
    serviceName: service.name,
  })

  const defaultEnquiryType =
    service.slug === 'aari-work'
      ? 'Aari Work Only'
      : service.slug === 'bridal-blouse-stitching'
      ? 'Bridal / Wedding Blouse'
      : service.slug === 'grand-blouse-designs'
      ? 'Grand Designer Blouse'
      : service.slug === 'embroidery'
      ? 'Custom Embroidery'
      : service.slug === 'lehenga-stitching'
      ? 'Lehenga Stitching'
      : service.slug === 'chudidar-stitching'
      ? 'Chudi / Chudidar Stitching'
      : 'Saree Blouse Stitching'

  return (
    <div className="min-h-screen bg-ivory text-charcoal flex flex-col justify-between selection:bg-maroon selection:text-ivory">
      <JsonLd schema={getBreadcrumbSchema(breadcrumbs)} />
      <JsonLd
        schema={getServiceSchema({
          name: service.name,
          description: service.metaDescription,
          url: `/services/${service.slug}/`,
        })}
      />
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-32 pb-24 w-full space-y-14">
        {/* Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-surface-border pb-4">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-charcoal-muted">
            <Link href="/" className="hover:text-maroon transition-colors inline-flex items-center gap-1.5">
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Home</span>
            </Link>
            <span className="text-surface-border">/</span>
            <Link href="/services/" className="hover:text-maroon transition-colors">
              Services
            </Link>
            <span className="text-surface-border">/</span>
            <span className="text-maroon font-semibold">{service.shortLabel}</span>
          </div>

          {service.tamilEquivalentPath && (
            <Link
              href={service.tamilEquivalentPath}
              hrefLang="ta-IN"
              className="text-xs font-sans text-maroon font-semibold hover:underline"
            >
              தமிழ் பதிப்பு (Read in Tamil) →
            </Link>
          )}
        </div>

        {/* Hero Header */}
        <div className="max-w-4xl space-y-4">
          <div className="flex items-center gap-2 text-maroon">
            <Scissors className="w-4 h-4" />
            <Caption>{SITE_CONFIG.shopName} • {SITE_CONFIG.locality}, {SITE_CONFIG.city}</Caption>
          </div>
          <Heading level={1} variant="serif" italic className="text-4xl sm:text-5xl lg:text-6xl text-charcoal">
            {service.h1}
          </Heading>
          <Body size="lg" tone="muted" className="leading-relaxed">
            {service.introParagraph}
          </Body>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <a
              href="#service-enquiry"
              className="inline-flex items-center gap-2 bg-maroon hover:bg-maroon-hover text-white px-5 py-3 rounded text-xs font-mono uppercase tracking-wider font-bold transition-colors"
            >
              <span>{service.ctaLabel}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
            {waHref && (
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-emerald-700 text-emerald-800 hover:bg-emerald-700 hover:text-white px-5 py-3 rounded text-xs font-mono uppercase tracking-wider font-bold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Ask on WhatsApp</span>
              </a>
            )}
            <Link
              href={`/journal/${service.guideSlug}/`}
              className="inline-flex items-center gap-1.5 text-xs font-mono text-charcoal hover:text-maroon underline underline-offset-4 px-2 py-2"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Read: {service.guideTitle}</span>
            </Link>
          </div>
        </div>

        {/* Highlighted Q&A for Aari Work Alone */}
        {service.aariFaqHighlight && (
          <section
            aria-label="Aari work only FAQ and choices"
            className="space-y-6 bg-ivory-dark/40 p-6 sm:p-8 rounded-sm border border-surface-border"
          >
            <div className="max-w-3xl space-y-2">
              <span className="font-mono text-xs uppercase tracking-widest text-maroon font-bold">
                Direct Answer
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-charcoal">
                {service.aariFaqHighlight.question}
              </h2>
              <p className="text-sm sm:text-base font-sans text-charcoal leading-relaxed font-medium">
                {service.aariFaqHighlight.answer}
              </p>
            </div>

            <AariServiceInteractive modes={service.aariFaqHighlight.modes} />
          </section>
        )}

        {/* Parent Note for Girls' Outfits */}
        {service.parentNote && (
          <div className="p-6 bg-surface-card rounded-sm border border-maroon/30 flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-maroon shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h2 className="font-serif text-lg font-semibold text-charcoal">
                {service.parentNote.title}
              </h2>
              <p className="text-sm font-sans text-charcoal-muted leading-relaxed">
                {service.parentNote.body}
              </p>
            </div>
          </div>
        )}

        {/* Core Service Content + What to Bring Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-7 space-y-8">
            {service.sections.map((sec) => (
              <section key={sec.heading} className="space-y-3">
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-charcoal">
                  {sec.heading}
                </h2>
                {sec.body.map((p) => (
                  <p key={p} className="text-sm sm:text-base font-sans text-charcoal-muted leading-relaxed">
                    {p}
                  </p>
                ))}
                {sec.bullets && (
                  <ul className="space-y-2 pt-2">
                    {sec.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5 text-sm font-sans text-charcoal">
                        <CheckCircle2 className="w-4 h-4 text-maroon shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            {/* Related Links */}
            <div className="pt-6 border-t border-surface-border space-y-3">
              <Caption>Helpful Next Links</Caption>
              <div className="flex flex-wrap gap-3">
                {service.relatedLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-surface-card border border-surface-border hover:border-maroon rounded text-xs font-mono text-charcoal hover:text-maroon transition-colors"
                  >
                    <span>{link.label}</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <aside className="lg:col-span-5 bg-surface-card p-6 sm:p-8 rounded-sm border border-surface-border space-y-5">
            <div>
              <Caption>Before Visiting {SITE_CONFIG.locality}</Caption>
              <h2 className="font-serif text-2xl font-semibold text-charcoal mt-1">
                What to Bring
              </h2>
            </div>
            <ul className="space-y-3">
              {service.whatToBring.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm font-sans text-charcoal-muted">
                  <CheckCircle2 className="w-4 h-4 text-maroon shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="pt-4 border-t border-surface-border">
              <Link
                href={`/journal/${service.guideSlug}/`}
                className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-maroon font-bold hover:underline"
              >
                <BookOpen className="w-4 h-4" />
                <span>{service.guideTitle}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </aside>
        </div>

        {/* Representative Approved Work Photos (Hidden automatically if no approved photos yet) */}
        {samples.length > 0 && (
          <section aria-label="Related studio work examples" className="space-y-6 pt-4 border-t border-surface-border">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <Caption>From Our Work Gallery</Caption>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-charcoal mt-1">
                  Approved {service.shortLabel} Examples
                </h2>
              </div>
              <Link href="/gallery/" className="text-xs font-mono uppercase tracking-wider text-maroon font-bold hover:underline">
                View Full Gallery →
              </Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {samples.map((item) => (
                <Link
                  key={item.id}
                  href={`/gallery/${item.slug}/`}
                  className="group bg-surface-card rounded-sm border border-surface-border overflow-hidden hover:border-maroon/50 transition-all"
                >
                  <div className="relative aspect-[3/4] overflow-hidden">
                    <OptimizedImage
                      src={item.thumbUrl || item.imageUrl}
                      alt={generateSeoAltText(item)}
                      width={item.width}
                      height={item.height}
                      aspectRatio={item.aspectRatio}
                      blurDataURL={item.blurDataURL}
                      quality={70}
                      sizes="(max-width: 640px) 46vw, 23vw"
                      className="group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-2 left-2 font-mono text-[10px] font-bold px-2 py-0.5 bg-charcoal/90 text-ivory rounded">
                      {item.refCode}
                    </span>
                  </div>
                  <div className="p-3">
                    <p className="font-serif text-sm font-semibold text-charcoal line-clamp-1 group-hover:text-maroon">
                      {item.title}
                    </p>
                    <p className="font-mono text-[10px] text-charcoal-muted mt-0.5 line-clamp-1">
                      {item.workType}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Service Enquiry Form (Omitted duplicate form on Aari page where interactive form is above) */}
        {!service.aariFaqHighlight && (
          <section id="service-enquiry" aria-label={`Enquire about ${service.name}`} className="pt-8 border-t border-surface-border grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-3">
              <Caption>{SITE_CONFIG.shopName} • {SITE_CONFIG.locality}, {SITE_CONFIG.city}</Caption>
              <h2 className="font-serif text-3xl font-semibold text-charcoal">
                {service.ctaLabel}
              </h2>
              <p className="text-sm font-sans text-charcoal-muted leading-relaxed">
                Share your garment details, fabric type and any function date below. Availability and estimates are confirmed after reviewing your fabric and design details.
              </p>
            </div>
            <div className="lg:col-span-7">
              <BookingForm initialGarmentType={defaultEnquiryType} />
            </div>
          </section>
        )}
      </main>
    </div>
  )
}
