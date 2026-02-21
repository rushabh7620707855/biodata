'use client'

// This route ([id]/edit) is superseded by /dashboard/biodata/edit (no ID needed).
// Redirects to the canonical edit page.

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function EditBiodataClient() {
  const router = useRouter()
  useEffect(() => {
    router.replace('/dashboard/biodata/edit')
  }, [router])
  return null
}
