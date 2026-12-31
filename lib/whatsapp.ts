import { SITE_CONFIG } from './constants'

export type WhatsAppContext =
  | 'aari_only'
  | 'aari_with_stitching'
  | 'bridal'
  | 'gallery'
  | 'service_enquiry'
  | 'wishlist_share'
  | 'general'

export interface WhatsAppOptions {
  type: WhatsAppContext
  refCode?: string
  title?: string
  serviceName?: string
  fabricState?: 'uncut' | 'already cut' | 'stitched'
  placement?: string
  sareeType?: string
  garment?: string
  eventDate?: string
  designCodes?: string[]
  notes?: string
}

export function isWhatsAppConfigured(): boolean {
  return SITE_CONFIG.whatsappNumber.length >= 10
}

export function buildWhatsAppMessage(options: WhatsAppOptions): string {
  const shop = SITE_CONFIG.shopName

  switch (options.type) {
    case 'aari_only': {
      const fabricPart = options.fabricState
        ? ` My blouse piece is ${options.fabricState}.`
        : ''
      const placePart = options.placement
        ? ` I'd like work on ${options.placement}.`
        : ''
      const datePart = options.eventDate
        ? ` My function is on ${options.eventDate}.`
        : ''
      return `Hello ${shop}, I need Aari work only.${fabricPart}${placePart}${datePart} Could you advise on the design and estimate?`
    }

    case 'aari_with_stitching': {
      const placePart = options.placement
        ? ` Work placement: ${options.placement}.`
        : ''
      const datePart = options.eventDate
        ? ` Function date: ${options.eventDate}.`
        : ''
      return `Hello ${shop}, I'd like to enquire about Aari work with blouse stitching.${placePart}${datePart} Could we discuss the design, fitting and estimate?`
    }

    case 'bridal': {
      const datePart = options.eventDate
        ? ` my wedding or function is on ${options.eventDate}.`
        : ' I am planning a bridal blouse.'
      const sareePart = options.sareeType
        ? ` I need a blouse for a ${options.sareeType}.`
        : ''
      return `Hello ${shop},${datePart}${sareePart} Can we discuss design, fitting dates and availability?`
    }

    case 'gallery': {
      const ref = options.refCode || 'a design from Our Work'
      const garment = options.garment ? ` for my ${options.garment}` : ''
      return `Hello ${shop}, I like design ${ref}${options.title ? ` (${options.title})` : ''}. Could we discuss a similar detail${garment}?`
    }

    case 'service_enquiry': {
      const svc = options.serviceName || 'tailoring'
      const datePart = options.eventDate ? ` Function date: ${options.eventDate}.` : ''
      const notePart = options.notes ? ` Notes: ${options.notes}` : ''
      return `Hello ${shop}, I'd like to ask about ${svc}.${datePart}${notePart}`
    }

    case 'wishlist_share': {
      const codes = options.designCodes?.join(', ') || ''
      return codes
        ? `Hello ${shop}, I saved these design references while browsing Our Work: ${codes}. Could we discuss similar details for my outfit?`
        : `Hello ${shop}, I'd like to enquire about custom stitching.`
    }

    case 'general':
    default:
      return `Hello ${shop}, I have an enquiry about stitching or Aari work for a women's or girl's outfit.`
  }
}

/**
 * Returns a verified WhatsApp click-to-chat URL, or null when no verified
 * WhatsApp number has been configured by the owner.
 */
export function createWhatsAppLink(options: WhatsAppOptions): string | null {
  if (!isWhatsAppConfigured()) return null
  const message = buildWhatsAppMessage(options)
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`
}
