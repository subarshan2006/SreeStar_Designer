'use client'

import React, { useState, useMemo, useEffect, useTransition } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { DesignRecord } from '@/lib/api'
import { OptimizedImage } from '@/components/ui/OptimizedImage'
import { DesignCodeBadge } from '@/components/ui/typography'
import { HeartButton } from '@/components/ui/HeartButton'
import { DesignLightbox } from '@/components/home/DesignLightbox'
import { BookingModal } from '@/components/navigation/BookingModal'
import { createWhatsAppLink } from '@/lib/whatsapp'
import { generateSeoAltText } from '@/lib/seo'
import {
  Search,
  SlidersHorizontal,
  X,
  MessageCircle,
  Eye,
  Sparkles,
  ChevronDown,
  Palette,
  Layers,
  Tag,
  RotateCcw,
} from 'lucide-react'

export interface CollectionsGalleryViewProps {
  allDesigns: DesignRecord[]
  initialCategory?: string
  syncUrl?: boolean
}

const ITEMS_PER_PAGE = 16

function normalizeSlug(val: string): string {
  return val.toLowerCase().replace(/[^a-z0-9]/g, '')
}

function matchesTypeFilter(design: DesignRecord, typeFilter: string): boolean {
  if (!typeFilter || typeFilter === 'all') return true
  if (typeFilter === 'new') return design.isNew
  if (typeFilter === 'trending') return design.isTrending
  const target = normalizeSlug(typeFilter)
  const itemCat = normalizeSlug(design.categoryName)
  return itemCat === target || itemCat.includes(target) || target.includes(itemCat)
}

