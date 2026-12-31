import React from 'react'
import Link from 'next/link'
import { Navbar } from '@/components/navigation/Navbar'
import { Heading, Body, Caption } from '@/components/ui/typography'
import { WorkGalleryView } from '@/components/gallery/WorkGalleryView'
import { getAllDesigns } from '@/lib/api'
import { SITE_CONFIG } from '@/lib/constants'
import { buildPageMetadata } from '@/lib/seo'
import { JsonLd, getBreadcrumbSchema } from '@/lib/schema'
import { ArrowLeft } from 'lucide-react'

export const revalidate = 60

export const metadata = buildPageMetadata({
  title: `Our Work — Blouses, Bridal, Aari & Lehengas | ${SITE_CONFIG.shopName}`,
  description:
    'Browse garment photos from Sree Star in Rathinapuri, Coimbatore. Filter by blouse, grand blouse, bridal, Aari, embroidery, lehenga, color and design style.',
  path: '/gallery/',
})

export default async function GalleryPage() {
  const { designs } = await getAllDesigns(1, 200)

  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Our Work', url: '/gallery/' },
  ]

  return (
    <div className="min-h-screen bg-ivory text-charcoal flex flex-col justify-between selection:bg-maroon selection:text-ivory">
      <JsonLd schema={getBreadcrumbSchema(breadcrumbs)} />
      <Navbar />

      <main className="max-w-[96vw] mx-auto px-4 sm:px-6 md:px-8 pt-28 sm:pt-32 pb-24 w-full">
        <div className="flex items-center justify-between border-b border-surface-border pb-4 mb-8">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-charcoal-muted">
            <Link href="/" className="hover:text-maroon transition-colors inline-flex items-center gap-1.5">
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Home</span>
            </Link>
            <span className="text-surface-border">/</span>
            <span className="text-maroon font-semibold">Our Work</span>
          </div>

          <span className="font-mono text-xs text-charcoal-subtle">
            {designs.length} Approved Designs
          </span>
        </div>

        <div className="max-w-4xl mb-10 space-y-3">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-maroon" />
            <Caption>{SITE_CONFIG.shopName} • {SITE_CONFIG.locality}, {SITE_CONFIG.city}</Caption>
          </div>
          <Heading level={1} variant="serif" italic className="text-4xl sm:text-6xl text-charcoal">
            Our Work
          </Heading>
          <Body size="lg" tone="muted" className="max-w-2xl">
            Browse real garment photos across saree blouses, grand blouses, bridal work, Aari work, embroidery and lehengas. Filter by type, color or design style, and share any reference code when enquiring.
          </Body>
        </div>

        <WorkGalleryView allDesigns={designs} />
      </main>
    </div>
  )
}
