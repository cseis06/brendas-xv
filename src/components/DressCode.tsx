import { useRef } from 'react'
import { AlertCircle, Shirt } from 'lucide-react'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import OutfitCard from './ui/OutfitCard'
import ColorBadge from './ui/ColorBadge'
import { EVENT } from '../constants/data'

export default function DressCode() {
  const headerRef = useRef<HTMLDivElement>(null)
  const femRef    = useRef<HTMLDivElement>(null)
  const mascRef   = useRef<HTMLDivElement>(null)

  useScrollAnimation(headerRef)
  useScrollAnimation(femRef,  { delay: 0.1 })
  useScrollAnimation(mascRef, { delay: 0.15 })

  const { dressCode } = EVENT

  return (
    <section className="relative z-10 py-24 px-6 bg-cream">
      <div className="max-w-3xl mx-auto">

        <div ref={headerRef} className="text-center mb-16">
          <p className="font-sans text-[0.65rem] tracking-[0.35em] uppercase text-silver-500 mb-5">
            Vestimenta
          </p>

          <div className="flex justify-center mb-5 text-rose-300">
            <Shirt className="w-9 h-9" strokeWidth={1.3} />
          </div>

          <h2 className="font-display text-4xl md:text-5xl font-bold text-rose-500 mb-4">
            Dress Code
          </h2>
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-rose-300" />
            <span className="w-1.5 h-1.5 rotate-45 bg-rose-300 block shrink-0" />
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-rose-300" />
          </div>
          <p className="font-sans text-xs tracking-widest uppercase text-ink-soft">
            {dressCode.style}
          </p>
        </div>

        <div ref={femRef} className="mb-16">
          <h3 className="font-display text-2xl md:text-3xl font-semibold text-rose-500 text-center mb-2">
            Para Ellas
          </h3>
          <p className="font-sans text-xs text-ink-muted text-center mb-8">
            {dressCode.femStyle}
          </p>

          <div className="bg-blush-100 shadow-md shadow-rose-700/30 rounded-2xl p-6 mb-8">
            <div className="flex items-center justify-center gap-3 mb-6">
              <AlertCircle className="w-4 h-4 text-rose-500 mt-0.5 shrink-0" strokeWidth={1.5} />
              <p className="font-sans text-sm text-ink-soft leading-relaxed">
                Por favor, evita estos colores
              </p>
            </div>
            <div className="flex justify-center gap-8">
              {dressCode.forbiddenColors.map((c) => (
                <ColorBadge key={c.label} label={c.label} badgeClass={c.badgeClass} />
              ))}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 md:gap-4">
            {dressCode.outfits.femenino.map((o, i) => (
              <OutfitCard key={o.src} src={o.src} alt={o.alt} index={i + 1} />
            ))}
          </div>
        </div>

        <div ref={mascRef}>
          <h3 className="font-display text-2xl md:text-3xl font-semibold text-rose-500 text-center mb-2">
            Para Ellos
          </h3>
          <p className="font-sans text-xs text-ink-muted text-center mb-8">
            {dressCode.mascStyle}
          </p>

          <div className="grid grid-cols-3 gap-3 md:gap-4">
            {dressCode.outfits.masculino.map((o, i) => (
              <OutfitCard key={o.src} src={o.src} alt={o.alt} index={i + 1} />
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
