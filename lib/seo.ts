import type { Metadata } from 'next'
import { SITE_CONFIG, getAbsoluteUrl } from './constants'

/**
 * Generates clean SEO metadata without unverified claims, duplicate city
 * keywords, or localhost/fallback hostnames in published social metadata.
 */
export function buildPageMetadata(opts: {
  title: string
  description: string
  path: string
  tamilEquivalentPath?: string
  englishEquivalentPath?: string
  type?: 'website' | 'article'
  ogImage?: string
  publishedTime?: string
  modifiedTime?: string
  authors?: string[]
  noIndex?: boolean
}): Metadata {
  const canonicalUrl = getAbsoluteUrl(opts.path)

  const languages: Record<string, string> = {}
  if (opts.tamilEquivalentPath) {
    languages['en-IN'] = getAbsoluteUrl(opts.path)
    languages['ta-IN'] = getAbsoluteUrl(opts.tamilEquivalentPath)
    languages['x-default'] = getAbsoluteUrl(opts.path)
  } else if (opts.englishEquivalentPath) {
    languages['en-IN'] = getAbsoluteUrl(opts.englishEquivalentPath)
    languages['ta-IN'] = getAbsoluteUrl(opts.path)
    languages['x-default'] = getAbsoluteUrl(opts.englishEquivalentPath)
  }

  // Only emit absolute OG/Twitter image URLs when the verified production domain is set
  const defaultOgPath = `/api/og/?title=${encodeURIComponent(opts.title)}`
  const resolvedOgImage = SITE_CONFIG.siteUrl
    ? getAbsoluteUrl(opts.ogImage || defaultOgPath)
    : null

  return {
    title: opts.title,
    description: opts.description,
    alternates: {
      canonical: canonicalUrl,
      ...(Object.keys(languages).length > 0 ? { languages } : {}),
    },
    robots: opts.noIndex
      ? { index: false, follow: true }
      : { index: true, follow: true },
    openGraph: {
      title: opts.title,
      description: opts.description,
      url: canonicalUrl,
      siteName: SITE_CONFIG.shopName,
      locale: opts.path.startsWith('/ta/') ? 'ta_IN' : 'en_IN',
      type: opts.type || 'website',
      ...(opts.publishedTime ? { publishedTime: opts.publishedTime } : {}),
      ...(opts.modifiedTime ? { modifiedTime: opts.modifiedTime } : {}),
      ...(opts.authors ? { authors: opts.authors } : {}),
      ...(resolvedOgImage ? { images: [{ url: resolvedOgImage }] } : {}),
    },
    twitter: {
      card: resolvedOgImage ? 'summary_large_image' : 'summary',
      title: opts.title,
      description: opts.description,
      ...(resolvedOgImage ? { images: [resolvedOgImage] } : {}),
    },
  }
}

/**
 * Generates accurate, garment-focused alt text without repeating
 * the shop name and city in every alt attribute.
 */
export function generateSeoAltText(design: {
  title: string
  color?: string
  workType?: string
  categoryName?: string
}): string {
  const details = [design.title, design.workType].filter(Boolean).join(' with ')
  return details || 'Custom women’s garment design'
}