export function CollectionsGalleryView({
  allDesigns,
  initialCategory = 'all',
  syncUrl = true,
}: CollectionsGalleryViewProps) {
  const router = useRouter()
  const searchParams = useSearchParams()

  const [selectedType, setSelectedType] = useState<string>(
    (syncUrl ? searchParams.get('type') || searchParams.get('category') : null) || initialCategory
  )
  const [selectedColor, setSelectedColor] = useState<string>(
    (syncUrl ? searchParams.get('color') : null) || 'all'
  )
  const [selectedDesignStyle, setSelectedDesignStyle] = useState<string>(
    (syncUrl ? searchParams.get('design') : null) || 'all'
  )
  const [searchQuery, setSearchQuery] = useState<string>(
    (syncUrl ? searchParams.get('q') : null) || ''
  )
  const [sortBy, setSortBy] = useState<string>(
    (syncUrl ? searchParams.get('sort') : null) || 'featured'
  )
  const [visibleCount, setVisibleCount] = useState<number>(ITEMS_PER_PAGE)
  const [showFiltersPanel, setShowFiltersPanel] = useState<boolean>(true)
  const [activeLightboxIndex, setActiveLightboxIndex] = useState<number | null>(null)
  const [isBookingOpen, setIsBookingOpen] = useState<boolean>(false)
  const [bookingDesignCode, setBookingDesignCode] = useState<string>('')
  const [, startTransition] = useTransition()

  // Build available Type, Color, and Design Style options dynamically from catalog
  const typeOptions = useMemo(() => {
    const counts = new Map<string, number>()
    allDesigns.forEach((d) => {
      counts.set(d.categoryName, (counts.get(d.categoryName) || 0) + 1)
    })

    const dynamicTypes = Array.from(counts.entries()).map(([name, count]) => ({
      id: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      label: name,
      count,
    }))

    return [
      { id: 'all', label: 'All Types', count: allDesigns.length },
      ...dynamicTypes,
      { id: 'new', label: 'New Arrivals', count: allDesigns.filter((d) => d.isNew).length },
      { id: 'trending', label: 'Trending Now', count: allDesigns.filter((d) => d.isTrending).length },
    ]
  }, [allDesigns])

  const colorOptions = useMemo(() => {
    const map = new Map<string, { label: string; hex: string; count: number }>()
    allDesigns.forEach((d) => {
      const existing = map.get(d.color)
      if (existing) {
        existing.count += 1
      } else {
        map.set(d.color, { label: d.color, hex: d.colorHex, count: 1 })
      }
    })
    return Array.from(map.values()).sort((a, b) => b.count - a.count)
  }, [allDesigns])

  const designStyleOptions = useMemo(() => {
    const map = new Map<string, number>()
    allDesigns.forEach((d) => {
      map.set(d.designStyle, (map.get(d.designStyle) || 0) + 1)
    })
    return Array.from(map.entries())
      .map(([label, count]) => ({ label, count }))
      .sort((a, b) => b.count - a.count)
  }, [allDesigns])

  // Sync URL query params on /collections
  useEffect(() => {
    if (!syncUrl) return
    const params = new URLSearchParams()
    if (selectedType && selectedType !== 'all') params.set('type', selectedType)
    if (selectedColor && selectedColor !== 'all') params.set('color', selectedColor)
    if (selectedDesignStyle && selectedDesignStyle !== 'all') params.set('design', selectedDesignStyle)
    if (searchQuery.trim()) params.set('q', searchQuery.trim())
    if (sortBy && sortBy !== 'featured') params.set('sort', sortBy)

    const queryStr = params.toString()
    const targetUrl = queryStr ? `/collections?${queryStr}` : '/collections'

    startTransition(() => {
      window.history.replaceState(null, '', targetUrl)
    })
  }, [syncUrl, selectedType, selectedColor, selectedDesignStyle, searchQuery, sortBy])

  // Filter & Sort Logic (Type + Color + Design + Keyword)
  const filteredDesigns = useMemo(() => {
    let result = allDesigns

    if (selectedType && selectedType !== 'all') {
      result = result.filter((d) => matchesTypeFilter(d, selectedType))
    }

    if (selectedColor && selectedColor !== 'all') {
      result = result.filter((d) => d.color === selectedColor)
    }

    if (selectedDesignStyle && selectedDesignStyle !== 'all') {
      result = result.filter((d) => d.designStyle === selectedDesignStyle)
    }

    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase()
      result = result.filter((d) => {
        return (
          d.designCode.toLowerCase().includes(q) ||
          d.title.toLowerCase().includes(q) ||
          d.categoryName.toLowerCase().includes(q) ||
          d.color.toLowerCase().includes(q) ||
          d.designStyle.toLowerCase().includes(q) ||
          (d.workType && d.workType.toLowerCase().includes(q)) ||
          (d.fabricOptions && d.fabricOptions.some((f) => f.toLowerCase().includes(q)))
        )
      })
    }

    return [...result].sort((a, b) => {
      if (sortBy === 'new') {
        return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0)
      }
      if (sortBy === 'trending') {
        return (b.isTrending ? 1 : 0) - (a.isTrending ? 1 : 0)
      }
      if (sortBy === 'code') {
        return a.designCode.localeCompare(b.designCode)
      }
      if (a.isFeatured !== b.isFeatured) {
        return b.isFeatured ? 1 : -1
      }
      return a.sortOrder - b.sortOrder
    })
  }, [allDesigns, selectedType, selectedColor, selectedDesignStyle, searchQuery, sortBy])

  const visibleDesigns = useMemo(() => {
    return filteredDesigns.slice(0, visibleCount)
  }, [filteredDesigns, visibleCount])

  const activeFilterCount =
    (selectedType !== 'all' ? 1 : 0) +
    (selectedColor !== 'all' ? 1 : 0) +
    (selectedDesignStyle !== 'all' ? 1 : 0) +
    (searchQuery.trim() ? 1 : 0)

  const handleResetFilters = () => {
    setSelectedType('all')
    setSelectedColor('all')
    setSelectedDesignStyle('all')
    setSearchQuery('')
    setVisibleCount(ITEMS_PER_PAGE)
  }

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + ITEMS_PER_PAGE)
  }

  const handleOpenBooking = (code?: string) => {
    setBookingDesignCode(code || '')
    setIsBookingOpen(true)
  }

  const activeLightboxDesign =
    activeLightboxIndex !== null ? visibleDesigns[activeLightboxIndex] : null

  return (
    <>
      {/* Lightbox Quick View (Full Resolution) */}
      {activeLightboxDesign && (
        <DesignLightbox
          design={activeLightboxDesign}
          onClose={() => setActiveLightboxIndex(null)}
          onNext={() => {
            if (activeLightboxIndex !== null && activeLightboxIndex < visibleDesigns.length - 1) {
              setActiveLightboxIndex(activeLightboxIndex + 1)
            }
          }}
          onPrev={() => {
            if (activeLightboxIndex !== null && activeLightboxIndex > 0) {
              setActiveLightboxIndex(activeLightboxIndex - 1)
            }
          }}
          onOpenBooking={(code) => handleOpenBooking(code)}
        />
      )}

      {/* Booking Modal */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        preselectedDesignCode={bookingDesignCode}
      />

      {/* Filter & Search Suite: Type + Color + Design */}
      <section aria-label="Collections Filter & Search Controls" className="mb-8 space-y-4">
        {/* Search Bar + Filter Panel Toggle + Sort Row */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-3.5 sm:p-4 bg-surface-card rounded-sm border border-surface-border">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-charcoal-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value)
                setVisibleCount(ITEMS_PER_PAGE)
              }}
              placeholder="Search by code (D-0001), color (pink, green), work (maggam, peacock, puff)..."
              className="w-full pl-10 pr-9 py-2 bg-ivory rounded border border-surface-border focus:border-maroon focus:outline-none text-xs font-mono text-charcoal placeholder:text-charcoal-subtle"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-charcoal-muted hover:text-charcoal"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between sm:justify-end gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setShowFiltersPanel((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded border text-xs font-mono uppercase tracking-wider transition-colors ${
                showFiltersPanel
                  ? 'bg-charcoal text-ivory border-charcoal'
                  : 'bg-ivory text-charcoal border-surface-border hover:border-maroon'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Filters</span>
              {activeFilterCount > 0 && (
                <span className="px-1.5 py-0.2 bg-maroon text-white rounded-full text-[10px]">
                  {activeFilterCount}
                </span>
              )}
            </button>

            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort designs"
                className="appearance-none pl-3 pr-7 py-2 bg-ivory rounded border border-surface-border text-xs font-mono uppercase text-charcoal focus:border-maroon focus:outline-none cursor-pointer"
              >
                <option value="featured">Featured First</option>
                <option value="new">New Arrivals</option>
                <option value="trending">Trending Now</option>
                <option value="code">Design Code (A-Z)</option>
              </select>
              <ChevronDown className="w-3 h-3 text-charcoal-muted absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>

            <span className="font-mono text-xs text-charcoal-muted whitespace-nowrap">
              <strong className="text-charcoal">{visibleDesigns.length}</strong> /{' '}
              <strong className="text-charcoal">{filteredDesigns.length}</strong>
            </span>
          </div>
        </div>

        {/* Multi-Facet Filters: Type, Color, Design */}
        {showFiltersPanel && (
          <div className="p-4 sm:p-5 bg-surface-card/70 rounded-sm border border-surface-border space-y-4">
            {/* 1. Filter by Type */}
            <div className="space-y-2">
              <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest text-charcoal-muted font-semibold">
                <Tag className="w-3.5 h-3.5 text-maroon" />
                <span>Filter by Type</span>
              </div>
              <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
                {typeOptions.map((opt) => {
                  const isSelected =
                    selectedType === opt.id ||
                    (selectedType !== 'all' &&
                      normalizeSlug(selectedType) === normalizeSlug(opt.label))

                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        setSelectedType(opt.id)
                        setVisibleCount(ITEMS_PER_PAGE)
                      }}
                      className={`whitespace-nowrap px-3.5 py-1.5 rounded-full font-mono text-[11px] uppercase tracking-wider transition-all shrink-0 border ${
                        isSelected
                          ? 'bg-maroon text-ivory border-maroon shadow-sm font-bold'
                          : 'bg-ivory text-charcoal border-surface-border hover:border-maroon/50'
                      }`}
                    >
                      <span>{opt.label}</span>
                      <span className="ml-1.5 text-[10px] opacity-75">({opt.count})</span>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* 2. Filter by Color (with Swatches) */}
            <div className="space-y-2 pt-2 border-t border-surface-border/60">
              <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest text-charcoal-muted font-semibold">
                <Palette className="w-3.5 h-3.5 text-maroon" />
                <span>Filter by Color</span>
              </div>
              <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedColor('all')
                    setVisibleCount(ITEMS_PER_PAGE)
                  }}
                  className={`whitespace-nowrap px-3.5 py-1.5 rounded-full font-mono text-[11px] uppercase tracking-wider transition-all shrink-0 border ${
                    selectedColor === 'all'
                      ? 'bg-charcoal text-ivory border-charcoal font-bold'
                      : 'bg-ivory text-charcoal border-surface-border hover:border-charcoal/50'
                  }`}
                >
                  All Colors
                </button>
                {colorOptions.map((c) => {
                  const isSelected = selectedColor === c.label
                  return (
                    <button
                      key={c.label}
                      type="button"
                      onClick={() => {
                        setSelectedColor(isSelected ? 'all' : c.label)
                        setVisibleCount(ITEMS_PER_PAGE)
                      }}
                      className={`inline-flex items-center gap-2 whitespace-nowrap px-3.5 py-1.5 rounded-full font-mono text-[11px] uppercase tracking-wider transition-all shrink-0 border ${
                        isSelected
                          ? 'bg-charcoal text-ivory border-charcoal shadow-sm font-bold'
                          : 'bg-ivory text-charcoal border-surface-border hover:border-charcoal/50'
                      }`}
                    >
                      <span
                        className="w-3 h-3 rounded-full border border-black/20 shrink-0"
                        style={{ backgroundColor: c.hex }}
                      />
                      <span>{c.label}</span>
                      <span className="text-[10px] opacity-75">({c.count})</span>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* 3. Filter by Design / Work Style */}
            <div className="space-y-2 pt-2 border-t border-surface-border/60">
              <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest text-charcoal-muted font-semibold">
                <Layers className="w-3.5 h-3.5 text-maroon" />
                <span>Filter by Design Work</span>
              </div>
              <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedDesignStyle('all')
                    setVisibleCount(ITEMS_PER_PAGE)
                  }}
                  className={`whitespace-nowrap px-3.5 py-1.5 rounded-full font-mono text-[11px] uppercase tracking-wider transition-all shrink-0 border ${
                    selectedDesignStyle === 'all'
                      ? 'bg-maroon text-ivory border-maroon font-bold'
                      : 'bg-ivory text-charcoal border-surface-border hover:border-maroon/50'
                  }`}
                >
                  All Designs
                </button>
                {designStyleOptions.map((ds) => {
                  const isSelected = selectedDesignStyle === ds.label
                  return (
                    <button
                      key={ds.label}
                      type="button"
                      onClick={() => {
                        setSelectedDesignStyle(isSelected ? 'all' : ds.label)
                        setVisibleCount(ITEMS_PER_PAGE)
                      }}
                      className={`whitespace-nowrap px-3.5 py-1.5 rounded-full font-mono text-[11px] uppercase tracking-wider transition-all shrink-0 border ${
                        isSelected
                          ? 'bg-maroon text-ivory border-maroon shadow-sm font-bold'
                          : 'bg-ivory text-charcoal border-surface-border hover:border-maroon/50'
                      }`}
                    >
                      <span>{ds.label}</span>
                      <span className="ml-1.5 text-[10px] opacity-75">({ds.count})</span>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Active Filter Chips Summary */}
            {activeFilterCount > 0 && (
              <div className="pt-3 border-t border-surface-border/60 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
                  <span className="text-charcoal-muted uppercase">Active:</span>
                  {selectedType !== 'all' && (
                    <button
                      type="button"
                      onClick={() => setSelectedType('all')}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-maroon-light text-maroon border border-maroon/20"
                    >
                      <span>Type: {selectedType}</span>
                      <X className="w-3 h-3" />
                    </button>
                  )}
                  {selectedColor !== 'all' && (
                    <button
                      type="button"
                      onClick={() => setSelectedColor('all')}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-maroon-light text-maroon border border-maroon/20"
                    >
                      <span>Color: {selectedColor}</span>
                      <X className="w-3 h-3" />
                    </button>
                  )}
                  {selectedDesignStyle !== 'all' && (
                    <button
                      type="button"
                      onClick={() => setSelectedDesignStyle('all')}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-maroon-light text-maroon border border-maroon/20"
                    >
                      <span>Design: {selectedDesignStyle}</span>
                      <X className="w-3 h-3" />
                    </button>
                  )}
                  {searchQuery.trim() && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-maroon-light text-maroon border border-maroon/20"
                    >
                      <span>Search: &ldquo;{searchQuery.trim()}&rdquo;</span>
                      <X className="w-3 h-3" />
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-charcoal hover:text-maroon font-semibold"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Reset All</span>
                </button>
              </div>
            )}
          </div>
        )}
      </section>

      {/* Main Runway Gallery Grid */}
      {visibleDesigns.length === 0 ? (
        <div className="text-center py-20 bg-surface-card rounded border border-surface-border space-y-4 my-8">
          <Sparkles className="w-8 h-8 text-gold mx-auto" />
          <div className="space-y-1 px-4">
            <h3 className="font-serif text-xl font-bold text-charcoal">
              No Matching Designs Found
            </h3>
            <p className="text-xs text-charcoal-muted max-w-md mx-auto font-sans">
              No items matched your current combination of color, design work, and type filters. Clear filters to explore all {allDesigns.length} custom works.
            </p>
          </div>
          <button
            type="button"
            onClick={handleResetFilters}
            className="px-5 py-2.5 bg-maroon text-ivory text-xs font-mono uppercase tracking-wider rounded font-bold hover:bg-maroon-hover transition-colors"
          >
            Show All {allDesigns.length} Works
          </button>
        </div>
      ) : (
        <section aria-label="Collections Garment Grid">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4 md:gap-5">
            {visibleDesigns.map((design, idx) => {
              const catSlug = design.categoryName.toLowerCase().replace(/[^a-z0-9]+/g, '-')
              const detailUrl = `/collections/${catSlug}/${design.slug}`
              const waUrl = createWhatsAppLink({
                type: 'design_enquiry',
                designCode: design.designCode,
                title: design.title,
              })

              return (
                <figure
                  key={design.id}
                  className="group relative flex flex-col bg-surface-card rounded-sm overflow-hidden border border-surface-border transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl m-0"
                >
                  {/* Fast-Loading Thumbnail Container */}
                  <div
                    onClick={() => setActiveLightboxIndex(idx)}
                    className="relative overflow-hidden cursor-pointer"
                  >
                    <OptimizedImage
                      src={design.thumbUrl || design.imageUrl}
                      alt={generateSeoAltText(design)}
                      width={design.width}
                      height={design.height}
                      aspectRatio={design.aspectRatio}
                      blurDataURL={design.blurDataURL}
                      priority={idx < 4}
                      quality={70}
                      sizes="(max-width: 640px) 48vw, (max-width: 1024px) 30vw, 210px"
                      className="group-hover:scale-105 transition-transform duration-500 ease-out"
                    />

                    {/* Top Badges */}
                    <div className="absolute top-2.5 left-2.5 z-20">
                      <DesignCodeBadge code={design.designCode} />
                    </div>

                    <div className="absolute top-2.5 right-2.5 z-20 flex items-center gap-1.5">
                      {design.isNew && (
                        <span className="font-mono text-[9px] uppercase font-bold tracking-widest px-1.5 py-0.5 bg-maroon text-white rounded">
                          New
                        </span>
                      )}
                      <HeartButton designCode={design.designCode} size="sm" />
                    </div>

                    {/* Hover Quick View Overlay Action */}
                    <div className="absolute inset-0 bg-charcoal/40 backdrop-blur-[1px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 flex items-center justify-center gap-2">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation()
                          setActiveLightboxIndex(idx)
                        }}
                        className="p-2.5 bg-white text-charcoal rounded-full shadow-lg hover:bg-gold hover:text-white transition-all transform -translate-y-1 group-hover:translate-y-0"
                        title="Quick View Lightbox"
                        aria-label="Quick View"
                      >
                        <Eye className="w-4 h-4" />
                      </button>

                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="p-2.5 bg-maroon text-white rounded-full shadow-lg hover:bg-maroon-hover transition-all transform translate-y-1 group-hover:translate-y-0"
                        title="Enquire on WhatsApp"
                        aria-label="Enquire on WhatsApp"
                      >
                        <MessageCircle className="w-4 h-4" />
                      </a>
                    </div>
                  </div>

                  {/* Semantic Figcaption Details */}
                  <figcaption className="p-3 bg-surface-card flex flex-col justify-between flex-1 space-y-2 border-t border-surface-border/50">
                    <div
                      onClick={() => router.push(detailUrl)}
                      className="cursor-pointer group-hover:text-maroon transition-colors"
                    >
                      <h3 className="font-serif text-xs sm:text-sm font-semibold text-charcoal line-clamp-1">
                        {design.title}
                      </h3>
                      <p className="font-mono text-[10px] text-charcoal-muted mt-0.5 line-clamp-1">
                        {design.designStyle} • {design.categoryName}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-surface-border/50 flex items-center justify-between text-[10px] font-mono">
                      <span className="inline-flex items-center gap-1.5 text-charcoal-subtle truncate">
                        <span
                          className="w-2.5 h-2.5 rounded-full border border-black/15 shrink-0"
                          style={{ backgroundColor: design.colorHex }}
                        />
                        <span className="truncate">{design.color}</span>
                      </span>

                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-maroon font-bold hover:underline inline-flex items-center gap-0.5 uppercase tracking-wider shrink-0"
                      >
                        <span>Enquire</span>
                        <MessageCircle className="w-3 h-3" />
                      </a>
                    </div>
                  </figcaption>
                </figure>
              )
            })}
          </div>
        </section>
      )}

      {/* Instant Pagination Control */}
      {visibleCount < filteredDesigns.length && (
        <div className="pt-12 pb-6 text-center">
          <button
            type="button"
            onClick={handleLoadMore}
            className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-charcoal hover:bg-maroon text-ivory font-mono text-xs uppercase tracking-widest font-semibold rounded shadow-lg transition-all duration-300"
          >
            <span>
              Load More Designs (+{Math.min(ITEMS_PER_PAGE, filteredDesigns.length - visibleCount)})
            </span>
            <span className="text-gold font-bold">+</span>
          </button>

          <p className="font-mono text-xs text-charcoal-muted mt-3">
            Showing {visibleDesigns.length} of {filteredDesigns.length} curated designs
          </p>
        </div>
      )}
    </>
  )
}
