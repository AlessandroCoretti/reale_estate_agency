// Replaces the seeded agents' placeholder photos with hand-picked,
// professional-looking pravatar.cc portraits (avoids the earlier random
// seed approach, which occasionally returned party/glamour shots
// unsuitable for a real estate team page).
// Run with: SANITY_WRITE_TOKEN=xxx node scripts/fix-agent-photos.mjs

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

const mapping = {
  'seed-agent-giulia-ferrari': 26,
  'seed-agent-marco-bianchi': 59,
  'seed-agent-chiara-romano': 45,
}

async function uploadAvatar(imgNumber, filename) {
  const url = `https://i.pravatar.cc/500?img=${imgNumber}`
  const res = await fetch(url)
  const buffer = Buffer.from(await res.arrayBuffer())
  const asset = await client.assets.upload('image', buffer, { filename })
  return { _type: 'image', asset: { _type: 'reference', _ref: asset._id } }
}

async function run() {
  for (const [id, imgNumber] of Object.entries(mapping)) {
    console.log(`Updating ${id} -> pravatar #${imgNumber}`)
    const photo = await uploadAvatar(imgNumber, `${id}-photo.jpg`)
    await client.patch(id).set({ photo }).commit()
    console.log('  done')
  }
  console.log('\nAll agent photos updated.')
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
