import React from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Navbar } from '@/components/navigation/Navbar'
import { OptimizedImage } from '@/components/ui/OptimizedImage'
import { Heading, Body, Caption, DesignCodeBadge } from '@/components/ui/typography'
import { DesignDetailInteractive } from '@/components/collections/DesignDetailInteractive'
import { getAllDesigns, getDesignBySlug, getDesignsByServiceCategory } from '@/lib/api'
import { SITE_CONFIG } from '@/lib/constants'
import { buildPageMetadata, generateSeoAltText } from '@/lib/seo'
import { JsonLd, getBreadcrumbSchema, getImageObjectSchema } from '@/lib/schema'
import { ArrowLeft, Scissors, Sparkles } from 'lucide-react'

export const revalidate = 60

export async function generateStaticParams() {
  const { designs } = await getAllDesigns(1, 150)
  return designs.map((d) => ({
    slug: d.slug,
  }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const design = await getDesignBySlug(slug)

  if (!design) {
    return { title: `Design Not Found | ${SITE_CONFIG.shopName}` }
  }

  return buildPageMetadata({
    title: `${design.title} (${design.refCode}) | ${SITE_CONFIG.shopName}`,
    description: design.description,
    path: `/gallery/${design.slug}/`,
    ogImage: design.imageUrl,
  })
}

export default async function GalleryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const design = await getDesignBySlug(slug)

  if (!design) {
    notFound()
  }

  const related = (await getDesignsByServiceCategory(design.serviceCategory))
    .filter((d) => d.id !== design.id)
    .slice(0, 6)

  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Our Work', url: '/gallery/' },
    { name: design.refCode, url: `/gallery/${design.slug}/` },
  ]

  return (
    <div className="min-h-screen bg-ivory text-charcoal flex flex-col justify-between selection:bg-maroon selection:text-ivory">
      <JsonLd schema={getBreadcrumbSchema(breadcrumbs)} />
      <JsonLd schema={getImageObjectSchema(design)} />
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-32 pb-24 w-full">
        <nav aria-label="Breadcrumb" className="flex items-center justify-between border-b border-surface-border pb-4 mb-8">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-charcoal-muted flex-wrap">
            <Link href="/" className="hover:text-maroon transition-colors inline-flex items-center gap-1.5">
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Home</span>
            </Link>
            <span className="text-surface-border">/</span>
            <Link href="/gallery/" className="hover:text-maroon transition-colors">
              Our Work
            </Link>
            <span className="text-surface-border">/</span>
            <span className="text-maroon font-semibold">{design.refCode}</span>
          </div>

          <Link
            href={design.serviceSlug}
            className="font-mono text-xs text-maroon font-semibold hover:underline hidden sm:inline-block"
          >
            {design.serviceCategory} Service →
          </Link>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-16">
          <div className="lg:col-span-6 xl:col-span-7">
            <DesignDetailInteractive design={design} />
            <div className="mt-3 p-3 bg-charcoal text-ivory flex items-center justify-between text-xs font-mono rounded-sm">
              <span className="flex items-center gap-1.5 text-gold">
                <Scissors className="w-3.5 h-3.5" />
                <span>Reference: {design.refCode}</span>
              </span>
              <span className="text-ivory/70">{SITE_CONFIG.locality}, {SITE_CONFIG.city}</span>
            </div>
          </div>

          <div className="lg:col-span-6 xl:col-span-5 flex flex-col justify-between space-y-6">
            <div className="space-y-5">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-2 h-2 rounded-full bg-maroon" />
                  <Caption>{design.serviceCategory} • {SITE_CONFIG.audience}</Caption>
                </div>
                <Heading level={1} variant="serif" italic className="text-3xl sm:text-4xl text-charcoal">
                  {design.title}
                </Heading>
                <div className="flex items-center gap-3 mt-2 flex-wrap">
                  <span className="font-mono text-xs uppercase tracking-widest text-maroon font-bold">
                    {design.workType}
                  </span>
                  <span className="text-surface-border">•</span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-charcoal-muted">
                    <span
                      className="w-2.5 h-2.5 rounded-full border border-black/20"
                      style={{ backgroundColor: design.colorHex }}
                    />
                    {design.color}
                  </span>
                </div>
              </div>

              <Body size="base" tone="muted" className="leading-relaxed">
                {design.description}
              </Body>

              <div className="border-t border-b border-surface-border py-4 space-y-3 text-xs font-mono">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-charcoal-muted uppercase block text-[10px]">
                      Reference Code
                    </span>
                    <span className="font-semibold text-charcoal mt-0.5 block">
                      {design.refCode}
                    </span>
                  </div>
                  <div>
                    <span className="text-charcoal-muted uppercase block text-[10px]">
                      Design Style
                    </span>
                    <span className="font-semibold text-charcoal mt-0.5 block">
                      {design.designStyle}
                    </span>
                  </div>
                  <div>
                    <span className="text-charcoal-muted uppercase block text-[10px]">
                      Related Service
                    </span>
                    <Link href={design.serviceSlug} className="font-semibold text-maroon hover:underline mt-0.5 block">
                      {design.serviceCategory} →
                    </Link>
                  </div>
                  <div>
                    <span className="text-charcoal-muted uppercase block text-[10px]">
                      Suggested Fabrics
                    </span>
                    <span className="font-semibold text-charcoal mt-0.5 block">
                      {design.fabricOptions?.join(', ') || 'Silk & Silk Cotton'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-surface-card rounded border border-surface-border text-xs text-charcoal-muted space-y-1.5">
                <p className="font-mono font-semibold text-charcoal">
                  Want a similar detail on your fabric?
                </p>
                <p className="font-sans leading-relaxed">
                  Share reference <strong>{design.refCode}</strong> along with your fabric status (uncut, cut or stitched if asking about Aari work alone) and your function date.
                </p>
              </div>
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <section aria-label="More studio examples" className="border-t border-surface-border pt-12">
            <div className="flex items-center justify-between mb-6">
              <div>
                <Caption>More in {design.serviceCategory}</Caption>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-charcoal mt-1">
                  Similar Studio Work
                </h2>
              </div>
              <Link
                href={design.serviceSlug}
                className="text-xs font-mono uppercase tracking-widest text-maroon hover:underline inline-flex items-center gap-1 font-semibold"
              >
                <span>View {design.serviceCategory} Service</span>
                <Sparkles className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {related.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/gallery/${rel.slug}/`}
                  className="group flex flex-col bg-surface-card rounded-sm overflow-hidden border border-surface-border hover:-translate-y-1 transition-all"
                >
                  <div className="relative aspect-[3/4] overflow-hidden">
                    <OptimizedImage
                      src={rel.thumbUrl || rel.imageUrl}
                      alt={generateSeoAltText(rel)}
                      width={rel.width}
                      height={rel.height}
                      aspectRatio={rel.aspectRatio}
                      blurDataURL={rel.blurDataURL}
                      quality={70}
                      sizes="(max-width: 640px) 46vw, 16vw"
                      className="group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-2 left-2 z-10">
                      <DesignCodeBadge code={rel.refCode} />
                    </div>
                  </div>
                  <div className="p-2.5">
                    <h3 className="font-serif text-xs font-semibold text-charcoal group-hover:text-maroon line-clamp-1">
                      {rel.title}
                    </h3>
                    <p className="font-mono text-[10px] text-charcoal-muted mt-0.5 line-clamp-1">
                      {rel.color}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  )
}
