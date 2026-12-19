import { access, rename, writeFile } from 'node:fs/promises'

const owner = 'Deependra1010verma'
const approved = ['dsa-tracker', 'FaceFlux', 'chatify-app', 'Book_partner_demo']
const location = new URL('../docs/github-metadata.json', import.meta.url)
const temporary = new URL(`../docs/github-metadata.${process.pid}.tmp`, import.meta.url)

try {
  if (process.argv.includes('--offline')) throw new Error('Offline mode')
  const repos = await Promise.all(approved.map(async name => {
    const api = `https://api.github.com/repos/${owner}/${name}`
    const expectedUrl = `https://github.com/${owner}/${name}`
    const result = await fetch(api, {
      headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'deependra-portfolio' },
      redirect: 'error',
      signal: AbortSignal.timeout(10_000),
    })
    if (!result.ok) throw new Error(`${name}: GitHub API HTTP ${result.status}`)
    const repo = await result.json()
    if (repo.full_name !== `${owner}/${name}` || repo.html_url !== expectedUrl || repo.private) {
      throw new Error(`${name}: unexpected repository identity`)
    }
    return {
      name, url: expectedUrl, language: repo.language,
      stars: repo.stargazers_count, pushedAt: repo.pushed_at, archived: repo.archived,
    }
  }))
  await writeFile(temporary, JSON.stringify({ fetchedAt: new Date().toISOString(), repos }, null, 2) + '\n')
  await rename(temporary, location)
  console.log(`Refreshed ${repos.length} public repositories.`)
} catch (error) {
  try {
    await access(location)
    console.warn(`${error.message}. Kept the existing GitHub snapshot.`)
  } catch {
    console.error(`${error.message}. No cached GitHub snapshot is available.`)
    process.exitCode = 1
  }
}
