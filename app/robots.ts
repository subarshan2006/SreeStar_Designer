import { MetadataRoute } from 'next'
import { SITE_CONFIG } from '@/lib/constants'

export default function robots(): MetadataRoute.Robots {
  const baseUrl = SITE_CONFIG.siteUrl

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/styleguide/'],
      },
    ],
    ...(baseUrl
      ? {
          sitemap: [
            `${baseUrl}/sitemap.xml`,
            `${baseUrl}/image-sitemap.xml`,
          ],
        }
      : {
          sitemap: ['/sitemap.xml', '/image-sitemap.xml'],
        }),
  }
}
