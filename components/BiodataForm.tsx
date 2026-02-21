'use client'

import { useForm } from 'react-hook-form'
import { useState } from 'react'
import type { BiodataFormValues, CustomSection, SiblingsData } from '@/types/biodata'

const RELIGIONS = ['Hindu', 'Jain', 'Muslim', 'Christian', 'Sikh', 'Buddhist', 'Other']
const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']
const GENDERS = ['Male', 'Female', 'Other']

function calculateAge(dob: string): string {
  if (!dob) return ''
  const birth = new Date(dob)
  const today = new Date()
  let age = today.getFullYear() - birth.getFullYear()
  const m = today.getMonth() - birth.getMonth()
  if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) age--
  return age > 0 ? `${age} years` : ''
}

const inputCls =
  'w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500'
const selectCls = inputCls + ' bg-white'
const labelCls = 'block text-sm font-medium text-gray-700 mb-1'
const sectionHeadCls = 'mb-4 text-sm font-semibold uppercase tracking-wide text-indigo-600'

interface BiodataFormProps {
  initialData?: Partial<Omit<BiodataFormValues, 'custom_sections' | 'siblings_data'>>
  initialSections?: CustomSection[]
  initialSiblingsData?: SiblingsData
  onSubmit: (values: BiodataFormValues) => Promise<void>
  loading: boolean
  error: string
}

