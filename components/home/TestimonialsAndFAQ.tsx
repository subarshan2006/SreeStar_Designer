'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { getFAQs, FAQRecord } from '@/lib/api'
import { Heading, Caption } from '@/components/ui/typography'
import { ChevronDown, MessageCircle } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/constants'
import { createWhatsAppLink } from '@/lib/whatsapp'

export function TestimonialsAndFAQ() {
  const [faqs, setFaqs] = useState<FAQRecord[]>([])
  const [openFaqId, setOpenFaqId] = useState<string | null>('faq-1')

  useEffect(() => {
    getFAQs().then(setFaqs)
  }, [])

  const waUrl = createWhatsAppLink({ type: 'general' })

  return (
    <section
      aria-label="Frequently Asked Questions"
      className="relative w-full py-16 sm:py-24 bg-ivory text-charcoal overflow-hidden border-t border-surface-border"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-surface-border pb-6">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-maroon" />
              <Caption>Practical Answers • {SITE_CONFIG.locality}, {SITE_CONFIG.city}</Caption>
            </div>
            <Heading level={2} variant="serif" italic className="text-3xl sm:text-5xl mt-2 text-charcoal">
              Common Stitching &amp; Aari Questions
            </Heading>
          </div>

          <p className="font-mono text-xs text-charcoal-muted max-w-xs text-left sm:text-right">
            Straightforward details before you bring your saree, blouse piece or fabric.
          </p>
        </div>

        <div className="max-w-4xl mx-auto divide-y divide-surface-border border-y border-surface-border">
          {faqs.map((faq) => {
            const isOpen = openFaqId === faq.id

            return (
              <div key={faq.id} className="py-5 sm:py-6 transition-colors">
                <button
                  type="button"
                  onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between text-left gap-4 group"
                >
                  <span className="font-serif text-lg sm:text-xl font-medium text-charcoal group-hover:text-maroon transition-colors">
                    {faq.question}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-full border border-surface-border flex items-center justify-center text-charcoal-muted group-hover:border-maroon group-hover:text-maroon transition-transform duration-300 flex-shrink-0 ${
                      isOpen ? 'rotate-180 bg-maroon-light text-maroon' : ''
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="pt-3 pr-8 text-charcoal-muted font-sans text-sm sm:text-base leading-relaxed">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            )
          })}
        </div>

        <div className="text-center pt-2">
          <p className="font-sans text-xs text-charcoal-muted">
            Have a specific question about your fabric or event date?{' '}
            {waUrl ? (
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-maroon font-semibold underline underline-offset-4 hover:text-maroon-hover inline-flex items-center gap-1 font-mono"
              >
                <span>Ask on WhatsApp</span>
                <MessageCircle className="w-3.5 h-3.5" />
              </a>
            ) : (
              <Link
                href="/contact/#enquiry"
                className="text-maroon font-semibold underline underline-offset-4 hover:text-maroon-hover font-mono"
              >
                Send an enquiry via Visit &amp; Contact →
              </Link>
            )}
          </p>
        </div>
      </div>
    </section>
  )
}
