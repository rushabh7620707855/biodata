'use client'

// BiodataCard is no longer used — each user has one profile (not a list).
// Kept to avoid broken imports; references updated to match current BiodataProfile type.

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import type { BiodataProfile } from '@/types/biodata'

interface BiodataCardProps {
  biodata: BiodataProfile
}

export default function BiodataCard({ biodata }: BiodataCardProps) {
  const [deleting, setDeleting] = useState(false)
  const router = useRouter()

  async function handleDelete() {
    if (!confirm('Delete this biodata? This cannot be undone.')) return
    setDeleting(true)
    const supabase = createClient()
    await supabase.from('biodata_profiles').delete().eq('id', biodata.id)
    router.refresh()
  }

  const createdDate = new Date(biodata.created_at).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })

  return (
    <div className="flex items-start gap-4 rounded-xl bg-white p-5 ring-1 ring-gray-200 transition hover:ring-indigo-200">
      <div className="flex h-16 w-16 flex-shrink-0 items-center justify-center overflow-hidden rounded-full bg-gray-100 text-2xl text-gray-300">
        👤
      </div>

      <div className="flex-1 min-w-0">
        <h3 className="font-semibold text-gray-900 truncate">{biodata.full_name || 'Unnamed'}</h3>
        <div className="mt-1 flex flex-wrap gap-x-4 gap-y-0.5 text-xs text-gray-500">
          {biodata.education && <span>🎓 {biodata.education}</span>}
          {biodata.occupation && <span>💼 {biodata.occupation}</span>}
          {biodata.religion && <span>🕉 {biodata.religion}</span>}
        </div>
        <p className="mt-2 text-xs text-gray-400">Created {createdDate}</p>
      </div>

      <div className="flex flex-col gap-2 flex-shrink-0">
        <Link
          href="/dashboard/biodata/edit"
          className="rounded-lg bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700 transition hover:bg-indigo-100"
        >
          Edit
        </Link>
        <button
          onClick={handleDelete}
          disabled={deleting}
          className="rounded-lg bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-600 transition hover:bg-red-100 disabled:opacity-50"
        >
          {deleting ? '…' : 'Delete'}
        </button>
      </div>
    </div>
  )
}
