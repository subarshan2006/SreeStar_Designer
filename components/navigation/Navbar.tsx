'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { CategoryOverlay } from './CategoryOverlay'
import { BookingModal } from './BookingModal'
import { X, Sliders, Heart } from 'lucide-react'
import { useWishlist } from '@/components/providers/WishlistProvider'

export interface NavbarProps {
  activeCategory?: string
  onSelectCategory?: (categoryId: string) => void
}

export function Navbar({ activeCategory, onSelectCategory }: NavbarProps) {
  const [isCategoryOpen, setIsCategoryOpen] = useState(false)
  const [isBookingOpen, setIsBookingOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { count, openDrawer, isLoaded } = useWishlist()

  return (
    <>
      {/* =========================================================
          FIXED EDITORIAL NAV (High-Contrast Black on Frosted Ivory)
          ========================================================= */}
      <header className="fixed top-0 inset-x-0 z-50 select-none">
        <nav
          aria-label="Main Navigation"
          className="w-full px-4 sm:px-6 md:px-10 py-4 sm:py-5 flex items-center justify-between text-xs tracking-widest uppercase font-mono bg-ivory/95 backdrop-blur-md border-b border-surface-border/70 text-black"
        >
          {/* Left: + Collections */}
          <div className="flex items-center gap-4 sm:gap-6 pointer-events-auto">
            <button
              type="button"
              onClick={() => setIsCategoryOpen(true)}
              className="group inline-flex items-center gap-1.5 text-black hover:text-maroon transition-colors focus:outline-none"
              aria-expanded={isCategoryOpen}
              aria-label="Open Category Panel"
            >
              <span className="text-base font-bold text-black group-hover:text-maroon transition-transform group-hover:rotate-90 duration-300">
                +
              </span>
              <span className="font-semibold">Collections</span>
              <span className="hidden sm:inline-block text-[10px] text-black/70">
                (500+)
              </span>
            </button>

            {/* Quick Link to Living Styleguide */}
            <Link
              href="/styleguide"
              className="hidden lg:inline-flex items-center gap-1 text-[11px] text-black bg-black/5 px-2 py-0.5 rounded border border-black/20 hover:bg-black/10 transition-all"
            >
              <Sliders className="w-3 h-3" />
              <span>Tokens</span>
            </Link>
          </div>

          {/* Centre-Right: Collections / About / Journal / Contact */}
          <div className="hidden md:flex items-center gap-7 font-sans text-xs tracking-widest uppercase text-black pointer-events-auto">
            <Link
              href="/collections"
              className="hover:text-maroon hover:underline underline-offset-4 transition-all"
            >
              Archive
            </Link>
            <Link
              href="/about"
              className="hover:text-maroon hover:underline underline-offset-4 transition-all"
            >
              About
            </Link>
            <Link
              href="/blog"
              className="hover:text-maroon hover:underline underline-offset-4 transition-all"
            >
              Journal
            </Link>
            <button
              type="button"
              onClick={() => setIsCategoryOpen(true)}
              className="hover:text-maroon hover:underline underline-offset-4 transition-all uppercase tracking-widest font-sans"
            >
              Gallery
            </button>
            <Link
              href="/contact"
              className="hover:text-maroon hover:underline underline-offset-4 transition-all"
            >
              Contact
            </Link>
          </div>

          {/* Right: Wishlist, Book a Fitting + & Mobile Menu */}
          <div className="flex items-center gap-2 sm:gap-3 pointer-events-auto">
            {/* Wishlist Header Trigger */}
            <button
              type="button"
              onClick={openDrawer}
              className="relative p-2 rounded-full hover:bg-black/5 transition-colors text-black focus:outline-none flex items-center justify-center"
              aria-label={`Open Curated Wishlist (${count} saved)`}
              title="Curated Wishlist"
            >
              <Heart className={`w-4 h-4 ${count > 0 ? 'fill-maroon text-maroon' : 'text-black'}`} />
              {isLoaded && count > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-maroon text-white text-[9px] font-mono font-bold flex items-center justify-center">
                  {count}
                </span>
              )}
            </button>

            {/* Desktop & Tablet Book Button */}
            <button
              type="button"
              onClick={() => setIsBookingOpen(true)}
              className="inline-flex items-center gap-2 border border-black text-black px-3.5 py-1.5 rounded-full hover:bg-black hover:text-white transition-all font-mono text-[11px] focus:outline-none"
            >
              <span>Book a Fitting</span>
              <span className="font-bold">+</span>
            </button>

            {/* Mobile Hamburger toggle */}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-1.5 text-black focus:outline-none"
              aria-label={isMobileMenuOpen ? 'Close Menu' : 'Open Menu'}
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <span className="inline-flex items-center gap-1 font-mono text-[11px]">
                  <span>+</span> Menu
                </span>
              )}
            </button>
          </div>
        </nav>

        {/* Mobile Collapsible Dropdown */}
        {isMobileMenuOpen && (
          <div className="md:hidden pointer-events-auto bg-ivory text-charcoal border-b border-surface-border px-6 py-6 shadow-xl animate-fade-up">
            <div className="space-y-4 font-mono text-xs uppercase tracking-wider">
              <button
                type="button"
                onClick={() => {
                  setIsMobileMenuOpen(false)
                  setIsCategoryOpen(true)
                }}
                className="w-full text-left py-2 border-b border-surface-border flex items-center justify-between text-maroon font-semibold"
              >
                <span>+ View All 500+ Collections</span>
                <span>→</span>
              </button>
              <Link
                href="/collections"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block py-2 border-b border-surface-border text-maroon font-semibold"
              >
                Haute Couture Archive (500+)
              </Link>
              <Link
                href="/about"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block py-2 border-b border-surface-border text-charcoal"
              >
                About Tailoring Studio
              </Link>
              <Link
                href="/blog"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block py-2 border-b border-surface-border text-charcoal"
              >
                Atelier Journal & Guides
              </Link>
              <Link
                href="/styleguide"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block py-2 border-b border-surface-border text-charcoal"
              >
                Design System & Styleguide
              </Link>
              <Link
                href="/contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block py-2 text-charcoal"
              >
                Contact & Studio Fitting
              </Link>
              <button
                type="button"
                onClick={() => {
                  setIsMobileMenuOpen(false)
                  setIsBookingOpen(true)
                }}
                className="w-full mt-2 bg-maroon text-white text-center py-3 rounded uppercase font-semibold text-xs tracking-wider"
              >
                Book a Fitting +
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Fullscreen Category Overlay Modal */}
      <CategoryOverlay
        isOpen={isCategoryOpen}
        onClose={() => setIsCategoryOpen(false)}
        activeCategory={activeCategory}
        onSelectCategory={onSelectCategory}
      />

      {/* Book a Fitting Modal */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
      />
    </>
  )
}
