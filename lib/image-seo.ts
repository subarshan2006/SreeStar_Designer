import { SITE_CONFIG } from './constants'
import { DesignRecord } from './api'

export function formatImageCaption(design: {
  title: string
  refCode: string
  categoryName?: string
  workType?: string
}): string {
  const work = design.workType ? ` — ${design.workType}` : ''
  return `${design.refCode}: ${design.title}${work}`
}

export function generateGoogleImageXml(
  design: DesignRecord,
  baseUrl: string
): string {
  const pageUrl = `${baseUrl}/gallery/${design.slug}/`
  const imgUrl = design.imageUrl.startsWith('http') ? design.imageUrl : `${baseUrl}${design.imageUrl}`
  const caption = formatImageCaption(design)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
  const title = `${design.title} (${design.refCode})`
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')

  return `  <url>
    <loc>${pageUrl}</loc>
    <image:image>
      <image:loc>${imgUrl}</image:loc>
      <image:title>${title}</image:title>
      <image:caption>${caption}</image:caption>
      <image:geo_location>${SITE_CONFIG.locality}, ${SITE_CONFIG.city}, ${SITE_CONFIG.state}, ${SITE_CONFIG.country}</image:geo_location>
    </image:image>
  </url>`
}
