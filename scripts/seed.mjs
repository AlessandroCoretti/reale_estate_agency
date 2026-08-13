// One-off script to seed demo property listings into Sanity.
// Run with: SANITY_WRITE_TOKEN=xxx node scripts/seed.mjs
// Uses placeholder stock photos (picsum.photos) — replace before going live.

import { createClient } from '@sanity/client'

const token = process.env.SANITY_WRITE_TOKEN
if (!token) {
  console.error('Missing SANITY_WRITE_TOKEN env var')
  process.exit(1)
}

const client = createClient({
  projectId: 'fgi3p5u1',
  dataset: 'production',
  apiVersion: '2024-01-01',
  token,
  useCdn: false,
})

function slugify(str) {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

function paragraphs(texts) {
  return texts.map((text) => ({
    _type: 'block',
    _key: Math.random().toString(36).slice(2),
    style: 'normal',
    children: [{ _type: 'span', _key: Math.random().toString(36).slice(2), text }],
  }))
}

const properties = [
  {
    title: 'Attico di prestigio nel cuore di Brera',
    dealType: 'sale',
    propertyType: 'penthouse',
    price: 1850000,
    size: 180,
    rooms: 5,
    bedrooms: 3,
    bathrooms: 2,
    floor: 'Ultimo piano',
    totalFloors: 6,
    yearBuilt: 1930,
    energyClass: 'B',
    features: ['terrace', 'elevator', 'ac', 'independent_heating'],
    address: { street: 'Via Fiori Chiari 12', city: 'Milano', province: 'MI', postalCode: '20121', region: 'Lombardia' },
    featured: true,
    description: paragraphs([
      'Splendido attico all’ultimo piano di un palazzo d’epoca nel cuore di Brera, a due passi dall’Accademia e dalle vie dello shopping.',
      'Gli ambienti, completamente ristrutturati, si sviluppano su un unico livello luminoso con doppia esposizione e un’ampia terrazza panoramica ideale per vivere gli aperitivi milanesi.',
      'Tre camere da letto, doppi servizi e finiture di pregio completano questa proprietà unica nel suo genere.',
    ]),
  },
  {
    title: 'Bilocale arredato a Trastevere',
    dealType: 'rent',
    propertyType: 'apartment',
    price: 1800,
    size: 85,
    rooms: 3,
    bedrooms: 2,
    bathrooms: 1,
    floor: '2°',
    totalFloors: 4,
    yearBuilt: 1910,
    energyClass: 'D',
    features: ['furnished', 'ac'],
    address: { street: 'Via della Scala 8', city: 'Roma', province: 'RM', postalCode: '00153', region: 'Lazio' },
    featured: false,
    description: paragraphs([
      'Grazioso appartamento arredato nel vivace quartiere di Trastevere, tra vicoli acciottolati, trattorie tipiche e locali serali.',
      'Soggiorno luminoso, cucina abitabile e due camere da letto, perfetto per chi cerca un pied-à-terre nel centro storico di Roma.',
    ]),
  },
  {
    title: 'Villa con parco e piscina sulle colline di Fiesole',
    dealType: 'sale',
    propertyType: 'villa',
    price: 2200000,
    size: 320,
    rooms: 9,
    bedrooms: 5,
    bathrooms: 4,
    floor: 'Piano terra + 1',
    totalFloors: 2,
    yearBuilt: 1978,
    energyClass: 'C',
    features: ['garden', 'pool', 'parking', 'cellar', 'independent_heating'],
    address: { street: 'Via Bosconi 5', city: 'Fiesole', province: 'FI', postalCode: '50014', region: 'Toscana' },
    featured: true,
    description: paragraphs([
      'Immersa in un parco secolare con vista sulle colline fiorentine, questa villa signorile offre spazi generosi e grande privacy a pochi minuti dal centro di Firenze.',
      'Piscina a sfioro, portico esterno e ampio garage completano una proprietà pensata per la vita in famiglia e per ricevere ospiti.',
    ]),
  },
  {
    title: 'Luminoso trilocale in centro a Torino',
    dealType: 'sale',
    propertyType: 'apartment',
    price: 285000,
    size: 95,
    rooms: 4,
    bedrooms: 2,
    bathrooms: 1,
    floor: '3°',
    totalFloors: 5,
    yearBuilt: 1960,
    energyClass: 'E',
    features: ['elevator', 'cellar'],
    address: { street: 'Via Po 22', city: 'Torino', province: 'TO', postalCode: '10124', region: 'Piemonte' },
    featured: false,
    description: paragraphs([
      'Appartamento luminoso e ben distribuito a pochi passi da Piazza Vittorio Veneto, in un palazzo signorile con portineria.',
      'Doppia esposizione, cantina di pertinenza e ottime condizioni generali: ideale come prima casa o investimento.',
    ]),
  },
  {
    title: 'Casa indipendente con giardino a San Lazzaro',
    dealType: 'sale',
    propertyType: 'house',
    price: 650000,
    size: 210,
    rooms: 7,
    bedrooms: 4,
    bathrooms: 3,
    floor: 'Piano terra + 1',
    totalFloors: 2,
    yearBuilt: 1995,
    energyClass: 'B',
    features: ['garden', 'parking', 'independent_heating', 'cellar'],
    address: { street: 'Via Emilia 140', city: 'San Lazzaro di Savena', province: 'BO', postalCode: '40068', region: 'Emilia-Romagna' },
    featured: false,
    description: paragraphs([
      'Casa indipendente su due livelli con giardino privato, a pochi minuti da Bologna, in una zona residenziale tranquilla e ben servita.',
      'Ampio soggiorno con camino, cucina abitabile e quattro camere: la soluzione ideale per famiglie numerose.',
    ]),
  },
  {
    title: 'Appartamento vista mare a Posillipo',
    dealType: 'sale',
    propertyType: 'apartment',
    price: 780000,
    size: 140,
    rooms: 5,
    bedrooms: 3,
    bathrooms: 2,
    floor: '4°',
    totalFloors: 6,
    yearBuilt: 1970,
    energyClass: 'D',
    features: ['terrace', 'elevator', 'ac', 'parking'],
    address: { street: 'Via Posillipo 200', city: 'Napoli', province: 'NA', postalCode: '80123', region: 'Campania' },
    featured: true,
    description: paragraphs([
      'Appartamento panoramico con vista mozzafiato sul golfo di Napoli, in una delle zone più prestigiose della città.',
      'Ampia terrazza abitabile, tre camere da letto e doppi servizi: perfetto per chi cerca luce, vista e tranquillità.',
    ]),
  },
  {
    title: 'Appartamento arredato vicino a San Marco',
    dealType: 'rent',
    propertyType: 'apartment',
    price: 1600,
    size: 70,
    rooms: 3,
    bedrooms: 2,
    bathrooms: 1,
    floor: '1°',
    totalFloors: 3,
    yearBuilt: 1890,
    energyClass: 'F',
    features: ['furnished'],
    address: { street: 'Calle dei Fabbri 30', city: 'Venezia', province: 'VE', postalCode: '30124', region: 'Veneto' },
    featured: false,
    description: paragraphs([
      'Appartamento arredato a pochi passi da Piazza San Marco, in un edificio storico affacciato su una tranquilla calle veneziana.',
      'Soluzione ideale per chi lavora o studia a Venezia e desidera vivere nel cuore della città lagunare.',
    ]),
  },
  {
    title: 'Attico ristrutturato nel centro storico di Verona',
    dealType: 'sale',
    propertyType: 'penthouse',
    price: 890000,
    size: 160,
    rooms: 5,
    bedrooms: 3,
    bathrooms: 2,
    floor: 'Ultimo piano',
    totalFloors: 4,
    yearBuilt: 1920,
    energyClass: 'B',
    features: ['terrace', 'elevator', 'ac'],
    address: { street: 'Via Mazzini 15', city: 'Verona', province: 'VR', postalCode: '37121', region: 'Veneto' },
    featured: false,
    description: paragraphs([
      'Attico completamente ristrutturato con ampia terrazza panoramica sui tetti del centro storico di Verona, a due passi dall’Arena.',
      'Finiture moderne e di alta qualità, doppi servizi e tre camere da letto in un contesto storico impareggiabile.',
    ]),
  },
  {
    title: 'Ufficio open space in pieno centro a Bari',
    dealType: 'rent',
    propertyType: 'office',
    price: 1200,
    size: 120,
    rooms: 3,
    bedrooms: 0,
    bathrooms: 1,
    floor: '2°',
    totalFloors: 5,
    yearBuilt: 1985,
    energyClass: 'C',
    features: ['ac', 'elevator'],
    address: { street: 'Corso Cavour 45', city: 'Bari', province: 'BA', postalCode: '70121', region: 'Puglia' },
    featured: false,
    description: paragraphs([
      'Ufficio open space luminoso e modulabile, situato in un palazzo direzionale nel cuore di Bari, a pochi minuti dalla stazione.',
      'Ideale per studi professionali o piccole aziende in cerca di una sede rappresentativa e ben collegata.',
    ]),
  },
  {
    title: 'Villa fronte lago a Cernobbio',
    dealType: 'sale',
    propertyType: 'villa',
    price: 3500000,
    size: 400,
    rooms: 11,
    bedrooms: 6,
    bathrooms: 5,
    floor: 'Piano terra + 2',
    totalFloors: 3,
    yearBuilt: 1900,
    energyClass: 'C',
    features: ['garden', 'pool', 'parking', 'terrace', 'independent_heating'],
    address: { street: 'Via Regina 88', city: 'Cernobbio', province: 'CO', postalCode: '22012', region: 'Lombardia' },
    featured: true,
    description: paragraphs([
      'Storica villa fronte lago a Cernobbio, con accesso privato all’acqua e vista impareggiabile sul Lago di Como.',
      'Il parco secolare, la piscina e gli ampi ambienti interni impreziositi da affreschi originali ne fanno una delle proprietà più esclusive della zona.',
    ]),
  },
]

async function uploadImage(seed, label) {
  const url = `https://picsum.photos/seed/${seed}/1600/1100`
  const res = await fetch(url)
  const buffer = Buffer.from(await res.arrayBuffer())
  const asset = await client.assets.upload('image', buffer, { filename: `${seed}.jpg` })
  console.log(`  uploaded ${label} (${seed})`)
  return { _type: 'image', asset: { _type: 'reference', _ref: asset._id } }
}

async function run() {
  for (const property of properties) {
    const slug = slugify(property.title)
    console.log(`Seeding: ${property.title}`)

    const mainImage = await uploadImage(`${slug}-main`, 'mainImage')
    const gallery = []
    for (let i = 1; i <= 3; i++) {
      gallery.push(await uploadImage(`${slug}-${i}`, `gallery ${i}`))
    }

    const doc = {
      _id: `seed-property-${slug}`,
      _type: 'property',
      title: property.title,
      slug: { _type: 'slug', current: slug },
      dealType: property.dealType,
      status: 'available',
      propertyType: property.propertyType,
      price: property.price,
      featured: property.featured,
      description: property.description,
      size: property.size,
      rooms: property.rooms,
      bedrooms: property.bedrooms,
      bathrooms: property.bathrooms,
      floor: property.floor,
      totalFloors: property.totalFloors,
      yearBuilt: property.yearBuilt,
      energyClass: property.energyClass,
      features: property.features,
      address: property.address,
      mainImage,
      gallery,
      publishedAt: new Date().toISOString(),
    }

    await client.createOrReplace(doc)
    console.log(`  done -> ${slug}\n`)
  }

  console.log('Seed complete.')
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
