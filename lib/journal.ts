import journalData from '@/data/journal-posts.json'

export interface JournalSection {
  heading: string
  paragraphs: string[]
  bullets?: string[]
  table?: {
    headers: string[]
    rows: string[][]
  }
}

export interface JournalPostRecord {
  id: string
  status: 'published' | 'draft'
  slug: string
  category: string
  categoryLabel: string
  browserTitle: string
  headline: string
  metaDescription: string
  introAnswer: string
  cardExcerpt: string
  author: string
  publishDate: string
  updatedDate: string
  readTime: string
  imageUrl: string
  imageAlt: string
  imageCaption: string
  imageRightsStatus: 'approved' | 'needs_owner_verification'
  designBriefPrivate?: string
  relatedServiceHref: string
  relatedServiceLabel: string
  relatedGuideHref: string
  relatedGuideLabel: string
  nextStepAction: string
  sections: JournalSection[]
}

const ALL_JOURNAL_POSTS: JournalPostRecord[] = journalData as JournalPostRecord[]

/**
 * Only returns published journal posts so drafts stay private and out of
 * public routes, category lists, feeds, and sitemaps.
 */
export async function getPublishedJournalPosts(): Promise<JournalPostRecord[]> {
  return ALL_JOURNAL_POSTS.filter((p) => p.status === 'published')
}

export async function getJournalPostBySlug(
  slug: string,
  includeDraft = false
): Promise<JournalPostRecord | null> {
  const clean = slug.trim().toLowerCase()
  const post = ALL_JOURNAL_POSTS.find((p) => p.slug.toLowerCase() === clean)
  if (!post) return null
  if (!includeDraft && post.status !== 'published') return null
  return post
}
