import type { Metadata, Viewport } from 'next'
import '../globals.css'
import { SITE_CONFIG } from '@/lib/constants'
import { RootDocumentShell } from '@/components/providers/RootDocumentShell'

export const viewport: Viewport = {
  themeColor: '#FAF9F5',
  width: 'device-width',
  initialScale: 1,
}

export const metadata: Metadata = {
  ...(SITE_CONFIG.siteUrl ? { metadataBase: new URL(SITE_CONFIG.siteUrl) } : {}),
  title: {
    default: `ரத்தினபுரி, கோயம்புத்தூர் பெண்கள் தையல் நிலையம் | ஸ்ரீ ஸ்டார்`,
    template: `%s`,
  },
  description:
    'கோயம்புத்தூர் ரத்தினபுரி பி.எம். சாமி காலனியில் பெண்கள் மற்றும் சிறுமிகளுக்கான பிளவுஸ் தையல், ஆரி வேலைப்பாடு, லெஹங்கா மற்றும் சுடிதார் தையல்.',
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
}

export default function TamilRootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <RootDocumentShell lang="ta-IN">{children}</RootDocumentShell>
}
