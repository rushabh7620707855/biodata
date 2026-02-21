export default function EditLoading() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-3xl items-center gap-3 px-6 py-4">
          <div className="skeleton h-4 w-20" />
          <div className="skeleton h-4 w-px" />
          <div className="skeleton h-5 w-24" />
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-6 py-10">
        <div className="rounded-2xl bg-white p-8 ring-1 ring-gray-200 space-y-8">
          {/* Religion */}
          <div className="space-y-2">
            <div className="skeleton h-3 w-20" />
            <div className="skeleton h-10 w-1/2 rounded-lg" />
          </div>

          {/* Personal */}
          <div className="space-y-3">
            <div className="skeleton h-3 w-28" />
            <div className="grid grid-cols-2 gap-4">
              {[1, 2, 3, 4, 5, 6, 7].map((i) => (
                <div key={i} className="space-y-1.5">
                  <div className="skeleton h-3 w-16" />
                  <div className="skeleton h-10 rounded-lg" />
                </div>
              ))}
            </div>
          </div>

          {/* Cultural */}
          <div className="space-y-3">
            <div className="skeleton h-3 w-28" />
            <div className="grid grid-cols-2 gap-4">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="space-y-1.5">
                  <div className="skeleton h-3 w-16" />
                  <div className="skeleton h-10 rounded-lg" />
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="space-y-3">
            <div className="skeleton h-3 w-32" />
            <div className="grid grid-cols-2 gap-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="space-y-1.5">
                  <div className="skeleton h-3 w-16" />
                  <div className="skeleton h-10 rounded-lg" />
                </div>
              ))}
            </div>
          </div>

          {/* Save button */}
          <div className="skeleton h-12 w-full rounded-lg" />
        </div>
      </main>
    </div>
  )
}
