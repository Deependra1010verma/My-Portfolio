import { Printer } from 'lucide-react'
import { profile } from '../content/profile'
import { projects, sourceUrl } from '../content/projects'
import { DownloadLink } from './Layout'

export function Resume() {
  return <main id="main" tabIndex={-1} className="shell resume-page">
    <div className="resume-toolbar inline-actions">
      <DownloadLink primary />
      <button className="button" type="button" data-print hidden><Printer aria-hidden="true" /> Print</button>
      <a className="text-link" href="/resume.txt" download="Deependra-Verma-Resume.txt">Plain text</a>
    </div>
    <article className="resume-sheet" aria-label="Résumé">
      <header>
        <h1>{profile.name}</h1>
        <p className="resume-title">Software Developer | Full-Stack Engineer</p>
        <p className="resume-links">
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <a href={profile.github}>GitHub</a>
          <a href={profile.linkedin}>LinkedIn</a>
          <a href={profile.url}>Portfolio</a>
        </p>
      </header>
      <section><h2>Summary</h2><p>{profile.summary}</p></section>
      <section>
        <h2>Experience</h2>
        {profile.experience.map(role => <div key={role.company}>
          <h3>{role.title} | {role.company} <span>| {role.period}</span></h3>
        </div>)}
      </section>
      <section>
        <h2>Projects</h2>
        {projects.map(project => <div className="resume-project" key={project.slug}>
          <h3><a href={sourceUrl(project)}>{project.name}</a>{' '}
            <span className="resume-project-stack"><span className="resume-stack-divider">| </span>{project.stack.join(', ')}</span>
          </h3>
          <ul>{project.resume.map(bullet => <li key={bullet}>{bullet}</li>)}</ul>
        </div>)}
      </section>
      <section>
        <h2>Technical Skills</h2>
        <p>{profile.skills.map(group => <span className="resume-skill" key={group.label}><strong>{group.label}:</strong> {group.items.join(', ')}</span>)}</p>
      </section>
      <section>
        <h2>Education</h2>
        <h3>{profile.education[0].title}</h3><p>{profile.education[0].school} | {profile.education[0].period}</p>
      </section>
    </article>
  </main>
}
