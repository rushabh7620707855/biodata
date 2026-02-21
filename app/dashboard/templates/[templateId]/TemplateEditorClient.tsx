'use client'

import { useState } from 'react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import TemplateRenderer, {
  DEFAULT_TYPOGRAPHY,
  BASE_FONT,
  type TypographySettings,
  type FontSize,
} from '@/components/TemplateRenderer'
import type { BiodataProfile, BiodataPhoto } from '@/types/biodata'
import type { TemplateConfig } from '@/lib/templates/index'

// ─── Options ─────────────────────────────────────────────────────────────────

const FONT_OPTIONS = [
  { label: 'Georgia (Classic)', value: "Georgia, 'Times New Roman', serif" },
  { label: 'Palatino (Elegant)', value: "'Palatino Linotype', Palatino, serif" },
  { label: 'Times New Roman', value: "'Times New Roman', Times, serif" },
  { label: 'Arial (Modern)', value: 'Arial, Helvetica, sans-serif' },
  { label: 'Trebuchet (Friendly)', value: "'Trebuchet MS', sans-serif" },
]

const FONT_SIZES: { key: FontSize; label: string }[] = [
  { key: 'xs',  label: 'XS' },
  { key: 'sm',  label: 'S'  },
  { key: 'md',  label: 'M'  },
  { key: 'lg',  label: 'L'  },
  { key: 'xl',  label: 'XL' },
  { key: '2xl', label: '2X' },
]

// Shared palette — user picks light ones for labels, dark for values
const SWATCHES = [
  { label: 'Light Gray (label default)', value: '#9ca3af' },
  { label: 'Slate',                      value: '#64748b' },
  { label: 'Charcoal (value default)',   value: '#1f2937' },
  { label: 'Black',                      value: '#0f0f0f' },
  { label: 'Navy Blue',                  value: '#1e3a5f' },
  { label: 'Forest Green',               value: '#14532d' },
  { label: 'Maroon',                     value: '#7f1d1d' },
  { label: 'Deep Purple',                value: '#3b0764' },
  { label: 'Indigo',                     value: '#4338ca' },
  { label: 'Warm Brown',                 value: '#78350f' },
]

// ─── Props ────────────────────────────────────────────────────────────────────

interface Props {
  template: TemplateConfig
  profile: BiodataProfile
  photos: BiodataPhoto[]
  userId: string
  savedHiddenFields: string[]
  savedSelectedPhotoId: string | null
  savedTypography: TypographySettings
}

// ─── Color swatch row ─────────────────────────────────────────────────────────

