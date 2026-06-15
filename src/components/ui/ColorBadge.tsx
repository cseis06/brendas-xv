type BadgeClass = 'white' | 'gold' | 'rose'

interface ColorBadgeProps {
  label: string
  badgeClass: BadgeClass
}

export default function ColorBadge({ label, badgeClass }: ColorBadgeProps) {
  return (
    <div className="flex flex-col items-center gap-2">
      <div className={`bg-linear-30
        ${badgeClass === "white" ? "from-olive-400/10 via-white to-olive-400/10" : badgeClass === "gold" ? "from-yellow-700/90 via-yellow-200 to-yellow-700/90" : "from-rose-400/80 via-red-200 to-rose-400/80"}
        w-14 h-14 rounded-full relative flex items-center justify-center`}>
      </div>
      <span className="font-sans text-xs text-ink-muted text-center">{label}</span>
    </div>
  )
}
