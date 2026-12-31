import React from 'react'
import Link from 'next/link'
import { Navbar } from '@/components/navigation/Navbar'
import { AariServiceInteractive } from '@/components/services/AariServiceInteractive'
import { SITE_CONFIG } from '@/lib/constants'
import { buildPageMetadata } from '@/lib/seo'
import { JsonLd, getBreadcrumbSchema, getServiceSchema } from '@/lib/schema'
import { ArrowLeft, CheckCircle2, Sparkles } from 'lucide-react'

export const revalidate = 60

export const metadata = buildPageMetadata({
  title: 'கோயம்புத்தூரில் ஆரி வேலைப்பாடு (Aari Work) | ஸ்ரீ ஸ்டார்',
  description:
    'ஆரி வேலைப்பாடு மட்டும் வேண்டுமா அல்லது பிளவுஸ் தையலுடன் சேர்த்து வேண்டுமா? ரத்தினபுரி, கோயம்புத்தூர் ஸ்ரீ ஸ்டாரில் உங்கள் துணி நிலை மற்றும் தேதியுடன் மதிப்பீடு கேளுங்கள்.',
  path: '/ta/services/aari-work/',
  englishEquivalentPath: '/services/aari-work/',
})

const TAMIL_AARI_MODES = [
  {
    id: 'aari_only' as const,
    label: 'ஆரி வேலை மட்டும் (Aari work only)',
    summary:
      'நீங்கள் வேறு இடத்தில் தைக்கத் திட்டமிட்டிருந்தால் அல்லது உங்கள் பிளவுஸ் துணியில் ஆரி வேலைப்பாடு மட்டும் செய்ய விரும்பினால் இந்தத் தேர்வைப் பயன்படுத்தலாம்.',
    checklist: [
      'துணி வெட்டப்படாததா (uncut), ஏற்கனவே வெட்டப்பட்டதா அல்லது தைக்கப்பட்டதா என்பதைத் தெரிவிக்கவும்',
      'மற்றொரு தையல்காரர் தைக்கப் போகிறார் என்றால், யார் கழுத்து மற்றும் கை அளவுகளைக் குறிப்பார்கள் என்பதை முன்பே உறுதிசெய்யவும்',
      'அனைத்து தைக்கப்பட்ட ஆடைகளிலும் ஃப்ரேம் (frame) பொருத்த முடியுமா என்பதை துணியைப் பார்த்த பிறகே உறுதி செய்வோம்',
    ],
  },
  {
    id: 'aari_with_stitching' as const,
    label: 'தையலுடன் ஆரி வேலை (Aari work with stitching)',
    summary:
      'உங்கள் அளவுகளுக்கு ஏற்ப கழுத்து, கை மற்றும் தோள்பட்டை அளவுகளைக் குறித்து, ஆரி வேலைப்பாடு மற்றும் தையல் இரண்டையும் ஸ்ரீ ஸ்டாரில் செய்ய.',
    checklist: [
      'உங்கள் அளவுகளுக்கு ஏற்ப சரியான இடத்தில் டிசைன் குறிக்கப்படும்',
      'ஆரி வேலை மற்றும் தையல் விவரங்களை ஒன்றாகத் திட்டமிடலாம்',
      'விசேஷ நாளுக்கு ஏற்ப இரண்டு பகுதிகளையும் ஒருங்கிணைத்துத் திட்டமிட உதவும்',
    ],
  },
]

export default function TamilAariPage() {
  const breadcrumbs = [
    { name: 'முகப்பு', url: '/ta/' },
    { name: 'ஆரி வேலைப்பாடு', url: '/ta/services/aari-work/' },
  ]

  return (
    <div className="min-h-screen bg-ivory text-charcoal flex flex-col justify-between">
      <JsonLd schema={getBreadcrumbSchema(breadcrumbs)} />
      <JsonLd
        schema={getServiceSchema({
          name: 'ஆரி வேலைப்பாடு (Aari Work)',
          description: 'ஆரி வேலைப்பாடு மட்டும் அல்லது தையலுடன் பிளவுஸ் ஆரி வேலை.',
          url: '/ta/services/aari-work/',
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
            <span className="text-maroon font-semibold">ஆரி வேலைப்பாடு</span>
          </div>
          <Link href="/services/aari-work/" hrefLang="en-IN" className="text-maroon font-semibold hover:underline">
            English Version →
          </Link>
        </div>

        <div className="max-w-4xl space-y-4">
          <p className="text-xs font-mono uppercase text-maroon">
            Sree Star fashion designer • ரத்தினபுரி, கோயம்புத்தூர்
          </p>
          <h1 className="font-serif italic text-3xl sm:text-5xl text-charcoal leading-tight">
            கோயம்புத்தூரில் ஆரி வேலைப்பாடு — வேலை மட்டும் அல்லது தையலுடன்
          </h1>
          <p className="text-sm sm:text-base text-charcoal-muted leading-relaxed">
            பிளவுஸ் துணியில் ஆரி வேலை மட்டும் செய்ய வேண்டுமா அல்லது அளவு தையலுடன் சேர்த்து வேண்டுமா? உங்கள் துணி நிலை, டிசைன் பகுதி மற்றும் நிகழ்ச்சித் தேதியுடன் விசாரிக்கலாம்.
          </p>
        </div>

        <section className="bg-ivory-dark/40 p-6 sm:p-8 rounded-sm border border-surface-border space-y-6">
          <div className="max-w-3xl space-y-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase text-maroon font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>நேரடி பதில்</span>
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-charcoal">
              ஆரி வேலைப்பாடு மட்டும் செய்து தருவீர்களா?
            </h2>
            <p className="text-sm sm:text-base text-charcoal font-medium leading-relaxed">
              ஆம், நீங்கள் ஆரி வேலைப்பாடு மட்டும் செய்யவும் விசாரிக்கலாம். உங்கள் பிளவுஸ் துணி வெட்டப்படாததா, ஏற்கனவே வெட்டப்பட்டதா அல்லது தைக்கப்பட்டதா என்பதைத் தெரிவித்தால் டிசைன் மற்றும் இட அமைப்பைச் சரிபார்க்க முடியும்.
            </p>
          </div>

          <AariServiceInteractive modes={TAMIL_AARI_MODES} />
        </section>

        <section className="bg-surface-card p-6 rounded-sm border border-surface-border space-y-3">
          <h2 className="font-serif text-xl font-semibold text-charcoal">
            ஆரி மதிப்பீட்டைத் தீர்மானிக்கும் முக்கிய விஷயங்கள்
          </h2>
          <ul className="space-y-2 text-sm text-charcoal-muted">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-maroon shrink-0 mt-0.5" />
              <span>வேலைப்பாடு பரப்பளவு: கழுத்து பார்டர் மட்டும் vs கை பகுதி டிசைன் vs முழு மணப்பெண் பிளவுஸ்</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-maroon shrink-0 mt-0.5" />
              <span>நூல், மணி மற்றும் டிசைன் நெருக்கம்</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-maroon shrink-0 mt-0.5" />
              <span>தையல் செலவும் ஆரி வேலைப்பாடும் தனித்தனியாகக் கணக்கிடப்படுகிறதா என்பது</span>
            </li>
          </ul>
          <div className="pt-2">
            <Link href="/journal/aari-work-blouse-cost/" className="text-xs font-semibold text-maroon hover:underline">
              ஆரி வேலை செலவை எது தீர்மானிக்கிறது? (English Guide) →
            </Link>
          </div>
        </section>
      </main>
    </div>
  )
}
