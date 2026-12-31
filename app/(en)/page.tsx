import React from 'react'
import { getFeaturedDesigns, getFAQs } from '@/lib/api'
import { getPublishedJournalPosts } from '@/lib/journal'
import { HomeView } from '@/components/home/HomeView'
import { JsonLd, getFAQPageSchema } from '@/lib/schema'
import { buildPageMetadata } from '@/lib/seo'
import { SITE_CONFIG } from '@/lib/constants'

export const revalidate = 60

export const metadata = buildPageMetadata({
  title: `Ladies Tailor in Rathinapuri, Coimbatore | ${SITE_CONFIG.shopName}`,
  description:
    'Visit Sree Star in Rathinapuri for saree blouses, bridal Aari work, lehengas and chudidars. Browse our designs and ask about your outfit.',
  path: '/',
  tamilEquivalentPath: '/ta/',
})

export default async function HomePage() {
  const [featuredDesigns, latestGuides, faqs] = await Promise.all([
    getFeaturedDesigns(20),
    getPublishedJournalPosts(),
    getFAQs(),
  ])

  return (
    <>
      <JsonLd schema={getFAQPageSchema(faqs)} />
      <HomeView initialDesigns={featuredDesigns} latestGuides={latestGuides} />
    </>
  )
}
