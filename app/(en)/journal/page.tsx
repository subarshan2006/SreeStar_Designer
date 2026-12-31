import React from 'react'
import Link from 'next/link'
import { Navbar } from '@/components/navigation/Navbar'
import { OptimizedImage } from '@/components/ui/OptimizedImage'
import { Heading, Body, Caption } from '@/components/ui/typography'
import { JournalIndexClient } from '@/components/journal/JournalIndexClient'
import { getPublishedJournalPosts } from '@/lib/journal'
import { SITE_CONFIG } from '@/lib/constants'
import { buildPageMetadata } from '@/lib/seo'
import { JsonLd, getBreadcrumbSchema } from '@/lib/schema'
import { ArrowLeft, BookOpen, Calendar, Clock, ArrowRight } from 'lucide-react'

export const revalidate = 3600

export const metadata = buildPageMetadata({
  title: `Tailoring & Garment Fitting Guides | ${SITE_CONFIG.shopName}`,
  description:
    'Practical dressmaker guides on saree blouse fitting, pattu saree grand blouses, Kanjivaram muhurtham planning, Aari work cost factors, embroidery placement, lehenga length and cotton chudi necklines.',
  path: '/journal/',
})

export default async function JournalIndexPage() {
  const posts = await getPublishedJournalPosts()
  const featured = posts[0]

  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Journal', url: '/journal/' },
  ]

  return (
    <div className="min-h-screen bg-ivory text-charcoal flex flex-col justify-between selection:bg-maroon selection:text-ivory">
      <JsonLd schema={getBreadcrumbSchema(breadcrumbs)} />
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-32 pb-24 w-full space-y-12">
        <div className="flex items-center justify-between border-b border-surface-border pb-4">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-charcoal-muted">
            <Link href="/" className="hover:text-maroon transition-colors inline-flex items-center gap-1.5">
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Home</span>
            </Link>
            <span className="text-surface-border">/</span>
            <span className="text-maroon font-semibold">Journal</span>
          </div>
          <span className="font-mono text-xs text-charcoal-subtle">
            {posts.length} Complete Guides
          </span>
        </div>

        <div className="max-w-4xl space-y-3">
          <div className="flex items-center gap-2 text-maroon">
            <BookOpen className="w-4 h-4" />
            <Caption>Dressmaker Notes • {SITE_CONFIG.locality}, {SITE_CONFIG.city}</Caption>
          </div>
          <Heading level={1} variant="serif" italic className="text-4xl sm:text-6xl text-charcoal">
            Tailoring, Fitting &amp; Embroidery Journal
          </Heading>
          <Body size="lg" tone="muted" className="max-w-2xl">
            Honest, practical guides written from the cutting table—helping you plan necklines, Aari coverage, lehenga length checks and chudi fits before visiting the studio.
          </Body>
        </div>

        {/* Featured Guide */}
        {featured && (
          <section aria-label="Featured guide">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-surface-card rounded-sm border border-surface-border p-6 hover:border-maroon/50 transition-all">
              <Link href={`/journal/${featured.slug}/`} className="lg:col-span-6 relative aspect-[16/10] overflow-hidden rounded bg-ivory">
                <OptimizedImage
                  src={featured.imageUrl}
                  alt={featured.imageAlt}
                  width={800}
                  height={500}
                  aspectRatio={16 / 10}
                  priority={true}
                  quality={75}
                  sizes="(max-width: 1023px) 92vw, 45vw"
                  className="hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 font-mono text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 bg-maroon text-white rounded">
                  Featured Guide
                </span>
              </Link>

              <div className="lg:col-span-6 flex flex-col justify-between space-y-4 py-1">
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-xs font-mono text-charcoal-muted">
                    <span className="text-maroon font-semibold uppercase">{featured.categoryLabel}</span>
                    <span>•</span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {featured.publishDate}
                    </span>
                    <span>•</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {featured.readTime}
                    </span>
                  </div>
                  <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-charcoal">
                    <Link href={`/journal/${featured.slug}/`} className="hover:text-maroon transition-colors">
                      {featured.headline}
                    </Link>
                  </h2>
                  <p className="text-sm font-sans text-charcoal-muted leading-relaxed">
                    {featured.cardExcerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-surface-border flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
                  <Link href={featured.relatedServiceHref} className="text-charcoal-muted hover:text-maroon">
                    Related Service: {featured.relatedServiceLabel} →
                  </Link>
                  <Link
                    href={`/journal/${featured.slug}/`}
                    className="inline-flex items-center gap-1.5 text-maroon font-bold hover:underline"
                  >
                    <span>Read Guide</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Filterable All Guides Index */}
        <section aria-label="All guides">
          <JournalIndexClient posts={posts} />
        </section>
      </main>
    </div>
  )
}
