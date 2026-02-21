import { redirect, notFound } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { TEMPLATES } from '@/lib/templates/index'
import TemplateEditorClient from './TemplateEditorClient'
import { DEFAULT_TYPOGRAPHY } from '@/components/TemplateRenderer'
import type { BiodataProfile, BiodataPhoto } from '@/types/biodata'
import type { TypographySettings } from '@/components/TemplateRenderer'

export default async function TemplateEditorPage({
  params,
}: {
  params: Promise<{ templateId: string }>
}) {
  const { templateId } = await params
  const template = TEMPLATES[templateId]
  if (!template) notFound()

  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  // Fetch biodata profile
  const { data: biodata } = await supabase
    .from('biodata_profiles')
    .select('*')
    .eq('user_id', user.id)
    .maybeSingle()

  if (!biodata) redirect('/dashboard/biodata')

  const profile = biodata as BiodataProfile

  // Fetch photos ordered by sort_order
  const { data: photoData } = await supabase
    .from('biodata_photos')
    .select('*')
    .eq('biodata_id', profile.id)
    .order('sort_order', { ascending: true })
  const photos = (photoData ?? []) as BiodataPhoto[]

  // Fetch saved template state
  const { data: stateData } = await supabase
    .from('user_template_state')
    .select('hidden_fields, custom_styles')
    .eq('user_id', user.id)
    .eq('biodata_id', profile.id)
    .eq('template_id', templateId)
    .maybeSingle()
  const savedHiddenFields: string[] = stateData?.hidden_fields ?? []
  const cs = (stateData?.custom_styles ?? {}) as Record<string, string>
  const savedSelectedPhotoId: string | null = cs.selected_photo_id ?? null
  const savedTypography: TypographySettings = {
    fontFamily: cs.font_family ?? DEFAULT_TYPOGRAPHY.fontFamily,
    fontSize: (cs.font_size as TypographySettings['fontSize']) ?? DEFAULT_TYPOGRAPHY.fontSize,
    labelColor: cs.label_color ?? DEFAULT_TYPOGRAPHY.labelColor,
    // fall back to legacy text_color key for existing saves
    valueColor: cs.value_color ?? cs.text_color ?? DEFAULT_TYPOGRAPHY.valueColor,
  }

  return (
    <TemplateEditorClient
      template={template}
      profile={profile}
      photos={photos}
      userId={user.id}
      savedHiddenFields={savedHiddenFields}
      savedSelectedPhotoId={savedSelectedPhotoId}
      savedTypography={savedTypography}
    />
  )
}
