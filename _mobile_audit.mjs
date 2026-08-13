import { chromium } from 'playwright'

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 375, height: 812 } })
const errors = []
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()) })
page.on('pageerror', (e) => errors.push('pageerror: ' + e.message))

async function checkOverflow(label) {
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
  console.log(`[${label}] horizontal overflow: ${overflow}`)
}

// HOME
await page.goto('http://localhost:5173/', { waitUntil: 'networkidle' })
await page.waitForTimeout(500)
await page.screenshot({ path: '_m-home-1.png' })
await checkOverflow('home top')

await page.mouse.wheel(0, 900) // hero -> collage
await page.waitForTimeout(500)
await page.screenshot({ path: '_m-home-2.png' })

await page.mouse.wheel(0, 1200)
await page.waitForTimeout(500)
await page.screenshot({ path: '_m-home-3.png' })
await checkOverflow('home mid')

await page.mouse.wheel(0, 2000)
await page.waitForTimeout(500)
await page.screenshot({ path: '_m-home-4.png' })

// find featured carousel
const featuredY = await page.evaluate(() => {
  const h2 = Array.from(document.querySelectorAll('h2')).find(h => h.textContent.includes('selezione'))
  return h2 ? h2.getBoundingClientRect().top + window.scrollY : null
})
if (featuredY) {
  await page.evaluate(y => window.scrollTo(0, y - 50), featuredY)
  await page.waitForTimeout(500)
  await page.screenshot({ path: '_m-home-5-carousel.png' })
}

const expY = await page.evaluate(() => {
  const h2 = Array.from(document.querySelectorAll('h2')).find(h => h.textContent.replace(/\s+/g,'').toLowerCase().includes('nostraesperienza'))
  return h2 ? h2.getBoundingClientRect().top + window.scrollY : null
})
if (expY) {
  await page.evaluate(y => window.scrollTo(0, y - 50), expY)
  await page.waitForTimeout(500)
  await page.screenshot({ path: '_m-home-6-experience.png' })
  await page.mouse.wheel(0, 400)
  await page.waitForTimeout(400)
  await page.screenshot({ path: '_m-home-6b-experience.png' })
}

await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
await page.waitForTimeout(400)
await page.screenshot({ path: '_m-home-7-footer.png' })
await checkOverflow('home footer')

console.log('errors so far:', errors.length ? errors : 'none')
await browser.close()
