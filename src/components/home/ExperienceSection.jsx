import { useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useScrollReveal } from '../../hooks/useScrollReveal'
import RevealText from '../ui/RevealText'
import { IconArrowRight } from '../ui/icons'

gsap.registerPlugin(ScrollTrigger)

const points = [
  'Valutazioni immobiliari su misura',
  'Ricerca personalizzata della proprietà',
  'Rete di contatti e visibilità internazionale',
  'Assistenza dedicata in ogni fase della trattativa',
]

// Team photo sourced directly from Unsplash (decorative, not modeled in
// Sanity) — Vitaly Gariev, "Business professionals in a meeting".
const TEAM_IMAGE_URL =
  'https://images.unsplash.com/photo-1758518729685-f88df7890776?w=1400&q=80&auto=format&fit=crop'

export default function ExperienceSection() {
  const sectionRef = useRef(null)
  const buttonRef = useRef(null)
  const listRef = useScrollReveal({ y: 20, stagger: 0.12 })
  const mediaRef = useScrollReveal({ y: 0, duration: 1.1 })

  useLayoutEffect(() => {
    const section = sectionRef.current
    const button = buttonRef.current
    if (!section || !button) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      gsap.set(button, { y: 0 })
      return
    }

    let ctx

    const build = () => {
      ctx?.revert()
      gsap.set(button, { y: 0 })

      // This effect assumes the desktop two-column, fixed-height layout
      // (lg:h-screen). Below that breakpoint the section is a tall
      // single column (text stacked above the image), so the same
      // "travel to the base" distance would drag the button far past
      // where it reads sensibly — skip it there and leave the button in
      // normal flow. Re-checked on resize in case the viewport crosses
      // the breakpoint live.
      const isDesktopLayout = window.matchMedia('(min-width: 1024px)').matches
      if (!isDesktopLayout) return

      ctx = gsap.context(() => {
        // getBoundingClientRect (not offsetTop) so this is correct
        // regardless of whether an ancestor establishes a positioning
        // context — offsetTop is relative to the nearest positioned
        // ancestor, which may not be `section` at all.
        const sectionRect = section.getBoundingClientRect()
        const buttonRect = button.getBoundingClientRect()
        const distance = sectionRect.bottom - buttonRect.bottom - 48
        if (distance <= 0) return

        gsap.to(button, {
          y: distance,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        })
      }, section)
    }

    build()
    // Fonts loading after the first paint can shift the button's
    // position, so re-measure and rebuild the tween once they're ready.
    document.fonts?.ready?.then(build)
    window.addEventListener('resize', build)

    return () => {
      ctx?.revert()
      window.removeEventListener('resize', build)
    }
  }, [])

  return (
    <section ref={sectionRef} className="grid grid-cols-1 lg:h-screen lg:grid-cols-2">
      <div className="flex flex-col justify-start gap-10 px-6 pb-20 pt-20 lg:px-16 lg:pb-0 lg:pt-24">
        <RevealText
          as="h2"
          className="font-heading text-3xl font-light uppercase tracking-wide text-ink sm:text-4xl"
        >
          La nostra esperienza
        </RevealText>

        <ul ref={listRef} className="max-w-md text-xs uppercase tracking-[0.1em] text-ink-soft">
          {points.map((point) => (
            <li
              key={point}
              className="border-t border-line/70 py-4 first:border-t-0 first:pt-0"
            >
              {point}
            </li>
          ))}
        </ul>

        <Link
          ref={buttonRef}
          to="/chi-siamo"
          className="btn-sweep btn-sweep-dark inline-flex w-fit items-center gap-2 px-6 py-4 text-xs uppercase tracking-[0.2em]"
        >
          <span className="btn-sweep-label flex items-center gap-2">
            Scopri di più su di noi
            <IconArrowRight width={14} height={14} />
          </span>
        </Link>
      </div>

      <div ref={mediaRef} className="relative min-h-[420px] px-6 pb-20 lg:min-h-0 lg:px-0 lg:pb-0">
        <div className="absolute inset-6 overflow-hidden lg:inset-12">
          <img
            src={TEAM_IMAGE_URL}
            alt="Il nostro team"
            className="h-full w-full object-cover"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  )
}
