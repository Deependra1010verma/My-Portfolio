import { Home } from './components/Home'
import { Layout } from './components/Layout'
import { Resume } from './components/Resume'
import { CaseStudy } from './components/Work'
import { projects, projectPath } from './content/projects'

export function App({ path }: { path: string }) {
  const normalized = path.endsWith('/') ? path : `${path}/`
  const project = projects.find(entry => projectPath(entry) === normalized)

  if (normalized === '/') return <Layout><Home /></Layout>
  if (normalized === '/resume/') return <Layout><Resume /></Layout>
  if (project) return <Layout><CaseStudy project={project} /></Layout>

  return <Layout><main id="main" tabIndex={-1} className="shell detail-page">
    <h1>Page not found</h1><a className="text-link" href="/">Return to the portfolio</a>
  </main></Layout>
}
