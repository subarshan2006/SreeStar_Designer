/**
 * ====================================================================
 * Sree Star — Single Editable Source of Verified Business Facts
 * ====================================================================
 * Only verified details should be populated via environment variables or
 * confirmed here. Unknown fields remain empty and are omitted publicly.
 */

const rawSiteUrl = (process.env.NEXT_PUBLIC_SITE_URL || '').trim().replace(/\/+$/, '')

export const SITE_CONFIG = {
  // Confirmed Brand & Listing Identity
  shopName: process.env.NEXT_PUBLIC_SHOP_NAME || 'Sree Star',
  listingName: process.env.NEXT_PUBLIC_LISTING_NAME || 'Sree Star fashion designer',
  audience: 'Women and girls only',

  // Confirmed Geographic Area (no invented street number or guessed PIN)
  locality: process.env.NEXT_PUBLIC_LOCALITY || 'PM Samy Colony, Rathinapuri',
  city: process.env.NEXT_PUBLIC_CITY || 'Coimbatore',
  state: 'Tamil Nadu',
  country: 'India',
  streetAddress: (process.env.NEXT_PUBLIC_STREET_ADDRESS || '').trim(),
  postalCode: (process.env.NEXT_PUBLIC_POSTAL_CODE || '').trim(),

  // Verified Contact & Digital Endpoints (empty until owner confirms)
  siteUrl: rawSiteUrl,
  phone: (process.env.NEXT_PUBLIC_PHONE_NUMBER || '').trim(),
  whatsappNumber: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '').replace(/[^0-9]/g, ''),
  openingHours: (process.env.NEXT_PUBLIC_OPENING_HOURS || '').trim(),
  googleMapsUrl: (process.env.NEXT_PUBLIC_GOOGLE_MAPS_URL || '').trim(),
  instagram: (process.env.NEXT_PUBLIC_INSTAGRAM_HANDLE || '').trim().replace(/^@/, ''),

  // Accessible Neighbourhood Directions Fallback (never guesses PIN or door number)
  neighbourhoodDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=PM+Samy+Colony,+Rathinapuri,+Coimbatore,+Tamil+Nadu',

  // Editorial Copy
  tagline: 'Custom tailoring for women and girls in Coimbatore.',
  description:
    'Visit Sree Star in Rathinapuri for saree blouses, bridal Aari work, lehengas and chudidars. Browse our designs and ask about your outfit.',
} as const

export function getDisplayLocation(): string {
  const parts = [
    SITE_CONFIG.streetAddress,
    SITE_CONFIG.locality,
    SITE_CONFIG.city,
    SITE_CONFIG.state,
    SITE_CONFIG.postalCode,
  ].filter(Boolean)
  return parts.join(', ')
}

export function getDirectionsUrl(): string {
  return SITE_CONFIG.googleMapsUrl || SITE_CONFIG.neighbourhoodDirectionsUrl
}

export function getAbsoluteUrl(path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`
  if (!SITE_CONFIG.siteUrl) return normalized
  return `${SITE_CONFIG.siteUrl}${normalized}`
}

export interface CategoryMeta {
  id: string
  name: string
  badge: string
  desc: string
  serviceHref: string
}

export const CATEGORIES_WITH_META: CategoryMeta[] = [
  {
    id: 'all',
    name: 'All Work',
    badge: 'Approved Gallery',
    desc: 'Browse all approved studio photos across blouses, Aari, embroidery and lehengas.',
    serviceHref: '/services/',
  },
  {
    id: 'blouse',
    name: 'Blouse',
    badge: 'Saree Blouse Stitching',
    desc: 'Everyday and custom saree blouses tailored for shoulder and armhole comfort.',
    serviceHref: '/services/blouse-stitching/',
  },
  {
    id: 'grand-blouse',
    name: 'Grand Blouse',
    badge: 'Grand Designer Blouses',
    desc: 'Function and reception blouses designed to complement pattu saree borders.',
    serviceHref: '/services/grand-blouse-designs/',
  },
  {
    id: 'bridal',
    name: 'Bridal',
    badge: 'Bridal & Wedding Blouses',
    desc: 'Muhurtham, engagement and reception blouses coordinated with your saree and necklace.',
    serviceHref: '/services/bridal-blouse-stitching/',
  },
  {
    id: 'aari',
    name: 'Aari',
    badge: 'Aari Work (Alone or Stitched)',
    desc: 'Aari needlework for uncut blouse pieces, pre-marked patterns or stitched blouses.',
    serviceHref: '/services/aari-work/',
  },
  {
    id: 'embroidery',
    name: 'Embroidery',
    badge: 'Custom Embroidery',
    desc: 'Placed motifs and borders for blouses, chudi necklines and lehengas.',
    serviceHref: '/services/embroidery/',
  },
  {
    id: 'lehenga',
    name: 'Lehenga',
    badge: 'Women & Girls',
    desc: 'Custom skirts, cholis and dupatta styling tailored for comfortable movement.',
    serviceHref: '/services/lehenga-stitching/',
  },
  {
    id: 'chudi',
    name: 'Chudi',
    badge: 'Chudi & Chudidar',
    desc: 'Daily-wear and festive chudi necklines, sleeves and fitted bottoms.',
    serviceHref: '/services/chudidar-stitching/',
  },
]
