import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function StatCounter({ value, suffix = '', label }) {
  const numberRef = useRef(null)

  useLayoutEffect(() => {
    const el = numberRef.current
    if (!el) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      el.textContent = value.toLocaleString('it-IT') + suffix
      return
    }

    const counter = { n: 0 }
    const ctx = gsap.context(() => {
      gsap.to(counter, {
        n: value,
        duration: 1.6,
        ease: 'power2.out',
        onUpdate: () => {
          el.textContent = Math.round(counter.n).toLocaleString('it-IT') + suffix
        },
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          once: true,
        },
      })
    }, el)

    return () => ctx.revert()
  }, [value, suffix])

  return (
    <div>
      <span
        ref={numberRef}
        className="font-heading text-5xl font-light text-ink sm:text-6xl"
      >
        0{suffix}
      </span>
      <div className="mt-3 border-t border-line/70 pt-3 text-sm text-ink-soft">{label}</div>
    </div>
  )
}
