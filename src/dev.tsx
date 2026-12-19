import { createRoot } from 'react-dom/client'
import { App } from './App'
import { routes } from './content/routes'

export function renderDev() {
  const path = window.location.pathname
  const route = routes.find(entry => entry.path === path || entry.path === `${path}/`)
  document.title = route?.title ?? 'Page not found | Deependra Verma'
  const root = document.getElementById('root')
  if (!root) throw new Error('Missing app root')
  return new Promise<void>(resolve => {
    const observer = new MutationObserver(() => {
      observer.disconnect()
      document.getElementById(window.location.hash.slice(1))?.scrollIntoView()
      resolve()
    })
    observer.observe(root, { childList: true })
    createRoot(root).render(<App path={path} />)
  })
}
