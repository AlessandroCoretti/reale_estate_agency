import { formatPrice } from '../../lib/labels'

export default function InfoBar({ id, size, price }) {
  const reference = id ? id.replace(/[^a-zA-Z0-9]/g, '').slice(-8).toUpperCase() : ''

  return (
    <div className="sticky top-20 z-20 flex flex-wrap items-center gap-x-10 gap-y-2 border-b border-line/70 bg-cream/95 px-6 py-4 text-xs uppercase tracking-[0.1em] text-ink-soft backdrop-blur lg:px-10">
      {reference ? (
        <span>
          Riferimento <span className="text-ink">#{reference}</span>
        </span>
      ) : null}
      {size ? (
        <span>
          Superficie <span className="text-ink">{size} m²</span>
        </span>
      ) : null}
      <span>
        Prezzo <span className="text-ink">{formatPrice(price)}</span>
      </span>
    </div>
  )
}
