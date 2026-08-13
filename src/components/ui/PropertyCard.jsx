import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { urlFor } from '../../lib/image'
import { formatPrice, dealTypeLabels } from '../../lib/labels'
import { IconBed, IconBath, IconArea, IconHeart } from './icons'

export default function PropertyCard({ property, className = '', aspectClassName = 'aspect-[4/5]' }) {
  const [favorite, setFavorite] = useState(false)
  const imgRef = useRef(null)

  const image = property.mainImage
    ? urlFor(property.mainImage).width(800).height(1000).fit('crop').url()
    : null

  const handleEnter = () => {
    if (!imgRef.current) return
    gsap.to(imgRef.current, { scale: 1.06, duration: 0.7, ease: 'power2.out' })
  }
  const handleLeave = () => {
    if (!imgRef.current) return
    gsap.to(imgRef.current, { scale: 1, duration: 0.7, ease: 'power2.out' })
  }

  return (
    <Link
      to={`/proprieta/${property.slug?.current}`}
      className={`group block ${className}`}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      <div className={`relative overflow-hidden bg-cream-dark ${aspectClassName}`}>
        {image && (
          <img
            ref={imgRef}
            src={image}
            alt={property.title}
            className="h-full w-full object-cover"
            loading="lazy"
          />
        )}

        <span className="absolute left-4 top-4 bg-ink px-3 py-1 text-[11px] uppercase tracking-[0.15em] text-cream">
          {dealTypeLabels[property.dealType] ?? property.dealType}
        </span>

        <button
          type="button"
          onClick={(e) => {
            e.preventDefault()
            setFavorite((f) => !f)
          }}
          aria-label={favorite ? 'Rimuovi dai preferiti' : 'Aggiungi ai preferiti'}
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-cream/90 text-ink transition hover:bg-cream"
        >
          <IconHeart filled={favorite} width={16} height={16} />
        </button>
      </div>

      <div className="mt-4 flex items-center gap-4 text-xs uppercase tracking-[0.1em] text-ink-soft">
        <span className="text-sm font-medium tracking-normal text-ink">
          {formatPrice(property.price)}
        </span>
        {property.size ? (
          <span className="flex items-center gap-1">
            <IconArea width={14} height={14} /> {property.size} M²
          </span>
        ) : null}
        {property.bedrooms ? (
          <span className="flex items-center gap-1">
            <IconBed width={14} height={14} /> {property.bedrooms}
          </span>
        ) : null}
        {property.bathrooms ? (
          <span className="flex items-center gap-1">
            <IconBath width={14} height={14} /> {property.bathrooms}
          </span>
        ) : null}
      </div>

      <h3 className="mt-2 font-heading text-lg font-light leading-snug text-ink">
        {property.title}
      </h3>
      {property.address?.city ? (
        <p className="text-sm text-ink-soft">{property.address.city}</p>
      ) : null}
    </Link>
  )
}
