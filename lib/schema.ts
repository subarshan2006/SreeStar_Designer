import { SITE_CONFIG, getAbsoluteUrl } from './constants'
import { DesignRecord, FAQRecord } from './api'

/**
 * ====================================================================
 * Sree Star — Verified Structured Data (JSON-LD)
 * Emits only verified facts visible to users. Never invents ratings,
 * reviews, coordinates, price ranges, PIN codes, or opening hours.
 * ====================================================================
 */

export function getWebSiteSchema() {
  const url = getAbsoluteUrl('/')
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_CONFIG.shopName,
    alternateName: SITE_CONFIG.listingName,
    url,
    inLanguage: ['en-IN', 'ta-IN'],
  }
}

export function getLocalBusinessSchema() {
  const url = getAbsoluteUrl('/')
  const sameAs = [
    SITE_CONFIG.instagram ? `https://instagram.com/${SITE_CONFIG.instagram}` : '',
    SITE_CONFIG.googleMapsUrl,
  ].filter(Boolean)

  const address: Record<string, string> = {
    '@type': 'PostalAddress',
    addressLocality: `${SITE_CONFIG.locality}, ${SITE_CONFIG.city}`,
    addressRegion: SITE_CONFIG.state,
    addressCountry: 'IN',
  }

  if (SITE_CONFIG.streetAddress) {
    address.streetAddress = SITE_CONFIG.streetAddress
  }
  if (SITE_CONFIG.postalCode) {
    address.postalCode = SITE_CONFIG.postalCode
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${url}#localbusiness`,
    name: SITE_CONFIG.listingName,
    alternateName: SITE_CONFIG.shopName,
    description: SITE_CONFIG.description,
    url,
    ...(SITE_CONFIG.phone ? { telephone: SITE_CONFIG.phone } : {}),
    areaServed: {
      '@type': 'City',
      name: SITE_CONFIG.city,
    },
    address,
    ...(sameAs.length > 0 ? { sameAs } : {}),
    image: getAbsoluteUrl('/designs/sreestar-magenta-peacock-feather-aari-bridal-blouse-d-0001.webp'),
  }
}

export function getServiceSchema(service: {
  name: string
  description: string
  url: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    description: service.description,
    url: getAbsoluteUrl(service.url),
    serviceType: service.name,
    areaServed: {
      '@type': 'City',
      name: SITE_CONFIG.city,
    },
    provider: {
      '@type': 'LocalBusiness',
      name: SITE_CONFIG.listingName,
      url: getAbsoluteUrl('/'),
    },
  }
}

export function getFAQPageSchema(faqs: FAQRecord[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }
}

export function getBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url.startsWith('http') ? item.url : getAbsoluteUrl(item.url),
    })),
  }
}

export function getImageObjectSchema(design: DesignRecord) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ImageObject',
    contentUrl: getAbsoluteUrl(design.imageUrl),
    name: `${design.title} (${design.refCode})`,
    description: design.description,
    representativeOfPage: true,
    width: `${design.width} px`,
    height: `${design.height} px`,
  }
}

export function getArticleSchema(post: {
  headline: string
  slug: string
  metaDescription: string
  publishDate: string
  updatedDate?: string
  author: string
  imageUrl: string
}) {
  const articleUrl = getAbsoluteUrl(`/journal/${post.slug}/`)

  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${articleUrl}#article`,
    headline: post.headline,
    description: post.metaDescription,
    image: [getAbsoluteUrl(post.imageUrl)],
    datePublished: post.publishDate,
    dateModified: post.updatedDate || post.publishDate,
    author: {
      '@type': 'Organization',
      name: post.author,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_CONFIG.listingName,
      url: getAbsoluteUrl('/'),
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': articleUrl,
    },
  }
}

export { JsonLd } from '@/components/seo/JsonLd'
