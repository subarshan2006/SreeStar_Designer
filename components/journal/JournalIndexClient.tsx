'use client'

import React, { useState, useMemo } from 'react'
import Link from 'next/link'
import { JournalPostRecord } from '@/lib/journal'
import { OptimizedImage } from '@/components/ui/OptimizedImage'
import { ArrowRight, Calendar, Clock } from 'lucide-react'

export function JournalIndexClient({ posts }: { posts: JournalPostRecord[] }) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all')

  const categories = useMemo(() => {
    const map = new Map<string, string>()
    posts.forEach((p) => {
      if (!map.has(p.category)) map.set(p.category, p.categoryLabel)
    })
    return [
      { id: 'all', label: 'All Guides' },
      ...Array.from(map.entries()).map(([id, label]) => ({ id, label })),
    ]
  }, [posts])

  const filtered = useMemo(() => {
    if (selectedCategory === 'all') return posts
    return posts.filter((p) => p.category === selectedCategory)
  }, [posts, selectedCategory])

  return (
    <div className="space-y-8">
      {/* Category Filter Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {categories.map((cat) => {
          const isSelected = selectedCategory === cat.id
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`whitespace-nowrap px-4 py-2 rounded-full font-mono text-xs uppercase tracking-wider border transition-colors shrink-0 ${
                isSelected
                  ? 'bg-maroon text-ivory border-maroon font-bold'
                  : 'bg-surface-card text-charcoal border-surface-border hover:border-maroon/50'
              }`}
            >
              {cat.label}
            </button>
          )
        })}
      </div>

      {/* Article Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {filtered.map((post) => (
          <article
            key={post.id}
            className="group flex flex-col justify-between bg-surface-card rounded-sm overflow-hidden border border-surface-border p-5 hover:border-maroon/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="space-y-4">
              <Link href={`/journal/${post.slug}/`} className="block relative aspect-[16/10] overflow-hidden rounded bg-ivory">
                <OptimizedImage
                  src={post.imageUrl}
                  alt={post.imageAlt}
                  width={600}
                  height={375}
                  aspectRatio={16 / 10}
                  quality={72}
                  sizes="(max-width: 767px) 92vw, (max-width: 1023px) 46vw, 30vw"
                  className="group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-2.5 right-2.5 font-mono text-[9px] uppercase tracking-wider px-2 py-0.5 bg-charcoal/90 text-ivory rounded">
                  {post.categoryLabel}
                </span>
              </Link>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-[11px] font-mono text-charcoal-subtle">
                  <Calendar className="w-3 h-3" />
                  <span>{post.publishDate}</span>
                  <span>•</span>
                  <Clock className="w-3 h-3" />
                  <span>{post.readTime}</span>
                </div>

                <h2 className="font-serif text-lg sm:text-xl font-semibold text-charcoal group-hover:text-maroon transition-colors">
                  <Link href={`/journal/${post.slug}/`}>{post.headline}</Link>
                </h2>

                <p className="text-xs sm:text-sm text-charcoal-muted font-sans leading-relaxed line-clamp-3">
                  {post.cardExcerpt}
                </p>
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-surface-border/70 flex items-center justify-between text-xs font-mono">
              <Link
                href={post.relatedServiceHref}
                className="text-charcoal-muted hover:text-maroon transition-colors truncate"
              >
                {post.relatedServiceLabel}
              </Link>
              <Link
                href={`/journal/${post.slug}/`}
                className="text-maroon font-bold inline-flex items-center gap-1 shrink-0"
              >
                <span>Read</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
