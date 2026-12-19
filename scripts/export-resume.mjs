import { resolve } from 'node:path'
import { chromium } from 'playwright-core'
import { preview } from 'vite'

const output = resolve(process.argv[2] ?? 'public/resume.pdf')
const site = await preview({ preview: { host: '127.0.0.1', port: 0, strictPort: true } })
try {
  const origin = `http://127.0.0.1:${site.httpServer.address().port}`
  const browser = await chromium.launch({ channel: 'chrome' })
  try {
    const page = await browser.newPage()
    const response = await page.goto(`${origin}/resume/`, { waitUntil: 'networkidle' })
    if (!response?.ok()) throw new Error('Unable to load the résumé page')
    await page.locator('.resume-sheet h1').waitFor()
    await page.evaluate(() => document.fonts.ready)
    await page.pdf({ path: output, preferCSSPageSize: true, tagged: true })
    console.log(`Wrote ${output}`)
  } finally {
    await browser.close()
  }
} finally {
  await new Promise(resolveClose => site.httpServer.close(resolveClose))
}
