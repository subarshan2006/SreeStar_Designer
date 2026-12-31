import React from 'react'
import Link from 'next/link'
import { Navbar } from '@/components/navigation/Navbar'
import { Heading, Body, Caption } from '@/components/ui/typography'
import { SERVICES_LIST } from '@/data/services'
import { getPublishedJournalPosts } from '@/lib/journal'
import { SITE_CONFIG } from '@/lib/constants'
import { buildPageMetadata } from '@/lib/seo'
import { JsonLd, getBreadcrumbSchema } from '@/lib/schema'
import { ArrowLeft, Compass } from 'lucide-react'

export const revalidate = 3600

export const metadata = buildPageMetadata({
  title: `Site Directory | ${SITE_CONFIG.shopName}`,
  description: `Navigate all pages, services, work gallery and guides at ${SITE_CONFIG.shopName} in ${SITE_CONFIG.locality}, ${SITE_CONFIG.city}.`,
  path: '/sitemap/',
})

export default async function HtmlSitemapPage() {
  const posts = await getPublishedJournalPosts()
  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Site Directory', url: '/sitemap/' },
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
            <span className="text-maroon font-semibold">Site Directory</span>
          </div>
        </div>

        <div className="max-w-3xl space-y-3">
          <div className="flex items-center gap-2 text-maroon">
            <Compass className="w-4 h-4" />
            <Caption>{SITE_CONFIG.shopName} • {SITE_CONFIG.locality}, {SITE_CONFIG.city}</Caption>
          </div>
          <Heading level={1} variant="serif" italic className="text-4xl sm:text-5xl text-charcoal">
            Site Directory
          </Heading>
          <Body size="base" tone="muted">
            Direct links to all primary pages, tailoring services, work gallery, fitting guides and reviewed Tamil pages.
          </Body>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-surface-card p-6 rounded-sm border border-surface-border space-y-3">
            <h2 className="font-serif text-xl font-semibold text-charcoal border-b border-surface-border pb-2">
              Main Pages
            </h2>
            <ul className="space-y-2 text-sm font-sans">
              <li><Link href="/" className="text-maroon hover:underline">Home</Link></li>
              <li><Link href="/services/" className="text-maroon hover:underline">Services Overview</Link></li>
              <li><Link href="/gallery/" className="text-maroon hover:underline">Our Work Gallery</Link></li>
              <li><Link href="/journal/" className="text-maroon hover:underline">Fitting &amp; Design Journal</Link></li>
              <li><Link href="/contact/" className="text-maroon hover:underline">Visit &amp; Contact</Link></li>
              <li><Link href="/about/" className="text-maroon hover:underline">About Sree Star</Link></li>
            </ul>
          </div>

          <div className="bg-surface-card p-6 rounded-sm border border-surface-border space-y-3">
            <h2 className="font-serif text-xl font-semibold text-charcoal border-b border-surface-border pb-2">
              Seven Services
            </h2>
            <ul className="space-y-2 text-sm font-sans">
              {SERVICES_LIST.map((svc) => (
                <li key={svc.slug}>
                  <Link href={`/services/${svc.slug}/`} className="text-maroon hover:underline">
                    {svc.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-surface-card p-6 rounded-sm border border-surface-border space-y-3">
            <h2 className="font-serif text-xl font-semibold text-charcoal border-b border-surface-border pb-2">
              Journal Guides &amp; Tamil Pages
            </h2>
            <ul className="space-y-2 text-sm font-sans">
              {posts.map((p) => (
                <li key={p.id}>
                  <Link href={`/journal/${p.slug}/`} className="text-maroon hover:underline">
                    {p.headline}
                  </Link>
                </li>
              ))}
              <li className="pt-2 border-t border-surface-border">
                <Link href="/ta/" className="text-charcoal font-semibold hover:text-maroon">
                  தமிழ் முகப்பு (/ta/)
                </Link>
              </li>
              <li>
                <Link href="/ta/services/aari-work/" className="text-charcoal hover:text-maroon">
                  ஆரி வேலைப்பாடு (/ta/services/aari-work/)
                </Link>
              </li>
              <li>
                <Link href="/ta/services/bridal-blouse-stitching/" className="text-charcoal hover:text-maroon">
                  மணப்பெண் பிளவுஸ் (/ta/services/bridal-blouse-stitching/)
                </Link>
              </li>
              <li>
                <Link href="/ta/contact/" className="text-charcoal hover:text-maroon">
                  முகவரி &amp; தொடர்பு (/ta/contact/)
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  )
}
