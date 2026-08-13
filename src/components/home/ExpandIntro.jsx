import { useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { urlFor } from '../../lib/image'

gsap.registerPlugin(ScrollTrigger)

export default function ExpandIntro({ left, center, right, centerGroup, index, total }) {
  const wrapperRef = useRef(null)
  const leftRef = useRef(null)
  const centerRef = useRef(null)
  const rightRef = useRef(null)
  const overlayRef = useRef(null)
  const counterRef = useRef(null)

  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      gsap.set([overlayRef.current, counterRef.current], { autoAlpha: 1, y: 0 })
      gsap.set(centerRef.current, { left: '0%', width: '100%' })
      if (leftRef.current) gsap.set(leftRef.current, { opacity: 0 })
      if (rightRef.current) gsap.set(rightRef.current, { opacity: 0 })
      return
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapperRef.current,
          start: 'top top',
          end: '+=60%',
          scrub: 0.5,
          pin: true,
          anticipatePin: 1,
        },
      })

      if (leftRef.current) {
        tl.to(leftRef.current, { xPercent: -100, opacity: 0.3, ease: 'none' }, 0)
      }
      if (rightRef.current) {
        tl.to(rightRef.current, { xPercent: 100, opacity: 0.3, ease: 'none' }, 0)
      }
      tl.to(centerRef.current, { left: '0%', width: '100%', ease: 'none' }, 0)
      tl.fromTo(
        [overlayRef.current, counterRef.current],
        { autoAlpha: 0, y: 24 },
        { autoAlpha: 1, y: 0, ease: 'none' },
        0.55,
      )
    }, wrapperRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={wrapperRef}
      className="relative h-screen w-full overflow-hidden"
    >
      {left ? (
        <div ref={leftRef} className="absolute bottom-0 left-0 h-[80%] w-1/3">
          <img
            src={urlFor(left.mainImage).width(900).height(1400).fit('crop').url()}
            alt=""
            className="h-full w-full object-cover"
          />
        </div>
      ) : null}

      <div ref={centerRef} className="absolute left-1/3 top-0 h-full w-1/3">
        <img
          src={urlFor(center.mainImage).width(1800).height(1200).fit('crop').url()}
          alt={centerGroup.label}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />

        {total ? (
          <span
            ref={counterRef}
            className="absolute left-6 top-6 bg-ink/70 px-3 py-1 text-xs tracking-[0.1em] text-cream opacity-0 lg:left-10"
          >
            {index} / {total}
          </span>
        ) : null}

        <div
          ref={overlayRef}
          className="absolute bottom-10 left-6 right-6 flex flex-col items-start justify-between gap-4 opacity-0 sm:flex-row sm:items-end lg:left-10 lg:right-10"
        >
          <h2 className="font-heading text-3xl font-light uppercase tracking-wide text-cream sm:text-4xl">
            {centerGroup.label}
          </h2>
          <Link
            to={`/proprieta?tipo=${centerGroup.type}`}
            className="btn-sweep btn-sweep-light inline-flex items-center gap-2 whitespace-nowrap px-6 py-3 text-xs uppercase tracking-[0.2em]"
          >
            <span className="btn-sweep-label">Vedi le proprietà ({centerGroup.count})</span>
          </Link>
        </div>
      </div>

      {right ? (
        <div ref={rightRef} className="absolute bottom-0 right-0 h-[80%] w-1/3">
          <img
            src={urlFor(right.mainImage).width(900).height(1400).fit('crop').url()}
            alt=""
            className="h-full w-full object-cover"
          />
        </div>
      ) : null}
    </section>
  )
}
