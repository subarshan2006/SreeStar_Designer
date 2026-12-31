'use client'

import React, { useState } from 'react'
import { MessageCircle, CheckCircle2, Scissors, Sparkles } from 'lucide-react'
import { createWhatsAppLink } from '@/lib/whatsapp'
import { trackEvent } from '@/lib/analytics'
import { BookingForm } from '@/components/booking/BookingForm'

export interface AariModeOption {
  id: 'aari_only' | 'aari_with_stitching'
  label: string
  summary: string
  checklist: string[]
}

export function AariServiceInteractive({
  modes,
}: {
  modes: AariModeOption[]
}) {
  const [selectedMode, setSelectedMode] = useState<'aari_only' | 'aari_with_stitching'>('aari_only')
  const [fabricState, setFabricState] = useState<'uncut' | 'already cut' | 'stitched'>('uncut')
  const [placement, setPlacement] = useState('neck and sleeves')
  const [eventDate, setEventDate] = useState('')

  const activeMode = modes.find((m) => m.id === selectedMode) || modes[0]
  const waHref = createWhatsAppLink({
    type: selectedMode,
    fabricState: selectedMode === 'aari_only' ? fabricState : undefined,
    placement,
    eventDate: eventDate || undefined,
  })

  return (
    <div className="space-y-8">
      {/* Choice Toggle: Aari Work Only vs Aari Work With Stitching */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {modes.map((mode) => {
          const isSelected = mode.id === selectedMode
          return (
            <button
              key={mode.id}
              type="button"
              onClick={() => setSelectedMode(mode.id)}
              className={`text-left p-6 rounded-sm border transition-all ${
                isSelected
                  ? 'bg-ivory border-maroon ring-2 ring-maroon/20 shadow-md'
                  : 'bg-surface-card border-surface-border hover:border-maroon/40'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-xs uppercase tracking-wider font-bold text-maroon">
                  {mode.id === 'aari_only' ? 'Choice A' : 'Choice B'}
                </span>
                <span
                  className={`w-3.5 h-3.5 rounded-full border ${
                    isSelected ? 'bg-maroon border-maroon' : 'border-charcoal-subtle'
                  }`}
                />
              </div>
              <h3 className="font-serif text-xl font-semibold text-charcoal mb-2">
                {mode.label}
              </h3>
              <p className="text-xs sm:text-sm font-sans text-charcoal-muted leading-relaxed mb-4">
                {mode.summary}
              </p>
              <ul className="space-y-1.5">
                {mode.checklist.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs font-sans text-charcoal/85">
                    <CheckCircle2 className="w-3.5 h-3.5 text-maroon shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </button>
          )
        })}
      </div>

      {/* Interactive Aari Estimate Helper & Form */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start bg-surface-card p-6 sm:p-8 rounded-sm border border-surface-border">
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center gap-2 text-maroon text-xs font-mono uppercase tracking-wider font-bold">
            <Sparkles className="w-4 h-4" />
            <span>Selected: {activeMode.label}</span>
          </div>
          <h3 className="font-serif text-2xl font-semibold text-charcoal">
            Prepare Your Aari Estimate Details
          </h3>
          <p className="text-xs sm:text-sm font-sans text-charcoal-muted leading-relaxed">
            {selectedMode === 'aari_only'
              ? 'Tell us whether your blouse piece is uncut, already cut or already stitched, plus where you want the work placed. If another tailor is stitching it, confirm who marks the neckline and sleeve curves before work begins.'
              : 'When combining Aari work with stitching at Sree Star, we draft measurements and mark the exact neckline and sleeve lines together before frame work begins.'}
          </p>

          {selectedMode === 'aari_only' && (
            <div className="space-y-3 pt-2 text-xs font-mono">
              <div>
                <label htmlFor="quick-fabric-state" className="block text-charcoal-muted uppercase mb-1">
                  Blouse piece status
                </label>
                <select
                  id="quick-fabric-state"
                  value={fabricState}
                  onChange={(e) => setFabricState(e.target.value as 'uncut' | 'already cut' | 'stitched')}
                  className="w-full px-3 py-2 bg-ivory border border-surface-border rounded font-sans text-charcoal"
                >
                  <option value="uncut">Uncut blouse piece</option>
                  <option value="already cut">Already cut</option>
                  <option value="stitched">Already stitched</option>
                </select>
              </div>
              <div>
                <label htmlFor="quick-placement" className="block text-charcoal-muted uppercase mb-1">
                  Placement
                </label>
                <input
                  id="quick-placement"
                  type="text"
                  value={placement}
                  onChange={(e) => setPlacement(e.target.value)}
                  className="w-full px-3 py-2 bg-ivory border border-surface-border rounded font-sans text-charcoal"
                />
              </div>
              <div>
                <label htmlFor="quick-event-date" className="block text-charcoal-muted uppercase mb-1">
                  Function date (optional)
                </label>
                <input
                  id="quick-event-date"
                  type="date"
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  className="w-full px-3 py-2 bg-ivory border border-surface-border rounded text-charcoal"
                />
              </div>
            </div>
          )}

          {waHref && (
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('whatsapp_click', { service: activeMode.label })}
              className="inline-flex items-center justify-center gap-2 w-full bg-emerald-700 hover:bg-emerald-800 text-white px-5 py-3 rounded text-xs font-mono uppercase tracking-wider font-bold transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Send {activeMode.label} on WhatsApp</span>
            </a>
          )}
        </div>

        <div className="lg:col-span-7">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-maroon font-bold mb-3">
            <Scissors className="w-3.5 h-3.5" />
            <span>Request an Aari estimate</span>
          </div>
          <BookingForm
            key={selectedMode}
            initialGarmentType={
              selectedMode === 'aari_only' ? 'Aari Work Only' : 'Aari Work With Stitching'
            }
            initialAariMode={selectedMode}
            className="bg-ivory"
          />
        </div>
      </div>
    </div>
  )
}
