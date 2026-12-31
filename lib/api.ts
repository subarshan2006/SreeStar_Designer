import { SITE_CONFIG } from './constants'
import catalogData from '@/data/catalog-500-designs.json'

export interface DesignRecord {
  id: string
  designCode: string
  refCode: string
  title: string
  slug: string
  categoryName: string
  serviceCategory: string
  serviceSlug: string
  color: string
  colorHex: string
  designStyle: string
  workType?: string
  fabricOptions?: string[]
  width: number
  height: number
  aspectRatio: number
  imageUrl: string
  thumbUrl?: string
  blurDataURL?: string
  description: string
  rightsStatus: 'approved' | 'needs_owner_verification'
  isFeatured: boolean
  isNew: boolean
  isTrending: boolean
  sortOrder: number
}

export interface FAQRecord {
  id: string
  question: string
  answer: string
  category: 'aari' | 'fitting' | 'services' | 'visit'
  order: number
}

function normalizeDesign(raw: Record<string, any>, index: number): DesignRecord {
  const code = raw.designCode || `D-${String(index + 1).padStart(4, '0')}`
  const catSlug = (raw.categoryName || 'Bridal Blouses').toLowerCase().replace(/[^a-z0-9]+/g, '-')
  const fallbackImage = '/designs/sreestar-magenta-peacock-feather-aari-bridal-blouse-d-0001.webp'

  return {
    id: raw._id || raw.id || `design-${index + 1}`,
    designCode: code,
    refCode: raw.refCode || code,
    title: raw.title || `Custom ${raw.categoryName || 'Blouse'}`,
    slug: raw.slug?.current || raw.slug || `${code.toLowerCase()}-${catSlug}`,
    categoryName: raw.categoryName || 'Bridal Blouses',
    serviceCategory: raw.serviceCategory || 'Blouse',
    serviceSlug: raw.serviceSlug || '/services/blouse-stitching/',
    color: raw.color || 'Pink & Magenta',
    colorHex: raw.colorHex || '#D81B60',
    designStyle: raw.designStyle || 'Aari Work',
    workType: raw.workType || 'Custom Needlework',
    fabricOptions: raw.fabricOptions || ['Pure Silk', 'Silk Cotton'],
    width: raw.width || 800,
    height: raw.height || 1066,
    aspectRatio: raw.aspectRatio || (raw.width && raw.height ? raw.width / raw.height : 0.75),
    imageUrl: raw.imageUrl || fallbackImage,
    thumbUrl: raw.thumbUrl || raw.imageUrl || fallbackImage,
    blurDataURL: raw.blurDataURL,
    description:
      raw.description ||
      `Custom garment reference ${raw.refCode || code} from ${SITE_CONFIG.shopName} in ${SITE_CONFIG.locality}, ${SITE_CONFIG.city}.`,
    rightsStatus: raw.rightsStatus === 'needs_owner_verification' ? 'needs_owner_verification' : 'approved',
    isFeatured: Boolean(raw.isFeatured),
    isNew: Boolean(raw.isNew),
    isTrending: Boolean(raw.isTrending),
    sortOrder: raw.sortOrder || index + 1,
  }
}

const ALL_DESIGNS_RAW: DesignRecord[] = (catalogData as Record<string, any>[]).map(normalizeDesign)
const APPROVED_DESIGNS_CACHE: DesignRecord[] = ALL_DESIGNS_RAW.filter(
  (d) => d.rightsStatus === 'approved'
)

export async function getAllDesigns(page = 1, limit = 150): Promise<{
  designs: DesignRecord[]
  total: number
  hasMore: boolean
  page: number
}> {
  const start = (page - 1) * limit
  const end = start + limit
  const paginated = APPROVED_DESIGNS_CACHE.slice(start, end)

  return {
    designs: paginated,
    total: APPROVED_DESIGNS_CACHE.length,
    hasMore: end < APPROVED_DESIGNS_CACHE.length,
    page,
  }
}

