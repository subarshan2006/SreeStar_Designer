import Link from 'next/link'
import './globals.css'
import { cinzel, playfair, plusJakarta, jetbrainsMono } from '@/lib/fonts'
import { SITE_CONFIG } from '@/lib/constants'

export default function GlobalNotFound() {
  return (
    <html
      lang="en-IN"
      className={`${cinzel.variable} ${playfair.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-ivory text-charcoal font-sans flex items-center justify-center p-6">
        <main className="max-w-lg w-full bg-surface-card border border-surface-border rounded-sm p-8 text-center space-y-5 shadow-lg">
          <p className="font-mono text-xs uppercase tracking-widest text-maroon font-bold">
            404 • Page Not Found
          </p>
          <h1 className="font-serif italic text-3xl sm:text-4xl text-charcoal">
            We couldn&apos;t find that page
          </h1>
          <p className="text-sm text-charcoal-muted leading-relaxed">
            Visit {SITE_CONFIG.shopName} in {SITE_CONFIG.locality}, {SITE_CONFIG.city}, or explore our tailoring services, work gallery and guides below.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              href="/"
              className="px-5 py-2.5 bg-maroon text-white font-mono text-xs uppercase tracking-wider rounded hover:bg-maroon-hover transition-colors"
            >
              Go to Home
            </Link>
            <Link
              href="/services/"
              className="px-5 py-2.5 border border-surface-border bg-ivory text-charcoal font-mono text-xs uppercase tracking-wider rounded hover:border-maroon transition-colors"
            >
              View Services
            </Link>
            <Link
              href="/gallery/"
              className="px-5 py-2.5 border border-surface-border bg-ivory text-charcoal font-mono text-xs uppercase tracking-wider rounded hover:border-maroon transition-colors"
            >
              Our Work
            </Link>
          </div>
        </main>
      </body>
    </html>
  )
}
