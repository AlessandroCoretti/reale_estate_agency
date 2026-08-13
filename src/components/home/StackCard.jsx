import { useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { urlFor } from '../../lib/image'

gsap.registerPlugin(ScrollTrigger)

export default function StackCard({ group, index, total }) {
  const cardRef = useRef(null)
  const textRef = useRef(null)

  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      gsap.set(textRef.current, { autoAlpha: 1, top: '40%' })
      return
    }

    const ctx = gsap.context(() => {
      // The title lives inside the card and is clipped by its
      // overflow-hidden box, so it can never visually leave its own
      // image. The window is centered on the moment the card fully fills
      // the viewport (from half-in to half-out) so this title's travel
      // finishes at the exact scroll position where the next card is
      // itself half-in — a seamless, evenly-paced handoff. A small numeric
      // scrub smooths out the motion between individual wheel ticks
      // instead of snapping to each one.
      gsap.fromTo(
        textRef.current,
        { top: '10%' },
        {
          top: '75%',
          ease: 'none',
          scrollTrigger: {
            trigger: cardRef.current,
            start: 'top 50%',
            end: 'bottom 50%',
            scrub: 0.4,
          },
        },
      )
    }, cardRef)

    return () => ctx.revert()
  }, [])

  return (
    <div ref={cardRef} className="relative h-[90vh] w-full overflow-hidden">
      {group.image ? (
        <img
          src={urlFor(group.image).width(1800).height(1400).fit('crop').url()}
          alt={group.label}
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : (
        <div className="absolute inset-0 bg-cream-dark" />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />

      {total ? (
        <span className="absolute left-6 top-6 bg-ink/70 px-3 py-1 text-xs tracking-[0.1em] text-cream lg:left-10">
          {index} / {total}
        </span>
      ) : null}

      <div
        ref={textRef}
        className="absolute left-6 right-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end lg:left-10 lg:right-10"
      >
        <h2 className="font-heading text-3xl font-light uppercase tracking-wide text-cream sm:text-4xl">
          {group.label}
        </h2>
        <Link
          to={`/proprieta?tipo=${group.type}`}
          className="btn-sweep btn-sweep-light inline-flex items-center gap-2 whitespace-nowrap px-6 py-3 text-xs uppercase tracking-[0.2em]"
        >
          <span className="btn-sweep-label">Vedi le proprietà ({group.count})</span>
        </Link>
      </div>
    </div>
  )
}
