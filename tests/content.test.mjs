import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'
import { pages, person, resumeText, siteUrl } from '../dist-ssr/render.js'

test('static routes have distinct canonical URLs and unique page titles', async () => {
  const indexed = pages.filter(page => page.index)
  assert.equal(new Set(indexed.map(page => page.path)).size, indexed.length)
  assert.equal(new Set(indexed.map(page => page.title)).size, indexed.length)
  const sitemap = await readFile('dist/sitemap.xml', 'utf8')
  for (const page of indexed) {
    const canonical = new URL(page.path, siteUrl).href
    const html = await readFile(`dist${page.path}index.html`, 'utf8')
    assert.ok(html.includes(`rel="canonical" href="${canonical}"`))
    assert.ok(html.includes('<h1>'))
    assert.ok(sitemap.includes(`<loc>${canonical}</loc>`))
  }
  const missing = await readFile('dist/404.html', 'utf8')
  assert.match(missing, /name="robots" content="noindex"/)
  assert.doesNotMatch(sitemap, /404\.html/)
})

test('plain text version matches the editable source and generated file', async () => {
  const expected = resumeText()
  assert.equal(await readFile('public/resume.txt', 'utf8'), expected)
  assert.equal(await readFile('dist/resume.txt', 'utf8'), expected)
  assert.ok(expected.includes(person.name))
  assert.ok(expected.includes('Jun 2026'))
  assert.ok(expected.includes('Software Engineer | Capgemini'))
})
