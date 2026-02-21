'use client'

import type { BiodataProfile } from '@/types/biodata'
import type { TemplateConfig } from '@/lib/templates/index'

// ─── Typography ───────────────────────────────────────────────────────────────

export type FontSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'

export interface TypographySettings {
  fontFamily: string
  fontSize: FontSize
  labelColor: string
  valueColor: string
}

/** Base font size in px — only the text scales, template width stays 680px */
export const BASE_FONT: Record<FontSize, string> = {
  xs:  '10px',
  sm:  '11px',
  md:  '13px',   // default
  lg:  '15px',
  xl:  '18px',
  '2xl': '22px',
}

export const DEFAULT_TYPOGRAPHY: TypographySettings = {
  fontFamily: "Georgia, 'Times New Roman', serif",
  fontSize: 'md',
  labelColor: '#9ca3af',
  valueColor: '#1f2937',
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

function calculateAge(dob: string | null): string {
  if (!dob) return ''
  const birth = new Date(dob)
  const today = new Date()
  let age = today.getFullYear() - birth.getFullYear()
  const m = today.getMonth() - birth.getMonth()
  if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) age--
  return age > 0 ? `${age} yrs` : ''
}

function getFieldValue(profile: BiodataProfile, key: string): string | null {
  if (key === 'age') return calculateAge(profile.dob)

  const sakaMap: Record<string, [keyof BiodataProfile, keyof BiodataProfile]> = {
    jain_self_saka:     ['jain_self_saka',     'jain_self_saka_location'],
    jain_mama_ji_saka:  ['jain_mama_ji_saka',  'jain_mama_ji_saka_location'],
    jain_dada_ji_saka:  ['jain_dada_ji_saka',  'jain_dada_ji_saka_location'],
    jain_nani_ji_saka:  ['jain_nani_ji_saka',  'jain_nani_ji_saka_location'],
  }
  if (sakaMap[key]) {
    const [nameKey, locKey] = sakaMap[key]
    const name = profile[nameKey] as string | null
    const loc  = profile[locKey]  as string | null
    if (!name) return null
    return loc ? `${name} (${loc})` : name
  }

  const val = (profile as Record<string, unknown>)[key]
  if (val === null || val === undefined || val === '') return null
  return String(val)
}

// ─── Eye icons ────────────────────────────────────────────────────────────────

function EyeIcon({ open }: { open: boolean }) {
  return open ? (
    <svg className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor">
      <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
      <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
    </svg>
  ) : (
    <svg className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor">
      <path fillRule="evenodd" d="M3.707 2.293a1 1 0 00-1.414 1.414l14 14a1 1 0 001.414-1.414l-1.473-1.473A10.014 10.014 0 0019.542 10C18.268 5.943 14.478 3 10 3a9.958 9.958 0 00-4.512 1.074l-1.78-1.781zm4.261 4.26l1.514 1.515a2.003 2.003 0 012.45 2.450l1.514 1.514a4 4 0 00-5.478-5.478z" clipRule="evenodd" />
      <path d="M12.454 16.697L9.75 13.992a4 4 0 01-3.742-3.741L2.335 6.578A9.98 9.98 0 00.458 10c1.274 4.057 5.064 7 9.542 7 .847 0 1.669-.105 2.454-.303z" />
    </svg>
  )
}

// ─── FieldWrapper ─────────────────────────────────────────────────────────────

function FieldWrapper({ fieldKey, isEdit, isHidden, onToggle, children }: {
  fieldKey: string; isEdit: boolean; isHidden: boolean
  onToggle?: (key: string) => void; children: React.ReactNode
}) {
  if (!isEdit) return <>{children}</>
  return (
    <div className="group relative">
      <div className={isHidden ? 'opacity-25 transition-opacity' : 'transition-opacity'}>
        {children}
      </div>
      {isHidden && <div className="absolute inset-0 rounded border border-dashed border-gray-300 pointer-events-none" />}
      <button
        type="button"
        onClick={() => onToggle?.(fieldKey)}
        title={isHidden ? 'Show field' : 'Hide field'}
        className="absolute -top-1.5 -right-1.5 z-20 flex h-5 w-5 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-400 shadow-sm opacity-0 transition-all group-hover:opacity-100 hover:text-indigo-600 hover:border-indigo-300"
      >
        <EyeIcon open={!isHidden} />
      </button>
    </div>
  )
}

