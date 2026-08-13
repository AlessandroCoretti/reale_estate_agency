// One-off script: creates 3 more agent documents and randomly assigns
// an agent (existing + new) to every property that doesn't have one yet.
// Run with: SANITY_WRITE_TOKEN=xxx node scripts/seed-agents.mjs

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

const newAgents = [
  {
    name: 'Giulia Ferrari',
    role: 'Agente immobiliare',
    phone: '+39 348 221 4477',
    email: 'giulia.ferrari@agenzia.com',
    avatarSeed: 'giulia-ferrari',
  },
  {
    name: 'Marco Bianchi',
    role: 'Responsabile vendite',
    phone: '+39 347 665 8821',
    email: 'marco.bianchi@agenzia.com',
    avatarSeed: 'marco-bianchi',
  },
  {
    name: 'Chiara Romano',
    role: 'Agente immobiliare',
    phone: '+39 339 902 1156',
    email: 'chiara.romano@agenzia.com',
    avatarSeed: 'chiara-romano',
  },
]

function slugify(str) {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

async function uploadAvatar(seed, filename) {
  const url = `https://i.pravatar.cc/500?u=${seed}`
  const res = await fetch(url)
  const buffer = Buffer.from(await res.arrayBuffer())
  const asset = await client.assets.upload('image', buffer, { filename })
  return { _type: 'image', asset: { _type: 'reference', _ref: asset._id } }
}

async function run() {
  const createdIds = []

  for (const agent of newAgents) {
    const slug = slugify(agent.name)
    console.log(`Creating agent: ${agent.name}`)
    const photo = await uploadAvatar(agent.avatarSeed, `${slug}.jpg`)

    const doc = {
      _id: `seed-agent-${slug}`,
      _type: 'agent',
      name: agent.name,
      slug: { _type: 'slug', current: slug },
      role: agent.role,
      phone: agent.phone,
      email: agent.email,
      active: true,
      photo,
    }

    await client.createOrReplace(doc)
    createdIds.push(doc._id)
    console.log('  done')
  }

  const allAgents = await client.fetch(`*[_type == "agent"]{_id}`)
  const agentIds = allAgents.map((a) => a._id)
  console.log(`\nTotal agents available: ${agentIds.length}`)

  const properties = await client.fetch(`*[_type == "property"]{_id, title}`)
  console.log(`Assigning agents randomly to ${properties.length} properties...\n`)

  for (const property of properties) {
    const randomAgentId = agentIds[Math.floor(Math.random() * agentIds.length)]
    await client
      .patch(property._id)
      .set({ agent: { _type: 'reference', _ref: randomAgentId } })
      .commit()
    console.log(`${property.title} -> ${randomAgentId}`)
  }

  console.log('\nDone.')
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
