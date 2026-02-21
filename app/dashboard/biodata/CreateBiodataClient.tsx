'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import BiodataForm from '@/components/BiodataForm'
import { createClient } from '@/lib/supabase/client'
import type { BiodataFormValues } from '@/types/biodata'

export default function CreateBiodataClient({ userId }: { userId: string }) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()

  async function handleSubmit(values: BiodataFormValues) {
    setError('')
    setLoading(true)
    const supabase = createClient()

    const { error: insertError } = await supabase.from('biodata_profiles').insert({
      user_id: userId,
      ...values,
      dob: values.dob || null,
    })

    if (insertError) {
      setError(insertError.message)
      setLoading(false)
      return
    }

    router.refresh()
  }

  return <BiodataForm onSubmit={handleSubmit} loading={loading} error={error} />
}