// ─── Siblings renderer ────────────────────────────────────────────────────────

function SiblingsValue({ profile, valueColor }: { profile: BiodataProfile; valueColor: string }) {
  const data = profile.siblings_data
  if (!data || (data.brothers.length === 0 && data.sisters.length === 0))
    return <span style={{ color: valueColor }}>—</span>
  const parts: string[] = []
  data.brothers.forEach((n, i) => parts.push(`Brother ${i + 1}: ${n || '—'}`))
  data.sisters.forEach((n, i) => parts.push(`Sister ${i + 1}: ${n || '—'}`))
  return (
    <span className="leading-snug" style={{ color: valueColor }}>
      {parts.map((p, i) => <span key={i} className="block">{p}</span>)}
    </span>
  )
}

// ─── Section title ────────────────────────────────────────────────────────────

function SectionTitle({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-3 mb-3">
      <div className="h-px flex-1 bg-indigo-100" />
      {/* fixed small size — decorative, intentionally not scaled */}
      <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-indigo-500 whitespace-nowrap">
        {title}
      </h3>
      <div className="h-px flex-1 bg-indigo-100" />
    </div>
  )
}

// ─── Main ────────────────────────────────────────────────────────────────────

interface TemplateRendererProps {
  template: TemplateConfig
  profile: BiodataProfile
  activePhotoUrl: string | null
  hiddenFields: string[]
  mode: 'edit' | 'preview'
  onToggleField?: (key: string) => void
  typography?: TypographySettings
}

