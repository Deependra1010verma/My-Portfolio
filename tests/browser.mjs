import assert from 'node:assert/strict'
import { mkdir } from 'node:fs/promises'
import { join } from 'node:path'
import axe from 'axe-core'
import { chromium } from 'playwright-core'
import { preview } from 'vite'

const site = await preview({ preview: { host: '127.0.0.1', port: 0, strictPort: true } })
const origin = `http://127.0.0.1:${site.httpServer.address().port}`
const paths = ['/', '/work/careeros/', '/work/faceflux/', '/work/chatify/', '/work/book-partner/', '/resume/']
const widths = [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920, 2560]
const screenshots = process.env.PORTFOLIO_SCREENSHOTS
const screenshotWidths = new Map([[390, 'mobile'], [820, 'tablet'], [1440, 'desktop']])
const errors = []
const external = new Set()
if (screenshots) await mkdir(screenshots, { recursive: true })

async function verifyLayout(page) {
  const layout = await page.evaluate(() => ({
    overflow: document.documentElement.scrollWidth - innerWidth,
    images: [...document.images].map(image => [image.getAttribute('width'), image.getAttribute('height'), image.alt]),
  }))
  assert.ok(layout.overflow <= 1, `Overflow: ${page.url()} at ${page.viewportSize()?.width}px`)
  assert.ok(layout.images.every(([width, height, alt]) => width && height && alt))
}

async function verifyAccessibility(page) {
  await page.evaluate(axe.source)
  const failures = await page.evaluate(async () => {
    const { violations } = await axe.run(document, {
      runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] },
    })
    return violations.map(({ id, nodes }) => ({ id, targets: nodes.map(node => node.target) }))
  })
  assert.deepEqual(failures, [], `axe: ${page.url()} at ${page.viewportSize()?.width}px`)
}

function trace(page) {
  page.on('pageerror', error => errors.push(error.message))
  page.on('console', message => {
    if (message.type() === 'error') errors.push(`${message.text()} — ${message.location().url}`)
  })
  page.on('response', response => {
    if (response.status() >= 400) errors.push(`${response.status()} — ${response.url()}`)
  })
  page.on('request', request => {
    if (!request.url().startsWith(origin + '/')) external.add(request.url())
  })
}

