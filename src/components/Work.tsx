import { Activity, ArrowDown, ArrowRight, Database, Image, Layers, Monitor, Server } from 'lucide-react'
import { projectPath, projects, sourceUrl } from '../content/projects'
import type { Project } from '../content/projects'
import { profile } from '../content/profile'
import { ExternalLink } from './Layout'

const icons = { activity: Activity, browser: Monitor, data: Database, image: Image, layers: Layers, server: Server }

export function Tags({ items }: { items: readonly string[] }) {
  return <ul className="tags" aria-label="Technologies">
    {items.map(item => <li key={item}>{item}</li>)}
  </ul>
}

export function Flow({ project }: { project: Project }) {
  return <figure className={`flow flow-${project.slug}`}>
    <ol aria-label={`${project.name} architecture flow`}>
      {project.flow.map(({ icon, name, detail }, index) => {
        const Icon = icons[icon]
        return <li key={name}>
          {index > 0 && <ArrowDown className="flow-arrow" aria-hidden="true" />}
          <Icon className="flow-icon" aria-hidden="true" />
          <div><strong>{name}</strong><span>{detail}</span></div>
        </li>
      })}
    </ol>
    <figcaption>Architecture diagram</figcaption>
  </figure>
}

export function ProjectImage({ image, priority = false, sizes = '(max-width: 680px) 92vw, 660px' }: {
  image: NonNullable<Project['screenshots']>[number]
  priority?: boolean
  sizes?: string
}) {
  const sourceSet = image.small ? `${image.small} 720w, ${image.file} ${image.width}w` : undefined
  return <img src={image.file} srcSet={sourceSet} sizes={sourceSet ? sizes : undefined}
    alt={image.alt} width={image.width} height={image.height}
    loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined} decoding="async" />
}

function ProjectCard({ project }: { project: Project }) {
  const preview = project.screenshots?.[0]
  return <article className="work-card">
    {preview ? <figure className="card-preview">
      <ProjectImage image={preview} />
      <figcaption>{preview.caption}</figcaption>
    </figure> : <Flow project={project} />}
    <div className="work-card-body">
      <p className="eyebrow">{project.category}</p>
      <h3>{project.name}</h3>
      <p>{project.description}</p>
      <p className="small muted">{project.status}</p>
      <Tags items={project.stack.slice(0, 4)} />
      <div className="inline-actions">
        <a className="text-link" href={projectPath(project)} aria-label={`Case study: ${project.name}`}>Case study <ArrowRight aria-hidden="true" /></a>
        <ExternalLink href={sourceUrl(project)}><span className="sr-only">{project.name} </span>Source</ExternalLink>
      </div>
    </div>
  </article>
}

export function SelectedWork() {
  const [flagship, ...secondary] = projects
  return <section className="section work-section" id="projects" aria-labelledby="work-heading">
    <div className="shell">
      <div className="section-heading">
        <h2 id="work-heading">Selected work</h2>
        <ExternalLink href={profile.github}>All repositories</ExternalLink>
      </div>
      <article className="flagship">
        <div className="flagship-copy">
          <p className="eyebrow">{flagship.category}</p>
          <h3>{flagship.name}</h3>
          <p>{flagship.description}</p>
          <p className="flagship-stat"><strong>938</strong><span>curriculum entries<br />across three curricula</span></p>
          <Tags items={flagship.stack.slice(0, 4)} />
          <p className="small muted">{flagship.status}</p>
          <div className="inline-actions">
            <a className="text-link" href={projectPath(flagship)} aria-label="Case study: CareerOS">Case study <ArrowRight aria-hidden="true" /></a>
            <ExternalLink href={sourceUrl(flagship)}><span className="sr-only">CareerOS </span>Source</ExternalLink>
          </div>
        </div>
        <figure className="flagship-art">
          <ProjectImage image={flagship.screenshots![1]} />
          <figcaption>{flagship.screenshots![1].caption}</figcaption>
        </figure>
      </article>
      <div className="work-grid">{secondary.map(project => <ProjectCard key={project.slug} project={project} />)}</div>
    </div>
  </section>
}

export function CaseStudy({ project }: { project: Project }) {
  const next = projects[(projects.indexOf(project) + 1) % projects.length]
  return <main id="main" tabIndex={-1} className="shell detail-page">
    <a className="text-link breadcrumb" href="/#projects">← All projects</a>
    <header className="case-header">
      <div>
        <p className="eyebrow">{project.category}</p>
        <h1>{project.name}</h1>
        <p className="lede">{project.description}</p>
        <p className="case-status">{project.status}</p>
        <Tags items={project.stack} />
      </div>
      <section className="case-credit">
        <h2>My contribution</h2>
        <p>{project.contribution}</p>
        <ExternalLink href={sourceUrl(project)}>GitHub repository</ExternalLink>
      </section>
    </header>
    {project.screenshots ? <div className={project.screenshots.length > 1 ? 'case-gallery' : 'case-gallery single'}>
      {project.screenshots.map(image => <a className="case-figure-link" href={image.file} key={image.file}>
        <figure>
          <ProjectImage image={image} sizes={project.screenshots!.length === 1 ? '(max-width: 980px) 92vw, 900px' : undefined} />
          <figcaption><span>{image.caption}</span><span className="case-figure-action">Open full size <ArrowRight aria-hidden="true" /></span></figcaption>
        </figure>
      </a>)}
    </div> : <Flow project={project} />}
    <div className="case-content">
      <section><h2>The problem</h2><p>{project.problem}</p></section>
      <section>
        <h2>Engineering decisions</h2>
        {project.decisions.map(decision => <div className="decision" key={decision.title}><h3>{decision.title}</h3><p>{decision.body}</p></div>)}
      </section>
      {project.screenshots && <Flow project={project} />}
      <section>
        <h2>How to explore it</h2><p>{project.walkthrough}</p>
        <ul className="evidence-links">
          {project.proof.map(link => <li key={link.path}><ExternalLink href={sourceUrl(project) + link.path}>{link.label}</ExternalLink></li>)}
        </ul>
      </section>
    </div>
    <div className="next-project"><span className="eyebrow">Next project</span><a className="text-link" href={projectPath(next)}>{next.name} <ArrowRight aria-hidden="true" /></a></div>
  </main>
}
