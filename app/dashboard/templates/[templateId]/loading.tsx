export default function TemplateEditorLoading() {
  return (
    <div className="flex flex-col h-screen overflow-hidden bg-gray-100">
      {/* Top bar */}
      <header className="flex items-center justify-between border-b border-gray-200 bg-white px-5 py-3">
        <div className="flex items-center gap-3">
          <div className="skeleton h-4 w-24" />
          <div className="skeleton h-4 w-px" />
          <div className="skeleton h-5 w-32" />
        </div>
        <div className="skeleton h-9 w-28 rounded-lg" />
      </header>

      {/* Split layout */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left panel */}
        <div className="flex-1 px-6 py-6 overflow-y-auto">
          <div className="mx-auto" style={{ width: 680 }}>
            {/* Template skeleton */}
            <div className="bg-white shadow-xl">
              {/* Header bar */}
              <div className="skeleton h-16 w-full rounded-none" style={{ borderRadius: 0 }} />
              {/* Photo + name */}
              <div className="flex gap-5 px-6 py-5 border-b border-gray-100">
                <div className="skeleton h-36 w-28 rounded-lg shrink-0" />
                <div className="flex-1 space-y-2 pt-2">
                  <div className="skeleton h-7 w-48" />
                  <div className="grid grid-cols-2 gap-2 mt-3">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="skeleton h-4 w-full" />
                    ))}
                  </div>
                </div>
              </div>
              {/* Sections */}
              <div className="px-6 py-4 space-y-6">
                {[1, 2, 3, 4].map((s) => (
                  <div key={s}>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="skeleton h-px flex-1" />
                      <div className="skeleton h-3 w-24" />
                      <div className="skeleton h-px flex-1" />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      {[1, 2, 3, 4, 5, 6].map((f) => (
                        <div key={f} className="skeleton h-4" />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              {/* Footer */}
              <div className="skeleton h-8 w-full rounded-none" style={{ borderRadius: 0 }} />
            </div>
          </div>
        </div>

        {/* Right panel */}
        <div className="w-80 shrink-0 border-l border-gray-200 bg-white">
          <div className="border-b border-gray-100 px-4 py-2.5">
            <div className="skeleton h-3 w-20" />
          </div>
          <div className="p-3 space-y-1">
            <div className="skeleton h-2 w-full" />
            <div className="skeleton h-2 w-full" />
            <div className="skeleton h-2 w-3/4" />
            <div className="skeleton h-2 w-full mt-2" />
            <div className="skeleton h-2 w-2/3" />
          </div>
        </div>
      </div>
    </div>
  )
}
