import { redirect } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import BiodataPhotos from '@/components/BiodataPhotos'
import CreateBiodataClient from './CreateBiodataClient'
import type { BiodataProfile, BiodataPhoto } from '@/types/biodata'

function calculateAge(dob: string | null): string {
  if (!dob) return ''
  const birth = new Date(dob)
  const today = new Date()
  let age = today.getFullYear() - birth.getFullYear()
  const m = today.getMonth() - birth.getMonth()
  if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) age--
  return age > 0 ? `${age} years` : ''
}

export default async function BiodataPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  const { data: biodata } = await supabase
    .from('biodata_profiles')
    .select('*')
    .eq('user_id', user.id)
    .maybeSingle()

  const profile = biodata as BiodataProfile | null

  let photos: BiodataPhoto[] = []
  if (profile) {
    const { data: photoData } = await supabase
      .from('biodata_photos')
      .select('*')
      .eq('biodata_id', profile.id)
      .order('sort_order', { ascending: true })
    photos = (photoData ?? []) as BiodataPhoto[]

    if (photos.length > 0 && !photos.some((p) => p.is_primary)) {
      await supabase
        .from('biodata_photos')
        .update({ is_primary: true })
        .eq('id', photos[0].id)
      photos[0] = { ...photos[0], is_primary: true }
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white animate-fade-in-fast">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <Link href="/dashboard" className="text-sm text-gray-500 transition-colors duration-150 hover:text-gray-800">
              ← Dashboard
            </Link>
            <span className="text-gray-300">|</span>
            <h1 className="text-lg font-bold text-gray-900">My Profile</h1>
          </div>
          {profile && (
            <Link
              href="/dashboard/biodata/edit"
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition-all duration-150 hover:bg-indigo-700 hover:shadow-sm active:scale-95"
            >
              Edit Profile
            </Link>
          )}
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-6 py-10 space-y-8">
        {!profile ? (
          <div className="rounded-2xl bg-white p-8 ring-1 ring-gray-200 animate-scale-in">
            <div className="mb-6">
              <h2 className="text-xl font-bold text-gray-900">Create Your Biodata</h2>
              <p className="mt-1 text-sm text-gray-500">
                Fill in your details once. Your profile will be applied to any template you choose.
              </p>
            </div>
            <CreateBiodataClient userId={user.id} />
          </div>
        ) : (
          <>
            {/* Photos */}
            <div className="rounded-2xl bg-white p-6 ring-1 ring-gray-200 animate-fade-in">
              <BiodataPhotos biodataId={profile.id} userId={user.id} initialPhotos={photos} />
            </div>

            {/* Profile Details */}
            <div className="rounded-2xl bg-white p-6 ring-1 ring-gray-200 space-y-6 animate-fade-in-1">

              {/* Religion */}
              <Section title="Religion">
                <Field label="Religion" value={profile.religion} />
              </Section>

              {/* Jain Saka Details — only if Jain and at least one field filled */}
              {profile.religion === 'Jain' &&
                (profile.jain_self_saka ||
                  profile.jain_mama_ji_saka ||
                  profile.jain_dada_ji_saka ||
                  profile.jain_nani_ji_saka) && (
                  <>
                    <hr className="border-gray-100" />
                    <Section title="Jain Saka Details">
                      {profile.jain_self_saka && (
                        <SakaField
                          label="Self Saka"
                          name={profile.jain_self_saka}
                          location={profile.jain_self_saka_location}
                        />
                      )}
                      {profile.jain_mama_ji_saka && (
                        <SakaField
                          label="Mama Ji Saka"
                          name={profile.jain_mama_ji_saka}
                          location={profile.jain_mama_ji_saka_location}
                        />
                      )}
                      {profile.jain_dada_ji_saka && (
                        <SakaField
                          label="Dada Ji Saka"
                          name={profile.jain_dada_ji_saka}
                          location={profile.jain_dada_ji_saka_location}
                        />
                      )}
                      {profile.jain_nani_ji_saka && (
                        <SakaField
                          label="Nani Ji Saka"
                          name={profile.jain_nani_ji_saka}
                          location={profile.jain_nani_ji_saka_location}
                        />
                      )}
                    </Section>
                  </>
                )}

              <hr className="border-gray-100" />

              {/* Personal Details */}
              <Section title="Personal Details">
                <Field label="Full Name" value={profile.full_name} />
                <Field label="Gender" value={profile.gender} />
                <Field label="Date of Birth" value={profile.dob} />
                <Field label="Age" value={calculateAge(profile.dob)} />
                <Field label="Height" value={profile.height} />
                <Field label="Weight" value={profile.weight} />
                <Field label="Blood Group" value={profile.blood_group} />
              </Section>

              <hr className="border-gray-100" />

              {/* Cultural Details */}
              <Section title="Cultural Details">
                <Field label="Caste" value={profile.caste} />
                <Field label="Sub-caste" value={profile.sub_caste} />
                <Field label="Gotra" value={profile.gotra} />
                <Field label="Mother Tongue" value={profile.mother_tongue} />
                <div className="sm:col-span-2">
                  <Field label="Languages Known" value={profile.languages_known} />
                </div>
              </Section>

              <hr className="border-gray-100" />

              {/* Education & Career */}
              <Section title="Education & Career">
                <Field label="Education" value={profile.education} />
                <Field label="Occupation" value={profile.occupation} />
                <Field label="Annual Income" value={profile.income} />
              </Section>

              <hr className="border-gray-100" />

              {/* Family Details */}
              <Section title="Family Details">
                <Field label="Father's Name" value={profile.father_name} />
                <Field label="Mother's Name" value={profile.mother_name} />
                {/* Siblings */}
                {profile.siblings_data &&
                (profile.siblings_data.brothers.length > 0 || profile.siblings_data.sisters.length > 0) ? (
                  <div className="sm:col-span-2 space-y-1">
                    <p className="text-xs text-gray-400">Siblings</p>
                    {profile.siblings_data.brothers.map((name, i) => (
                      <p key={`b${i}`} className="text-sm font-medium text-gray-800">
                        <span className="text-blue-600 mr-2">Brother {i + 1}:</span>
                        {name || '—'}
                      </p>
                    ))}
                    {profile.siblings_data.sisters.map((name, i) => (
                      <p key={`s${i}`} className="text-sm font-medium text-gray-800">
                        <span className="text-pink-500 mr-2">Sister {i + 1}:</span>
                        {name || '—'}
                      </p>
                    ))}
                  </div>
                ) : (
                  <div className="sm:col-span-2">
                    <p className="text-xs text-gray-400">Siblings</p>
                    <p className="text-sm font-medium text-gray-800 mt-0.5">No siblings</p>
                  </div>
                )}
              </Section>

              <hr className="border-gray-100" />

              {/* Contact & Address */}
              <Section title="Contact & Address">
                <Field label="Contact" value={profile.contact_number} />
                <Field label="Address" value={profile.address} />
              </Section>

              {profile.about_me && (
                <>
                  <hr className="border-gray-100" />
                  <Section title="About Me">
                    <p className="text-sm text-gray-700 col-span-2 leading-relaxed">
                      {profile.about_me}
                    </p>
                  </Section>
                </>
              )}

              {/* Custom Sections */}
              {profile.custom_sections && profile.custom_sections.length > 0 && (
                <>
                  {profile.custom_sections.map((section, si) =>
                    section.title && section.items.length > 0 ? (
                      <div key={si}>
                        <hr className="border-gray-100" />
                        <Section title={section.title}>
                          {section.items
                            .filter((item) => item.key)
                            .map((item, ii) => (
                              <Field key={ii} label={item.key} value={item.value} />
                            ))}
                        </Section>
                      </div>
                    ) : null
                  )}
                </>
              )}
            </div>
          </>
        )}
      </main>
    </div>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="mb-3 text-xs font-semibold uppercase tracking-wide text-indigo-500">
        {title}
      </h3>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">{children}</div>
    </div>
  )
}

function Field({ label, value }: { label: string; value: string | null | undefined }) {
  return (
    <div>
      <p className="text-xs text-gray-400">{label}</p>
      <p className="text-sm font-medium text-gray-800 mt-0.5">{value || '—'}</p>
    </div>
  )
}

function SakaField({
  label,
  name,
  location,
}: {
  label: string
  name: string | null | undefined
  location: string | null | undefined
}) {
  return (
    <div>
      <p className="text-xs text-gray-400">{label}</p>
      <p className="text-sm font-medium text-gray-800 mt-0.5">{name || '—'}</p>
      {location && (
        <p className="text-xs text-gray-500 mt-0.5">{location}</p>
      )}
    </div>
  )
}
