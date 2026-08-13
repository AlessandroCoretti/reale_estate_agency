import { useEffect, useState } from 'react'
import { client } from '../lib/sanity'
import {
  homePropertiesQuery,
  featuredPropertiesQuery,
  propertyCountQuery,
  homeSettingsQuery,
} from '../lib/queries'
import { propertyTypeLabels } from '../lib/labels'
import Hero from '../components/home/Hero'
import Showcase from '../components/home/Showcase'
import FeaturedCarousel from '../components/home/FeaturedCarousel'
import ExperienceSection from '../components/home/ExperienceSection'
import Loader from '../components/ui/Loader'

export default function Home() {
  const [loading, setLoading] = useState(true)
  const [count, setCount] = useState(null)
  const [properties, setProperties] = useState([])
  const [featured, setFeatured] = useState([])
  const [homeSettings, setHomeSettings] = useState(null)

  useEffect(() => {
    let active = true

    Promise.all([
      client.fetch(propertyCountQuery),
      client.fetch(homePropertiesQuery),
      client.fetch(featuredPropertiesQuery),
      client.fetch(homeSettingsQuery),
    ])
      .then(([countRes, propsRes, featuredRes, settingsRes]) => {
        if (!active) return
        setCount(countRes)
        setProperties(propsRes)
        setFeatured(featuredRes)
        setHomeSettings(settingsRes)
      })
      .catch(() => {
        if (!active) return
        setCount(0)
        setProperties([])
        setFeatured([])
        setHomeSettings(null)
      })
      .finally(() => active && setLoading(false))

    return () => {
      active = false
    }
  }, [])

  const groups = Object.values(
    properties.reduce((acc, property) => {
      const type = property.propertyType
      if (!type) return acc
      if (!acc[type]) {
        acc[type] = {
          type,
          label: propertyTypeLabels[type] ?? type,
          count: 0,
          image: property.mainImage,
        }
      }
      acc[type].count += 1
      return acc
    }, {}),
  )

  const categoryOrder = homeSettings?.categoryOrder ?? []
  const orderedGroups =
    categoryOrder.length > 0
      ? [
          ...categoryOrder
            .map((type) => groups.find((g) => g.type === type))
            .filter(Boolean),
          ...groups.filter((g) => !categoryOrder.includes(g.type)),
        ]
      : groups

  const heroProperties = (homeSettings?.heroProperties ?? []).filter(Boolean)

  if (loading) return <Loader minHeight="80vh" label="Caricamento proprietà…" />

  return (
    <div>
      <Hero count={count} />
      <Showcase properties={properties} groups={orderedGroups} heroProperties={heroProperties} />
      <FeaturedCarousel properties={featured} />
      <ExperienceSection />
    </div>
  )
}