export default function BiodataForm({
  initialData,
  initialSections,
  initialSiblingsData,
  onSubmit,
  loading,
  error,
}: BiodataFormProps) {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<Omit<BiodataFormValues, 'custom_sections' | 'siblings_data'>>({
    defaultValues: initialData,
  })

  const religion = watch('religion')
  const dob = watch('dob')
  const age = calculateAge(dob || '')

  const [sections, setSections] = useState<CustomSection[]>(initialSections ?? [])
  const [sibs, setSibs] = useState<SiblingsData>(
    initialSiblingsData ?? { brothers: [], sisters: [] }
  )

  async function handleFormSubmit(
    values: Omit<BiodataFormValues, 'custom_sections' | 'siblings_data'>
  ) {
    await onSubmit({ ...values, custom_sections: sections, siblings_data: sibs })
  }

  function addSection() {
    setSections((prev) => [...prev, { title: '', items: [] }])
  }

  function removeSection(si: number) {
    setSections((prev) => prev.filter((_, i) => i !== si))
  }

  function updateSectionTitle(si: number, title: string) {
    setSections((prev) => prev.map((s, i) => (i === si ? { ...s, title } : s)))
  }

  function addItem(si: number) {
    setSections((prev) =>
      prev.map((s, i) => (i === si ? { ...s, items: [...s.items, { key: '', value: '' }] } : s))
    )
  }

  function removeItem(si: number, ii: number) {
    setSections((prev) =>
      prev.map((s, i) => (i === si ? { ...s, items: s.items.filter((_, j) => j !== ii) } : s))
    )
  }

  function updateItem(si: number, ii: number, field: 'key' | 'value', val: string) {
    setSections((prev) =>
      prev.map((s, i) =>
        i === si
          ? { ...s, items: s.items.map((item, j) => (j === ii ? { ...item, [field]: val } : item)) }
          : s
      )
    )
  }

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-8">
      {/* ── Religion (top priority) ── */}
      <div>
        <h3 className={sectionHeadCls}>Religion</h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className={labelCls}>Religion</label>
            <select {...register('religion')} className={selectCls}>
              <option value="">Select religion</option>
              {RELIGIONS.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* ── Jain Saka Details (conditional) ── */}
      {religion === 'Jain' && (
        <div className="animate-slide-down">
          <h3 className={sectionHeadCls}>Jain Saka Details</h3>
          <div className="space-y-4">
            {(
              [
                {
                  label: 'Self Saka',
                  nameField: 'jain_self_saka',
                  locField: 'jain_self_saka_location',
                },
                {
                  label: 'Mama Ji Saka',
                  nameField: 'jain_mama_ji_saka',
                  locField: 'jain_mama_ji_saka_location',
                },
                {
                  label: 'Dada Ji Saka',
                  nameField: 'jain_dada_ji_saka',
                  locField: 'jain_dada_ji_saka_location',
                },
                {
                  label: 'Nani Ji Saka',
                  nameField: 'jain_nani_ji_saka',
                  locField: 'jain_nani_ji_saka_location',
                },
              ] as const
            ).map((saka) => (
              <div key={saka.nameField}>
                <p className="text-xs font-semibold text-gray-500 mb-1.5">{saka.label}</p>
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="Surname / Name"
                    {...register(saka.nameField)}
                    className={inputCls}
                  />
                  <input
                    type="text"
                    placeholder="Location / City"
                    {...register(saka.locField)}
                    className={inputCls}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── Personal Details ── */}
      <div>
        <h3 className={sectionHeadCls}>Personal Details</h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className={labelCls}>
              Full Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="Rahul Sharma"
              {...register('full_name', { required: 'Full name is required' })}
              className={inputCls}
            />
            {errors.full_name && (
              <p className="mt-1 text-xs text-red-600">{errors.full_name.message}</p>
            )}
          </div>

          <div>
            <label className={labelCls}>Gender</label>
            <select {...register('gender')} className={selectCls}>
              <option value="">Select gender</option>
              {GENDERS.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className={labelCls}>Date of Birth</label>
            <input type="date" {...register('dob')} className={inputCls} />
          </div>

          <div>
            <label className={labelCls}>Age</label>
            <div className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-sm text-gray-500">
              {age || 'Auto-calculated from DOB'}
            </div>
          </div>

          <div>
            <label className={labelCls}>Height</label>
            <input type="text" placeholder={`5'10"`} {...register('height')} className={inputCls} />
          </div>

          <div>
            <label className={labelCls}>Weight</label>
            <input type="text" placeholder="65 kg" {...register('weight')} className={inputCls} />
          </div>

          <div>
            <label className={labelCls}>Blood Group</label>
            <select {...register('blood_group')} className={selectCls}>
              <option value="">Select blood group</option>
              {BLOOD_GROUPS.map((bg) => (
                <option key={bg} value={bg}>
                  {bg}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* ── Cultural Details ── */}
      <div>
        <h3 className={sectionHeadCls}>Cultural Details</h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className={labelCls}>Caste</label>
            <input type="text" placeholder="Brahmin" {...register('caste')} className={inputCls} />
          </div>
          <div>
            <label className={labelCls}>Sub-caste</label>
            <input type="text" placeholder="Deshastha" {...register('sub_caste')} className={inputCls} />
          </div>
          <div>
            <label className={labelCls}>Gotra</label>
            <input type="text" placeholder="Kashyap" {...register('gotra')} className={inputCls} />
          </div>
          <div>
            <label className={labelCls}>Mother Tongue</label>
            <input type="text" placeholder="Marathi" {...register('mother_tongue')} className={inputCls} />
          </div>
          <div className="sm:col-span-2">
            <label className={labelCls}>Languages Known</label>
            <input
              type="text"
              placeholder="Hindi, English, Marathi"
              {...register('languages_known')}
              className={inputCls}
            />
          </div>
        </div>
      </div>

      {/* ── Education & Career ── */}
      <div>
        <h3 className={sectionHeadCls}>Education & Career</h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className={labelCls}>Education</label>
            <input
              type="text"
              placeholder="B.Tech Computer Science"
              {...register('education')}
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Occupation</label>
            <input
              type="text"
              placeholder="Software Engineer"
              {...register('occupation')}
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Annual Income</label>
            <input type="text" placeholder="₹12 LPA" {...register('income')} className={inputCls} />
          </div>
        </div>
      </div>

      {/* ── Family Details ── */}
      <div>
        <h3 className={sectionHeadCls}>Family Details</h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className={labelCls}>Father&apos;s Name</label>
            <input
              type="text"
              placeholder="Suresh Sharma"
              {...register('father_name')}
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Mother&apos;s Name</label>
            <input
              type="text"
              placeholder="Sunita Sharma"
              {...register('mother_name')}
              className={inputCls}
            />
          </div>
          <div className="sm:col-span-2">
            <div className="flex items-center justify-between mb-2">
              <label className={labelCls}>Siblings</label>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setSibs((p) => ({ ...p, brothers: [...p.brothers, ''] }))
                  }
                  className="text-xs font-medium text-blue-600 hover:text-blue-700 px-2 py-1 rounded-md border border-blue-200 hover:bg-blue-50"
                >
                  + Brother
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setSibs((p) => ({ ...p, sisters: [...p.sisters, ''] }))
                  }
                  className="text-xs font-medium text-pink-500 hover:text-pink-600 px-2 py-1 rounded-md border border-pink-200 hover:bg-pink-50"
                >
                  + Sister
                </button>
              </div>
            </div>

            {sibs.brothers.length === 0 && sibs.sisters.length === 0 && (
              <p className="py-2 text-sm text-gray-400">
                No siblings — click + Brother or + Sister to add
              </p>
            )}

            <div className="space-y-2">
              {sibs.brothers.map((name, i) => (
                <div key={`b${i}`} className="flex items-center gap-2">
                  <span className="w-20 shrink-0 text-xs font-semibold text-blue-600">
                    Brother {i + 1}
                  </span>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) =>
                      setSibs((p) => ({
                        ...p,
                        brothers: p.brothers.map((v, j) => (j === i ? e.target.value : v)),
                      }))
                    }
                    placeholder="Name"
                    className={inputCls + ' flex-1'}
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setSibs((p) => ({
                        ...p,
                        brothers: p.brothers.filter((_, j) => j !== i),
                      }))
                    }
                    className="text-xl leading-none text-gray-400 hover:text-red-500 px-1"
                  >
                    ×
                  </button>
                </div>
              ))}
              {sibs.sisters.map((name, i) => (
                <div key={`s${i}`} className="flex items-center gap-2">
                  <span className="w-20 shrink-0 text-xs font-semibold text-pink-500">
                    Sister {i + 1}
                  </span>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) =>
                      setSibs((p) => ({
                        ...p,
                        sisters: p.sisters.map((v, j) => (j === i ? e.target.value : v)),
                      }))
                    }
                    placeholder="Name"
                    className={inputCls + ' flex-1'}
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setSibs((p) => ({
                        ...p,
                        sisters: p.sisters.filter((_, j) => j !== i),
                      }))
                    }
                    className="text-xl leading-none text-gray-400 hover:text-red-500 px-1"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Contact & Address ── */}
      <div>
        <h3 className={sectionHeadCls}>Contact & Address</h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className={labelCls}>Contact Number</label>
            <input
              type="tel"
              placeholder="+91 98765 43210"
              {...register('contact_number')}
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Address</label>
            <input
              type="text"
              placeholder="Pune, Maharashtra"
              {...register('address')}
              className={inputCls}
            />
          </div>
        </div>
      </div>

      {/* ── About Me ── */}
      <div>
        <h3 className={sectionHeadCls}>About Me</h3>
        <textarea
          rows={4}
          placeholder="A short introduction about yourself, your interests, and what you're looking for..."
          {...register('about_me')}
          className={inputCls + ' resize-none'}
        />
      </div>

      {/* ── Custom Sections ── */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className={sectionHeadCls}>Additional Sections</h3>
          <button
            type="button"
            onClick={addSection}
            className="text-sm font-medium text-indigo-600 hover:text-indigo-700"
          >
            + Add Section
          </button>
        </div>

        {sections.length === 0 && (
          <p className="rounded-lg border border-dashed border-gray-200 py-6 text-center text-sm text-gray-400">
            Add custom sections — e.g. &quot;Family&quot;, &quot;Achievements&quot;, &quot;Expectations&quot;
          </p>
        )}

        <div className="space-y-4">
          {sections.map((section, si) => (
            <div key={si} className="rounded-xl border border-gray-200 p-4 space-y-3">
              {/* Section title row */}
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={section.title}
                  onChange={(e) => updateSectionTitle(si, e.target.value)}
                  placeholder="Section name (e.g. Family)"
                  className="flex-1 rounded-lg border border-gray-300 px-3 py-1.5 text-sm font-medium focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
                <button
                  type="button"
                  onClick={() => removeSection(si)}
                  className="text-sm text-red-400 hover:text-red-600 px-2"
                >
                  Remove
                </button>
              </div>

              {/* Key-value items */}
              <div className="space-y-2">
                {section.items.map((item, ii) => (
                  <div key={ii} className="flex items-center gap-2">
                    <input
                      type="text"
                      value={item.key}
                      onChange={(e) => updateItem(si, ii, 'key', e.target.value)}
                      placeholder="Label (e.g. Brother)"
                      className="w-2/5 rounded-lg border border-gray-300 px-3 py-1.5 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    />
                    <span className="text-gray-400 text-sm select-none">:</span>
                    <input
                      type="text"
                      value={item.value}
                      onChange={(e) => updateItem(si, ii, 'value', e.target.value)}
                      placeholder="Value (e.g. Sarthak)"
                      className="flex-1 rounded-lg border border-gray-300 px-3 py-1.5 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    />
                    <button
                      type="button"
                      onClick={() => removeItem(si, ii)}
                      className="text-xl leading-none text-gray-400 hover:text-red-500 px-1"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => addItem(si)}
                className="text-xs text-indigo-500 hover:text-indigo-700 font-medium"
              >
                + Add field
              </button>
            </div>
          ))}
        </div>
      </div>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-lg bg-indigo-600 px-4 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-indigo-700 hover:shadow-md active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {loading ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
            </svg>
            Saving…
          </span>
        ) : (
          'Save Profile'
        )}
      </button>
    </form>
  )
}
