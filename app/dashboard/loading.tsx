export default function DashboardLoading() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <div className="skeleton h-8 w-8 rounded-full" />
            <div className="skeleton h-6 w-36" />
          </div>
          <div className="flex items-center gap-4">
            <div className="skeleton h-8 w-28 rounded-full" />
            <div className="skeleton h-9 w-20 rounded-lg" />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-12">
        {/* Welcome */}
        <div className="mb-10 flex items-center gap-4">
          <div className="skeleton h-14 w-14 rounded-full" />
          <div className="space-y-2">
            <div className="skeleton h-7 w-52" />
            <div className="skeleton h-4 w-72" />
          </div>
        </div>

        {/* Stats */}
        <div className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="rounded-xl bg-white p-5 ring-1 ring-gray-200">
              <div className="skeleton mb-3 h-8 w-8 rounded-lg" />
              <div className="skeleton mb-1 h-8 w-14" />
              <div className="skeleton mb-1 h-4 w-28" />
              <div className="skeleton h-3 w-36" />
            </div>
          ))}
        </div>

        {/* Actions */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="skeleton h-24 rounded-2xl" />
          <div className="skeleton h-24 rounded-2xl" />
        </div>
      </main>
    </div>
  )
}
