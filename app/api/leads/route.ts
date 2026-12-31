import { NextRequest, NextResponse } from 'next/server'
import { createWhatsAppLink, isWhatsAppConfigured } from '@/lib/whatsapp'

const RATE_LIMIT_MAP = new Map<string, number>()
const RATE_LIMIT_WINDOW = 60 * 1000

function hasLiveDestination(): boolean {
  return Boolean(
    (process.env.BOOKING_WEBHOOK_URL || '').trim() ||
      (process.env.RESEND_API_KEY || '').trim()
  )
}

export async function POST(request: NextRequest) {
  try {
    const ip = request.headers.get('x-forwarded-for') || '127.0.0.1'
    const isTestMode = request.headers.get('x-enquiry-test-mode') === 'dry-run'
    const now = Date.now()

    if (!isTestMode) {
      const lastRequest = RATE_LIMIT_MAP.get(ip)
      if (lastRequest && now - lastRequest < RATE_LIMIT_WINDOW) {
        return NextResponse.json(
          { error: 'Please wait one minute before sending another enquiry.' },
          { status: 429 }
        )
      }
    }

    const body = await request.json()

    // Anti-spam honeypot
    if (body._gotcha || body.website) {
      return NextResponse.json({ success: true, message: 'Enquiry processed' })
    }

    const {
      name,
      contactPreference,
      phone,
      serviceType,
      aariMode,
      fabricState,
      placement,
      eventDate,
      designCode,
      notes,
    } = body

    if (!name || typeof name !== 'string' || name.trim().length < 2) {
      return NextResponse.json(
        { error: 'Please enter a valid name (or parent/guardian name when enquiring for a girl).' },
        { status: 400 }
      )
    }

    const cleanPhone = String(phone || '').replace(/[^0-9+]/g, '')
    if (cleanPhone.length < 10) {
      return NextResponse.json(
        { error: 'Please provide a valid 10-digit phone or WhatsApp number.' },
        { status: 400 }
      )
    }

    if (!serviceType || typeof serviceType !== 'string') {
      return NextResponse.json(
        { error: 'Please select a service or garment type.' },
        { status: 400 }
      )
    }

    const webhookUrl = (process.env.BOOKING_WEBHOOK_URL || '').trim()
    const waUrl = isWhatsAppConfigured()
      ? createWhatsAppLink({
          type:
            aariMode === 'aari_only'
              ? 'aari_only'
              : serviceType.toLowerCase().includes('bridal')
              ? 'bridal'
              : designCode
              ? 'gallery'
              : 'service_enquiry',
          refCode: designCode?.trim() || undefined,
          serviceName: serviceType,
          fabricState: fabricState || undefined,
          placement: placement?.trim() || undefined,
          eventDate: eventDate || undefined,
          notes: notes?.trim() || undefined,
        })
      : null

    // Safe test mode validates end-to-end payload without calling external APIs
    if (isTestMode) {
      return NextResponse.json({
        success: true,
        testMode: true,
        connected: hasLiveDestination(),
        whatsappAvailable: isWhatsAppConfigured(),
        validatedPayload: {
          serviceType,
          aariMode: aariMode || null,
          fabricState: fabricState || null,
          placement: placement || null,
          contactPreference: contactPreference || 'whatsapp',
          eventDate: eventDate || null,
          designCode: designCode || null,
        },
        message: 'Dry-run validation passed without dispatching external messages.',
      })
    }

    // Never claim submission succeeded if no backend destination is connected
    if (!hasLiveDestination()) {
      return NextResponse.json(
        {
          connected: false,
          waUrl,
          error:
            'Online form delivery is not connected yet. Please copy your prepared enquiry below or enquire directly once verified studio contact channels are active.',
        },
        { status: 503 }
      )
    }

    if (webhookUrl) {
      const upstream = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          source: 'sreestar-website',
          submittedAt: new Date(now).toISOString(),
          name: name.trim(),
          contactPreference: contactPreference || 'whatsapp',
          phone: cleanPhone,
          serviceType,
          aariMode: aariMode || undefined,
          fabricState: fabricState || undefined,
          placement: placement?.trim() || undefined,
          eventDate: eventDate || undefined,
          designCode: designCode?.trim() || undefined,
          notes: notes?.trim() || undefined,
        }),
      })

      if (!upstream.ok) {
        return NextResponse.json(
          {
            connected: true,
            error: 'Could not reach the studio enquiry inbox right now. Please try again shortly.',
          },
          { status: 502 }
        )
      }
    }

    RATE_LIMIT_MAP.set(ip, now)

    return NextResponse.json({
      success: true,
      connected: true,
      enquiryId: `ENQ-${now.toString(36).toUpperCase()}`,
      waUrl,
      message: 'Enquiry sent to Sree Star. Availability and estimates are confirmed after reviewing your fabric and design details.',
    })
  } catch (error: unknown) {
    const errorMsg = error instanceof Error ? error.message : 'Internal Server Error'
    return NextResponse.json({ error: errorMsg }, { status: 500 })
  }
}
