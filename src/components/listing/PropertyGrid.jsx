import PropertyCard from '../ui/PropertyCard'

export default function PropertyGrid({ properties, listKey }) {
  if (properties.length === 0) {
    return (
      <div className="flex min-h-[30vh] flex-col items-center justify-center gap-2 text-center text-ink-soft">
        <p className="font-heading text-2xl font-light text-ink">
          Nessuna proprietà trovata
        </p>
        <p className="text-sm">Prova a modificare i filtri di ricerca.</p>
      </div>
    )
  }

  return (
    <div
      key={listKey}
      className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3"
    >
      {properties.map((property, i) => (
        <div
          key={property._id}
          className="animate-fade-up"
          style={{ animationDelay: `${Math.min(i, 8) * 70}ms` }}
        >
          <PropertyCard property={property} />
        </div>
      ))}
    </div>
  )
}
