import { MetadataRoute } from 'next'
import { SITE_CONFIG, getAbsoluteUrl } from '@/lib/constants'
import { SERVICES_LIST } from '@/data/services'
import { getPublishedJournalPosts } from '@/lib/journal'
import { getAllDesigns } from '@/lib/api'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = SITE_CONFIG.siteUrl
  const toUrl = (path: string) => (base ? getAbsoluteUrl(path) : path)

  const coreRoutes: MetadataRoute.Sitemap = [
    { url: toUrl('/'), changeFrequency: 'weekly', priority: 1.0 },
    { url: toUrl('/services/'), changeFrequency: 'weekly', priority: 0.9 },
    { url: toUrl('/gallery/'), changeFrequency: 'weekly', priority: 0.9 },
    { url: toUrl('/journal/'), changeFrequency: 'weekly', priority: 0.9 },
    { url: toUrl('/contact/'), changeFrequency: 'monthly', priority: 0.85 },
    { url: toUrl('/about/'), changeFrequency: 'monthly', priority: 0.7 },
    { url: toUrl('/sitemap/'), changeFrequency: 'monthly', priority: 0.5 },
    // Reviewed Tamil equivalents
    { url: toUrl('/ta/'), changeFrequency: 'weekly', priority: 0.85 },
    { url: toUrl('/ta/services/aari-work/'), changeFrequency: 'monthly', priority: 0.85 },
    { url: toUrl('/ta/services/bridal-blouse-stitching/'), changeFrequency: 'monthly', priority: 0.85 },
    { url: toUrl('/ta/contact/'), changeFrequency: 'monthly', priority: 0.8 },
  ]

  const serviceRoutes: MetadataRoute.Sitemap = SERVICES_LIST.map((s) => ({
    url: toUrl(`/services/${s.slug}/`),
    changeFrequency: 'monthly',
    priority: 0.9,
  }))

  // Only published journal posts (drafts excluded) with real verified dates
  const posts = await getPublishedJournalPosts()
  const journalRoutes: MetadataRoute.Sitemap = posts.map((post) => ({
    url: toUrl(`/journal/${post.slug}/`),
    lastModified: `${post.updatedDate || post.publishDate}T00:00:00.000Z`,
    changeFrequency: 'monthly',
    priority: 0.85,
  }))

  // Approved gallery item detail pages
  const { designs } = await getAllDesigns(1, 150)
  const galleryRoutes: MetadataRoute.Sitemap = designs.map((d) => ({
    url: toUrl(`/gallery/${d.slug}/`),
    changeFrequency: 'monthly',
    priority: 0.7,
  }))

  return [...coreRoutes, ...serviceRoutes, ...journalRoutes, ...galleryRoutes]
}
