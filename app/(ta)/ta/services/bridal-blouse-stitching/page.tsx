import React from 'react'
import Link from 'next/link'
import { Navbar } from '@/components/navigation/Navbar'
import { BookingForm } from '@/components/booking/BookingForm'
import { SITE_CONFIG } from '@/lib/constants'
import { buildPageMetadata } from '@/lib/seo'
import { createWhatsAppLink } from '@/lib/whatsapp'
import { JsonLd, getBreadcrumbSchema, getServiceSchema } from '@/lib/schema'
import { ArrowLeft, CheckCircle2, MessageCircle } from 'lucide-react'

export const revalidate = 60

export const metadata = buildPageMetadata({
  title: 'மணப்பெண் (Bridal) பிளவுஸ் தையல், கோயம்புத்தூர் | ஸ்ரீ ஸ்டார்',
  description:
    'முகூர்த்தம், நிச்சயதார்த்தம் மற்றும் வரவேற்பு பிளவுஸ்கள் — உங்கள் புடவை, நகை அமைப்பு மற்றும் திருமண தேதியுடன் ஸ்ரீ ஸ்டாரில் விசாரிக்கவும்.',
  path: '/ta/services/bridal-blouse-stitching/',
  englishEquivalentPath: '/services/bridal-blouse-stitching/',
})

export default function TamilBridalPage() {
  const waHref = createWhatsAppLink({ type: 'bridal' })
  const breadcrumbs = [
    { name: 'முகப்பு', url: '/ta/' },
    { name: 'மணப்பெண் பிளவுஸ் தையல்', url: '/ta/services/bridal-blouse-stitching/' },
  ]

  return (
    <div className="min-h-screen bg-ivory text-charcoal flex flex-col justify-between">
      <JsonLd schema={getBreadcrumbSchema(breadcrumbs)} />
      <JsonLd
        schema={getServiceSchema({
          name: 'மணப்பெண் பிளவுஸ் தையல் (Bridal Blouse Stitching)',
          description: 'முகூர்த்தம், நிச்சயதார்த்தம் மற்றும் வரவேற்பு பிளவுஸ் தையல் மற்றும் ஆரி வேலைப்பாடு.',
          url: '/ta/services/bridal-blouse-stitching/',
        })}
      />
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-32 pb-24 w-full space-y-12">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-surface-border pb-4 text-xs">
          <div className="inline-flex items-center gap-2 text-charcoal-muted">
            <Link href="/ta/" className="hover:text-maroon inline-flex items-center gap-1">
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>முகப்பு</span>
            </Link>
            <span>/</span>
            <span className="text-maroon font-semibold">மணப்பெண் பிளவுஸ் தையல்</span>
          </div>
          <Link href="/services/bridal-blouse-stitching/" hrefLang="en-IN" className="text-maroon font-semibold hover:underline">
            English Version →
          </Link>
        </div>

        <div className="max-w-4xl space-y-4">
          <p className="text-xs font-mono uppercase text-maroon">
            Sree Star fashion designer • ரத்தினபுரி, கோயம்புத்தூர்
          </p>
          <h1 className="font-serif italic text-3xl sm:text-5xl text-charcoal leading-tight">
            மணப்பெண் மற்றும் திருமண பிளவுஸ் தையல், கோயம்புத்தூர்
          </h1>
          <p className="text-sm sm:text-base text-charcoal-muted leading-relaxed">
            முகூர்த்தம், நிச்சயதார்த்தம் அல்லது வரவேற்பு நிகழ்ச்சிக்கான பிளவுஸ் திட்டமிடுகிறீர்களா? உங்கள் புடவை பார்டர், அணிய இருக்கும் நெக்லஸ் அல்லது ஹாரம் மற்றும் திருமண தேதியை வைத்து டிசைன் மற்றும் நேர இருப்பை முன்கூட்டியே சரிபார்க்கலாம்.
          </p>
          {waHref && (
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white px-5 py-3 rounded text-xs font-semibold"
            >
              <MessageCircle className="w-4 h-4" />
              <span>திருமண தேதியை WhatsApp-ல் சரிபார்க்க</span>
            </a>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 bg-surface-card p-6 rounded-sm border border-surface-border space-y-4">
            <h2 className="font-serif text-2xl font-semibold text-charcoal">
              மணப்பெண் ஆலோசனைக்கு கொண்டு வர வேண்டியவை
            </h2>
            <ul className="space-y-3 text-sm text-charcoal-muted">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-maroon shrink-0 mt-0.5" />
                <span>முகூர்த்தம் அல்லது வரவேற்பு புடவை மற்றும் பிளவுஸ் துணி</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-maroon shrink-0 mt-0.5" />
                <span>அணிய இருக்கும் நெக்லஸ் / ஆரம் புகைப்படம் (கழுத்து வேலைப்பாடு சரியாக அமைய)</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-maroon shrink-0 mt-0.5" />
                <span>நிகழ்ச்சி தேதி மற்றும் உங்களுக்கு வசதியான அளவு பிளவுஸ்</span>
              </li>
            </ul>
            <p className="text-xs text-charcoal-subtle leading-relaxed pt-2 border-t border-surface-border">
              குறிப்பு: ஒவ்வொரு திருமண தேதியும் கடையின் தற்போதைய வேலை அளவைப் பார்த்து உறுதி செய்யப்படும். எம்பிராய்டரி மட்டும் வேண்டுமென்றால் ஆரி சேவைப் பக்கத்தில் விசாரிக்கவும்.
            </p>
          </div>

          <div className="lg:col-span-7">
            <BookingForm initialGarmentType="Bridal / Wedding Blouse" />
          </div>
        </div>
      </main>
    </div>
  )
}
