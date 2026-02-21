import Link from 'next/link'

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      {/* Nav */}
      <header className="border-b border-gray-100">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <span className="text-2xl">📋</span>
            <span className="text-lg font-bold text-gray-900">BioData Builder</span>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="rounded-lg px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-100"
            >
              Sign In
            </Link>
            <Link
              href="/signup"
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700"
            >
              Get Started Free
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <main className="flex flex-1 flex-col items-center justify-center px-6 py-20 text-center">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-indigo-50 px-4 py-1.5 text-sm font-medium text-indigo-700 ring-1 ring-indigo-200">
          <span>⚡</span>
          <span>50 free credits on signup — no credit card required</span>
        </div>

        <h1 className="mt-6 max-w-2xl text-5xl font-extrabold tracking-tight text-gray-900">
          Create Beautiful{' '}
          <span className="text-indigo-600">Marriage Biodata</span>{' '}
          in Minutes
        </h1>

        <p className="mt-5 max-w-xl text-lg text-gray-500">
          Choose from professional templates, drag-and-drop your content, and
          download a polished PDF biodata instantly.
        </p>

        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
          <Link
            href="/signup"
            className="rounded-xl bg-indigo-600 px-8 py-3.5 text-base font-semibold text-white shadow-sm transition hover:bg-indigo-700"
          >
            Start for Free →
          </Link>
          <Link
            href="/login"
            className="rounded-xl border border-gray-300 px-8 py-3.5 text-base font-medium text-gray-700 transition hover:bg-gray-50"
          >
            Sign In
          </Link>
        </div>

        {/* Feature Cards */}
        <div className="mt-20 grid max-w-4xl grid-cols-1 gap-6 sm:grid-cols-3">
          {features.map((f) => (
            <div
              key={f.title}
              className="rounded-2xl border border-gray-100 bg-gray-50 p-6 text-left"
            >
              <div className="text-3xl mb-3">{f.icon}</div>
              <h3 className="font-semibold text-gray-900">{f.title}</h3>
              <p className="mt-1 text-sm text-gray-500">{f.desc}</p>
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-100 py-6 text-center text-xs text-gray-400">
        © {new Date().getFullYear()} BioData Builder. Made for the Indian wedding ecosystem.
      </footer>
    </div>
  )
}

const features = [
  {
    icon: '🎨',
    title: 'Beautiful Templates',
    desc: 'Choose from professionally designed biodata templates suited for all communities.',
  },
  {
    icon: '✏️',
    title: 'Drag-Drop Editor',
    desc: 'Customize every element — fonts, colors, positions — just like Canva.',
  },
  {
    icon: '📥',
    title: 'Instant PDF Download',
    desc: 'Generate and download a print-ready PDF biodata with one click.',
  },
]
