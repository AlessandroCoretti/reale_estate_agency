import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { client } from '../lib/sanity'
import { propertyListQuery } from '../lib/queries'
import SearchBar from '../components/listing/SearchBar'
import FilterBar from '../components/listing/FilterBar'
import PropertyGrid from '../components/listing/PropertyGrid'
import Loader from '../components/ui/Loader'
import Breadcrumb from '../components/ui/Breadcrumb'

const sortOrders = {
  recent: '_createdAt desc',
  'price-asc': 'price asc',
  'price-desc': 'price desc',
}

export default function PropertyListing() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [properties, setProperties] = useState([])
  const [loading, setLoading] = useState(true)

  const filters = {
    search: searchParams.get('q') ?? '',
    dealType: searchParams.get('contratto') ?? '',
    propertyType: searchParams.get('tipo') ?? '',
    minPrice: searchParams.get('min') ?? '',
    maxPrice: searchParams.get('max') ?? '',
    sort: searchParams.get('ordina') ?? 'recent',
  }

  useEffect(() => {
    let active = true

    const order = sortOrders[filters.sort] ?? sortOrders.recent
    const query = propertyListQuery.replace('%ORDER%', order)

    client
      .fetch(query, {
        search: filters.search || null,
        dealType: filters.dealType || null,
        propertyType: filters.propertyType || null,
        minPrice: filters.minPrice ? Number(filters.minPrice) : null,
        maxPrice: filters.maxPrice ? Number(filters.maxPrice) : null,
      })
      .then((res) => active && setProperties(res))
      .catch(() => active && setProperties([]))
      .finally(() => active && setLoading(false))

    return () => {
      active = false
    }
  }, [
    filters.search,
    filters.dealType,
    filters.propertyType,
    filters.minPrice,
    filters.maxPrice,
    filters.sort,
  ])

  const updateParams = (next) => {
    setLoading(true)
    const params = new URLSearchParams()
    if (next.search) params.set('q', next.search)
    if (next.dealType) params.set('contratto', next.dealType)
    if (next.propertyType) params.set('tipo', next.propertyType)
    if (next.minPrice) params.set('min', next.minPrice)
    if (next.maxPrice) params.set('max', next.maxPrice)
    if (next.sort && next.sort !== 'recent') params.set('ordina', next.sort)
    setSearchParams(params)
  }

  return (
    <div>
      <Breadcrumb items={[{ label: 'Proprietà' }]} />

      <div className="mx-auto max-w-[1600px] px-6 py-10 lg:px-10">
        <h1 className="font-heading text-4xl font-light uppercase tracking-wide text-ink sm:text-5xl">
          Le nostre proprietà
        </h1>

        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <SearchBar
            value={filters.search}
            onSearch={(search) => updateParams({ ...filters, search })}
          />
          <FilterBar filters={filters} onChange={updateParams} />
        </div>

        <div className="mt-12">
          {loading ? (
            <Loader minHeight="40vh" />
          ) : (
            <PropertyGrid properties={properties} listKey={JSON.stringify(filters)} />
          )}
        </div>
      </div>
    </div>
  )
}
