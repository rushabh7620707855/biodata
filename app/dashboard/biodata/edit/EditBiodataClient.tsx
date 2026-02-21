'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import BiodataForm from '@/components/BiodataForm'
import { createClient } from '@/lib/supabase/client'
import type { BiodataProfile, BiodataFormValues, SiblingsData } from '@/types/biodata'

export default function EditBiodataClient({ biodata }: { biodata: BiodataProfile }) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()

  const initialSiblingsData: SiblingsData = biodata.siblings_data ?? { brothers: [], sisters: [] }

  const initialData: Partial<Omit<BiodataFormValues, 'custom_sections' | 'siblings_data'>> = {
    full_name: biodata.full_name,
    gender: biodata.gender ?? '',
    dob: biodata.dob ?? '',
    height: biodata.height ?? '',
    weight: biodata.weight ?? '',
    blood_group: biodata.blood_group ?? '',
    religion: biodata.religion ?? '',
    caste: biodata.caste ?? '',
    sub_caste: biodata.sub_caste ?? '',
    gotra: biodata.gotra ?? '',
    mother_tongue: biodata.mother_tongue ?? '',
    languages_known: biodata.languages_known ?? '',
    jain_self_saka: biodata.jain_self_saka ?? '',
    jain_self_saka_location: biodata.jain_self_saka_location ?? '',
    jain_mama_ji_saka: biodata.jain_mama_ji_saka ?? '',
    jain_mama_ji_saka_location: biodata.jain_mama_ji_saka_location ?? '',
    jain_dada_ji_saka: biodata.jain_dada_ji_saka ?? '',
    jain_dada_ji_saka_location: biodata.jain_dada_ji_saka_location ?? '',
    jain_nani_ji_saka: biodata.jain_nani_ji_saka ?? '',
    jain_nani_ji_saka_location: biodata.jain_nani_ji_saka_location ?? '',
    education: biodata.education ?? '',
    occupation: biodata.occupation ?? '',
    income: biodata.income ?? '',
    father_name: biodata.father_name ?? '',
    mother_name: biodata.mother_name ?? '',
    contact_number: biodata.contact_number ?? '',
    address: biodata.address ?? '',
    about_me: biodata.about_me ?? '',
  }

  async function handleSubmit(values: BiodataFormValues) {
    setError('')
    setLoading(true)
    const supabase = createClient()

    const { error: updateError } = await supabase
      .from('biodata_profiles')
      .update({
        ...values,
        dob: values.dob || null,
        custom_sections: values.custom_sections,
      })
      .eq('id', biodata.id)

    if (updateError) {
      setError(updateError.message)
      setLoading(false)
      return
    }

    router.push('/dashboard/biodata')
    router.refresh()
  }

  return (
    <BiodataForm
      initialData={initialData}
      initialSections={biodata.custom_sections ?? []}
      initialSiblingsData={initialSiblingsData}
      onSubmit={handleSubmit}
      loading={loading}
      error={error}
    />
  )
}
