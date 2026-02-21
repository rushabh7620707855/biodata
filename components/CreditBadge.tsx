interface CreditBadgeProps {
  credits: number
}

export default function CreditBadge({ credits }: CreditBadgeProps) {
  const isLow = credits < 20

  return (
    <div
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold ${
        isLow
          ? 'bg-red-100 text-red-700 ring-1 ring-red-200'
          : 'bg-indigo-100 text-indigo-700 ring-1 ring-indigo-200'
      }`}
    >
      <span className="text-base">⚡</span>
      <span>{credits} Credits</span>
    </div>
  )
}
