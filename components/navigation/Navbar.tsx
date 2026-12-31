'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { X, Heart, Globe } from 'lucide-react'
import { useWishlist } from '@/components/providers/WishlistProvider'
import { BookingModal } from './BookingModal'

const EN_TO_TA_MAP: Record<string, string> = {
  '/': '/ta/',
  '/services/aari-work/': '/ta/services/aari-work/',
  '/services/bridal-blouse-stitching/': '/ta/services/bridal-blouse-stitching/',
  '/contact/': '/ta/contact/',
}

const TA_TO_EN_MAP: Record<string, string> = {
  '/ta/': '/',
  '/ta/services/aari-work/': '/services/aari-work/',
  '/ta/services/bridal-blouse-stitching/': '/services/bridal-blouse-stitching/',
  '/ta/contact/': '/contact/',
}

function normalizePath(p: string | null): string {
  if (!p || p === '/') return '/'
  return p.endsWith('/') ? p : `${p}/`
}

export function Navbar({
  activeCategory: _activeCategory,
  onSelectCategory: _onSelectCategory,
}: {
  activeCategory?: string
  onSelectCategory?: (categoryId: string) => void
}) {
  const pathname = usePathname()
  const normPath = normalizePath(pathname)
  const isTamil = normPath.startsWith('/ta/')

  const [isBookingOpen, setIsBookingOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { count, openDrawer, isLoaded } = useWishlist()

  const switchHref = isTamil
    ? TA_TO_EN_MAP[normPath] || '/'
    : EN_TO_TA_MAP[normPath] || '/ta/'

  const homeHref = isTamil ? '/ta/' : '/'
  const contactHref = isTamil ? '/ta/contact/' : '/contact/'
  const aariHref = isTamil ? '/ta/services/aari-work/' : '/services/aari-work/'

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 select-none">
        <nav
          aria-label="Main Navigation"
          className="w-full px-4 sm:px-6 md:px-10 py-3.5 sm:py-4 flex items-center justify-between text-xs tracking-widest uppercase font-mono bg-ivory/95 backdrop-blur-md border-b border-surface-border/70 text-black"
        >
          {/* Brand */}
          <div className="flex items-center gap-4">
            <Link
              href={homeHref}
              className="font-display font-black text-base sm:text-lg tracking-tight text-black hover:text-maroon transition-colors"
            >
              Sree Star
            </Link>
          </div>

          {/* Primary Concise Navigation */}
          <div className="hidden md:flex items-center gap-6 lg:gap-7 font-sans text-xs tracking-wider uppercase text-black">
            <Link
              href={homeHref}
              className={`hover:text-maroon hover:underline underline-offset-4 transition-all ${
                normPath === '/' || normPath === '/ta/' ? 'text-maroon font-bold' : ''
              }`}
            >
              {isTamil ? 'முகப்பு' : 'Home'}
            </Link>
            <Link
              href={isTamil ? aariHref : '/services/'}
              className={`hover:text-maroon hover:underline underline-offset-4 transition-all ${
                normPath.includes('/services/') ? 'text-maroon font-bold' : ''
              }`}
            >
              {isTamil ? 'சேவைகள்' : 'Services'}
            </Link>
            <Link
              href="/gallery/"
              className={`hover:text-maroon hover:underline underline-offset-4 transition-all ${
                normPath.startsWith('/gallery/') ? 'text-maroon font-bold' : ''
              }`}
            >
              {isTamil ? 'படைப்புகள்' : 'Our Work'}
            </Link>
            <Link
              href="/journal/"
              className={`hover:text-maroon hover:underline underline-offset-4 transition-all ${
                normPath.startsWith('/journal/') ? 'text-maroon font-bold' : ''
              }`}
            >
              {isTamil ? 'வழிகாட்டி' : 'Journal'}
            </Link>
            <Link
              href={contactHref}
              className={`hover:text-maroon hover:underline underline-offset-4 transition-all ${
                normPath === '/contact/' || normPath === '/ta/contact/' ? 'text-maroon font-bold' : ''
              }`}
            >
              {isTamil ? 'முகவரி' : 'Visit & Contact'}
            </Link>
          </div>

          {/* Right Controls: Language Switcher + Wishlist + Enquiry CTA + Mobile Menu */}
          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href={switchHref}
              hrefLang={isTamil ? 'en-IN' : 'ta-IN'}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded border border-black/25 text-[11px] font-sans font-semibold text-black hover:border-maroon hover:text-maroon transition-colors"
              aria-label={isTamil ? 'Switch to English' : 'தமிழில் பார்க்க'}
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{isTamil ? 'EN' : 'தமிழ்'}</span>
            </Link>

            <button
              type="button"
              onClick={openDrawer}
              className="relative p-2 rounded-full hover:bg-black/5 transition-colors text-black flex items-center justify-center"
              aria-label={`Open Saved Designs (${count} saved)`}
              title="Saved Designs"
            >
              <Heart className={`w-4 h-4 ${count > 0 ? 'fill-maroon text-maroon' : 'text-black'}`} />
              {isLoaded && count > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-maroon text-white text-[9px] font-mono font-bold flex items-center justify-center">
                  {count}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setIsBookingOpen(true)}
              className="hidden sm:inline-flex items-center gap-1.5 border border-black text-black px-3.5 py-1.5 rounded-full hover:bg-black hover:text-white transition-all font-mono text-[11px]"
            >
              <span>{isTamil ? 'விசாரிக்க' : 'Enquire'}</span>
              <span className="font-bold">+</span>
            </button>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden px-2.5 py-1.5 text-black border border-black/25 rounded font-mono text-[11px]"
              aria-label={isMobileMenuOpen ? 'Close Menu' : 'Open Menu'}
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X className="w-4 h-4" /> : 'Menu'}
            </button>
          </div>
        </nav>

        {/* Mobile Navigation Drawer */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-ivory text-black border-b border-surface-border px-6 py-5 shadow-xl">
            <div className="space-y-3 font-mono text-xs uppercase tracking-wider">
              <Link
                href={homeHref}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block py-2 border-b border-surface-border text-black"
              >
                {isTamil ? 'முகப்பு' : 'Home'}
              </Link>
              <Link
                href={isTamil ? aariHref : '/services/'}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block py-2 border-b border-surface-border text-black"
              >
                {isTamil ? 'ஆரி & தையல் சேவைகள்' : 'Services'}
              </Link>
              <Link
                href="/gallery/"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block py-2 border-b border-surface-border text-black"
              >
                {isTamil ? 'எங்கள் படைப்புகள் (Our Work)' : 'Our Work'}
              </Link>
              <Link
                href="/journal/"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block py-2 border-b border-surface-border text-black"
              >
                {isTamil ? 'தையல் வழிகாட்டிகள் (Journal)' : 'Journal'}
              </Link>
              <Link
                href={contactHref}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block py-2 border-b border-surface-border text-black"
              >
                {isTamil ? 'முகவரி & தொடர்பு' : 'Visit & Contact'}
              </Link>
              <Link
                href={switchHref}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block py-2 border-b border-surface-border text-maroon font-semibold"
              >
                {isTamil ? 'English Version' : 'தமிழ் பதிப்பு (Tamil)'}
              </Link>
              <button
                type="button"
                onClick={() => {
                  setIsMobileMenuOpen(false)
                  setIsBookingOpen(true)
                }}
                className="w-full mt-2 bg-maroon text-white text-center py-3 rounded uppercase font-semibold text-xs tracking-wider"
              >
                {isTamil ? 'தையல் குறித்து விசாரிக்க' : 'Enquire About Stitching'}
              </button>
            </div>
          </div>
        )}
      </header>

      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
      />
    </>
  )
}
