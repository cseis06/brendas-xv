interface DiscoBallIconProps {
  className?: string
}

export default function DiscoBallIcon({ className }: DiscoBallIconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* Cord */}
      <line x1="16" y1="1" x2="16" y2="5" strokeWidth="2" />
      {/* Ball */}
      <circle cx="16" cy="16" r="11" strokeWidth="2" />
      {/* Horizontal grid lines */}
      <path d="M6.5 13 Q16 11 25.5 13" strokeWidth="1" strokeOpacity="0.65" />
      <line x1="5" y1="16" x2="27" y2="16" strokeWidth="1" strokeOpacity="0.65" />
      <path d="M6.5 19 Q16 21 25.5 19" strokeWidth="1" strokeOpacity="0.65" />
      {/* Vertical grid lines */}
      <line x1="16" y1="5"   x2="16" y2="27"   strokeWidth="1" strokeOpacity="0.65" />
      <line x1="11.5" y1="5.5" x2="11.5" y2="26.5" strokeWidth="1" strokeOpacity="0.65" />
      <line x1="20.5" y1="5.5" x2="20.5" y2="26.5" strokeWidth="1" strokeOpacity="0.65" />
      {/* Sparkles */}
      <line x1="28" y1="8" x2="30" y2="6" strokeWidth="2" />
      <line x1="29" y1="11" x2="31" y2="11" strokeWidth="2" />
      <line x1="4"  y1="8" x2="2"  y2="6" strokeWidth="2" />
      <line x1="3"  y1="11" x2="1" y2="11" strokeWidth="2" />
    </svg>
  )
}