function SwatchRow({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {SWATCHES.map((c) => (
        <button
          key={c.value}
          type="button"
          onClick={() => onChange(c.value)}
          title={c.label}
          className={`h-5 w-5 rounded-full border-2 transition-all ${
            value === c.value
              ? 'border-indigo-500 ring-2 ring-indigo-200 scale-110'
              : 'border-white hover:scale-105 hover:border-gray-300'
          }`}
          style={{ backgroundColor: c.value, boxShadow: '0 1px 3px rgba(0,0,0,0.3)' }}
        />
      ))}
    </div>
  )
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function TemplateEditorClient({
  template, profile, photos, userId,
  savedHiddenFields, savedSelectedPhotoId, savedTypography,
}: Props) {
  const [hiddenFields, setHiddenFields] = useState<string[]>(savedHiddenFields)
  const [selectedPhotoId, setSelectedPhotoId] = useState<string | null>(savedSelectedPhotoId)
  const [typography, setTypography] = useState<TypographySettings>(savedTypography)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  const activePhoto = selectedPhotoId
    ? (photos.find((p) => p.id === selectedPhotoId) ?? photos[0])
    : photos[0]
  const activePhotoUrl = activePhoto?.url ?? null

  function toggleField(key: string) {
    setHiddenFields((prev) => prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key])
    setSaved(false)
  }

  function selectPhoto(id: string) { setSelectedPhotoId(id); setSaved(false) }

  function updateTypography(patch: Partial<TypographySettings>) {
    setTypography((prev) => ({ ...prev, ...patch }))
    setSaved(false)
  }

  async function saveLayout() {
    setSaving(true)
    const supabase = createClient()
    await supabase.from('user_template_state').upsert(
      {
        user_id: userId,
        biodata_id: profile.id,
        template_id: template.id,
        hidden_fields: hiddenFields,
        custom_styles: {
          selected_photo_id: selectedPhotoId,
          font_family: typography.fontFamily,
          font_size: typography.fontSize,
          label_color: typography.labelColor,
          value_color: typography.valueColor,
        },
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'user_id,biodata_id,template_id' }
    )
    setSaving(false)
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-gray-100">
      {/* ── Top Bar ── */}
      <header className="flex items-center justify-between gap-4 border-b border-gray-200 bg-white px-5 py-3 shrink-0">
        <div className="flex items-center gap-3">
          <Link href="/dashboard/templates" className="text-sm text-gray-500 transition-colors hover:text-gray-800">
            ← Templates
          </Link>
          <span className="text-gray-300">|</span>
          <h1 className="text-sm font-bold text-gray-900">{template.name}</h1>
          {hiddenFields.length > 0 && (
            <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-medium text-amber-700">
              {hiddenFields.length} hidden
            </span>
          )}
        </div>
        <div className="flex items-center gap-3">
          <p className="hidden text-xs text-gray-400 sm:block">Hover over any field to show/hide it</p>
          <button
            onClick={saveLayout}
            disabled={saving}
            className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition-all duration-150 hover:bg-indigo-700 active:scale-95 disabled:opacity-60"
          >
            {saving ? (
              <>
                <svg className="h-3.5 w-3.5 animate-spin" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
                </svg>
                Saving…
              </>
            ) : saved ? <>✓ Saved</> : 'Save Layout'}
          </button>
        </div>
      </header>

      {/* ── 40 / 60 split ── */}
      <div className="flex flex-1 overflow-hidden">

        {/* ── LEFT 40%: PDF preview + Download ── */}
        <div className="w-2/5 shrink-0 border-r border-gray-200 bg-white flex flex-col overflow-hidden">
          <div className="border-b border-gray-100 px-4 py-2.5 shrink-0">
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">PDF Preview</p>
            <p className="text-[10px] text-gray-300 mt-0.5">Final print layout</p>
          </div>

          {/* Preview — zoomed to fit the panel */}
          <div className="flex-1 overflow-y-auto flex items-start justify-center py-4 px-2">
            <div style={{ zoom: 0.65 }}>
              <TemplateRenderer
                template={template}
                profile={profile}
                activePhotoUrl={activePhotoUrl}
                hiddenFields={hiddenFields}
                mode="preview"
                typography={typography}
              />
            </div>
          </div>

          <div className="border-t border-gray-100 p-3 shrink-0">
            <button
              disabled
              className="w-full rounded-lg bg-gray-100 px-3 py-2.5 text-sm font-semibold text-gray-400 cursor-not-allowed"
              title="Coming soon"
            >
              ↓ Download PDF
              <span className="ml-1.5 rounded bg-gray-200 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-gray-400">
                Soon
              </span>
            </button>
          </div>
        </div>

        {/* ── RIGHT 60%: Controls + Editor ── */}
        <div className="flex-1 flex flex-col overflow-hidden min-w-0">

          {/* ── Horizontal control strip ── */}
          <div className="border-b border-gray-200 bg-white px-5 py-3 shrink-0 flex items-start gap-5 overflow-x-auto">

            {/* Photo picker */}
            {photos.length > 0 && (
              <>
                <div className="shrink-0">
                  <p className="text-[9px] font-semibold uppercase tracking-wide text-gray-400 mb-1.5">Photo</p>
                  {photos.length === 1 ? (
                    <div className="flex items-center gap-2">
                      <div className="overflow-hidden rounded border-2 border-indigo-400 shrink-0" style={{ width: 34, height: 44 }}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={photos[0].url} alt="" className="w-full h-full object-cover" />
                      </div>
                      <Link href="/dashboard/biodata/photos" className="text-[10px] text-indigo-500 hover:underline whitespace-nowrap">
                        + Add more
                      </Link>
                    </div>
                  ) : (
                    <div className="flex gap-1.5">
                      {photos.map((p) => {
                        const isSelected = selectedPhotoId === p.id || (!selectedPhotoId && photos[0].id === p.id)
                        return (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() => selectPhoto(p.id)}
                            className={`relative shrink-0 overflow-hidden rounded transition-all ${
                              isSelected
                                ? 'ring-2 ring-indigo-500 ring-offset-1'
                                : 'opacity-50 hover:opacity-100 hover:ring-1 hover:ring-gray-300'
                            }`}
                            style={{ width: 34, height: 44 }}
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={p.url} alt="" className="w-full h-full object-cover" />
                          </button>
                        )
                      })}
                    </div>
                  )}
                </div>
                <div className="self-stretch w-px bg-gray-100 shrink-0" />
              </>
            )}

            {/* Font family */}
            <div className="shrink-0">
              <p className="text-[9px] font-semibold uppercase tracking-wide text-gray-400 mb-1.5">Font</p>
              <select
                value={typography.fontFamily}
                onChange={(e) => updateTypography({ fontFamily: e.target.value })}
                className="rounded-md border border-gray-200 bg-white px-2 py-1.5 text-[11px] text-gray-700 focus:outline-none focus:ring-1 focus:ring-indigo-400"
                style={{ fontFamily: typography.fontFamily, minWidth: 165 }}
              >
                {FONT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value} style={{ fontFamily: opt.value }}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="self-stretch w-px bg-gray-100 shrink-0" />

            {/* Font size — 6 options */}
            <div className="shrink-0">
              <p className="text-[9px] font-semibold uppercase tracking-wide text-gray-400 mb-1.5">Font size</p>
              <div className="flex gap-1">
                {FONT_SIZES.map(({ key, label }) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => updateTypography({ fontSize: key })}
                    className={`flex flex-col items-center rounded border px-2 py-1 transition-all ${
                      typography.fontSize === key
                        ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
                        : 'border-gray-200 text-gray-500 hover:border-gray-300'
                    }`}
                  >
                    <span className="text-[11px] font-bold leading-tight">{label}</span>
                    <span className="text-[8px] leading-tight opacity-60">{BASE_FONT[key]}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="self-stretch w-px bg-gray-100 shrink-0" />

            {/* Label color */}
            <div className="shrink-0">
              <p className="text-[9px] font-semibold uppercase tracking-wide text-gray-400 mb-1.5">
                Label color
                <span className="ml-1 inline-block h-2.5 w-2.5 rounded-full border border-gray-200" style={{ backgroundColor: typography.labelColor }} />
              </p>
              <SwatchRow value={typography.labelColor} onChange={(v) => updateTypography({ labelColor: v })} />
            </div>

            <div className="self-stretch w-px bg-gray-100 shrink-0" />

            {/* Value color */}
            <div className="shrink-0">
              <p className="text-[9px] font-semibold uppercase tracking-wide text-gray-400 mb-1.5">
                Value color
                <span className="ml-1 inline-block h-2.5 w-2.5 rounded-full border border-gray-200" style={{ backgroundColor: typography.valueColor }} />
              </p>
              <SwatchRow value={typography.valueColor} onChange={(v) => updateTypography({ valueColor: v })} />
            </div>
          </div>

          {/* ── Template editor ── */}
          <div className="flex-1 overflow-y-auto bg-gray-100 px-6 py-6">
            <div className="mb-4 flex items-center gap-2 text-xs text-gray-400">
              <span className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-gray-300 bg-white text-[9px]">👁</span>
              <span>Hover over any field and click the eye to hide or show it</span>
            </div>
            <div className="mx-auto w-fit shadow-xl">
              <TemplateRenderer
                template={template}
                profile={profile}
                activePhotoUrl={activePhotoUrl}
                hiddenFields={hiddenFields}
                mode="edit"
                onToggleField={toggleField}
                typography={typography}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
