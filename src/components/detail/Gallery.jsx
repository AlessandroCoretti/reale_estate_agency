import { useRef, useState } from 'react'
import gsap from 'gsap'
import { urlFor } from '../../lib/image'
import { IconArrowRight } from '../ui/icons'

export default function Gallery({ images = [], title }) {
  const [active, setActive] = useState(0)
  const imgRef = useRef(null)

  const goTo = (index) => {
    const total = images.length
    const next = (index + total) % total
    if (next === active) return

    const el = imgRef.current
    if (!el) {
      setActive(next)
      return
    }
    gsap.to(el, {
      autoAlpha: 0,
      duration: 0.25,
      onComplete: () => {
        setActive(next)
        gsap.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.35 })
      },
    })
  }

  if (images.length === 0) return null

  return (
    <section className="relative h-[70vh] min-h-[420px] w-full bg-cream-dark sm:h-[85vh]">
      <img
        ref={imgRef}
        src={urlFor(images[active]).width(1800).height(1200).fit('crop').url()}
        alt={title}
        className="h-full w-full object-cover"
      />

      <span className="absolute left-6 top-6 bg-ink/70 px-3 py-1 text-xs tracking-[0.1em] text-cream lg:left-10">
        {active + 1} / {images.length}
      </span>

      {images.length > 1 ? (
        <>
          <button
            type="button"
            aria-label="Immagine precedente"
            onClick={() => goTo(active - 1)}
            className="absolute left-4 top-1/2 flex h-10 w-10 -translate-y-1/2 rotate-180 items-center justify-center rounded-full bg-cream/80 text-ink transition hover:bg-cream"
          >
            <IconArrowRight />
          </button>
          <button
            type="button"
            aria-label="Immagine successiva"
            onClick={() => goTo(active + 1)}
            className="absolute right-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-cream/80 text-ink transition hover:bg-cream"
          >
            <IconArrowRight />
          </button>

          <div className="no-scrollbar absolute bottom-6 left-1/2 flex max-w-[92%] -translate-x-1/2 gap-2 overflow-x-auto">
            {images.map((img, i) => (
              <button
                key={i}
                type="button"
                onClick={() => goTo(i)}
                className={`h-14 w-20 flex-shrink-0 overflow-hidden border-2 transition sm:h-16 ${
                  i === active ? 'border-cream' : 'border-transparent opacity-60'
                }`}
              >
                <img
                  src={urlFor(img).width(160).height(120).fit('crop').url()}
                  alt=""
                  className="h-full w-full object-cover"
                />
              </button>
            ))}
          </div>
        </>
      ) : null}
    </section>
  )
}
