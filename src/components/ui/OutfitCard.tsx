import { useState } from 'react'
import { Image } from 'lucide-react'

interface OutfitCardProps {
  src:   string
  alt:   string
  index: number
}

export default function OutfitCard({ src, alt, index }: OutfitCardProps) {
  const [loaded, setLoaded] = useState(false)

  return (
    <div
      className={[
        'aspect-[3/4] rounded-xl overflow-hidden relative transition-colors duration-300',
        loaded
          ? ''
          : 'border border-dashed border-rose-300/60 bg-blush-50 hover:border-rose-300/90',
      ].join(' ')}
    >
      <div
        className={[
          'absolute inset-0 flex flex-col items-center justify-center gap-3 p-4 transition-opacity duration-300',
          loaded ? 'opacity-0 pointer-events-none' : 'opacity-100',
        ].join(' ')}
      >
        <Image className="w-8 h-8 text-rose-300/50" strokeWidth={1.5} />
        <span className="font-sans text-xs text-ink-muted text-center leading-relaxed">
          Outfit {index}
        </span>
      </div>

      <img
        src={src}
        alt={alt}
        className={[
          'absolute inset-0 w-full h-full object-cover transition-opacity duration-500',
          loaded ? 'opacity-95' : 'opacity-0',
        ].join(' ')}
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(false)}
      />
    </div>
  )
}
