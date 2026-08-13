import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'

export default function RevealText({
  children,
  as: Tag = 'span',
  className = '',
  delay = 0,
  stagger = 0.06,
}) {
  const containerRef = useRef(null)
  const text = typeof children === 'string' ? children : ''
  const words = text.split(' ')

  useLayoutEffect(() => {
    const el = containerRef.current
    if (!el) return
    const wordEls = el.querySelectorAll('.reveal-word')

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      gsap.set(wordEls, { autoAlpha: 1, y: '0%' })
      return
    }

    gsap.fromTo(
      wordEls,
      { autoAlpha: 0, y: '100%' },
      { autoAlpha: 1, y: '0%', duration: 0.9, stagger, delay, ease: 'power3.out' },
    )
  }, [delay, stagger, text])

  return (
    <Tag ref={containerRef} className={className}>
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom pb-[0.1em]">
          <span className="reveal-word mr-[0.28em] inline-block">{word}</span>
        </span>
      ))}
    </Tag>
  )
}
