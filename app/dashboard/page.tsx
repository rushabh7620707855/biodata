import { redirect } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import CreditBadge from '@/components/CreditBadge'
import LogoutButton from '@/components/LogoutButton'

export default async function DashboardPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  const [profileRes, biodataRes] = await Promise.all([
    supabase.from('users').select('full_name, credits').eq('id', user.id).single(),
    supabase.from('biodata_profiles').select('id').eq('user_id', user.id).maybeSingle(),
  ])

  const fullName = profileRes.data?.full_name || user.email || 'User'
  const credits = profileRes.data?.credits ?? 0
  const biodataId = biodataRes.data?.id ?? null

  let primaryPhotoUrl: string | null = null
  if (biodataId) {
    const { data: photos } = await supabase
      .from('biodata_photos')
      .select('url, is_primary')
      .eq('biodata_id', biodataId)
      .order('sort_order', { ascending: true })
      .limit(1)
    primaryPhotoUrl = photos?.[0]?.url ?? null
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Nav */}
      <header className="border-b border-gray-200 bg-white animate-fade-in-fast">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <span className="text-2xl">📋</span>
            <span className="text-lg font-bold text-gray-900">BioData Builder</span>
          </div>
          <div className="flex items-center gap-4">
            <CreditBadge credits={credits} />
            <LogoutButton />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-5xl px-6 py-12">
        {/* Welcome */}
        <div className="mb-10 flex items-center gap-4 animate-fade-in">
          <div className="h-14 w-14 flex-shrink-0 overflow-hidden rounded-full bg-gray-200 ring-2 ring-indigo-100 transition-transform duration-200 hover:scale-105">
            {primaryPhotoUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={primaryPhotoUrl} alt={fullName} className="h-full w-full object-cover" />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-2xl text-gray-400">
                👤
              </div>
            )}
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              Welcome back, {fullName.split(' ')[0]}!
            </h2>
            <p className="mt-0.5 text-gray-500">
              You have <strong>{credits} credits</strong> available. Each PDF download uses 10 credits.
            </p>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="animate-fade-in-1">
            <StatCard
              icon="⚡"
              label="Available Credits"
              value={String(credits)}
              sub="10 credits per PDF download"
            />
          </div>
          <div className="animate-fade-in-2">
            <StatCard
              icon="📄"
              label="Profile"
              value={biodataId ? 'Complete' : 'Empty'}
              sub={biodataId ? 'Profile data saved' : 'Fill your biodata once'}
            />
          </div>
          <div className="animate-fade-in-3">
            <StatCard
              icon="📥"
              label="PDFs Downloaded"
              value="0"
              sub="Coming in Phase 4"
            />
          </div>
        </div>

        {/* Actions */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 animate-fade-in-4">
          <Link
            href="/dashboard/biodata"
            className="group flex items-center gap-4 rounded-2xl bg-indigo-600 p-6 text-white transition-all duration-200 hover:bg-indigo-700 hover:shadow-lg hover:-translate-y-0.5"
          >
            <div className="h-12 w-12 flex-shrink-0 overflow-hidden rounded-full bg-indigo-500 ring-2 ring-indigo-400/40 transition-transform duration-200 group-hover:scale-105">
              {primaryPhotoUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={primaryPhotoUrl} alt="" className="h-full w-full object-cover" />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-2xl">👤</div>
              )}
            </div>
            <div>
              <h3 className="font-semibold">My Profile</h3>
              <p className="text-sm text-indigo-200 mt-0.5">
                {!biodataId ? 'Create your biodata profile' : 'View & manage your profile'}
              </p>
            </div>
            <span className="ml-auto text-indigo-300 transition-transform duration-200 group-hover:translate-x-1">
              →
            </span>
          </Link>

          <Link
            href="/dashboard/biodata/edit"
            className="group flex items-center gap-4 rounded-2xl bg-white p-6 ring-1 ring-gray-200 transition-all duration-200 hover:ring-indigo-300 hover:shadow-md hover:-translate-y-0.5"
          >
            <span className="text-3xl transition-transform duration-200 group-hover:scale-110">✏️</span>
            <div>
              <h3 className="font-semibold text-gray-900">Edit Profile</h3>
              <p className="text-sm text-gray-500 mt-0.5">Update your details anytime</p>
            </div>
            <span className="ml-auto text-gray-400 transition-transform duration-200 group-hover:translate-x-1">
              →
            </span>
          </Link>

          <Link
            href="/dashboard/templates"
            className="group flex items-center gap-4 rounded-2xl p-6 transition-all duration-200 hover:shadow-md hover:-translate-y-0.5"
            style={{ background: 'linear-gradient(135deg, #f59e0b 0%, #f97316 100%)' }}
          >
            <span className="text-3xl transition-transform duration-200 group-hover:scale-110">📄</span>
            <div>
              <h3 className="font-semibold text-white">Choose Template</h3>
              <p className="text-sm text-orange-100 mt-0.5">Design your biodata PDF</p>
            </div>
            <span className="ml-auto text-orange-200 transition-transform duration-200 group-hover:translate-x-1">
              →
            </span>
          </Link>
        </div>
      </main>
    </div>
  )
}

function StatCard({
  icon,
  label,
  value,
  sub,
}: {
  icon: string
  label: string
  value: string
  sub: string
}) {
  return (
    <div className="rounded-xl bg-white p-5 ring-1 ring-gray-200 transition-all duration-200 hover:ring-indigo-200 hover:shadow-sm hover:-translate-y-0.5">
      <div className="text-2xl mb-2">{icon}</div>
      <div className="text-2xl font-bold text-gray-900">{value}</div>
      <div className="text-sm font-medium text-gray-700 mt-0.5">{label}</div>
      <div className="text-xs text-gray-400 mt-1">{sub}</div>
    </div>
  )
}
