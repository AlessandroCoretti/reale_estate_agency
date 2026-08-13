import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { PortableText } from '@portabletext/react'
import { client } from '../lib/sanity'
import { propertyBySlugQuery } from '../lib/queries'
import {
  dealTypeLabels,
  propertyTypeLabels,
  statusLabels,
  featureLabels,
} from '../lib/labels'
import Gallery from '../components/detail/Gallery'
import InfoBar from '../components/detail/InfoBar'
import AgentCard from '../components/detail/AgentCard'
import RevealText from '../components/ui/RevealText'
import Loader from '../components/ui/Loader'
import Breadcrumb from '../components/ui/Breadcrumb'
import { IconBed, IconBath, IconArea } from '../components/ui/icons'

export default function PropertyDetail() {
  const { slug } = useParams()
  const [property, setProperty] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    client
      .fetch(propertyBySlugQuery, { slug })
      .then((res) => active && setProperty(res))
      .catch(() => active && setProperty(null))
      .finally(() => active && setLoading(false))
    return () => {
      active = false
    }
  }, [slug])

  if (loading) return <Loader minHeight="80vh" />

  if (!property) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 text-center">
        <p className="font-heading text-2xl font-light text-ink">
          Proprietà non trovata
        </p>
        <Link to="/proprieta" className="text-sm text-ink underline">
          Torna alle proprietà
        </Link>
      </div>
    )
  }

  const images = [property.mainImage, ...(property.gallery ?? [])].filter(Boolean)

  return (
    <div>
      <Breadcrumb
        items={[{ label: 'Proprietà', to: '/proprieta' }, { label: property.title }]}
      />
      <Gallery images={images} title={property.title} />
      <InfoBar id={property._id} size={property.size} price={property.price} />

      <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-12 px-6 py-14 lg:grid-cols-[1fr_360px] lg:px-10">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.15em] text-ink-soft">
            <span className="bg-ink px-3 py-1 text-cream">
              {dealTypeLabels[property.dealType] ?? property.dealType}
            </span>
            <span>{propertyTypeLabels[property.propertyType] ?? property.propertyType}</span>
            {property.status ? <span>· {statusLabels[property.status]}</span> : null}
          </div>

          <RevealText
            as="h1"
            className="mt-4 font-heading text-3xl font-light uppercase leading-tight tracking-wide text-ink sm:text-4xl"
          >
            {property.title}
          </RevealText>

          {property.address?.city ? (
            <p className="mt-2 text-ink-soft">
              {[property.address.street, property.address.city, property.address.province]
                .filter(Boolean)
                .join(', ')}
            </p>
          ) : null}

          <div className="mt-6 flex flex-wrap gap-6 border-y border-line/70 py-5 text-sm text-ink-soft">
            {property.size ? (
              <span className="flex items-center gap-2">
                <IconArea width={18} height={18} /> {property.size} m²
              </span>
            ) : null}
            {property.rooms ? <span>{property.rooms} locali</span> : null}
            {property.bedrooms ? (
              <span className="flex items-center gap-2">
                <IconBed width={18} height={18} /> {property.bedrooms} camere
              </span>
            ) : null}
            {property.bathrooms ? (
              <span className="flex items-center gap-2">
                <IconBath width={18} height={18} /> {property.bathrooms} bagni
              </span>
            ) : null}
            {property.floor ? <span>Piano {property.floor}</span> : null}
            {property.yearBuilt ? <span>Anno {property.yearBuilt}</span> : null}
            {property.energyClass ? (
              <span>Classe energetica {property.energyClass}</span>
            ) : null}
          </div>

          {property.description ? (
            <div className="prose prose-neutral mt-8 max-w-none text-ink-soft prose-headings:font-heading prose-headings:font-light prose-headings:text-ink">
              <PortableText value={property.description} />
            </div>
          ) : null}

          {property.features?.length ? (
            <div className="mt-10">
              <h2 className="font-heading text-xl font-light uppercase tracking-wide text-ink">
                Caratteristiche
              </h2>
              <ul className="mt-4 grid grid-cols-2 gap-3 text-sm text-ink-soft sm:grid-cols-3">
                {property.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2">
                    <span className="h-1 w-1 rounded-full bg-ink" />
                    {featureLabels[feature] ?? feature}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>

        <aside className="lg:sticky lg:top-40 lg:h-fit">
          <AgentCard agent={property.agent} />
        </aside>
      </div>
    </div>
  )
}
