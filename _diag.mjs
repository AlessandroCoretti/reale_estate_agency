import { chromium } from 'playwright'

const urls = [
  ['home', 'http://localhost:5173/'],
  ['listing', 'http://localhost:5173/proprieta'],
  ['detail', 'http://localhost:5173/proprieta/trilocale-in-affitto-in-via-garibaldi-s-n-c'],
  ['contact', 'http://localhost:5173/contatti'],
]

const viewports = [
  ['desktop', { width: 1280, height: 800 }],
  ['mobile', { width: 390, height: 844 }],
]

const browser = await chromium.launch()

for (const [vname, viewport] of viewports) {
  for (const [name, url] of urls) {
    const page = await browser.newPage({ viewport })
    await page.goto(url, { waitUntil: 'load' })

    const early = await page.evaluate(() => ({
      docWidth: document.documentElement.scrollWidth,
      winWidth: window.innerWidth,
    }))

    await page.waitForTimeout(1500)

    const info = await page.evaluate(() => {
      const docWidth = document.documentElement.scrollWidth
      const winWidth = window.innerWidth
      const offenders = []
      document.querySelectorAll('body *').forEach((el) => {
        const rect = el.getBoundingClientRect()
        if (rect.right > winWidth + 1) {
          offenders.push({
            tag: el.tagName,
            cls: el.className?.toString().slice(0, 100),
            right: Math.round(rect.right),
            width: Math.round(rect.width),
          })
        }
      })
      offenders.sort((a, b) => b.right - a.right)
      return { docWidth, winWidth, overflow: docWidth - winWidth, offenders: offenders.slice(0, 6) }
    })

    console.log(`\n=== ${name} / ${vname} === early overflow: ${early.docWidth - early.winWidth}, late overflow: ${info.overflow}`)
    if (info.overflow > 0) console.log(JSON.stringify(info.offenders, null, 2))

    await page.close()
  }
}

await browser.close()
