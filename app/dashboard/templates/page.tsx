import { redirect } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { TEMPLATES } from '@/lib/templates/index'

export default async function TemplatesPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const templates = Object.values(TEMPLATES)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white animate-fade-in-fast">
        <div className="mx-auto flex max-w-5xl items-center gap-3 px-6 py-4">
          <Link href="/dashboard" className="text-sm text-gray-500 transition-colors hover:text-gray-800">
            ← Dashboard
          </Link>
          <span className="text-gray-300">|</span>
          <h1 className="text-lg font-bold text-gray-900">Choose a Template</h1>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-10">
        <div className="mb-8 animate-fade-in">
          <h2 className="text-2xl font-bold text-gray-900">Biodata Templates</h2>
          <p className="mt-1 text-sm text-gray-500">
            Pick a template, toggle which fields to show, and download your PDF.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 animate-fade-in-1">
          {templates.map((template) => (
            <div
              key={template.id}
              className="group overflow-hidden rounded-2xl bg-white ring-1 ring-gray-200 transition-all duration-200 hover:ring-indigo-300 hover:shadow-lg hover:-translate-y-0.5"
            >
              {/* Thumbnail placeholder */}
              <div className="relative h-44 overflow-hidden bg-gradient-to-br from-indigo-50 to-indigo-100">
                {/* Mini template preview */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-28 rounded-lg bg-white shadow-sm overflow-hidden scale-100">
                    <div
                      className="h-6 w-full"
                      style={{
                        background:
                          'linear-gradient(135deg, #3730a3 0%, #4f46e5 60%, #6366f1 100%)',
                      }}
                    />
                    <div className="p-2 space-y-1">
                      <div className="flex gap-1.5">
                        <div className="h-8 w-6 rounded bg-gray-200 shrink-0" />
                        <div className="flex-1 space-y-0.5">
                          <div className="h-1.5 w-full rounded bg-gray-300" />
                          <div className="h-1 w-3/4 rounded bg-gray-200" />
                          <div className="h-1 w-1/2 rounded bg-gray-200" />
                        </div>
                      </div>
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="space-y-0.5">
                          <div className="h-1 w-1/3 rounded bg-indigo-200" />
                          <div className="grid grid-cols-2 gap-1">
                            <div className="h-1 rounded bg-gray-200" />
                            <div className="h-1 rounded bg-gray-200" />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Category badge */}
                <div className="absolute top-3 left-3">
                  <span className="rounded-full bg-indigo-600 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white">
                    {template.category}
                  </span>
                </div>
              </div>

              {/* Info */}
              <div className="p-5">
                <h3 className="font-bold text-gray-900">{template.name}</h3>
                <p className="mt-1 text-sm text-gray-500 line-clamp-2">{template.description}</p>

                <div className="mt-4 flex items-center justify-between">
                  <span className="text-xs text-gray-400">
                    {template.sections.reduce((acc, s) => acc + s.fields.length, 0)} fields
                  </span>
                  <Link
                    href={`/dashboard/templates/${template.id}`}
                    className="group/btn flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition-all duration-150 hover:bg-indigo-700 active:scale-95"
                  >
                    Use Template
                    <span className="transition-transform duration-150 group-hover/btn:translate-x-0.5">
                      →
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          ))}

          {/* Coming soon placeholder */}
          <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-200 p-8 text-center">
            <div className="text-3xl mb-2">✨</div>
            <p className="font-semibold text-gray-400 text-sm">More templates coming soon</p>
            <p className="text-xs text-gray-300 mt-1">Traditional, Floral, Premium & more</p>
          </div>
        </div>
      </main>
    </div>
  )
}
