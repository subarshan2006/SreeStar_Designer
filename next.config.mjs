/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  compress: true,
  poweredByHeader: false,
  trailingSlash: true,
  images: {
    formats: ['image/avif', 'image/webp'],
    qualities: [70, 72, 75, 78, 84, 85],
  },
  redirects: async () => [
    {
      source: '/collections',
      destination: '/gallery/',
      permanent: true,
    },
    {
      source: '/collections/:categorySlug',
      destination: '/gallery/',
      permanent: true,
    },
    {
      source: '/collections/:categorySlug/:slug',
      destination: '/gallery/:slug/',
      permanent: true,
    },
    {
      source: '/blog',
      destination: '/journal/',
      permanent: true,
    },
    {
      source: '/blog/:slug',
      destination: '/journal/',
      permanent: true,
    },
  ],
  headers: async () => [
    {
      source: '/:path*',
      headers: [
        {
          key: 'X-DNS-Prefetch-Control',
          value: 'on',
        },
        {
          key: 'X-Content-Type-Options',
          value: 'nosniff',
        },
        {
          key: 'X-Frame-Options',
          value: 'SAMEORIGIN',
        },
        {
          key: 'Referrer-Policy',
          value: 'strict-origin-when-cross-origin',
        },
        {
          key: 'Permissions-Policy',
          value: 'camera=(), microphone=(), geolocation=(self)',
        },
      ],
    },
    {
      source: '/placeholders/:path*',
      headers: [
        {
          key: 'Cache-Control',
          value: 'public, max-age=31536000, immutable',
        },
      ],
    },
    {
      source: '/customer-results/:path*',
      headers: [
        {
          key: 'Cache-Control',
          value: 'public, max-age=31536000, immutable',
        },
      ],
    },
    {
      source: '/designs/:path*',
      headers: [
        {
          key: 'Cache-Control',
          value: 'public, max-age=31536000, immutable',
        },
      ],
    },
  ],
};

export default nextConfig;
