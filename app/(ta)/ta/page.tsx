import React from 'react'
import Link from 'next/link'
import { Navbar } from '@/components/navigation/Navbar'
import { BookingForm } from '@/components/booking/BookingForm'
import { SERVICES_LIST } from '@/data/services'
import { SITE_CONFIG, getDirectionsUrl } from '@/lib/constants'
import { buildPageMetadata } from '@/lib/seo'
import { createWhatsAppLink } from '@/lib/whatsapp'
import { JsonLd, getBreadcrumbSchema } from '@/lib/schema'
import { ArrowRight, CheckCircle2, ExternalLink, MapPin, MessageCircle, Scissors } from 'lucide-react'

export const revalidate = 60

export const metadata = buildPageMetadata({
  title: 'ரத்தினபுரி, கோயம்புத்தூர் பெண்கள் தையல் நிலையம் | ஸ்ரீ ஸ்டார்',
  description:
    'கோயம்புத்தூர் ரத்தினபுரி பி.எம். சாமி காலனியில் உள்ள ஸ்ரீ ஸ்டார் பெண்கள் மற்றும் சிறுமிகளுக்கான பிரத்யேக தையல் மற்றும் ஆரி வேலைப்பாடு நிலையம்.',
  path: '/ta/',
  englishEquivalentPath: '/',
})

const TAMIL_SERVICES = [
  {
    name: 'சேலை பிளவுஸ் தையல்',
    summary: 'காட்டன் மற்றும் பட்டுப் புடவை பிளவுஸ்கள் — தோள்பட்டை, கை பகுதி மற்றும் கழுத்து அளவுகளுக்கு ஏற்ப துல்லியமான தையல்.',
    href: '/services/blouse-stitching/',
  },
  {
    name: 'கிராண்ட் டிசைனர் பிளவுஸ்',
    summary: 'விழாக்கள் மற்றும் விசேஷ நிகழ்ச்சிகளுக்கான பார்டர், கை மற்றும் பின்புற வடிவமைப்புகள்.',
    href: '/services/grand-blouse-designs/',
  },
  {
    name: 'மணப்பெண் (Bridal) பிளவுஸ் தையல்',
    summary: 'முகூர்த்தம், நிச்சயதார்த்தம் மற்றும் வரவேற்பு நிகழ்வுகளுக்கான புடவை, நகை மற்றும் தேதிக்கேற்ற வடிவமைப்பு.',
    href: '/ta/services/bridal-blouse-stitching/',
  },
  {
    name: 'ஆரி வேலைப்பாடு (ஆரி மட்டும் அல்லது தையலுடன்)',
    summary: 'வெட்டாத பிளவுஸ் துணியில் ஆரி வேலைப்பாடு மட்டும் செய்ய வேண்டுமா அல்லது தையலுடனா என்பதை தேர்வு செய்யலாம்.',
    href: '/ta/services/aari-work/',
  },
  {
    name: 'எம்பிராய்டரி வேலைப்பாடு',
    summary: 'பிளவுஸ், சுடிதார் கழுத்து மற்றும் லெஹங்காக்களில் துணி மற்றும் தோற்றத்திற்கு ஏற்ற எம்பிராய்டரி.',
    href: '/services/embroidery/',
  },
  {
    name: 'லெஹங்கா தையல் (பெண்கள் & சிறுமிகள்)',
    summary: 'உயரம், ஃபிளேர், இடுப்பு வசதி மற்றும் துப்பட்டா அமைப்புடன் சிறுமிகள் மற்றும் பெண்களுக்கான தையல்.',
    href: '/services/lehenga-stitching/',
  },
  {
    name: 'சுடி & சுடிதார் தையல்',
    summary: 'தினசரி காட்டன் மற்றும் விசேஷ சுடிதார் — கழுத்து அமைப்பு, சைடு ஸ்லிட் மற்றும் லைனிங் வசதியுடன்.',
    href: '/services/chudidar-stitching/',
  },
]

