import React from 'react'
import Link from 'next/link'
import { Navbar } from '@/components/navigation/Navbar'
import { Heading, Body, Caption } from '@/components/ui/typography'
import { OptimizedImage } from '@/components/ui/OptimizedImage'
import { SITE_CONFIG } from '@/lib/constants'
import { buildPageMetadata } from '@/lib/seo'
import { JsonLd, getBreadcrumbSchema } from '@/lib/schema'
import { ArrowLeft, ArrowRight, CheckCircle2, MapPin, Scissors } from 'lucide-react'

export const revalidate = 3600

export const metadata = buildPageMetadata({
  title: `About ${SITE_CONFIG.shopName} | Women’s Tailoring Studio in Rathinapuri, Coimbatore`,
  description:
    'Learn about Sree Star in PM Samy Colony, Rathinapuri, Coimbatore—dedicated to saree blouse stitching, grand and bridal blouses, Aari work, embroidery, lehengas and chudidars for women and girls.',
  path: '/about/',
})

export default function AboutPage() {
  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'About', url: '/about/' },
  ]

  return (
    <div className="min-h-screen bg-ivory text-charcoal flex flex-col justify-between selection:bg-maroon selection:text-ivory">
      <JsonLd schema={getBreadcrumbSchema(breadcrumbs)} />
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-32 pb-24 w-full space-y-14">
        <div className="flex items-center justify-between border-b border-surface-border pb-4">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-charcoal-muted">
            <Link href="/" className="hover:text-maroon transition-colors inline-flex items-center gap-1.5">
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Home</span>
            </Link>
            <span className="text-surface-border">/</span>
            <span className="text-maroon font-semibold">About</span>
          </div>
          <span className="font-mono text-xs text-charcoal-subtle">
            {SITE_CONFIG.audience}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-5 relative aspect-[3/4] overflow-hidden rounded-sm bg-surface-card border border-surface-border">
            <OptimizedImage
              src="/designs/sreestar-magenta-peacock-feather-aari-bridal-blouse-d-0001.webp"
              alt="Magenta silk blouse with peacock feather Aari embroidery"
              width={800}
              height={1066}
              aspectRatio={3 / 4}
              quality={75}
              priority={true}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="lg:col-span-7 space-y-5">
            <div className="flex items-center gap-2 text-maroon">
              <MapPin className="w-4 h-4" />
              <Caption>{SITE_CONFIG.listingName} • {SITE_CONFIG.locality}, {SITE_CONFIG.city}</Caption>
            </div>
            <Heading level={1} variant="serif" italic className="text-3xl sm:text-5xl text-charcoal">
              Custom Tailoring &amp; Aari Work for Women and Girls
            </Heading>
            <Body size="base" tone="muted" className="leading-relaxed">
              {SITE_CONFIG.shopName} operates in {SITE_CONFIG.locality}, {SITE_CONFIG.city}, Tamil Nadu. We focus exclusively on stitching and embroidery for women and girls—covering everyday saree blouses, grand function blouses, bridal blouses, Aari work (including Aari work alone on a blouse piece), custom embroidery, lehenga stitching and chudi / chudidar stitching.
            </Body>

            <ul className="space-y-2.5 text-sm font-sans text-charcoal pt-2">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-maroon shrink-0 mt-0.5" />
                <span>Consultation built around your saree drape, fabric weight, comfort and occasion date</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-maroon shrink-0 mt-0.5" />
                <span>Clear options whether you want Aari work alone or combined stitching</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-maroon shrink-0 mt-0.5" />
                <span>Thoughtful fitting checks for adults and parent-guided comfort checks for girls</span>
              </li>
            </ul>

            <div className="pt-4 flex flex-wrap gap-3">
              <Link
                href="/services/"
                className="inline-flex items-center gap-2 bg-maroon hover:bg-maroon-hover text-white px-5 py-3 rounded text-xs font-mono uppercase tracking-wider font-bold transition-colors"
              >
                <Scissors className="w-3.5 h-3.5" />
                <span>View All 7 Services</span>
              </Link>
              <Link
                href="/contact/"
                className="inline-flex items-center gap-2 border border-surface-border bg-surface-card hover:border-maroon px-5 py-3 rounded text-xs font-mono uppercase tracking-wider font-semibold text-charcoal transition-colors"
              >
                <span>Visit &amp; Contact</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
