import { useLayoutEffect } from 'react'
import gsap from 'gsap'

// Module-level, not a ref: StrictMode's dev-only double-invoke replays
// a component's effects, but it doesn't re-evaluate this module, so this
// flag can't be flipped back and forth the way a mutated ref inside the
// effect can. It only resets on an actual full page load.
let hasPlayedFirstEntrance = false

export function usePageTransition(fogRef, contentRef, deps = []) {
  useLayoutEffect(() => {
    const fog = fogRef.current
    const content = contentRef.current
    if (!fog || !content) return

    window.scrollTo(0, 0)

    // Guard against StrictMode's double-invoke (or fast repeated route
    // changes) leaving two competing timelines animating the same nodes.
    gsap.killTweensOf([fog, content])

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      gsap.set(fog, { autoAlpha: 0 })
      gsap.set(content, { autoAlpha: 1 })
      hasPlayedFirstEntrance = true
      return
    }

    let tl

    if (!hasPlayedFirstEntrance) {
      // No fog on the very first load — just a simple entrance.
      gsap.set(fog, { autoAlpha: 0 })
      tl = gsap.fromTo(
        content,
        { autoAlpha: 0, y: 24 },
        { autoAlpha: 1, y: 0, duration: 0.6, ease: 'power2.out', clearProps: 'transform' },
      )
      tl.eventCallback('onComplete', () => {
        hasPlayedFirstEntrance = true
      })
    } else {
      // The new page is already mounted underneath (React swapped it on
      // this same render via the route key) — hide it instantly, roll
      // the fog in to full opacity (screen fully obscured), hold there
      // just long enough to register, reveal the new page while still
      // covered, then dissolve the fog slowly to unveil it.
      tl = gsap.timeline()
      tl.set(content, { autoAlpha: 0 })
        .set(fog, { autoAlpha: 0, scale: 1 })
        .to(fog, { autoAlpha: 1, scale: 1.08, duration: 0.7, ease: 'power1.in' })
        .set(content, { autoAlpha: 1 })
        .to(fog, {}, '+=0.2')
        .to(fog, { autoAlpha: 0, scale: 1.22, duration: 1.3, ease: 'power1.out' })
    }

    return () => tl.kill()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}