export default function TamilHomePage() {
  const waHref = createWhatsAppLink({ type: 'general' })
  const directionsUrl = getDirectionsUrl()
  const breadcrumbs = [{ name: 'முகப்பு', url: '/ta/' }]

  return (
    <div className="min-h-screen bg-ivory text-charcoal flex flex-col justify-between">
      <JsonLd schema={getBreadcrumbSchema(breadcrumbs)} />
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-32 pb-24 w-full space-y-16">
        {/* Hero */}
        <section className="space-y-5 border-b border-surface-border pb-12">
          <div className="flex items-center gap-2 text-xs font-mono text-maroon uppercase tracking-wider">
            <MapPin className="w-4 h-4" />
            <span>Sree Star fashion designer • பி.எம். சாமி காலனி, ரத்தினபுரி, கோயம்புத்தூர்</span>
          </div>
          <h1 className="font-serif italic text-3xl sm:text-5xl text-charcoal leading-tight max-w-4xl">
            கோயம்புத்தூரில் பெண்கள் மற்றும் சிறுமிகளுக்கான பிரத்யேக தையல் நிலையம்
          </h1>
          <p className="text-sm sm:text-base text-charcoal-muted max-w-3xl leading-relaxed">
            உங்களிடம் புடவை, பிளவுஸ் துணி அல்லது தொலைபேசியில் சேமித்த டிசைன் படம் உள்ளதா? ரத்தினபுரி பி.எம். சாமி காலனியில் உள்ள ஸ்ரீ ஸ்டாரில் பெண்கள் மற்றும் சிறுமிகளுக்காக மட்டுமே தையல் மற்றும் ஆரி வேலைப்பாடுகள் செய்யப்படுகின்றன. ஆரி வேலை மட்டும் செய்ய விரும்பினாலும் கேட்கலாம்.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href="/gallery/"
              className="inline-flex items-center gap-2 bg-charcoal hover:bg-maroon text-white px-5 py-3 rounded text-xs font-semibold transition-colors"
            >
              <span>எங்கள் படைப்புகளைப் பார்க்க</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <a
              href="#ta-enquiry"
              className="inline-flex items-center gap-2 bg-maroon hover:bg-maroon-hover text-white px-5 py-3 rounded text-xs font-semibold transition-colors"
            >
              <Scissors className="w-3.5 h-3.5" />
              <span>தையல் குறித்து விசாரிக்க</span>
            </a>
            {waHref && (
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white px-5 py-3 rounded text-xs font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
            )}
          </div>
        </section>

        {/* Seven Confirmed Services in Tamil */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-surface-border pb-4">
            <div>
              <p className="font-mono text-xs uppercase text-maroon">பெண்கள் &amp; சிறுமிகள் மட்டும்</p>
              <h2 className="font-serif text-2xl sm:text-4xl font-semibold text-charcoal mt-1">
                எங்கள் 7 முக்கிய சேவைகள்
              </h2>
            </div>
            <span className="text-xs text-charcoal-muted">
              மொத்த சேவைகள்: {SERVICES_LIST.length}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {TAMIL_SERVICES.map((svc) => (
              <Link
                key={svc.name}
                href={svc.href}
                className="group p-6 bg-surface-card rounded-sm border border-surface-border hover:border-maroon transition-all flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2">
                  <h3 className="font-serif text-xl font-semibold text-charcoal group-hover:text-maroon">
                    {svc.name}
                  </h3>
                  <p className="text-sm text-charcoal-muted leading-relaxed">
                    {svc.summary}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs text-maroon font-semibold">
                  <span>விவரம் பார்க்க</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* What to bring */}
        <section className="bg-surface-card p-6 sm:p-8 rounded-sm border border-surface-border space-y-4">
          <h2 className="font-serif text-2xl font-semibold text-charcoal">
            கடைக்கு வரும்போது கொண்டு வர வேண்டியவை
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-charcoal-muted">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-maroon shrink-0 mt-0.5" />
              <span>புடவை, பிளவுஸ் துணி, சுடிதார் அல்லது லெஹங்கா துணி</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-maroon shrink-0 mt-0.5" />
              <span>உங்களுக்குப் பொருத்தமான அளவு பிளவுஸ் (இருந்தால்)</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-maroon shrink-0 mt-0.5" />
              <span>லெஹங்கா உயரம் பார்க்க நிகழ்ச்சிக்கு அணியும் காலணி</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-maroon shrink-0 mt-0.5" />
              <span>விசேஷம் அல்லது திருமண தேதி மற்றும் டிசைன் படம்</span>
            </li>
          </ul>
        </section>

        {/* Enquiry & Directions */}
        <section id="ta-enquiry" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-4">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-charcoal">
              நேரில் வர அல்லது விசாரிக்க
            </h2>
            <p className="text-sm text-charcoal-muted leading-relaxed">
              <strong>Sree Star fashion designer</strong><br />
              பி.எம். சாமி காலனி, ரத்தினபுரி, கோயம்புத்தூர், தமிழ்நாடு.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-charcoal text-white rounded text-xs font-semibold"
              >
                <MapPin className="w-3.5 h-3.5 text-gold" />
                <span>வழித்தடம் (Maps)</span>
                <ExternalLink className="w-3 h-3" />
              </a>
              <Link
                href="/ta/contact/"
                className="inline-flex items-center gap-2 px-4 py-2.5 border border-surface-border bg-surface-card rounded text-xs font-semibold text-charcoal hover:border-maroon"
              >
                <span>முழு முகவரி &amp; தொடர்பு</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <BookingForm />
          </div>
        </section>
      </main>
    </div>
  )
}
