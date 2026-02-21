export default function BiodataLoading() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="skeleton h-4 w-24" />
            <div className="skeleton h-4 w-px" />
            <div className="skeleton h-5 w-24" />
          </div>
          <div className="skeleton h-9 w-28 rounded-lg" />
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-6 py-10 space-y-8">
        {/* Photo grid skeleton */}
        <div className="rounded-2xl bg-white p-6 ring-1 ring-gray-200">
          <div className="skeleton mb-4 h-5 w-32" />
          <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="skeleton aspect-square rounded-xl" />
            ))}
            <div className="skeleton aspect-square rounded-xl border-2 border-dashed border-gray-200 bg-transparent" />
          </div>
        </div>

        {/* Profile details skeleton */}
        <div className="rounded-2xl bg-white p-6 ring-1 ring-gray-200 space-y-6">
          {/* Religion section */}
          <div>
            <div className="skeleton mb-3 h-3 w-20" />
            <div className="skeleton h-5 w-24" />
          </div>

          <div className="skeleton h-px w-full" />

          {/* Personal details */}
          <div>
            <div className="skeleton mb-3 h-3 w-28" />
            <div className="grid grid-cols-2 gap-3">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="space-y-1">
                  <div className="skeleton h-3 w-16" />
                  <div className="skeleton h-5 w-24" />
                </div>
              ))}
            </div>
          </div>

          <div className="skeleton h-px w-full" />

          {/* Cultural details */}
          <div>
            <div className="skeleton mb-3 h-3 w-28" />
            <div className="grid grid-cols-2 gap-3">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="space-y-1">
                  <div className="skeleton h-3 w-16" />
                  <div className="skeleton h-5 w-28" />
                </div>
              ))}
            </div>
          </div>

          <div className="skeleton h-px w-full" />

          {/* Education section */}
          <div>
            <div className="skeleton mb-3 h-3 w-32" />
            <div className="grid grid-cols-2 gap-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="space-y-1">
                  <div className="skeleton h-3 w-16" />
                  <div className="skeleton h-5 w-32" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
