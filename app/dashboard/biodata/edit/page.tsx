import { redirect, notFound } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import EditBiodataClient from './EditBiodataClient'
import type { BiodataProfile } from '@/types/biodata'

export default async function EditBiodataPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  const { data } = await supabase
    .from('biodata_profiles')
    .select('*')
    .eq('user_id', user.id)
    .maybeSingle()

  if (!data) notFound()

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="border-b border-gray-200 bg-white animate-fade-in-fast">
        <div className="mx-auto flex max-w-3xl items-center gap-3 px-6 py-4">
          <Link href="/dashboard/biodata" className="text-sm text-gray-500 transition-colors duration-150 hover:text-gray-800">
            ← My Profile
          </Link>
          <span className="text-gray-300">|</span>
          <h1 className="text-lg font-bold text-gray-900">Edit Profile</h1>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-6 py-10">
        <div className="rounded-2xl bg-white p-8 ring-1 ring-gray-200 animate-scale-in">
          <EditBiodataClient biodata={data as BiodataProfile} />
        </div>
      </main>
    </div>
  )
}