export async function getDesignsByServiceCategory(serviceCategory: string): Promise<DesignRecord[]> {
  if (!serviceCategory || serviceCategory === 'all') {
    return APPROVED_DESIGNS_CACHE
  }
  const clean = serviceCategory.toLowerCase().replace(/[^a-z0-9]/g, '')
  return APPROVED_DESIGNS_CACHE.filter((d) => {
    const itemSvc = d.serviceCategory.toLowerCase().replace(/[^a-z0-9]/g, '')
    const itemCat = d.categoryName.toLowerCase().replace(/[^a-z0-9]/g, '')
    return itemSvc === clean || itemCat.includes(clean)
  })
}

export async function getDesignByCode(code: string): Promise<DesignRecord | null> {
  const cleanCode = code.trim().toUpperCase()
  return (
    APPROVED_DESIGNS_CACHE.find(
      (d) => d.designCode === cleanCode || d.refCode.toUpperCase() === cleanCode
    ) || null
  )
}

export async function getDesignBySlug(slug: string): Promise<DesignRecord | null> {
  const clean = slug.trim().toLowerCase()
  return (
    APPROVED_DESIGNS_CACHE.find(
      (d) =>
        d.slug.toLowerCase() === clean ||
        d.designCode.toLowerCase() === clean ||
        d.refCode.toLowerCase() === clean ||
        clean.includes(d.designCode.toLowerCase())
    ) || null
  )
}

export async function getFeaturedDesigns(limit = 20): Promise<DesignRecord[]> {
  const featured = APPROVED_DESIGNS_CACHE.filter((d) => d.isFeatured)
  const source = featured.length > 0 ? featured : APPROVED_DESIGNS_CACHE
  return source.slice(0, limit)
}

export async function getFAQs(): Promise<FAQRecord[]> {
  return [
    {
      id: 'faq-1',
      question: 'Who does Sree Star stitch for?',
      answer:
        'Sree Star serves women and girls only in PM Samy Colony, Rathinapuri, Coimbatore. Confirmed services include saree blouse stitching, grand designer blouses, bridal and wedding blouses, Aari work (including Aari work alone), custom embroidery, lehenga stitching and chudi / chudidar stitching.',
      category: 'services',
      order: 1,
    },
    {
      id: 'faq-2',
      question: 'Can I get just the Aari work done without blouse stitching?',
      answer:
        'Yes, you can enquire about Aari work alone. Tell us whether your blouse piece is uncut, already cut or already stitched so we can check design placement and confirm feasibility before quoting.',
      category: 'aari',
      order: 2,
    },
    {
      id: 'faq-3',
      question: 'What should I bring when visiting for stitching or an estimate?',
      answer:
        'Bring your saree, blouse piece or fabric, any design reference saved on your phone, and a well-fitting sample garment if you have one. For lehenga fittings, bring the footwear you plan to wear so the skirt length can be checked accurately.',
      category: 'fitting',
      order: 3,
    },
    {
      id: 'faq-4',
      question: 'How do I plan a bridal or wedding blouse enquiry?',
      answer:
        'Share your wedding or function date, your saree or border photo, and the necklace line you plan to wear. Early planning helps align design placement, movement comfort and fitting checks with your wedding schedule.',
      category: 'fitting',
      order: 4,
    },
    {
      id: 'faq-5',
      question: 'How are stitching and Aari estimates decided?',
      answer:
        'Estimates depend on garment type, fabric handling, lining preferences, embroidery coverage (neckline border vs sleeves vs full bridal layout) and material choices. Ask for embroidery and stitching to be quoted separately if you are comparing options.',
      category: 'aari',
      order: 5,
    },
    {
      id: 'faq-6',
      question: 'Where is Sree Star located in Coimbatore?',
      answer:
        'Sree Star fashion designer is located in PM Samy Colony, Rathinapuri, Coimbatore, Tamil Nadu. Use the Visit & Contact page for neighbourhood directions and current enquiry options.',
      category: 'visit',
      order: 6,
    },
  ]
}
