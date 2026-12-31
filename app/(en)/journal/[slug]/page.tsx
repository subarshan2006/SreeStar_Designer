import React from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Navbar } from '@/components/navigation/Navbar'
import { OptimizedImage } from '@/components/ui/OptimizedImage'
import { Heading, Body, Caption } from '@/components/ui/typography'
import { getPublishedJournalPosts, getJournalPostBySlug } from '@/lib/journal'
import { SITE_CONFIG } from '@/lib/constants'
import { buildPageMetadata } from '@/lib/seo'
import { createWhatsAppLink } from '@/lib/whatsapp'
import { JsonLd, getBreadcrumbSchema, getArticleSchema } from '@/lib/schema'
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  MessageCircle,
  Scissors,
  User,
} from 'lucide-react'

export const revalidate = 3600

export async function generateStaticParams() {
  const posts = await getPublishedJournalPosts()
  return posts.map((p) => ({
    slug: p.slug,
  }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = await getJournalPostBySlug(slug)

  if (!post) {
    return { title: `Guide Not Found | ${SITE_CONFIG.shopName}` }
  }

  return buildPageMetadata({
    title: post.browserTitle,
    description: post.metaDescription,
    path: `/journal/${post.slug}/`,
    type: 'article',
    ogImage: post.imageUrl,
    publishedTime: post.publishDate,
    modifiedTime: post.updatedDate,
    authors: [post.author],
  })
}

export default async function JournalArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = await getJournalPostBySlug(slug)

  if (!post) {
    notFound()
  }

  const allPosts = await getPublishedJournalPosts()
  const moreGuides = allPosts.filter((p) => p.id !== post.id).slice(0, 3)

  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Journal', url: '/journal/' },
    { name: post.headline, url: `/journal/${post.slug}/` },
  ]

  const waHref = createWhatsAppLink({
    type: 'service_enquiry',
    serviceName: post.relatedServiceLabel,
  })

  return (
    <div className="min-h-screen bg-ivory text-charcoal flex flex-col justify-between selection:bg-maroon selection:text-ivory">
      <JsonLd schema={getArticleSchema(post)} />
      <JsonLd schema={getBreadcrumbSchema(breadcrumbs)} />
      <Navbar />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-32 pb-24 w-full">
        {/* Breadcrumb */}
        <div className="flex items-center justify-between border-b border-surface-border pb-4 mb-8">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-charcoal-muted flex-wrap">
            <Link href="/" className="hover:text-maroon transition-colors inline-flex items-center gap-1.5">
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Home</span>
            </Link>
            <span className="text-surface-border">/</span>
            <Link href="/journal/" className="hover:text-maroon transition-colors">
              Journal
            </Link>
            <span className="text-surface-border">/</span>
            <span className="text-maroon font-semibold">{post.categoryLabel}</span>
          </div>

          <span className="font-mono text-xs text-charcoal-subtle hidden sm:inline-block">
            {post.readTime}
          </span>
        </div>

        <article className="space-y-8">
          <header className="space-y-4">
            <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-charcoal-muted">
              <span className="px-2.5 py-1 bg-maroon-light text-maroon font-bold rounded uppercase">
                {post.categoryLabel}
              </span>
              <span className="inline-flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                <span>Published {post.publishDate}</span>
              </span>
              <span>•</span>
              <span>Updated {post.updatedDate}</span>
              <span>•</span>
              <span className="inline-flex items-center gap-1">
                <User className="w-3.5 h-3.5" />
                <span>{post.author}</span>
              </span>
            </div>

            <Heading level={1} variant="serif" italic className="text-3xl sm:text-5xl text-charcoal leading-tight">
              {post.headline}
            </Heading>

            <div className="p-5 sm:p-6 bg-surface-card border-l-4 border-maroon rounded-r-sm">
              <Body size="lg" className="text-charcoal font-serif italic leading-relaxed">
                &ldquo;{post.introAnswer}&rdquo;
              </Body>
            </div>
          </header>

          {/* Representative Garment Figure with Public Caption (never exposes private brief) */}
          <figure className="space-y-2 m-0">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-surface-border bg-surface-card shadow">
              <OptimizedImage
                src={post.imageUrl}
                alt={post.imageAlt}
                width={1000}
                height={625}
                aspectRatio={16 / 10}
                priority={true}
                quality={78}
                sizes="(max-width: 767px) 94vw, 880px"
                className="object-cover"
              />
            </div>
            <figcaption className="text-xs font-mono text-charcoal-muted px-1">
              {post.imageCaption}
            </figcaption>
          </figure>

          {/* Article Sections */}
          <div className="space-y-10 pt-2">
            {post.sections.map((section) => (
              <section key={section.heading} className="space-y-4">
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-charcoal">
                  {section.heading}
                </h2>
                {section.paragraphs.map((p) => (
                  <p key={p} className="text-base font-sans text-charcoal/90 leading-relaxed">
                    {p}
                  </p>
                ))}

                {section.bullets && (
                  <ul className="space-y-2.5 pt-1">
                    {section.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5 text-sm sm:text-base font-sans text-charcoal/90">
                        <CheckCircle2 className="w-4 h-4 text-maroon shrink-0 mt-1" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {section.table && (
                  <div className="overflow-x-auto border border-surface-border rounded-sm bg-surface-card">
                    <table className="w-full text-left border-collapse text-xs sm:text-sm">
                      <thead>
                        <tr className="bg-charcoal text-ivory font-mono text-[11px] uppercase tracking-wider">
                          {section.table.headers.map((h) => (
                            <th key={h} className="p-3.5 border-b border-white/10">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-surface-border">
                        {section.table.rows.map((row, idx) => (
                          <tr key={idx} className="align-top">
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`p-3.5 font-sans leading-relaxed ${
                                  cIdx === 0 ? 'font-semibold text-charcoal' : 'text-charcoal-muted'
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            ))}
          </div>

          {/* Closing Action & Service Link */}
          <div className="bg-charcoal text-ivory p-6 sm:p-8 rounded-sm space-y-5">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-gold text-xs font-mono uppercase tracking-wider">
                <Scissors className="w-4 h-4" />
                <span>Next Step • {SITE_CONFIG.shopName}, {SITE_CONFIG.locality}</span>
              </div>
              <p className="font-serif italic text-xl sm:text-2xl text-white">
                {post.nextStepAction}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href={post.relatedServiceHref}
                className="inline-flex items-center gap-2 px-5 py-3 bg-maroon hover:bg-maroon-hover text-white text-xs font-mono uppercase tracking-wider font-bold rounded transition-colors"
              >
                <span>Go to {post.relatedServiceLabel}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>

              <Link
                href={post.relatedGuideHref}
                className="inline-flex items-center gap-2 px-4 py-3 bg-white/10 hover:bg-white/20 text-white text-xs font-mono uppercase tracking-wider rounded transition-colors"
              >
                <span>Also Read: {post.relatedGuideLabel}</span>
              </Link>

              {waHref && (
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-3 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-mono uppercase tracking-wider font-bold rounded transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Ask on WhatsApp</span>
                </a>
              )}
            </div>
          </div>

          {/* More Guides */}
          {moreGuides.length > 0 && (
            <section aria-label="More guides" className="pt-8 border-t border-surface-border space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <Caption>Continue Reading</Caption>
                  <h2 className="font-serif text-2xl font-semibold text-charcoal mt-1">
                    More Fitting &amp; Embroidery Guides
                  </h2>
                </div>
                <Link href="/journal/" className="text-xs font-mono uppercase text-maroon hover:underline font-bold">
                  All Guides →
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                {moreGuides.map((g) => (
                  <Link
                    key={g.id}
                    href={`/journal/${g.slug}/`}
                    className="group bg-surface-card p-4 rounded-sm border border-surface-border hover:border-maroon/50 transition-all"
                  >
                    <span className="font-mono text-[10px] uppercase text-maroon font-bold">
                      {g.categoryLabel}
                    </span>
                    <h3 className="font-serif text-base font-semibold text-charcoal group-hover:text-maroon mt-1 line-clamp-2">
                      {g.headline}
                    </h3>
                    <span className="inline-flex items-center gap-1 text-[11px] font-mono text-charcoal-muted mt-3">
                      <Clock className="w-3 h-3" />
                      <span>{g.readTime}</span>
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </article>
      </main>
    </div>
  )
}
