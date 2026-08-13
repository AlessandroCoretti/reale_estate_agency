// One-off script to replace the seeded demo properties' placeholder
// images with a hand-picked set of real-estate-appropriate photos
// (architecture, interiors, coastal/hillside towns) instead of the
// original random picsum.photos seeds, which included unrelated content
// (concerts, hands, city nightlife) and some very dark shots.
// Run with: SANITY_WRITE_TOKEN=xxx node scripts/fix-images.mjs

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

// A handful of house/building photos, reused across every property.
const goodIds = [164, 234, 288, 322]

async function uploadImage(id, filename) {
  const url = `https://picsum.photos/id/${id}/1600/1100`
  const res = await fetch(url)
  const buffer = Buffer.from(await res.arrayBuffer())
  const asset = await client.assets.upload('image', buffer, { filename })
  return { _type: 'image', asset: { _type: 'reference', _ref: asset._id } }
}

async function run() {
  const properties = await client.fetch(
    `*[_type == "property" && _id match "seed-property-*"]{_id, title}`,
  )
  console.log(`Found ${properties.length} seeded properties to fix.\n`)

  let cursor = 0
  for (const property of properties) {
    console.log(`Fixing: ${property.title}`)

    const ids = []
    for (let i = 0; i < 4; i++) {
      ids.push(goodIds[cursor % goodIds.length])
      cursor++
    }

    const mainImage = await uploadImage(ids[0], `${property._id}-main.jpg`)
    const gallery = []
    for (let i = 1; i < 4; i++) {
      gallery.push(await uploadImage(ids[i], `${property._id}-${i}.jpg`))
    }

    await client
      .patch(property._id)
      .set({ mainImage, gallery })
      .commit()

    console.log('  done\n')
  }

  console.log('All images replaced.')
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
