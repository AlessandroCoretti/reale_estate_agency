import { useRef } from 'react'
import { Link } from 'react-router-dom'
import PropertyCard from '../ui/PropertyCard'
import { useScrollReveal } from '../../hooks/useScrollReveal'
import { IconArrowRight } from '../ui/icons'

export default function FeaturedCarousel({ properties = [] }) {
  const revealRef = useScrollReveal({ y: 28 })
  const trackRef = useRef(null)

  if (properties.length === 0) return null

  const scroll = (direction) => {
    const el = trackRef.current
    if (!el) return
    el.scrollBy({ left: direction * el.clientWidth * 0.85, behavior: 'smooth' })
  }

  return (
    <section ref={revealRef} className="px-6 py-20 lg:px-10">
      <div className="mx-auto flex max-w-[1600px] flex-col items-center gap-6 text-center">
        <h2 className="font-heading text-3xl font-light uppercase tracking-wide text-ink sm:text-4xl">
          La nostra selezione di proprietà
        </h2>
        <Link
          to="/proprieta"
          className="btn-sweep btn-sweep-dark inline-flex items-center gap-2 px-6 py-3 text-xs uppercase tracking-[0.2em]"
        >
          <span className="btn-sweep-label">Tutte le nostre proprietà</span>
        </Link>
      </div>

      <div className="mx-auto mt-12 max-w-[1600px]">
        <div
          ref={trackRef}
          className="no-scrollbar flex items-end gap-6 overflow-x-auto scroll-smooth pb-4"
        >
          {properties.map((property) => (
            <PropertyCard
              key={property._id}
              property={property}
              aspectClassName="aspect-[2/3]"
              className="w-[80vw] flex-shrink-0 sm:w-[38vw] lg:w-[22vw]"
            />
          ))}
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={() => scroll(-1)}
            aria-label="Immobili precedenti"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/30 text-ink transition hover:bg-ink hover:text-cream"
          >
            <IconArrowRight className="rotate-180" />
          </button>
          <button
            type="button"
            onClick={() => scroll(1)}
            aria-label="Immobili successivi"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/30 text-ink transition hover:bg-ink hover:text-cream"
          >
            <IconArrowRight />
          </button>
        </div>
      </div>
    </section>
  )
}
