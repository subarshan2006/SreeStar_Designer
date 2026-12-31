'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import { cn } from '@/lib/utils'
import { getResponsiveWallSizes } from '@/lib/image'

export interface OptimizedImageProps {
  src: string
  alt: string
  width?: number
  height?: number
  aspectRatio?: number
  priority?: boolean
  sizes?: string
  className?: string
  containerClassName?: string
  quality?: number
  blurDataURL?: string
  decoding?: 'async' | 'sync' | 'auto'
  onLoad?: () => void
}

export function OptimizedImage({
  src,
  alt,
  width = 800,
  height = 1066,
  aspectRatio,
  priority = false,
  sizes,
  className,
  containerClassName,
  quality = 72,
  blurDataURL,
  decoding = 'async',
  onLoad,
}: OptimizedImageProps) {
  const [isLoaded, setIsLoaded] = useState(false)
  const [hasError, setHasError] = useState(false)

  const computedAspectRatio = aspectRatio || (width && height ? width / height : 0.75)
  const defaultSizes = sizes || getResponsiveWallSizes()

  return (
    <div
      className={cn(
        'relative w-full overflow-hidden bg-surface-card select-none',
        containerClassName
      )}
      style={{
        aspectRatio: computedAspectRatio,
      }}
    >
      {!isLoaded && !hasError && !blurDataURL && (
        <div
          className="absolute inset-0 bg-ivory-dark/70 animate-pulse"
          aria-hidden="true"
        />
      )}

      {hasError ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-4 bg-surface text-center">
          <span className="font-mono text-xs text-charcoal-subtle uppercase">Image Unavailable</span>
          <span className="font-serif italic text-xs text-charcoal-muted mt-1">{alt}</span>
        </div>
      ) : (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={defaultSizes}
          quality={quality}
          priority={priority}
          loading={priority ? undefined : 'lazy'}
          decoding={decoding}
          placeholder={blurDataURL ? 'blur' : 'empty'}
          blurDataURL={blurDataURL}
          onLoad={() => {
            setIsLoaded(true)
            if (onLoad) onLoad()
          }}
          onError={() => setHasError(true)}
          className={cn(
            'object-cover transition-opacity duration-300 ease-out',
            isLoaded || blurDataURL ? 'opacity-100' : 'opacity-0',
            className
          )}
        />
      )}
    </div>
  )
}
