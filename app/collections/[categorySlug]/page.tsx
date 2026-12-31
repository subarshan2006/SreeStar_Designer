import React, { Suspense } from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { Navbar } from '@/components/navigation/Navbar'
import { Heading, Body, Caption } from '@/components/ui/typography'
import { CollectionsGalleryView } from '@/components/collections/CollectionsGalleryView'
import { getAllDesigns, getDesignsByCategory } from '@/lib/api'
import { CATEGORIES_WITH_META } from '@/lib/constants'
import { ArrowLeft } from 'lucide-react'
import { generateCategoryMetadata } from '@/lib/seo'
import { JsonLd, getBreadcrumbSchema } from '@/lib/schema'

export const revalidate = 60 // ISR: regenerate every 60 seconds

export async function generateStaticParams() {
  return CATEGORIES_WITH_META.map((cat) => ({
    categorySlug: cat.id,
  }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ categorySlug: string }>
}): Promise<Metadata> {
  const { categorySlug } = await params
  return generateCategoryMetadata(categorySlug)
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ categorySlug: string }>
}) {
  const { categorySlug } = await params
  const categoryInfo = CATEGORIES_WITH_META.find((c) => c.id === categorySlug) || {
    id: categorySlug,
    name: categorySlug.replace(/-/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase()),
    badge: 'Custom Silhouette',
    count: '117+',
    desc: 'Bespoke women’s tailoring designs stitched to precision.',
  }

  const [{ designs: allDesigns }, categoryDesigns] = await Promise.all([
    getAllDesigns(1, 200),
    getDesignsByCategory(categorySlug),
  ])

  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Collections', url: '/collections' },
    { name: categoryInfo.name, url: `/collections/${categorySlug}` },
  ]

  return (
    <div className="min-h-screen bg-ivory text-charcoal flex flex-col justify-between selection:bg-maroon selection:text-ivory">
      <JsonLd schema={getBreadcrumbSchema(breadcrumbs)} />
      <Navbar activeCategory={categorySlug} />

      <main className="max-w-[96vw] mx-auto px-4 sm:px-6 md:px-8 pt-28 sm:pt-32 pb-24 w-full">
        {/* Breadcrumb & Navigation */}
        <div className="flex items-center justify-between border-b border-surface-border pb-4 mb-8">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-charcoal-muted">
            <Link href="/" className="hover:text-maroon transition-colors inline-flex items-center gap-1.5">
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Home</span>
            </Link>
            <span className="text-surface-border">/</span>
            <Link href="/collections" className="hover:text-maroon transition-colors">
              Collections
            </Link>
            <span className="text-surface-border">/</span>
            <span className="text-maroon font-semibold">{categoryInfo.name}</span>
          </div>

          <span className="font-mono text-xs text-charcoal-subtle">
            {categoryDesigns.length} matching designs
          </span>
        </div>

        {/* Category Header with Strict H1 */}
        <div className="max-w-4xl mb-10 space-y-3">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-maroon" />
            <Caption>{categoryInfo.badge} • Women Only Atelier</Caption>
          </div>
          <Heading level={1} variant="serif" italic className="text-4xl sm:text-6xl text-charcoal">
            {categoryInfo.name}
          </Heading>
          <Body size="lg" tone="muted" className="max-w-2xl">
            {categoryInfo.desc}
          </Body>
        </div>

        {/* Fast-Loading Filterable Gallery (Color, Design Work, Type + Pagination) */}
        <Suspense
          fallback={
            <div className="py-20 text-center font-mono text-xs text-charcoal-muted">
              Loading {categoryInfo.name}...
            </div>
          }
        >
          <CollectionsGalleryView
            allDesigns={allDesigns}
            initialCategory={categorySlug}
            syncUrl={false}
          />
        </Suspense>
      </main>
    </div>
  )
}
