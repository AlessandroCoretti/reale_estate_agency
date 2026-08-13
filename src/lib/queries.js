export const propertyCardFields = `
  _id,
  title,
  slug,
  dealType,
  propertyType,
  status,
  price,
  size,
  rooms,
  bedrooms,
  bathrooms,
  featured,
  mainImage,
  address
`

export const propertyListQuery = `*[
  _type == "property"
  && (!defined($dealType) || dealType == $dealType)
  && (!defined($propertyType) || propertyType == $propertyType)
  && (!defined($search) || address.city match $search + "*" || title match $search + "*")
  && (!defined($minPrice) || price >= $minPrice)
  && (!defined($maxPrice) || price <= $maxPrice)
] | order(%ORDER%) {
  ${propertyCardFields}
}`

export const propertyCountQuery = `count(*[_type == "property"])`

export const featuredPropertiesQuery = `*[_type == "property" && featured == true] | order(featuredOrder asc, publishedAt desc) [0...8] {
  ${propertyCardFields}
}`

export const propertyTypesQuery = `*[_type == "property"].propertyType`

export const homePropertiesQuery = `*[_type == "property"] | order(_createdAt desc) [0...200] {
  ${propertyCardFields}
}`

export const homeSettingsQuery = `*[_type == "homeSettings"][0] {
  "heroProperties": heroProperties[]-> {
    ${propertyCardFields}
  },
  "categoryOrder": categoryOrder[].type
}`

export const propertyBySlugQuery = `*[_type == "property" && slug.current == $slug][0] {
  _id,
  title,
  dealType,
  propertyType,
  status,
  price,
  description,
  size,
  rooms,
  bedrooms,
  bathrooms,
  floor,
  totalFloors,
  yearBuilt,
  energyClass,
  features,
  address,
  location,
  mainImage,
  gallery,
  floorPlans,
  "agent": agent-> {
    name,
    photo,
    role,
    phone,
    email
  }
}`

export const agencyQuery = `*[_type == "agency"][0] {
  name,
  logo,
  description,
  vatNumber,
  email,
  phone,
  socialLinks
}`

export const officesQuery = `*[_type == "office"] | order(isMainOffice desc) {
  name,
  isMainOffice,
  address,
  location,
  phone,
  email,
  openingHours
}`

export const activeAgentsQuery = `*[_type == "agent" && active == true] | order(_createdAt asc) {
  name,
  slug,
  photo,
  "photoWidth": photo.asset->metadata.dimensions.width,
  role,
  phone,
  email,
  bio
}`
