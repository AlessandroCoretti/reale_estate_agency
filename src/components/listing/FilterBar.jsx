import { dealTypeLabels, propertyTypeLabels } from '../../lib/labels'
import Dropdown from '../ui/Dropdown'

const dealTypeOptions = [
  { value: '', label: 'Vendita/Affitto' },
  ...Object.entries(dealTypeLabels).map(([value, label]) => ({ value, label })),
]

const propertyTypeOptions = [
  { value: '', label: 'Tipologia' },
  ...Object.entries(propertyTypeLabels).map(([value, label]) => ({ value, label })),
]

const sortOptions = [
  { value: 'recent', label: 'Più recenti' },
  { value: 'price-asc', label: 'Prezzo crescente' },
  { value: 'price-desc', label: 'Prezzo decrescente' },
]

export default function FilterBar({ filters, onChange }) {
  const update = (key, value) => onChange({ ...filters, [key]: value })

  return (
    <div className="flex flex-wrap items-stretch gap-2 lg:flex-nowrap lg:gap-2">
      <Dropdown
        value={filters.dealType}
        onChange={(value) => update('dealType', value)}
        options={dealTypeOptions}
        placeholder="Vendita/Affitto"
      />

      <Dropdown
        value={filters.propertyType}
        onChange={(value) => update('propertyType', value)}
        options={propertyTypeOptions}
        placeholder="Tipologia"
      />

      <input
        type="number"
        min="0"
        placeholder="Prezzo min"
        value={filters.minPrice}
        onChange={(e) => update('minPrice', e.target.value)}
        className="min-w-[9.5rem] flex-1 border border-line bg-cream px-3 py-3 text-xs text-ink placeholder:text-ink-soft focus:outline-none lg:min-w-0 lg:w-28 lg:flex-none"
      />
      <input
        type="number"
        min="0"
        placeholder="Prezzo max"
        value={filters.maxPrice}
        onChange={(e) => update('maxPrice', e.target.value)}
        className="min-w-[9.5rem] flex-1 border border-line bg-cream px-3 py-3 text-xs text-ink placeholder:text-ink-soft focus:outline-none lg:min-w-0 lg:w-28 lg:flex-none"
      />

      <Dropdown
        value={filters.sort}
        onChange={(value) => update('sort', value)}
        options={sortOptions}
        placeholder="Ordina"
      />
    </div>
  )
}
