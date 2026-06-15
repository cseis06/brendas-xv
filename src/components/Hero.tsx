import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import FloatingElements from './ui/FloatingElements'
import { EVENT } from '../constants/data'

export default function Hero() {
  const eyebrowRef = useRef<HTMLParagraphElement>(null)
  const firstNameRef = useRef<HTMLHeadingElement>(null)
  const lastNameRef = useRef<HTMLParagraphElement>(null)
  const badgeRef = useRef<HTMLDivElement>(null)
  const dateRef = useRef<HTMLDivElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const targets = (
      [
        eyebrowRef.current,
        firstNameRef.current,
        lastNameRef.current,
        badgeRef.current,
        dateRef.current,
        scrollRef.current,
      ] as Array<HTMLElement | null>
    ).filter((el): el is HTMLElement => el !== null)

    if (!targets.length) return

    const ctx = gsap.context(() => {
      gsap.set(targets, { opacity: 0, y: 30 })
      gsap.to(targets, {
        opacity: 1,
        y: 0,
        duration: 1,
        stagger: 0.18,
        ease: 'power3.out',
        delay: 0.4,
      })
    })

    return () => ctx.revert()
  }, [])

  const lastName = EVENT.name.split(' ').slice(1).join(' ')

  return (
    
    <section className="sticky top-0 z-0 min-h-svh flex flex-col items-center justify-center bg-cream overflow-hidden">

      <img
        src="/images/mariposa.jpg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-center opacity-40 pointer-events-none select-none"
      />

      <div className="disco-burst" aria-hidden="true" />

      <FloatingElements />

      <div className="relative z-10 text-center px-6 max-w-2xl mx-auto">
        <p ref={eyebrowRef} className="font-sans text-[0.65rem] md:text-xs tracking-[0.35em] uppercase text-ink/80 mb-8">
          Te invitamos a celebrar
        </p>

        <h1 ref={firstNameRef} className="font-script text-7xl sm:text-8xl md:text-9xl text-rose-500 leading-none">
          {EVENT.firstName}
        </h1>

        <p ref={lastNameRef} className="font-display text-3xl md:text-5xl text-rose-500 font-semibold tracking-widest -mt-3 mb-8">
          {lastName}
        </p>

        <div ref={badgeRef} className="flex items-center gap-4 justify-center mb-8">
          <div className="h-px w-14 bg-gradient-to-r from-transparent to-rose-500" />
          <span className="font-script text-3xl text-rose-500">XV años</span>
          <div className="h-px w-14 bg-gradient-to-l from-transparent to-rose-300" />
        </div>

        <div ref={dateRef} className="font-sans text-[0.65rem] tracking-[0.3em] uppercase text-ink/80">
          01 · 04 de Julio
        </div>
      </div>

    </section>
  )
}
