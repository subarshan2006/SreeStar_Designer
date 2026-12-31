import type { Metadata, Viewport } from 'next'
import '../globals.css'
import { SITE_CONFIG } from '@/lib/constants'
import { RootDocumentShell } from '@/components/providers/RootDocumentShell'

export const viewport: Viewport = {
  themeColor: '#FAF9F5',
  width: 'device-width',
  initialScale: 1,
}

const verificationMeta: Metadata['verification'] = {
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : {}),
}

export const metadata: Metadata = {
  ...(SITE_CONFIG.siteUrl ? { metadataBase: new URL(SITE_CONFIG.siteUrl) } : {}),
  title: {
    default: `Ladies Tailor in Rathinapuri, Coimbatore | ${SITE_CONFIG.shopName}`,
    template: `%s`,
  },
  description: SITE_CONFIG.description,
  authors: [{ name: SITE_CONFIG.shopName }],
  creator: SITE_CONFIG.shopName,
  publisher: SITE_CONFIG.listingName,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  ...(Object.keys(verificationMeta).length > 0 ? { verification: verificationMeta } : {}),
}

export default function EnglishRootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <RootDocumentShell lang="en-IN">{children}</RootDocumentShell>
}