export default function TemplateRenderer({
  template, profile, activePhotoUrl, hiddenFields, mode, onToggleField,
  typography = DEFAULT_TYPOGRAPHY,
}: TemplateRendererProps) {
  const isEdit = mode === 'edit'
  const lc = typography.labelColor
  const vc = typography.valueColor

  const isHidden  = (key: string) => hiddenFields.includes(key)
  const shouldShow = (key: string) => isEdit || !isHidden(key)

  function renderFieldValue(key: string) {
    if (key === 'siblings_data') return <SiblingsValue profile={profile} valueColor={vc} />
    const val = getFieldValue(profile, key)
    return <span style={{ color: vc }}>{val || '—'}</span>
  }

  return (
    <div
      className="bg-white shadow-md"
      style={{
        width: 680,
        minHeight: 900,
        fontFamily: typography.fontFamily,
        // fontSize drives all em-based text — template width never changes
        fontSize: BASE_FONT[typography.fontSize],
      }}
    >
      {/* ── Decorative header ── */}
      <div
        className="text-white text-center px-8 py-5"
        style={{ background: 'linear-gradient(135deg, #3730a3 0%, #4f46e5 60%, #6366f1 100%)' }}
      >
        {/* fixed decorative text — intentionally not scaled with content */}
        <p className="text-[10px] tracking-[0.3em] opacity-70 mb-1">ॐ श्री गणेशाय नम: ॐ</p>
        <h1 className="font-bold tracking-widest uppercase" style={{ fontSize: '1.85em', letterSpacing: '0.15em' }}>
          Marriage Biodata
        </h1>
        <div className="mt-2 flex items-center justify-center gap-3">
          <div className="h-px w-20 bg-white/30" />
          <span className="text-white/60" style={{ fontSize: '0.85em' }}>✦</span>
          <div className="h-px w-20 bg-white/30" />
        </div>
      </div>

      {/* ── Photo (left) | Name + Personal Details (right) ── */}
      {(() => {
        const headerSection = template.sections.find((s) => s.id === 'header')
        const inlineFields = [
          ...(headerSection?.fields.filter((f) => f.key !== 'photo' && f.key !== 'full_name') ?? []),
          ...template.sections.filter((s) => s.mergedInHeader).flatMap((s) => s.fields),
        ]
        return (
          <div className="flex gap-5 px-6 py-5 border-b border-indigo-100 bg-indigo-50/40">
            {/* Photo LEFT */}
            {shouldShow('photo') && (
              <FieldWrapper fieldKey="photo" isEdit={isEdit} isHidden={isHidden('photo')} onToggle={onToggleField}>
                <div
                  className="shrink-0 overflow-hidden rounded-lg border-2 border-indigo-200 bg-gray-100"
                  style={{ width: 115, height: 160 }}
                >
                  {activePhotoUrl
                    // eslint-disable-next-line @next/next/no-img-element
                    ? <img src={activePhotoUrl} alt="Profile" className="w-full h-full object-cover" />
                    : <div className="w-full h-full flex items-center justify-center text-gray-300" style={{ fontSize: '2.5em' }}>👤</div>
                  }
                </div>
              </FieldWrapper>
            )}

            {/* Name + fields RIGHT */}
            <div className="flex-1 min-w-0">
              {shouldShow('full_name') && (
                <FieldWrapper fieldKey="full_name" isEdit={isEdit} isHidden={isHidden('full_name')} onToggle={onToggleField}>
                  <h2 className="font-bold mb-2.5" style={{ fontFamily: 'inherit', fontSize: '1.54em', color: vc }}>
                    {profile.full_name || '—'}
                  </h2>
                </FieldWrapper>
              )}
              <div className="grid grid-cols-2 gap-x-4 gap-y-1.5">
                {inlineFields.map((f) =>
                  shouldShow(f.key) ? (
                    <FieldWrapper key={f.key} fieldKey={f.key} isEdit={isEdit} isHidden={isHidden(f.key)} onToggle={onToggleField}>
                      <p style={{ fontSize: '0.92em', lineHeight: 1.5 }}>
                        <span className="font-sans" style={{ color: lc }}>{f.label}: </span>
                        <span className="font-medium" style={{ color: vc }}>{getFieldValue(profile, f.key) || '—'}</span>
                      </p>
                    </FieldWrapper>
                  ) : null
                )}
              </div>
            </div>
          </div>
        )
      })()}

      {/* ── Data sections ── */}
      <div className="px-6 py-4 space-y-5">
        {(() => {
          const isJain = profile.religion?.toLowerCase() === 'jain'
          return template.sections
            .filter((s) => s.id !== 'header' && !s.mergedInHeader)
            .map((section) => {
              if (section.condition === 'religion_jain' && !isJain) return null
              const sectionFields = section.fields.filter((f) => {
                if (f.condition === 'religion_jain' && !isJain) return false
                return shouldShow(f.key)
              })
              if (sectionFields.length === 0) return null

              return (
                <div key={section.id}>
                  {!section.titleHidden && <SectionTitle title={section.title} />}

                  {section.layout === 'full' ? (
                    <div className="space-y-1">
                      {sectionFields.map((f) => (
                        <FieldWrapper key={f.key} fieldKey={f.key} isEdit={isEdit} isHidden={isHidden(f.key)} onToggle={onToggleField}>
                          <p className="leading-relaxed font-sans" style={{ fontSize: '1em', color: vc }}>
                            {getFieldValue(profile, f.key) || '—'}
                          </p>
                        </FieldWrapper>
                      ))}
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 gap-x-6 gap-y-2">
                      {sectionFields.map((f) => (
                        <FieldWrapper key={f.key} fieldKey={f.key} isEdit={isEdit} isHidden={isHidden(f.key)} onToggle={onToggleField}>
                          <div style={{ fontSize: '0.92em', lineHeight: 1.5 }}>
                            <span className="font-sans" style={{ color: lc }}>{f.label}: </span>
                            <span className="font-medium font-sans">{renderFieldValue(f.key)}</span>
                          </div>
                        </FieldWrapper>
                      ))}
                    </div>
                  )}
                </div>
              )
            })
        })()}

        {/* Custom sections */}
        {profile.custom_sections?.map((cs, si) =>
          cs.title && cs.items.length > 0 ? (
            <div key={si}>
              <SectionTitle title={cs.title} />
              <div className="grid grid-cols-2 gap-x-6 gap-y-2">
                {cs.items.filter((item) => item.key).map((item, ii) => (
                  <div key={ii} style={{ fontSize: '0.92em', lineHeight: 1.5 }}>
                    <span className="font-sans" style={{ color: lc }}>{item.key}: </span>
                    <span className="font-medium font-sans" style={{ color: vc }}>{item.value || '—'}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : null
        )}
      </div>

      {/* ── Footer ── */}
      <div
        className="text-center py-3 px-6 mt-4"
        style={{ background: 'linear-gradient(135deg, #3730a3 0%, #4f46e5 100%)' }}
      >
        <p className="text-white/50 tracking-widest uppercase font-sans" style={{ fontSize: '9px' }}>
          Created with BioData Builder
        </p>
      </div>
    </div>
  )
}
