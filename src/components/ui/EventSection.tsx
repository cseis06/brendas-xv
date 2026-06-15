import { type ReactNode, useRef } from 'react'
import { MapPin, Clock, Calendar, MessageCircle } from 'lucide-react'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'

interface EventSectionProps {
  eyebrow:       string
  icon:          ReactNode
  title:         string
  date:          string
  time:          string
  venue:         string
  mapsUrl:       string
  whatsappUrl:   string
  whatsappLabel: string
  bg?:           'cream' | 'blush'
}

export default function EventSection({
  eyebrow,
  icon,
  title,
  date,
  time,
  venue,
  mapsUrl,
  whatsappUrl,
  whatsappLabel,
  bg = 'cream',
}: EventSectionProps) {
  const ref = useRef<HTMLDivElement>(null)
  useScrollAnimation(ref)

  return (
    <section className={`relative z-10 py-24 px-6 ${bg === 'blush' ? 'bg-blush-50' : 'bg-cream'}`}>
      <div ref={ref} className="max-w-md mx-auto text-center h-[67dvh] flex flex-col items-center justify-center">

        <p className="font-sans text-[0.65rem] tracking-[0.35em] uppercase text-silver-500 mb-5">
          {eyebrow}
        </p>

        <div className="flex justify-center mb-5 text-rose-300">
          {icon}
        </div>

        <h2 className="font-display text-4xl md:text-5xl font-bold text-rose-500 mb-4">
          {title}
        </h2>

        <div className="flex items-center justify-center gap-3 mb-10">
          <div className="h-px w-12 bg-gradient-to-r from-transparent to-rose-300" />
          <span className="w-1.5 h-1.5 rotate-45 bg-rose-300 block shrink-0" />
          <div className="h-px w-12 bg-gradient-to-l from-transparent to-rose-300" />
        </div>

        <div className="space-y-4 mb-10">
          <div className="flex items-center gap-3 justify-center">
            <Calendar className="w-4 h-4 text-rose-300 shrink-0" strokeWidth={1.5} />
            <span className="font-sans text-sm md:text-base text-ink-soft">{date}</span>
          </div>
          <div className="flex items-center gap-3 justify-center">
            <Clock className="w-4 h-4 text-rose-300 shrink-0" strokeWidth={1.5} />
            <span className="font-sans text-sm md:text-base text-ink-soft">{time}</span>
          </div>
          <div className="flex items-center gap-3 justify-center">
            <MapPin className="w-4 h-4 text-rose-300 shrink-0" strokeWidth={1.5} />
            <span className="font-sans text-sm md:text-base text-ink-soft">{venue}</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-rose-300 text-rose-500 text-sm font-sans tracking-wide transition-colors hover:bg-rose-500 hover:text-white hover:border-rose-500 focus-visible:outline-2 focus-visible:outline-rose-500 shadow-md shadow-rose-700/30"
          >
            <MapPin className="w-4 h-4" strokeWidth={1.5} />
            Ver ubicación
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-linear-30 from-ink-soft to-red-300 text-white text-sm font-sans tracking-wide transition-colors hover:bg-rose-700 focus-visible:outline-2 focus-visible:outline-rose-500 opacity-85 shadow-md shadow-rose-700/30"
          >
            <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
            {whatsappLabel}
          </a>
        </div>
      </div>
    </section>
  )
}
