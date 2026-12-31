'use client'

import React, { useState } from 'react'
import { CheckCircle2, Send, MessageCircle, AlertCircle, Copy, Check, Info } from 'lucide-react'
import { trackEvent } from '@/lib/analytics'
import { SITE_CONFIG } from '@/lib/constants'
import { createWhatsAppLink, isWhatsAppConfigured } from '@/lib/whatsapp'

export interface BookingFormProps {
  initialDesignCode?: string
  initialGarmentType?: string
  initialAariMode?: 'aari_only' | 'aari_with_stitching'
  onSuccess?: () => void
  className?: string
}

export function BookingForm({
  initialDesignCode = '',
  initialGarmentType = 'Saree Blouse Stitching',
  initialAariMode = 'aari_only',
  onSuccess,
  className = '',
}: BookingFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    contactPreference: 'whatsapp',
    phone: '',
    serviceType: initialGarmentType,
    aariMode: initialAariMode,
    fabricState: 'uncut' as 'uncut' | 'already cut' | 'stitched',
    placement: 'neck and sleeves',
    eventDate: '',
    designCode: initialDesignCode,
    notes: '',
    _gotcha: '',
  })
  const [isLoading, setIsLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [unconnectedMessage, setUnconnectedMessage] = useState('')
  const [copiedText, setCopiedText] = useState(false)
  const [successData, setSuccessData] = useState<{ enquiryId: string; waUrl: string | null } | null>(null)

  const isAariSelected = formData.serviceType.toLowerCase().includes('aari')
  const isChildFriendlyService =
    formData.serviceType.toLowerCase().includes('lehenga') ||
    formData.serviceType.toLowerCase().includes('chudi')

  const preparedSummary = [
    `Hello ${SITE_CONFIG.shopName},`,
    `Service: ${formData.serviceType}${isAariSelected ? ` (${formData.aariMode === 'aari_only' ? 'Aari work only' : 'Aari work with stitching'})` : ''}`,
    isAariSelected ? `Blouse piece status: ${formData.fabricState}` : '',
    isAariSelected && formData.placement ? `Placement: ${formData.placement}` : '',
    formData.eventDate ? `Function / Wedding Date: ${formData.eventDate}` : '',
    formData.designCode ? `Design Reference: ${formData.designCode}` : '',
    `Contact Preference: ${formData.contactPreference} (${formData.phone || 'not entered'})`,
    formData.notes ? `Notes: ${formData.notes}` : '',
  ]
    .filter(Boolean)
    .join('\n')

  const directWaUrl = isWhatsAppConfigured()
    ? createWhatsAppLink({
        type:
          isAariSelected && formData.aariMode === 'aari_only'
            ? 'aari_only'
            : formData.serviceType.toLowerCase().includes('bridal')
            ? 'bridal'
            : formData.designCode
            ? 'gallery'
            : 'service_enquiry',
        refCode: formData.designCode || undefined,
        serviceName: formData.serviceType,
        fabricState: isAariSelected ? formData.fabricState : undefined,
        placement: isAariSelected ? formData.placement : undefined,
        eventDate: formData.eventDate || undefined,
        notes: formData.notes || undefined,
      })
    : null

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(preparedSummary)
      setCopiedText(true)
      setTimeout(() => setCopiedText(false), 2500)
    } catch {
      setCopiedText(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMessage('')
    setUnconnectedMessage('')
    setIsLoading(true)

    try {
      const res = await fetch('/api/leads/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      const data = await res.json()

      if (res.status === 503 && data.connected === false) {
        setUnconnectedMessage(
          data.error ||
            'Online form delivery is awaiting configuration. Please use the prepared enquiry text below.'
        )
        return
      }

      if (!res.ok) {
        throw new Error(data.error || 'Could not submit enquiry. Please check the fields and try again.')
      }

      setSuccessData({ enquiryId: data.enquiryId, waUrl: data.waUrl || null })
      trackEvent('form_submit', {
        service: formData.serviceType,
        design_id: formData.designCode || undefined,
      })
      if (onSuccess) onSuccess()
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Something went wrong. Please try again.'
      setErrorMessage(msg)
    } finally {
      setIsLoading(false)
    }
  }

  if (successData) {
    return (
      <div className={`bg-surface-card p-6 sm:p-8 rounded-sm border border-surface-border text-center space-y-4 ${className}`}>
        <div className="w-12 h-12 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <div className="space-y-1.5">
          <h3 className="font-serif text-2xl font-semibold text-charcoal">
            Enquiry Sent
          </h3>
          <p className="font-mono text-xs text-charcoal-muted">
            Reference: <strong className="text-maroon">{successData.enquiryId}</strong>
          </p>
          <p className="text-xs text-charcoal-muted max-w-md mx-auto font-sans leading-relaxed pt-1">
            Your enquiry has been forwarded to {SITE_CONFIG.shopName}. Availability, placement feasibility and estimates are confirmed after reviewing your fabric and dates.
          </p>
        </div>

        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          {successData.waUrl && (
            <a
              href={successData.waUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('whatsapp_click', { service: formData.serviceType })}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-maroon hover:bg-maroon-hover text-ivory font-mono text-xs uppercase tracking-wider font-bold rounded transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Attach Photo on WhatsApp</span>
            </a>
          )}
          <button
            type="button"
            onClick={() => setSuccessData(null)}
            className="text-xs font-mono text-charcoal-muted hover:text-charcoal underline"
          >
            Send Another Enquiry
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className={`bg-surface-card p-6 sm:p-8 rounded-sm border border-surface-border ${className}`}>
      <form onSubmit={handleSubmit} className="space-y-4 text-xs font-mono">
        <div className="hidden" aria-hidden="true">
          <input
            type="text"
            name="_gotcha"
            tabIndex={-1}
            autoComplete="off"
            value={formData._gotcha}
            onChange={(e) => setFormData({ ...formData, _gotcha: e.target.value })}
          />
        </div>

        {errorMessage && (
          <div role="alert" className="p-3 bg-rose-50 border border-rose-200 text-rose-800 rounded flex items-start gap-2 font-sans">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{errorMessage}</span>
          </div>
        )}

        {unconnectedMessage && (
          <div role="status" className="p-4 bg-amber-50 border border-amber-200 text-amber-950 rounded space-y-3 font-sans">
            <div className="flex items-start gap-2">
              <Info className="w-4 h-4 shrink-0 mt-0.5 text-amber-700" />
              <div className="space-y-1">
                <p className="font-semibold text-xs">Enquiry Not Sent Yet — Copy or Visit In Person</p>
                <p className="text-xs leading-relaxed">{unconnectedMessage}</p>
              </div>
            </div>
            <pre className="p-3 bg-white border border-amber-200 rounded text-[11px] font-mono whitespace-pre-wrap text-charcoal">
              {preparedSummary}
            </pre>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleCopySummary}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-charcoal text-ivory rounded text-[11px] font-mono uppercase tracking-wider"
              >
                {copiedText ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedText ? 'Copied Enquiry' : 'Copy Enquiry Text'}</span>
              </button>
              {directWaUrl && (
                <a
                  href={directWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-700 text-white rounded text-[11px] font-mono uppercase tracking-wider"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Send via WhatsApp</span>
                </a>
              )}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="enquiry-service" className="block text-charcoal-muted uppercase tracking-wider mb-1 font-semibold">
              Garment / Service *
            </label>
            <select
              id="enquiry-service"
              value={formData.serviceType}
              onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-ivory rounded border border-surface-border focus:border-maroon focus:outline-none text-charcoal font-sans"
            >
              <option value="Saree Blouse Stitching">Saree Blouse Stitching</option>
              <option value="Grand Designer Blouse">Grand Designer Blouse</option>
              <option value="Bridal / Wedding Blouse">Bridal / Wedding Blouse</option>
              <option value="Aari Work Only">Aari Work Only (Without Stitching)</option>
              <option value="Aari Work With Stitching">Aari Work With Blouse Stitching</option>
              <option value="Custom Embroidery">Custom Embroidery</option>
              <option value="Lehenga Stitching">Lehenga Stitching (Women & Girls)</option>
              <option value="Chudi / Chudidar Stitching">Chudi / Chudidar Stitching</option>
            </select>
          </div>

          <div>
            <label htmlFor="enquiry-date" className="block text-charcoal-muted uppercase tracking-wider mb-1 font-semibold">
              Function Date (Optional)
            </label>
            <input
              id="enquiry-date"
              type="date"
              value={formData.eventDate}
              onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-ivory rounded border border-surface-border focus:border-maroon focus:outline-none text-charcoal font-mono"
            />
          </div>
        </div>

        {isAariSelected && (
          <div className="p-3.5 bg-ivory rounded border border-surface-border grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label htmlFor="aari-mode" className="block text-[10px] text-charcoal-muted uppercase tracking-wider mb-1 font-semibold">
                Aari Scope
              </label>
              <select
                id="aari-mode"
                value={formData.aariMode}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    aariMode: e.target.value as 'aari_only' | 'aari_with_stitching',
                  })
                }
                className="w-full px-2.5 py-2 bg-surface-card rounded border border-surface-border text-charcoal font-sans text-xs"
              >
                <option value="aari_only">Aari work only</option>
                <option value="aari_with_stitching">Aari work with stitching</option>
              </select>
            </div>
            <div>
              <label htmlFor="fabric-state" className="block text-[10px] text-charcoal-muted uppercase tracking-wider mb-1 font-semibold">
                Blouse Piece Status
              </label>
              <select
                id="fabric-state"
                value={formData.fabricState}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    fabricState: e.target.value as 'uncut' | 'already cut' | 'stitched',
                  })
                }
                className="w-full px-2.5 py-2 bg-surface-card rounded border border-surface-border text-charcoal font-sans text-xs"
              >
                <option value="uncut">Uncut blouse piece</option>
                <option value="already cut">Already cut</option>
                <option value="stitched">Already stitched</option>
              </select>
            </div>
            <div>
              <label htmlFor="aari-placement" className="block text-[10px] text-charcoal-muted uppercase tracking-wider mb-1 font-semibold">
                Work Placement
              </label>
              <input
                id="aari-placement"
                type="text"
                value={formData.placement}
                onChange={(e) => setFormData({ ...formData, placement: e.target.value })}
                placeholder="neck / sleeves / back"
                className="w-full px-2.5 py-2 bg-surface-card rounded border border-surface-border text-charcoal font-sans text-xs"
              />
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="enquiry-name" className="block text-charcoal-muted uppercase tracking-wider mb-1 font-semibold">
              {isChildFriendlyService ? 'Your Name (Parent / Guardian) *' : 'Your Name *'}
            </label>
            <input
              id="enquiry-name"
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Enter your name"
              className="w-full px-3.5 py-2.5 bg-ivory rounded border border-surface-border focus:border-maroon focus:outline-none text-charcoal font-sans"
            />
          </div>

          <div>
            <label htmlFor="enquiry-phone" className="block text-charcoal-muted uppercase tracking-wider mb-1 font-semibold">
              {isChildFriendlyService ? 'Parent / Guardian Contact Number *' : 'Phone or WhatsApp Number *'}
            </label>
            <input
              id="enquiry-phone"
              type="tel"
              required
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              placeholder="10-digit mobile number"
              className="w-full px-3.5 py-2.5 bg-ivory rounded border border-surface-border focus:border-maroon focus:outline-none text-charcoal font-mono"
            />
          </div>
        </div>

        {isChildFriendlyService && (
          <p className="text-[11px] font-sans text-charcoal-muted bg-ivory px-3 py-2 rounded border border-surface-border">
            When enquiring for a girl’s lehenga or chudi, please enter only a parent or guardian’s contact details.
          </p>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="enquiry-pref" className="block text-charcoal-muted uppercase tracking-wider mb-1 font-semibold">
              Preferred Contact Method
            </label>
            <select
              id="enquiry-pref"
              value={formData.contactPreference}
              onChange={(e) => setFormData({ ...formData, contactPreference: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-ivory rounded border border-surface-border focus:border-maroon focus:outline-none text-charcoal font-sans"
            >
              <option value="whatsapp">WhatsApp Message</option>
              <option value="phone">Phone Call</option>
            </select>
          </div>

          <div>
            <label htmlFor="enquiry-code" className="block text-charcoal-muted uppercase tracking-wider mb-1 font-semibold">
              Design Reference (Optional)
            </label>
            <input
              id="enquiry-code"
              type="text"
              value={formData.designCode}
              onChange={(e) => setFormData({ ...formData, designCode: e.target.value })}
              placeholder="e.g. SS-AAR-001"
              className="w-full px-3.5 py-2.5 bg-ivory rounded border border-surface-border focus:border-maroon focus:outline-none text-charcoal font-mono uppercase"
            />
          </div>
        </div>

        <div>
          <label htmlFor="enquiry-notes" className="block text-charcoal-muted uppercase tracking-wider mb-1 font-semibold">
            Brief Note (Fabric, Neckline or Fit Questions)
          </label>
          <textarea
            id="enquiry-notes"
            rows={3}
            value={formData.notes}
            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
            placeholder="Share your fabric type, neckline/sleeve preference, or any fit issue you want checked..."
            className="w-full px-3.5 py-2.5 bg-ivory rounded border border-surface-border focus:border-maroon focus:outline-none text-charcoal font-sans resize-none"
          />
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-1">
          <button
            type="submit"
            disabled={isLoading}
            className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-maroon hover:bg-maroon-hover disabled:opacity-60 text-ivory font-mono uppercase text-xs tracking-widest font-bold rounded shadow transition-colors"
          >
            <Send className="w-4 h-4" />
            <span>{isLoading ? 'Sending...' : 'Send Stitching Enquiry'}</span>
          </button>

          {directWaUrl && (
            <a
              href={directWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('whatsapp_click', { service: formData.serviceType })}
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-emerald-700 hover:bg-emerald-800 text-white font-mono uppercase text-xs tracking-wider font-bold rounded transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp</span>
            </a>
          )}
        </div>

        <p className="text-[10px] text-charcoal-subtle text-center font-sans">
          Serving women and girls in {SITE_CONFIG.locality}, {SITE_CONFIG.city}. You can attach a saree or design photo directly if messaging on WhatsApp.
        </p>
      </form>
    </div>
  )
}
