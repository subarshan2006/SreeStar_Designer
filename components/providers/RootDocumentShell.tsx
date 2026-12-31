import React from 'react'
import { cinzel, playfair, plusJakarta, jetbrainsMono } from '@/lib/fonts'
import { SmoothScrollProvider } from '@/components/providers/SmoothScrollProvider'
import { WishlistProvider } from '@/components/providers/WishlistProvider'
import { CustomCursor } from '@/components/ui/CustomCursor'
import { ScrollToTop } from '@/components/ui/ScrollToTop'
import { WishlistDrawer } from '@/components/ui/WishlistDrawer'
import { MobileActionBar } from '@/components/ui/MobileActionBar'
import { SkipToContent } from '@/components/ui/SkipToContent'
import { JsonLd, getLocalBusinessSchema, getWebSiteSchema } from '@/lib/schema'
import { GoogleAnalytics } from '@/components/seo/GoogleAnalytics'
import { MetaPixel } from '@/components/analytics/MetaPixel'
import { ScrollDepthTracker } from '@/components/analytics/ScrollDepthTracker'

export function RootDocumentShell({
  lang,
  children,
}: {
  lang: 'en-IN' | 'ta-IN'
  children: React.ReactNode
}) {
  return (
    <html
      lang={lang}
      className={`${cinzel.variable} ${playfair.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-ivory text-charcoal font-sans antialiased selection:bg-maroon selection:text-ivory pb-16 md:pb-0">
        <SkipToContent />
        <GoogleAnalytics />
        <MetaPixel />
        <ScrollDepthTracker />
        <JsonLd schema={getWebSiteSchema()} />
        <JsonLd schema={getLocalBusinessSchema()} />
        <WishlistProvider>
          <SmoothScrollProvider>
            <CustomCursor />
            <div id="main-content">{children}</div>
            <ScrollToTop />
            <WishlistDrawer />
            <MobileActionBar />
          </SmoothScrollProvider>
        </WishlistProvider>
      </body>
    </html>
  )
}