try {
  const browser = await chromium.launch({ channel: 'chrome' })
  try {
    const context = await browser.newContext({ reducedMotion: 'reduce', permissions: ['clipboard-read', 'clipboard-write'] })
    const page = await context.newPage()
    trace(page)
    const checkedLinks = new Set()

    for (const width of [...widths, 820]) {
      const height = width < 680 ? 844 : width === 820 ? 1050 : 1000
      await page.setViewportSize({ width, height })
      for (const path of paths) {
        const response = await page.goto(origin + path)
        assert.equal(response?.status(), 200)
        const h1 = page.getByRole('heading', { level: 1 })
        assert.equal(await h1.count(), 1)
        assert.ok((await h1.innerText()).trim())
        await verifyLayout(page)
        if (width === 390 || width === 1440) await verifyAccessibility(page)

        if (width === 1440) {
          const resources = await page.evaluate(() => [...document.querySelectorAll('a[href], img[src]')]
            .map(element => element.href ?? element.src).filter(url => url.startsWith(location.origin)))
          for (const href of resources) {
            if (checkedLinks.has(href)) continue
            const target = new URL(href)
            const resource = await context.request.get(href)
            assert.equal(resource.status(), 200, href)
            if (target.hash) {
              assert.ok((await resource.text()).includes(`id="${target.hash.slice(1)}"`), `Missing anchor: ${href}`)
            }
            checkedLinks.add(href)
          }
        }

        if (path === '/' && screenshots && screenshotWidths.has(width)) {
          await page.evaluate(async () => {
            document.querySelectorAll('img').forEach(image => { image.loading = 'eager' })
            await Promise.all([...document.images].map(image => image.decode()))
            await document.fonts.ready
          })
          await page.screenshot({ path: join(screenshots, `after-${screenshotWidths.get(width)}.png`), fullPage: true })
        }
      }
    }

    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto(origin)
    await page.keyboard.press('Tab')
    assert.equal(await page.evaluate(() => document.activeElement.textContent), 'Skip to content')
    await page.keyboard.press('Tab')
    await page.keyboard.press('Tab')
    await page.keyboard.press('Enter')
    assert.equal(await page.locator('.mobile-menu').getAttribute('open'), '')
    await page.keyboard.press('Escape')
    assert.equal(await page.locator('.mobile-menu').getAttribute('open'), null)
    await page.getByText('Menu', { exact: true }).click()
    await page.getByRole('navigation', { name: 'Mobile' }).getByRole('link', { name: 'Work' }).click()
    assert.equal(new URL(page.url()).hash, '#projects')
    assert.equal(await page.locator('.mobile-menu').getAttribute('open'), null)
    await page.getByRole('link', { name: 'Case study: CareerOS', exact: true }).click()
    assert.ok(page.url().endsWith('/work/careeros/'))
    await page.reload()
    assert.equal(await page.getByRole('heading', { level: 1 }).textContent(), 'CareerOS')
    await page.getByRole('link', { name: /Open full size/ }).first().click()
    assert.ok(page.url().endsWith('.webp'))
    await page.goBack()
    await page.getByRole('link', { name: 'All projects' }).click()
    assert.equal(new URL(page.url()).hash, '#projects')

    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto(origin)
    assert.equal(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior), 'auto')
    assert.equal(await page.locator('.hero-copy').evaluate(element => getComputedStyle(element).animationName), 'none')
    assert.equal(await page.getByRole('link', { name: 'GitHub', exact: true }).first().getAttribute('href'), 'https://github.com/Deependra1010verma')
    assert.equal(await page.getByRole('link', { name: 'LinkedIn', exact: true }).first().getAttribute('href'), 'https://www.linkedin.com/in/deependra-verma-157435256/')
    await page.getByRole('link', { name: 'Contact', exact: true }).click()
    await page.getByRole('button', { name: 'Copy email' }).click()
    await page.getByText('Email address copied.', { exact: true }).waitFor()
    assert.equal(await page.getByRole('status').textContent(), 'Email address copied.')
    const email = await page.locator('.email-link').getAttribute('href')
    assert.equal(await page.evaluate(() => navigator.clipboard.readText()), email.slice('mailto:'.length))
    await page.evaluate(() => document.documentElement.style.zoom = '2')
    await verifyLayout(page)
    await page.reload()
    await page.getByRole('link', { name: 'Résumé', exact: true }).click()
    const [download] = await Promise.all([
      page.waitForEvent('download'), page.getByRole('link', { name: 'Download résumé' }).click(),
    ])
    assert.equal(download.suggestedFilename(), 'Deependra-Verma-Resume.pdf')
    await download.path()
    const pdf = await context.request.get(origin + '/resume.pdf')
    assert.match(pdf.headers()['content-type'], /application\/pdf/)
    assert.equal((await pdf.body()).subarray(0, 5).toString(), '%PDF-')
    assert.match(await (await context.request.get(origin + '/resume.txt')).text(), /TECHNICAL SKILLS/)
    await page.evaluate(() => { window.print = () => document.body.dataset.printInvoked = 'true' })
    await page.getByRole('button', { name: 'Print', exact: true }).click()
    assert.equal(await page.locator('body').getAttribute('data-print-invoked'), 'true')
    assert.deepEqual(errors, [])
    assert.deepEqual([...external], [])

    const blocked = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 320, height: 844 } })
    await blocked.route('**/projects/**', route => route.abort('failed'))
    const staticPage = await blocked.newPage()
    const session = await blocked.newCDPSession(staticPage)
    await session.send('Network.enable')
    await session.send('Network.emulateNetworkConditions', { offline: false, latency: 280, downloadThroughput: 80_000, uploadThroughput: 25_000 })
    await staticPage.goto(origin, { waitUntil: 'domcontentloaded' })
    assert.match(await staticPage.getByRole('heading', { level: 1 }).textContent(), /Deependra Verma/)
    assert.ok(await staticPage.getByRole('img', { name: /CareerOS study overview/ }).isVisible())
    await verifyLayout(staticPage)
    await staticPage.getByText('Menu', { exact: true }).click()
    await staticPage.getByRole('navigation', { name: 'Mobile' }).getByRole('link', { name: 'Résumé' }).click()
    assert.match(await staticPage.getByRole('heading', { level: 1 }).innerText(), /Deependra Verma/)

    const fallback = await browser.newPage()
    await fallback.route('**/fonts/*.woff2', route => route.abort('failed'))
    for (const width of [320, 681, 768, 1440]) {
      await fallback.setViewportSize({ width, height: 900 })
      await fallback.goto(origin)
      const nameFits = await fallback.locator('.hero h1').evaluate(heading => {
        const range = document.createRange()
        range.selectNodeContents(heading)
        return range.getBoundingClientRect().right <= heading.getBoundingClientRect().right + 1
      })
      assert.ok(nameFits, `Hero name overflows its column at ${width}px with webfonts blocked`)
    }

    console.log(`Checked ${paths.length} routes across ${widths.length + 1} widths, ${checkedLinks.size} local links, and 12 axe scans. Keyboard, reduced motion, 200% layout zoom, direct navigation, email, PDF, print, no JS, slow network, broken images and font fallbacks passed.`)
  } finally {
    await browser.close()
  }
} finally {
  await new Promise(resolve => site.httpServer.close(resolve))
}
