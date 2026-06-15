import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
//import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { EVENT } from '../constants/data'

export default function Farewell() {
  const wrapRef      = useRef<HTMLDivElement>(null)
  const signatureRef = useRef<HTMLSpanElement>(null)
  const lineRef      = useRef<HTMLSpanElement>(null)

  useScrollAnimation(wrapRef)

  useEffect(() => {
    if (!signatureRef.current || !lineRef.current) return

    const ctx = gsap.context(() => {
      gsap.from(lineRef.current!, {
        scrollTrigger: {
          trigger: signatureRef.current as Element,
          start:   'top 80%',
          once:    true,
        } satisfies ScrollTrigger.Vars,
        scaleX:          0,
        duration:        1.1,
        delay:           0.7,
        ease:            'power2.inOut',
        transformOrigin: 'center',
      })
    })

    return () => ctx.revert()
  }, [])

  return (
    <section className="relative z-10 py-28 px-6 bg-cream overflow-hidden">

      <img
        src="/images/corazon.jpg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-center opacity-20 pointer-events-none select-none"
      />

      <div ref={wrapRef} className="relative z-10 max-w-md mx-auto text-center">
        <p className="font-sans text-[0.65rem] tracking-[0.35em] uppercase text-silver-500 mb-12">
          Con amor
        </p>

        <p className="font-sans text-sm md:text-base text-ink-soft leading-loose mb-14 font-light">
          Cada momento compartido a tu lado forma parte de lo que hace este
          día tan especial.<br />
          Gracias por estar aquí y celebrar con nosotros uno de los momentos
          más bonitos de mi vida.
        </p>

        <div className="inline-block">
          <span
            ref={signatureRef}
            className="font-script text-6xl md:text-7xl text-rose-500 block leading-none mb-3"
          >
            {EVENT.firstName}.
          </span>
          <span
            ref={lineRef}
            className="block h-px mx-auto w-3/4 bg-gradient-to-r from-transparent via-rose-300 to-transparent"
          />
        </div>
      </div>
    </section>
  )
}
