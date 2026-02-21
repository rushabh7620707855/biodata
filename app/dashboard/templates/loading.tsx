export default function TemplatesLoading() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center gap-3 px-6 py-4">
          <div className="skeleton h-4 w-24" />
          <div className="skeleton h-4 w-px" />
          <div className="skeleton h-5 w-40" />
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-10">
        <div className="mb-8 space-y-2">
          <div className="skeleton h-7 w-48" />
          <div className="skeleton h-4 w-80" />
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="rounded-2xl bg-white ring-1 ring-gray-200 overflow-hidden">
              <div className="skeleton h-44 w-full rounded-none" style={{ borderRadius: 0 }} />
              <div className="p-5 space-y-2">
                <div className="skeleton h-5 w-36" />
                <div className="skeleton h-4 w-full" />
                <div className="skeleton h-4 w-3/4" />
                <div className="flex justify-between items-center mt-3">
                  <div className="skeleton h-3 w-16" />
                  <div className="skeleton h-9 w-28 rounded-lg" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}
