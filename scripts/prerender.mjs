import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { pages, person, render, resumeText, siteUrl } from '../dist-ssr/render.js'

if (process.argv.includes('--write-resume-text')) {
  await writeFile('public/resume.txt', resumeText())
  process.exit(0)
}

const template = await readFile('dist/index.html', 'utf8')
if (!template.includes('<!--document-metadata-->') || !template.includes('<!--page-content-->')) {
  throw new Error('Expected the unrendered HTML template. Run the Vite client build before prerendering.')
}
const escape = value => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const meta = (key, name, value) => `<meta ${key}="${name}" content="${escape(value)}" />`

for (const { path, title, description, index } of pages) {
  const canonical = new URL(path, siteUrl).href
  const preview = new URL('/social-preview.jpg', siteUrl).href
  const metadata = [
    `<title>${escape(title)}</title>`,
    meta('name', 'description', description),
    ...(index ? [`<link rel="canonical" href="${canonical}" />`] : [meta('name', 'robots', 'noindex')]),
    meta('property', 'og:type', path === '/' ? 'website' : 'article'),
    meta('property', 'og:title', title),
    meta('property', 'og:description', description),
    meta('property', 'og:url', canonical),
    meta('property', 'og:image', preview),
    meta('property', 'og:image:alt', 'Deependra Verma, Software Developer & Full-Stack Engineer'),
    meta('property', 'og:image:width', '1200'),
    meta('property', 'og:image:height', '630'),
    meta('name', 'twitter:card', 'summary_large_image'),
    meta('name', 'twitter:title', title),
    meta('name', 'twitter:description', description),
    meta('name', 'twitter:image', preview),
    ...(path === '/' ? [
      '<link rel="preload" href="/fonts/instrument-serif-italic.woff2" as="font" type="font/woff2" crossorigin />',
      `<script type="application/ld+json">${JSON.stringify(person).replace(/</g, '\\u003c')}</script>`,
    ] : []),
  ].join('\n    ')
  const markup = render(path)
  const target = join('dist', path, path.endsWith('/') ? 'index.html' : '')
  const preload = markup.match(/^(<link rel="preload"[^>]+>)+/)?.[0] ?? ''
  await mkdir(dirname(target), { recursive: true })
  await writeFile(target, template.replace('<!--document-metadata-->', () => metadata + preload)
    .replace('<!--page-content-->', () => markup.slice(preload.length)))
}

await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${siteUrl}/sitemap.xml\n`)
await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.filter(page => page.index)
  .map(page => `  <url><loc>${new URL(page.path, siteUrl).href}</loc></url>`).join('\n')}\n</urlset>\n`)
await writeFile('dist/resume.txt', resumeText())
