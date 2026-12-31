'use client'

import Link from 'next/link'

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <html lang="en-IN">
      <body className="min-h-screen bg-[#FAF9F5] text-[#141413] flex items-center justify-center p-6 font-sans">
        <main className="max-w-md w-full bg-[#F8F5EE] border border-[#E8E4DC] rounded-sm p-8 text-center space-y-4">
          <h1 className="text-2xl font-serif">Something went wrong</h1>
          <p className="text-sm text-[#635F59]">
            Please refresh the page or return to the Sree Star home page.
          </p>
          <div className="flex items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={reset}
              className="px-4 py-2 bg-[#721B29] text-white text-xs uppercase tracking-wider rounded"
            >
              Try Again
            </button>
            <Link
              href="/"
              className="px-4 py-2 border border-[#E8E4DC] text-xs uppercase tracking-wider rounded"
            >
              Home
            </Link>
          </div>
        </main>
      </body>
    </html>
  )
}
